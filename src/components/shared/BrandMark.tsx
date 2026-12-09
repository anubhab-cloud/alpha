import React from "react";

export function BrandMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={className}
    >
      <rect
        x="2"
        y="2"
        width="28"
        height="28"
        rx="4"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M9 22V10H17C19.2091 10 21 11.7909 21 14C21 16.2091 19.2091 18 17 18H9"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="square"
      />
      <path
        d="M16 18L22 22"
        stroke="var(--rf-accent)"
        strokeWidth="2.4"
        strokeLinecap="square"
      />
      <circle cx="23" cy="9" r="2" fill="var(--rf-accent)" />
    </svg>
  );
}
