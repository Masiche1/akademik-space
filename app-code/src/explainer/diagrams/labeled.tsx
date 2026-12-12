/**
 * Labelled-figure renderer ("near-real" SVG illustrations).
 *
 * Agents compose figures from `shapes` primitives in figure pixel space
 * (0..view.width, 0..view.height, y down) and attach `labels` with leader
 * lines. `fill` accepts a CSS colour, "none", or a built-in gradient id such
 * as "url(#g-blue)". Gradients are defined below; they give figures a soft,
 * dimensional look suitable for biology, chemistry, physics and geography.
 *
 * Progressive reveal via `step` works the same as in geometry diagrams.
 */
import type { ReactNode } from "react";
import type { LabeledDiagram } from "../schema.ts";

const LABEL_FILL = "var(--foreground)";
const LEADER = "var(--muted-foreground)";

function visible(step: number | undefined, current: number | undefined): boolean {
  return current === undefined || step === undefined || step <= current;
}

/** Built-in soft gradients — ids referenced as url(#g-<name>). */
function GradientDefs() {
  const defs: Array<[string, string, string]> = [
    ["g-blue", "#7fb3e8", "#2f6fb2"],
    ["g-green", "#93d5a0", "#2e8b57"],
    ["g-amber", "#f5cf7d", "#c98a12"],
    ["g-rose", "#f2a7b8", "#c24d6e"],
    ["g-violet", "#c3aef0", "#6d4bb5"],
    ["g-slate", "#c3ccd8", "#5b6b80"],
    ["g-cyan", "#8fd6dd", "#2a9aa8"],
    ["g-lime", "#c8e08a", "#6f9e2e"],
    ["g-peach", "#f6c39a", "#d97b3f"],
    ["g-teal", "#8fd8c9", "#237e70"],
  ];
  return (
    <defs>
      {defs.map(([id, from, to]) => (
        <linearGradient key={id} id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={from} />
          <stop offset="100%" stopColor={to} />
        </linearGradient>
      ))}
      {/* Soft radial highlight used for "cell membrane" style fills. */}
      <radialGradient id="g-membrane" cx="35%" cy="30%" r="80%">
        <stop offset="0%" stopColor="#fdfdfd" stopOpacity="0.9" />
        <stop offset="55%" stopColor="#dbe7f3" stopOpacity="0.75" />
        <stop offset="100%" stopColor="#8fb0d4" stopOpacity="0.9" />
      </radialGradient>
      <radialGradient id="g-nucleus" cx="40%" cy="35%" r="75%">
        <stop offset="0%" stopColor="#f4e3c8" />
        <stop offset="100%" stopColor="#c98d4b" />
      </radialGradient>
      <radialGradient id="g-organ" cx="38%" cy="32%" r="80%">
        <stop offset="0%" stopColor="#e8a0a8" />
        <stop offset="100%" stopColor="#a83a4e" />
      </radialGradient>
    </defs>
  );
}

function renderShape(shape: LabeledDiagram["shapes"][number], key: number): ReactNode {
  if (shape.t === "line") {
    return (
      <line
        key={key}
        x1={shape.x1}
        y1={shape.y1}
        x2={shape.x2}
        y2={shape.y2}
        stroke={shape.stroke ?? "var(--muted-foreground)"}
        strokeWidth={shape.strokeWidth ?? 2}
        strokeDasharray={shape.dashed ? "6 5" : undefined}
      />
    );
  }
  const common = {
    fill: shape.fill ?? "none",
    stroke: shape.stroke ?? "var(--border)",
    strokeWidth: shape.strokeWidth ?? 2,
    opacity: shape.opacity,
  };
  switch (shape.t) {
    case "rect": {
      const rotate = shape.rotate ? `rotate(${shape.rotate} ${shape.x + shape.w / 2} ${shape.y + shape.h / 2})` : undefined;
      return (
        <rect
          key={key}
          x={shape.x}
          y={shape.y}
          width={shape.w}
          height={shape.h}
          rx={shape.rx}
          transform={rotate}
          {...common}
        />
      );
    }
    case "circle":
      return <circle key={key} cx={shape.cx} cy={shape.cy} r={shape.r} {...common} />;
    case "ellipse": {
      const rotate = shape.rotate ? `rotate(${shape.rotate} ${shape.cx} ${shape.cy})` : undefined;
      return <ellipse key={key} cx={shape.cx} cy={shape.cy} rx={shape.rx} ry={shape.ry} transform={rotate} {...common} />;
    }
    case "path":
      return <path key={key} d={shape.d} {...common} strokeLinecap="round" strokeLinejoin="round" />;
  }
}

export type LabeledDiagramProps = {
  diagram: LabeledDiagram;
  step?: number;
  className?: string;
};

export default function LabeledDiagramView({ diagram, step, className }: LabeledDiagramProps) {
  const { width, height } = diagram.view;
  const shownShapes = diagram.shapes.filter((s) => visible(s.step, step));
  const shownLabels = diagram.labels.filter((l) => visible(l.step, step));

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className ?? "h-auto w-full"}
      role="img"
      aria-label={diagram.caption ?? "Labelled diagram"}
      preserveAspectRatio="xMidYMid meet"
    >
      <GradientDefs />
      {shownShapes.map((s, i) => renderShape(s, i))}
      {shownLabels.map((l, i) => {
        const [lx, ly] = l.at;
        const [tx, ty] = l.target ?? l.at;
        // Leader line: short horizontal stub from label then to target.
        const midX = tx + (lx - tx) * 0.45;
        return (
          <g key={`lbl-${i}`}>
            <polyline
              points={`${lx},${ly} ${midX},${ly} ${tx},${ty}`}
              fill="none"
              stroke={LEADER}
              strokeWidth={1.5}
              opacity={0.85}
            />
            <circle cx={tx} cy={ty} r={3} fill={LEADER} />
            <text
              x={lx}
              y={ly + 4}
              textAnchor={l.anchor ?? "middle"}
              fontSize={15}
              fontWeight={600}
              fill={LABEL_FILL}
              style={{ paintOrder: "stroke", stroke: "var(--background)", strokeWidth: 4, strokeLinejoin: "round" }}
            >
              {l.text}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
