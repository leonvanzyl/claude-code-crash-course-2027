import React from "react";

// 1.75px-stroke line icons (DESIGN.md › Icons), drawn in currentColor.
const base = {
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.75,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

export const FlameIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg {...base} width={size} height={size}>
    <path d="M12 3c1 3.5 5 5.5 5 10a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5.3 1.5 1 2.5 2 3 0-3 0-5.5 1-8.5z" />
  </svg>
);

export const SushiIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg {...base} width={size} height={size}>
    <ellipse cx="12" cy="9" rx="8" ry="3.5" />
    <path d="M4 9v6c0 1.9 3.6 3.5 8 3.5s8-1.6 8-3.5V9" />
    <ellipse cx="12" cy="9" rx="3" ry="1.3" />
  </svg>
);

export const PintIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg {...base} width={size} height={size}>
    <path d="M6 4h10l-1.2 15.2a1.6 1.6 0 0 1-1.6 1.5H8.8a1.6 1.6 0 0 1-1.6-1.5z" />
    <path d="M6.4 8.5h9.2" />
    <path d="M16 8h1.5a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-2" />
  </svg>
);

export const ArrowIcon: React.FC<{ size: number }> = ({ size }) => (
  <svg viewBox="0 0 24 24" width={size} height={size}>
    <path
      d="M7 17L17 7M8 7h9v9"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

// The website's steak illustration (index.html › #art-steak), used on the plate.
export const SteakArt: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <svg viewBox="0 0 120 100" style={style}>
    <defs>
      <linearGradient id="steakG" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#a5482a" />
        <stop offset="1" stopColor="#5e2414" />
      </linearGradient>
    </defs>
    <path d="M14 52C9 27 40 11 68 16c28 5 44 25 36 47-8 22-42 30-63 22C26 79 17 66 14 52z" fill="#e9cfae" />
    <path d="M20 52c-3-20 22-32 46-29 24 4 36 19 30 37-6 17-34 23-52 17-13-4-22-13-24-25z" fill="url(#steakG)" />
    <g stroke="#2a0f07" strokeWidth={5} strokeLinecap="round" opacity={0.8}>
      <path d="M34 40l24-12" />
      <path d="M36 58l36-17" />
      <path d="M48 72l36-17" />
    </g>
    <path d="M60 22c2 12 3 26 3 40M50 62c10-1 20-3 30-6" stroke="#ecd3b4" strokeWidth={5} strokeLinecap="round" fill="none" />
    <g fill="#6f8160">
      <ellipse cx="96" cy="22" rx="3" ry="7" transform="rotate(35 96 22)" />
      <ellipse cx="104" cy="28" rx="3" ry="7" transform="rotate(75 104 28)" />
      <ellipse cx="91" cy="30" rx="3" ry="7" transform="rotate(-15 91 30)" />
    </g>
    <path d="M86 40C92 30 100 24 110 20" stroke="#55663f" strokeWidth={2} fill="none" strokeLinecap="round" />
  </svg>
);
