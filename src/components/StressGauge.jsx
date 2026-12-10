
import { motion } from "motion/react";

const CX = 120;
const CY = 120;
const R = 92;

const point = (deg) => {
  const rad = (deg * Math.PI) / 180;

  return [
    CX + R * Math.sin(rad),
    CY - R * Math.cos(rad),
  ];
};

const needlePoint = (deg) => {
  const rad = (deg * Math.PI) / 180;
  const L = 70;

  return {
    x: CX + L * Math.sin(rad),
    y: CY - L * Math.cos(rad),
  };
};

const arc = (from, to) => {
  const [x1, y1] = point(from);
  const [x2, y2] = point(to);

  return `M ${x1.toFixed(2)} ${y1.toFixed(2)} A ${R} ${R} 0 0 1 ${x2.toFixed(2)} ${y2.toFixed(2)}`;
};

const SEGMENTS = [
  { level: "Rendah", from: -88, to: -32, color: "#60A5FA", needle: -60 },
  { level: "Sedang", from: -28, to: 28, color: "#2563EB", needle: 0 },
  { level: "Tinggi", from: 32, to: 88, color: "#1E40AF", needle: 60 },
];

export default function StressGauge({ level, className = "" }) {
  const active =
    SEGMENTS.find((s) => s.level === level) ?? SEGMENTS[0];

  const needle = needlePoint(active.needle);

  return (
    <svg
      viewBox="0 0 240 140"
      role="img"
      aria-label={`Indikator tingkat stres: ${active.level}`}
      className={className}
    >
      {SEGMENTS.map((s) => (
        <motion.path
          key={s.level}
          d={arc(s.from, s.to)}
          fill="none"
          stroke={s.color}
          strokeWidth="24"
          animate={{
            opacity: s.level === active.level ? 1 : 0.25,
          }}
          transition={{ duration: 0.3 }}
        />
      ))}

      <motion.line
        x1={CX}
        y1={CY}
        initial={{
          x2: CX,
          y2: CY - 70,
        }}
        animate={{
          x2: needle.x,
          y2: needle.y,
        }}
        transition={{
          type: "spring",
          stiffness: 80,
          damping: 12,
        }}
        stroke="#1E40AF"
        strokeWidth="5"
        strokeLinecap="round"
      />

      <circle cx={CX} cy={CY} r="9" fill="#1E40AF" />
      <circle cx={CX} cy={CY} r="3.5" fill="#fff" />
    </svg>
  );
}
