import React from "react";

interface Wind404IllustrationProps {
  leftFourRef: React.RefObject<SVGPathElement | null>;
  characterRef: React.RefObject<SVGGElement | null>;
  scarfRef: React.RefObject<SVGPathElement | null>;
  rightArmRef: React.RefObject<SVGPathElement | null>;
  rightFourRef: React.RefObject<SVGPathElement | null>;
  windLineRefs: React.MutableRefObject<(SVGPathElement | null)[]>;
}

export function Wind404Illustration({
  leftFourRef,
  characterRef,
  scarfRef,
  rightArmRef,
  rightFourRef,
  windLineRefs,
}: Wind404IllustrationProps) {
  return (
    <figure className="mx-auto mb-5 w-full max-w-[520px]" aria-label="404 illustration">
      <svg
        className="block h-auto w-full overflow-visible"
        viewBox="0 0 600 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Left "4" */}
        <path
          ref={leftFourRef}
          style={{ transformOrigin: "128px 195px" }}
          d="M128 195V155H48V122L122 35H168V122H192V155H168V195H128ZM88 122H128V74L88 122Z"
          fill="#6F747C"
        />

        {/* Center "0" Character Holding On in the Wind */}
        <g ref={characterRef} style={{ transformOrigin: "295px 195px" }}>
          <rect
            x="242"
            y="32"
            width="106"
            height="163"
            rx="53"
            fill="#F8FAFC"
            stroke="#334155"
            strokeWidth="3"
          />
          <rect
            x="278"
            y="88"
            width="34"
            height="62"
            rx="17"
            fill="#CFD3D8"
            stroke="#334155"
            strokeWidth="2.5"
          />

          {/* Worried Face */}
          <path d="M276 58L285 61" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M314 58L305 61" stroke="#334155" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="282" cy="67" r="2.2" fill="#334155" />
          <circle cx="308" cy="67" r="2.2" fill="#334155" />
          <path d="M289 77Q295 73 301 77" stroke="#334155" strokeWidth="2.2" strokeLinecap="round" />

          {/* Scarf / Tie Blowing in the Wind */}
          <path
            ref={scarfRef}
            style={{ transformOrigin: "268px 85px" }}
            d="M268 82C250 85 225 78 205 86C222 93 248 92 268 88Z"
            fill="#94A3B8"
            stroke="#334155"
            strokeWidth="2"
          />

          {/* Left Arm Holding Onto Left "4" */}
          <path
            d="M244 108C225 106 205 112 184 118"
            stroke="#334155"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="182" cy="118" r="4.5" fill="#F8FAFC" stroke="#334155" strokeWidth="2.5" />

          {/* Right Arm Flailing */}
          <path
            ref={rightArmRef}
            style={{ transformOrigin: "348px 112px" }}
            d="M348 112C368 102 384 114 398 108"
            stroke="#334155"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </g>

        {/* Right "4" */}
        <path
          ref={rightFourRef}
          style={{ transformOrigin: "482px 195px" }}
          d="M482 195V155H402V122L476 35H522V122H546V155H522V195H482ZM442 122H482V74L442 122Z"
          fill="#6F747C"
        />

        {/* Flowing Wind Gust Lines */}
        <path
          ref={(el) => {
            windLineRefs.current[0] = el;
          }}
          d="M30 85H135C150 85 150 68 135 68"
          stroke="#94A3B8"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="60 30"
        />
        <path
          ref={(el) => {
            windLineRefs.current[1] = el;
          }}
          d="M195 168H375"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="36 22"
        />
        <path
          ref={(el) => {
            windLineRefs.current[2] = el;
          }}
          d="M415 72H565"
          stroke="#94A3B8"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeDasharray="55 28"
        />
        <path
          ref={(el) => {
            windLineRefs.current[3] = el;
          }}
          d="M440 175H580"
          stroke="#94A3B8"
          strokeWidth="2"
          strokeLinecap="round"
          strokeDasharray="45 25"
        />
      </svg>
    </figure>
  );
}
