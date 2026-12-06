import { useId } from "react";
import type { Project } from "../config/site";

const GLYPHS: Record<Project["monogram"], string[]> = {
  D: ["11110", "10001", "10001", "10001", "10001", "10001", "11110"],
  C: ["01111", "10000", "10000", "10000", "10000", "10000", "01111"],
  A: ["01110", "10001", "10001", "11111", "10001", "10001", "10001"],
};

const CELL = 24;

/** Pixel-art logo for a project, drawn from a 5x7 bitmap with an extruded shadow. */
export default function ProjectVisual({ project }: { project: Project }) {
  const gid = `pv${useId().replace(/:/g, "")}`;
  const glyph = GLYPHS[project.monogram];
  const w = 5 * CELL;
  const h = 7 * CELL;
  const ox = (400 - w) / 2;
  const oy = (300 - h) / 2 - 8;
  const cells: Array<[number, number]> = [];
  glyph.forEach((row, r) =>
    row.split("").forEach((v, c) => {
      if (v === "1") cells.push([c, r]);
    })
  );

  return (
    <svg
      viewBox="0 0 400 300"
      className="pvisual"
      role="img"
      aria-label={`${project.name} logo`}
    >
      <defs>
        <linearGradient id={gid} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={project.accent[0]} />
          <stop offset="1" stopColor={project.accent[1]} />
        </linearGradient>
        <radialGradient id={`${gid}g`} cx="50%" cy="50%" r="60%">
          <stop offset="0" stopColor={project.accent[0]} stopOpacity="0.35" />
          <stop offset="1" stopColor={project.accent[0]} stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="400" height="300" fill={`url(#${gid}g)`} />
      {/* stepped platform */}
      <path
        d="M40 262h320v10H40zM60 272h280v10H60zM80 282h240v8H80z"
        fill="#1b1e30"
      />
      {/* floating debris */}
      <rect x="44" y="56" width="16" height="16" fill={project.accent[1]} opacity=".7" />
      <rect x="340" y="92" width="12" height="12" fill={project.accent[0]} opacity=".8" />
      <rect x="326" y="206" width="20" height="20" fill={project.accent[1]} opacity=".35" />
      <rect x="64" y="196" width="10" height="10" fill={project.accent[0]} opacity=".6" />
      {/* extruded shadow, then face */}
      <g fill="#0b0c16">
        {cells.map(([c, r]) => (
          <rect key={`s${c}${r}`} x={ox + c * CELL + 7} y={oy + r * CELL + 7} width={CELL} height={CELL} />
        ))}
      </g>
      <g fill={`url(#${gid})`}>
        {cells.map(([c, r]) => (
          <rect key={`f${c}${r}`} x={ox + c * CELL} y={oy + r * CELL} width={CELL - 1} height={CELL - 1} />
        ))}
      </g>
    </svg>
  );
}
