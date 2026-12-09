"use client";

import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { ArrowLeft, ArrowRight, Pause, Play, X } from "lucide-react";
import { categories } from "@/data/events";
import { galleryFrames } from "@/data/gallery";

const total = galleryFrames.length;
const track = Array.from({ length: total * 3 }, (_, index) => index % total);
const mod = (index: number, count: number) => (index + count) % count;

function framePosition(index: number) {
  return `${(index % 3) * 50}% ${Math.floor(index / 3) * 50}%`;
}

export function MemoryOrbit() {
  const [offset, setOffset] = useState(total);
  const [visible, setVisible] = useState(2.6);
  const [reduced, setReduced] = useState(false);
  const [active, setActive] = useState(false);
  const [onscreen, setOnscreen] = useState(true);
  const [paused, setPaused] = useState(false);
  const [instant, setInstant] = useState(false);
  const [year, setYear] = useState("");
  const [category, setCategory] = useState("");
  const [lightbox, setLightbox] = useState<{ items: number[]; selected: number } | null>(null);
  const strip = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const dragged = useRef(false);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 48rem)");
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => {
      setVisible(wide.matches ? 8.6 : 2.6);
      setReduced(motion.matches);
    };
    update();
    wide.addEventListener("change", update);
    motion.addEventListener("change", update);
    const intersection = new IntersectionObserver(([entry]) => setOnscreen(entry.isIntersecting), { threshold: .1 });
    if (strip.current) intersection.observe(strip.current);
    return () => {
      wide.removeEventListener("change", update);
      motion.removeEventListener("change", update);
      intersection.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!active || reduced || !onscreen || paused || lightbox) return;
    const timer = window.setInterval(() => setOffset((current) => Math.min(total * 2, current + 1)), 3500);
    return () => window.clearInterval(timer);
  }, [active, reduced, onscreen, paused, lightbox]);

  useEffect(() => {
    if (!instant) return;
    let afterPaint: number;
    const first = requestAnimationFrame(() => { afterPaint = requestAnimationFrame(() => setInstant(false)); });
    return () => { cancelAnimationFrame(first); cancelAnimationFrame(afterPaint); };
  }, [instant]);

  function step(amount: number) {
    setOffset((current) => reduced ? total + mod(current + amount, total) : Math.max(total - 1, Math.min(total * 2, current + amount)));
  }

  function recenter() {
    if (offset >= total && offset < total * 2) return;
    setInstant(true);
    setOffset(total + mod(offset, total));
  }

  function swipeStart(event: PointerEvent) {
    pointer.current = { x: event.clientX, y: event.clientY };
    dragged.current = false;
  }

  function swipeEnd(event: PointerEvent, move: (direction: number) => void) {
    const start = pointer.current;
    pointer.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (Math.abs(dx) > 38 && Math.abs(dx) > Math.abs(dy)) {
      dragged.current = true;
      move(dx < 0 ? 1 : -1);
    }
  }

  const picture = lightbox ? lightbox.items[lightbox.selected] : null;
  const frame = picture === null ? null : galleryFrames[picture];
  const archive = galleryFrames.map((_, index) => index).filter((index) => {
    const item = galleryFrames[index];
    return (!year || String(item.year) === year) && (!category || item.category === category);
  });

  function open(index: number, items: number[]) {
    opener.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    setLightbox({ items, selected: items.indexOf(index) });
    dialog.current?.showModal();
  }

  function nextPicture(amount: number) {
    setLightbox((current) => current ? { ...current, selected: mod(current.selected + amount, current.items.length) } : null);
  }

  return <>
    <section className="rf-orbit" aria-label="Panoramic gallery preview">
      <div ref={strip} className="rf-orbit-window"
        onPointerEnter={(event) => { if (event.pointerType === "mouse") setPaused(true); }}
        onPointerLeave={() => setPaused(!!strip.current?.contains(document.activeElement))}
        onPointerDown={swipeStart} onPointerUp={(event) => swipeEnd(event, step)} onPointerCancel={() => { pointer.current = null; }}
        onFocus={() => setPaused(true)} onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget) && !event.currentTarget.matches(":hover")) setPaused(false);
        }}
        onClickCapture={(event) => { if (dragged.current && event.detail > 0) { event.stopPropagation(); dragged.current = false; } }}>
        <div className="rf-orbit-track" data-instant={instant || reduced}
          style={{ "--rf-visible": visible, "--rf-shift": `${(offset + .2) * -100 / visible}%` } as CSSProperties}
          onTransitionEnd={recenter}>
          {track.map((index, position) => {
            const shown = position >= offset && position < offset + Math.ceil(visible);
            const item = galleryFrames[index];
            return <button className="rf-orbit-frame" key={position} type="button" aria-hidden={!shown}
              tabIndex={shown ? 0 : -1} aria-label={`Open ${item.title} illustration`}
              onClick={() => open(index, galleryFrames.map((_, tile) => tile))}>
              <span className="rf-frame-picture" style={{ backgroundPosition: framePosition(index) }} />
            </button>;
          })}
        </div>
      </div>
      <div className="rf-actions rf-orbit-controls">
        <button type="button" className="rf-button" onClick={() => step(-1)} aria-label="Previous ribbon image"><ArrowLeft size={18} aria-hidden="true" /></button>
        {!reduced && <button type="button" className="rf-button" onClick={() => setActive(!active)}>
          {active ? <Pause size={17} aria-hidden="true" /> : <Play size={17} aria-hidden="true" />}
          {active ? "Pause rotation" : "Play rotation"}
        </button>}
        <button type="button" className="rf-button" onClick={() => step(1)} aria-label="Next ribbon image"><ArrowRight size={18} aria-hidden="true" /></button>
      </div>
    </section>

    <section className="rf-section" aria-labelledby="archive-heading">
      <h2 id="archive-heading">Archive preview</h2>
      <div className="rf-filters rf-gallery-filters">
        <label htmlFor="archive-year">Sample year<select id="archive-year" value={year} onChange={(event) => setYear(event.currentTarget.value)}>
          <option value="">All sample years</option><option>2025</option><option>2024</option>
        </select></label>
        <label htmlFor="archive-category"><span id="archive-category-label">Category</span><select aria-labelledby="archive-category-label" id="archive-category" value={category} onChange={(event) => setCategory(event.currentTarget.value)}>
          <option value="">All categories</option>{categories.map((name) => <option key={name}>{name}</option>)}
        </select></label>
        {(year || category) && <button className="rf-button" onClick={() => { setYear(""); setCategory(""); }}>Reset archive filters</button>}
      </div>
      {!archive.length && <p className="rf-panel" role="status">No illustrations match these filters.</p>}
      <div className="rf-archive-grid">{archive.map((index) => {
        const item = galleryFrames[index];
        return <figure key={item.title}>
          <button type="button" className="rf-frame-picture" aria-label={`View ${item.title} illustration`}
            style={{ backgroundPosition: framePosition(index) }} onClick={() => open(index, archive)} />
          <figcaption><strong>{item.title}</strong><p>{item.category} · {item.year} sample</p></figcaption>
        </figure>;
      })}</div>
    </section>

    <dialog ref={dialog} className="rf-lightbox" aria-labelledby="lightbox-title"
      onClose={() => { setLightbox(null); opener.current?.focus(); }}
      onKeyDown={(event) => {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
          event.preventDefault(); nextPicture(event.key === "ArrowRight" ? 1 : -1);
        }
      }} onPointerDown={swipeStart} onPointerUp={(event) => swipeEnd(event, nextPicture)}>
      <div className="rf-split"><h2 id="lightbox-title">{frame?.title ?? "Archive image"}</h2>
        <form method="dialog"><button type="submit" className="rf-button" aria-label="Close gallery lightbox"><X size={20} aria-hidden="true" /></button></form>
      </div>
      {frame && picture !== null && lightbox && <>
        <div role="img" aria-label={frame.description} className="rf-frame-picture" style={{ backgroundPosition: framePosition(picture) }} />
        <div className="rf-lightbox-caption" aria-live="polite">
          <strong>{lightbox.selected + 1} / {lightbox.items.length}</strong>
          <p>{frame.description} Generated illustration.</p>
        </div>
        <div className="rf-actions rf-orbit-controls">
          <button className="rf-button" type="button" onClick={() => nextPicture(-1)}><ArrowLeft size={18} aria-hidden="true" /> Previous image</button>
          <button className="rf-button" type="button" onClick={() => nextPicture(1)}>Next image <ArrowRight size={18} aria-hidden="true" /></button>
        </div>
      </>}
    </dialog>
  </>;
}
