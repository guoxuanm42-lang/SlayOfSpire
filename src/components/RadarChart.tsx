"use client";

import { stsDimensionDefs, stsMainDimensionCodes } from "@/data/stsDimensions";

interface Props {
  dimensions: { code: string; name: string; pct: number }[];
  size?: number;
}

export default function RadarChart({ dimensions, size = 300 }: Props) {
  const axisCodes = stsMainDimensionCodes;
  const n = axisCodes.length;
  const pad = 45;
  const vw = size + pad * 2;
  const vh = size + pad * 2;
  const cx = vw / 2;
  const cy = vh / 2;
  const maxR = size * 0.34;
  const levels = 3;

  const axisScores = axisCodes.map((code) => {
    const found = dimensions.find((d) => d.code === code);
    return found ? found.pct : 50;
  });

  const getPoint = (index: number, value: number) => {
    const angle = (Math.PI * 2 * index) / n - Math.PI / 2;
    const r = (value / 100) * maxR;
    return { x: cx + r * Math.cos(angle), y: cy + r * Math.sin(angle) };
  };

  const gridPaths = Array.from({ length: levels }, (_, level) => {
    const r = ((level + 1) / levels) * maxR;
    return Array.from({ length: n }, (_, i) => {
      const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
      return `${cx + r * Math.cos(angle)},${cy + r * Math.sin(angle)}`;
    }).join(" ");
  });

  const dataPoints = axisScores.map((s, i) => getPoint(i, s));
  const dataPath = dataPoints.map((p) => `${p.x},${p.y}`).join(" ");

  return (
    <svg width={size} height={size} viewBox={`0 0 ${vw} ${vh}`} className="radar-chart">
      <defs>
        <linearGradient id="radarFill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#f97316" stopOpacity="0.2" />
          <stop offset="100%" stopColor="#fbbf24" stopOpacity="0.2" />
        </linearGradient>
      </defs>

      {gridPaths.map((points, i) => (
        <polygon key={i} points={points} fill="none" stroke="#fed7aa" strokeWidth="1" opacity={0.5 + i * 0.1} />
      ))}

      {axisCodes.map((_, i) => {
        const p = getPoint(i, 100);
        return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="#fed7aa" strokeWidth="1" opacity={0.3} />;
      })}

      <polygon points={dataPath} fill="url(#radarFill)" stroke="#f97316" strokeWidth="2.5" />

      {dataPoints.map((p, i) => (
        <g key={i}>
          <circle cx={p.x} cy={p.y} r="7" fill="#f97316" opacity="0.2" />
          <circle cx={p.x} cy={p.y} r="4.5" fill="#f97316" stroke="white" strokeWidth="2" />
        </g>
      ))}

      {axisCodes.map((code, i) => {
        const lp = getPoint(i, 130);
        const def = stsDimensionDefs.find((d) => d.code === code);
        const label = def?.name ?? code;
        return (
          <g key={i}>
            <text x={lp.x} y={lp.y - 4} textAnchor="middle" fontSize="12" fontWeight="bold" fill="#f97316">
              {label}
            </text>
            <text x={lp.x} y={lp.y + 10} textAnchor="middle" fontSize="10" fill="#a8a29e">
              {Math.round(axisScores[i])}%
            </text>
          </g>
        );
      })}
    </svg>
  );
}
