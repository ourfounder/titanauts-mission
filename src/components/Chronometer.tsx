"use client";

import { useMemo } from "react";

type ChronometerProps = {
  daysOut: number;
  maxDays?: number; // default 90
};

/**
 * The launch chronometer — 1955 Bugatti / Ming-designed.
 * Full 270° dial: 0 days at 12 o'clock, 90 days swept clockwise through 3-6-9 back toward 12.
 */
export default function Chronometer({ daysOut, maxDays = 90 }: ChronometerProps) {
  const cx = 150;
  const cy = 150;

  // Needle rotation: the needle path points UP by default. Rotate(0) = 12 o'clock = 0 days.
  // Rotate(270) = 9 o'clock = maxDays. Sweep clockwise through 3-6-9.
  const clamped = Math.max(0, Math.min(maxDays, daysOut));
  const needleAngle = (clamped / maxDays) * 270;

  const displayDays = Math.max(0, daysOut);

  // Generate ticks and numerals once
  const { ticks, numerals } = useMemo(() => {
    const ticksArr: React.ReactElement[] = [];
    const numeralsArr: React.ReactElement[] = [];
    for (let d = 0; d <= maxDays; d += 1) {
      const angleDeg = -90 + (d / maxDays) * 270;
      const rad = (angleDeg * Math.PI) / 180;
      const isMajor = d % 15 === 0;
      const isMid = d % 5 === 0;
      const rOuter = 125;
      const rInner = isMajor ? 108 : isMid ? 115 : 120;
      const x1 = cx + rOuter * Math.cos(rad);
      const y1 = cy + rOuter * Math.sin(rad);
      const x2 = cx + rInner * Math.cos(rad);
      const y2 = cy + rInner * Math.sin(rad);
      const color = d <= 14 ? "#6b1f2a" : d <= 45 ? "#7a5f2e" : "#1c2a4a";
      const width = isMajor ? 2 : isMid ? 1.2 : 0.6;
      ticksArr.push(
        <line
          key={`tk-${d}`}
          x1={x1}
          y1={y1}
          x2={x2}
          y2={y2}
          stroke={color}
          strokeWidth={width}
          strokeLinecap="round"
        />,
      );
      if (isMajor) {
        const rText = 95;
        const tx = cx + rText * Math.cos(rad);
        const ty = cy + rText * Math.sin(rad);
        numeralsArr.push(
          <text
            key={`num-${d}`}
            x={tx}
            y={ty + 4}
            textAnchor="middle"
            fontFamily="var(--font-cormorant), serif"
            fontSize={13}
            fontWeight={600}
            fill={color}
          >
            {d}
          </text>,
        );
      }
    }
    return { ticks: ticksArr, numerals: numeralsArr };
  }, [maxDays]);

  return (
    <svg
      className="chrono-svg"
      viewBox="0 0 300 300"
      aria-label="Launch chronometer"
      role="img"
    >
      <defs>
        <radialGradient id="bezel" cx="50%" cy="50%" r="50%">
          <stop offset="85%" stopColor="#c9a961" />
          <stop offset="93%" stopColor="#a88545" />
          <stop offset="100%" stopColor="#3a2a10" />
        </radialGradient>
        <radialGradient id="bezelRing" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7a5f2e" />
          <stop offset="100%" stopColor="#2a1a08" />
        </radialGradient>
        <radialGradient id="dialface" cx="40%" cy="30%" r="80%">
          <stop offset="0%" stopColor="#f5ecd5" />
          <stop offset="60%" stopColor="#e7dcc0" />
          <stop offset="100%" stopColor="#c9bc98" />
        </radialGradient>
        <linearGradient id="needle" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8b2e3a" />
          <stop offset="100%" stopColor="#3a0f14" />
        </linearGradient>
        <radialGradient id="centerCap" cx="35%" cy="30%" r="60%">
          <stop offset="0%" stopColor="#f0d989" />
          <stop offset="50%" stopColor="#c9a961" />
          <stop offset="100%" stopColor="#3a2a10" />
        </radialGradient>
        <pattern id="guilloche" x="0" y="0" width="10" height="10" patternUnits="userSpaceOnUse">
          <circle cx="5" cy="5" r="4.5" fill="none" stroke="rgba(139,120,80,0.08)" strokeWidth={0.4} />
        </pattern>
      </defs>

      {/* Brass bezel */}
      <circle cx={150} cy={150} r={148} fill="url(#bezel)" />
      <circle cx={150} cy={150} r={135} fill="url(#bezelRing)" />

      {/* Dial face */}
      <circle cx={150} cy={150} r={128} fill="url(#dialface)" />
      <circle cx={150} cy={150} r={128} fill="url(#guilloche)" />

      {/* Zone arcs (outer reading band) */}
      <path
        d="M 231.32 231.32 A 115 115 0 0 1 35 150"
        fill="none"
        stroke="#1c2a4a"
        strokeWidth={8}
        opacity={0.55}
      />
      <path
        d="M 226.95 64.54 A 115 115 0 0 1 231.32 231.32"
        fill="none"
        stroke="#a88545"
        strokeWidth={8}
        opacity={0.75}
      />
      <path
        d="M 150 35 A 115 115 0 0 1 226.95 64.54"
        fill="none"
        stroke="#6b1f2a"
        strokeWidth={8}
        opacity={0.85}
      />

      {/* Ticks + numerals */}
      <g>{ticks}</g>
      <g>{numerals}</g>

      {/* Label inside dial */}
      <text
        x={150}
        y={105}
        textAnchor="middle"
        fontFamily="var(--font-marcellus), serif"
        fontSize={8}
        letterSpacing={3}
        fill="#5a4f3a"
      >
        DAYS TO LAUNCH
      </text>

      {/* Needle */}
      <g
        transform={`rotate(${needleAngle} 150 150)`}
        style={{ transition: "transform 0.8s cubic-bezier(.5,1.6,.4,1)" }}
      >
        <path
          d="M 150 150 L 148 55 L 150 42 L 152 55 Z"
          fill="url(#needle)"
          stroke="#3a0f14"
          strokeWidth={0.5}
        />
        <path d="M 150 150 L 147 170 L 150 180 L 153 170 Z" fill="#6b1f2a" />
      </g>

      {/* Center cap */}
      <circle cx={150} cy={150} r={13} fill="url(#centerCap)" stroke="#3a2a10" strokeWidth={0.5} />
      <circle cx={150} cy={150} r={3} fill="#2a1a08" />

      {/* Big numeral */}
      <text
        x={150}
        y={222}
        textAnchor="middle"
        fontFamily="var(--font-cormorant), serif"
        fontSize={48}
        fontWeight={600}
        fill="#1c2a4a"
        letterSpacing={-1}
      >
        {displayDays}
      </text>

      {/* Bottom cartouche */}
      <text
        x={150}
        y={260}
        textAnchor="middle"
        fontFamily="var(--font-marcellus), serif"
        fontSize={7.5}
        letterSpacing={3}
        fill="#5a4f3a"
      >
        JUL · XIV · MMXXVI
      </text>

      {/* Top triangle marker */}
      <polygon
        points="150,14 145,26 155,26"
        fill="#6b1f2a"
        stroke="#3a0f14"
        strokeWidth={0.5}
      />
    </svg>
  );
}
