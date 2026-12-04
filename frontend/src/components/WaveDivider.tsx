import React from "react";

interface WaveDividerProps {
  fillClassName?: string;
  flip?: boolean;
  className?: string;
}

export function WaveDivider({
  fillClassName = "fill-surface-bg",
  flip = false,
  className = "",
}: WaveDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none w-full overflow-hidden leading-none ${
        flip ? "rotate-180" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 72"
        preserveAspectRatio="none"
        className={`block h-8 w-full sm:h-12 md:h-14 ${fillClassName}`}
      >
        <path d="M0,44 C340,78 720,4 1100,28 C1260,38 1370,52 1440,36 L1440,72 L0,72 Z" />
      </svg>
    </div>
  );
}
