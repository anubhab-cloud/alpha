"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import {
  BOT_THEMES,
  type BotMood,
  X_MAX,
  X_MIN,
  Y_MAX,
  Y_MIN,
} from "./botConfig";

const LOKI_MODEL_URL = "/models/loki-avatar.glb";

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, v));
}

function disposeAvatar(root: THREE.Object3D) {
  const geometries = new Set<THREE.BufferGeometry>();
  const materials = new Set<THREE.Material>();
  root.traverse((object) => {
    if (!(object instanceof THREE.Mesh)) return;
    geometries.add(object.geometry);
    const slots = Array.isArray(object.material)
      ? object.material
      : [object.material];
    slots.forEach((material) => materials.add(material));
  });
  geometries.forEach((geometry) => geometry.dispose());
  materials.forEach((material) => material.dispose());
}

interface Bot3DCanvasProps {
  themeIndex: number;
  mood: BotMood;
  targetX: number;
  targetY: number;
  onTargetChange: (x: number, y: number) => void;
  onPositionChange?: (x: number, y: number) => void;
  followMouse?: boolean;
  hopTrigger?: number;
  enableKeyboard?: boolean;
  preview?: boolean;
  className?: string;
}

export const Bot3DCanvas: React.FC<Bot3DCanvasProps> = ({
  themeIndex,
  mood,
  targetX,
  targetY,
  onTargetChange,
  onPositionChange,
  followMouse = false,
  hopTrigger = 0,
  enableKeyboard = true,
  preview = false,
  className,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [avatarStatus, setAvatarStatus] = useState<"loading" | "ready" | "error">(
    "loading"
  );
  const stateRef = useRef({
    themeIndex,
    mood,
    targetX,
    targetY,
    followMouse,
    enableKeyboard,
    onTargetChange,
    onPositionChange,
    triggerHop: false,
  });

  useEffect(() => {
    stateRef.current.themeIndex = themeIndex;
    stateRef.current.mood = mood;
    stateRef.current.targetX = targetX;
    stateRef.current.targetY = targetY;
    stateRef.current.followMouse = followMouse;
    stateRef.current.enableKeyboard = enableKeyboard;
    stateRef.current.onTargetChange = onTargetChange;
    stateRef.current.onPositionChange = onPositionChange;
  }, [
    themeIndex,
    mood,
    targetX,
    targetY,
    followMouse,
    enableKeyboard,
    onTargetChange,
    onPositionChange,
  ]);

  useEffect(() => {
    if (hopTrigger > 0) {
      stateRef.current.triggerHop = true;
    }
  }, [hopTrigger]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement;
    if (!parent) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
      });
    } catch {
      setAvatarStatus("error");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 100);
    scene.add(new THREE.HemisphereLight(0xffffff, 0x9397ad, 1.15));

    const keyLight = new THREE.DirectionalLight(0xfff2dc, 1.65);
    keyLight.position.set(3, 7, 6);
    scene.add(keyLight);
    const fillLight = new THREE.DirectionalLight(0xffffff, 0.55);
    fillLight.position.set(-5, 3, 4);
    scene.add(fillLight);
    const fillTarget = new THREE.Color();

    const room = new RoomEnvironment();
    const pmrem = new THREE.PMREMGenerator(renderer);
    const reflection = pmrem.fromScene(room, 0.06);
    scene.environment = reflection.texture;
    scene.environmentIntensity = 0.65;
    room.dispose();
    pmrem.dispose();

    const bot = new THREE.Group();
    scene.add(bot);
    let avatar: THREE.Object3D | undefined;
    let disposed = false;
    let head: THREE.Object3D | undefined;
    let cape: THREE.Object3D | undefined;
    let hips: (THREE.Object3D | undefined)[] = [];
    let eyes: (THREE.Object3D | undefined)[] = [];

    new GLTFLoader()
      .loadAsync(LOKI_MODEL_URL)
      .then(({ scene: model }) => {
        if (disposed) {
          disposeAvatar(model);
          return;
        }

        const bounds = new THREE.Box3().setFromObject(model);
        const center = bounds.getCenter(new THREE.Vector3());
        const scale = 3.1 / bounds.getSize(new THREE.Vector3()).y;
        model.scale.setScalar(scale);
        model.position.set(
          -center.x * scale,
          -bounds.min.y * scale,
          -center.z * scale
        );
        head = model.getObjectByName("Head_Pivot");
        cape = model.getObjectByName("Cape_Lower_Pivot");
        hips = ["Left_Hip", "Right_Hip"].map((name) =>
          model.getObjectByName(name)
        );
        eyes = ["Left_Eye", "Right_Eye"].map((name) =>
          model.getObjectByName(name)
        );
        avatar = model;
        bot.add(model);
        setAvatarStatus("ready");
      })
      .catch(() => {
        if (!disposed) setAvatarStatus("error");
      });

    let jump = 0;
    let vy = 0;
    let reaction = 0;
    let lookX = 0;
    let lookY = 0;
    let posX = stateRef.current.targetX;
    let posY = stateRef.current.targetY;
    let walkPhase = 0;
    let dragging = false;
    let dragMoved = false;

    const triggerHop = () => {
      reaction = 1.15;
      if (!reduceMotion && jump <= 0) vy = 4.8;
    };

    const pointerToXY = (e: PointerEvent) => {
      const r = parent.getBoundingClientRect();
      const nx = ((e.clientX - r.left) / Math.max(1, r.width) - 0.5) * 2;
      const ny = ((e.clientY - r.top) / Math.max(1, r.height) - 0.5) * 2;
      return {
        lx: clamp(nx, -1, 1),
        ly: clamp(ny, -1, 1),
        wx: clamp(nx * X_MAX, X_MIN, X_MAX),
        wy: clamp(
          (1 - (e.clientY - r.top) / Math.max(1, r.height)) * (Y_MAX + 0.2) -
            0.2,
          Y_MIN,
          Y_MAX
        ),
      };
    };

    const onPointerDown = (e: PointerEvent) => {
      if (e.button !== 0) return;
      dragging = true;
      dragMoved = false;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      const p = pointerToXY(e);
      lookX = p.lx;
      lookY = p.ly;
      if (dragging) {
        dragMoved = true;
        stateRef.current.onTargetChange(
          Number(p.wx.toFixed(2)),
          Number(p.wy.toFixed(2))
        );
      } else if (stateRef.current.followMouse) {
        stateRef.current.onTargetChange(
          Number(p.wx.toFixed(2)),
          Number(p.wy.toFixed(2))
        );
      }
    };

    const onPointerUp = (event: PointerEvent) => {
      if (event.type === "pointerup" && dragging && !dragMoved) {
        triggerHop();
      }
      dragging = false;
    };

    const keys: Record<string, boolean> = {};
    const onKeyDown = (e: KeyboardEvent) => {
      if (!stateRef.current.enableKeyboard) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const k = e.key.toLowerCase();
      if (["arrowleft", "arrowright", "arrowup", "arrowdown", " "].includes(k)) {
        e.preventDefault();
      }
      if (k === " ") {
        triggerHop();
        return;
      }
      keys[k] = true;
    };

    const onKeyUp = (e: KeyboardEvent) => {
      keys[e.key.toLowerCase()] = false;
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    const resize = () => {
      const w = parent.clientWidth;
      const h = parent.clientHeight;
      if (w <= 0 || h <= 0) return;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      const centerY = preview ? 1.55 : 3.18;
      const halfHeight = preview
        ? Math.max(1.85, 1.05 / camera.aspect)
        : Math.max(3.7, (X_MAX + 1.1) / camera.aspect);
      const distance =
        halfHeight / Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      camera.position.set(0, centerY + distance * 0.07, distance);
      camera.lookAt(0, centerY, 0);
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(parent);
    resize();

    let rafId = 0;
    let last = performance.now();

    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      const t = now / 1000;
      last = now;

      const cur = stateRef.current;
      if (cur.triggerHop) {
        cur.triggerHop = false;
        triggerHop();
      }

      const activeTheme = BOT_THEMES[cur.themeIndex] ?? BOT_THEMES[0];
      fillTarget.set(activeTheme.body);
      fillLight.color.lerp(fillTarget, 0.12);

      if (cur.enableKeyboard) {
        const kx =
          (keys.arrowright || keys.d ? 1 : 0) -
          (keys.arrowleft || keys.a ? 1 : 0);
        const ky =
          (keys.arrowup || keys.w ? 1 : 0) -
          (keys.arrowdown || keys.s ? 1 : 0);
        if (kx !== 0 || ky !== 0) {
          const nx = clamp(cur.targetX + kx * 3.8 * dt, X_MIN, X_MAX);
          const ny = clamp(cur.targetY + ky * 3.0 * dt, Y_MIN, Y_MAX);
          cur.onTargetChange(Number(nx.toFixed(2)), Number(ny.toFixed(2)));
        }
      }

      const prevX = posX;
      posX += (cur.targetX - posX) * Math.min(1, dt * 9);
      posY += (cur.targetY - posY) * Math.min(1, dt * 9);
      const velX = (posX - prevX) / Math.max(dt, 0.001);

      cur.onPositionChange?.(posX, posY);

      const bob = reduceMotion
        ? 0
        : Math.sin(t * (cur.mood === "think" ? 3.4 : 2)) * 0.05;
      if (vy !== 0 || jump > 0) {
        vy -= 14 * dt;
        jump += vy * dt;
        if (jump <= 0) {
          jump = 0;
          vy = 0;
        }
      }

      bot.position.x = posX;
      bot.position.y = posY + bob + jump;

      const speed = Math.abs(velX);
      walkPhase += dt * Math.min(18, 6 + speed * 2.5);
      const swing =
        !reduceMotion && posY < 0.35
          ? Math.sin(walkPhase) * Math.min(0.33, speed * 0.16)
          : 0;
      hips.forEach((hip, index) => {
        if (hip)
          hip.rotation.x = THREE.MathUtils.lerp(
            hip.rotation.x,
            index ? -swing : swing,
            0.2
          );
      });
      if (cape)
        cape.rotation.x = reduceMotion
          ? 0
          : Math.sin(walkPhase) * Math.abs(swing) * 0.18;

      bot.rotation.y = THREE.MathUtils.lerp(
        bot.rotation.y,
        reduceMotion ? 0 : clamp(lookX * 0.2 + velX * 0.06, -0.42, 0.42),
        0.15
      );
      reaction = Math.max(0, reaction - dt);
      if (head) {
        const nod = Math.sin(t * 10) * reaction * 0.12;
        const pitch =
          cur.mood === "think"
            ? -0.08
            : cur.mood === "wow"
              ? -0.14
              : lookY * 0.09;
        head.rotation.x = THREE.MathUtils.lerp(
          head.rotation.x,
          reduceMotion ? 0 : pitch + nod,
          0.15
        );
        head.rotation.z = THREE.MathUtils.lerp(
          head.rotation.z,
          cur.mood === "think" ? 0.09 : 0,
          0.12
        );
      }
      const blink =
        !reduceMotion && t % 4.2 < 0.12
          ? 0.12
          : cur.mood === "happy"
            ? 0.86
            : 1;
      eyes.forEach((eye) => {
        if (eye) eye.scale.y = blink;
      });

      renderer.render(scene, camera);
      rafId = requestAnimationFrame(loop);
    };

    rafId = requestAnimationFrame(loop);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      if (avatar) disposeAvatar(avatar);
      reflection.dispose();
      renderer.dispose();
    };
  }, [preview]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className={className}
        style={{ touchAction: "none" }}
        data-avatar-state={avatarStatus}
        aria-label="Loki 3D avatar. Drag to move or click to make it react."
      />
      {avatarStatus !== "ready" && (
        <span
          role="status"
          className="pointer-events-none absolute inset-0 grid place-content-center font-mono text-xs text-muted"
        >
          {preview
            ? "Loki"
            : avatarStatus === "loading"
              ? "Loading 3D Loki…"
              : "3D avatar unavailable"}
        </span>
      )}
    </>
  );
};
