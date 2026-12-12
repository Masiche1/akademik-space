/**
 * Geometry & construction renderer.
 *
 * Renders a `GeometryDiagram` spec to SVG. Coordinates are math-space
 * (x right, y up); the mapper flips y and letterboxes into a 640x440 box.
 *
 * Progressive reveal: pass `step` (number of revealed construction steps).
 * Elements carrying `step: n` appear once `step >= n`; elements without a
 * `step` are always visible.
 */
import type { ReactNode } from "react";
import type { GeometryDiagram, GeometryElement, Vec2 } from "../schema.ts";

const W = 640;
const H = 440;

const INK = "var(--foreground)";
const ACCENT = "var(--chart-1)";
const ACCENT2 = "var(--chart-2)";
const GRID = "var(--border)";
const MUTED = "var(--muted-foreground)";

// ---------------------------------------------------------------------------
// Coordinate mapping
// ---------------------------------------------------------------------------

type View = { x: [number, number]; y: [number, number] };
type Mapper = { X: (x: number) => number; Y: (y: number) => number; scale: number };

function makeMapper(view: View): Mapper {
  const [xmin, xmax] = view.x;
  const [ymin, ymax] = view.y;
  const scale = Math.min(W / (xmax - xmin), H / (ymax - ymin));
  const ox = (W - (xmax - xmin) * scale) / 2;
  const oy = (H - (ymax - ymin) * scale) / 2;
  return {
    X: (x) => ox + (x - xmin) * scale,
    Y: (y) => oy + (ymax - y) * scale,
    scale,
  };
}

const pt = (m: Mapper, p: Vec2): [number, number] => [m.X(p[0]), m.Y(p[1])];

/** Liang–Barsky clip of segment a→b to the view rectangle (math space). */
function clipToView(a: Vec2, b: Vec2, view: View): [Vec2, Vec2] | null {
  const [xmin, xmax] = view.x;
  const [ymin, ymax] = view.y;
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  let t0 = 0;
  let t1 = 1;
  const clip = (p: number, q: number): boolean => {
    if (p === 0) return q >= 0;
    const r = q / p;
    if (p < 0) {
      if (r > t1) return false;
      if (r > t0) t0 = r;
    } else {
      if (r < t0) return false;
      if (r < t1) t1 = r;
    }
    return true;
  };
  if (clip(-dx, a[0] - xmin) && clip(dx, xmax - a[0]) && clip(-dy, a[1] - ymin) && clip(dy, ymax - a[1])) {
    return [
      [a[0] + t0 * dx, a[1] + t0 * dy],
      [a[0] + t1 * dx, a[1] + t1 * dy],
    ];
  }
  return null;
}

function extendRay(from: Vec2, through: Vec2, view: View): [Vec2, Vec2] {
  const dx = through[0] - from[0];
  const dy = through[1] - from[1];
  const len = Math.hypot(dx, dy) || 1;
  const far: Vec2 = [from[0] + (dx / len) * 1e6, from[1] + (dy / len) * 1e6];
  return clipToView(from, far, view) ?? [from, far];
}

function extendLine(a: Vec2, b: Vec2, view: View): [Vec2, Vec2] {
  const dx = b[0] - a[0];
  const dy = b[1] - a[1];
  const len = Math.hypot(dx, dy) || 1;
  const p1: Vec2 = [a[0] - (dx / len) * 1e6, a[1] - (dy / len) * 1e6];
  const p2: Vec2 = [a[0] + (dx / len) * 1e6, a[1] + (dy / len) * 1e6];
  return clipToView(p1, p2, view) ?? [p1, p2];
}

// ---------------------------------------------------------------------------
// Small SVG helpers
// ---------------------------------------------------------------------------

function arrowHead(x1: number, y1: number, x2: number, y2: number, color: string, size = 9) {
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const spread = Math.PI / 7;
  const bx = x2 - size * Math.cos(ang);
  const by = y2 - size * Math.sin(ang);
  const p2x = bx + size * 0.9 * Math.cos(ang + spread);
  const p2y = by + size * 0.9 * Math.sin(ang + spread);
  const p3x = bx + size * 0.9 * Math.cos(ang - spread);
  const p3y = by + size * 0.9 * Math.sin(ang - spread);
  return <polygon points={`${x2},${y2} ${p2x},${p2y} ${p3x},${p3y}`} fill={color} />;
}

function labelText(
  x: number,
  y: number,
  text: string,
  opts: { anchor?: "start" | "middle" | "end"; fill?: string; size?: number; weight?: number } = {},
) {
  return (
    <text
      x={x}
      y={y}
      textAnchor={opts.anchor ?? "middle"}
      fontSize={opts.size ?? 17}
      fontWeight={opts.weight ?? 600}
      fill={opts.fill ?? INK}
      style={{ paintOrder: "stroke", stroke: "var(--background)", strokeWidth: 5, strokeLinejoin: "round" }}
    >
      {text}
    </text>
  );
}

/** SVG path through points; smooth uses Catmull-Rom → cubic Bézier. */
function pathThrough(points: [number, number][], smooth: boolean): string {
  if (points.length === 0) return "";
  if (!smooth || points.length < 3) {
    return points.map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(2)},${p[1].toFixed(2)}`).join(" ");
  }
  let d = `M${points[0][0].toFixed(2)},${points[0][1].toFixed(2)}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[Math.max(0, i - 1)];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[Math.min(points.length - 1, i + 2)];
    const c1x = p1[0] + (p2[0] - p0[0]) / 6;
    const c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6;
    const c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C${c1x.toFixed(2)},${c1y.toFixed(2)} ${c2x.toFixed(2)},${c2y.toFixed(2)} ${p2[0].toFixed(2)},${p2[1].toFixed(2)}`;
  }
  return d;
}

function centroid(m: Mapper, points: Vec2[]): [number, number] {
  const sx = points.reduce((a, p) => a + p[0], 0) / points.length;
  const sy = points.reduce((a, p) => a + p[1], 0) / points.length;
  return pt(m, [sx, sy]);
}

// ---------------------------------------------------------------------------
// Element renderers
// ---------------------------------------------------------------------------

function renderElement(el: GeometryElement, m: Mapper, view: View, key: number) {
  switch (el.t) {
    case "point": {
      const [x, y] = pt(m, el.at);
      const [lx, ly] = el.labelOffset
        ? pt(m, [el.at[0] + el.labelOffset[0], el.at[1] + el.labelOffset[1]])
        : [x, y - 12];
      return (
        <g key={key}>
          <circle cx={x} cy={y} r={4.5} fill={ACCENT2} stroke="var(--background)" strokeWidth={1.5} />
          {el.label && labelText(lx, ly, el.label)}
        </g>
      );
    }
    case "segment":
    case "ray":
    case "line": {
      const seg: [Vec2, Vec2] =
        el.t === "segment" ? [el.from, el.to] : el.t === "ray" ? extendRay(el.from, el.through, view) : extendLine(el.through[0], el.through[1], view);
      const [x1, y1] = pt(m, seg[0]);
      const [x2, y2] = pt(m, seg[1]);
      const mid: Vec2 = [(seg[0][0] + seg[1][0]) / 2, (seg[0][1] + seg[1][1]) / 2];
      const [lx, ly] =
        el.t === "segment" && el.labelOffset
          ? pt(m, [mid[0] + el.labelOffset[0], mid[1] + el.labelOffset[1]])
          : (() => {
              const [mx, my] = pt(m, mid);
              return [mx, my - 10];
            })();
      return (
        <g key={key}>
          <line
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={INK}
            strokeWidth={2}
            strokeOpacity={0.85}
            strokeDasharray={el.dashed ? "7 5" : undefined}
          />
          {el.t === "segment" && el.arrow && arrowHead(x1, y1, x2, y2, INK)}
          {el.t === "segment" && el.label && labelText(lx, ly, el.label)}
        </g>
      );
    }
    case "circle": {
      const [cx, cy] = pt(m, el.center);
      const r = el.r * m.scale;
      return (
        <g key={key}>
          <circle
            cx={cx}
            cy={cy}
            r={r}
            fill="none"
            stroke={INK}
            strokeWidth={2}
            strokeOpacity={0.85}
            strokeDasharray={el.dashed ? "7 5" : undefined}
          />
          {el.label && labelText(cx + r * 0.72, cy - r * 0.72, el.label)}
        </g>
      );
    }
    case "polygon": {
      const d =
        el.points.map((p, i) => `${i === 0 ? "M" : "L"}${m.X(p[0]).toFixed(2)},${m.Y(p[1]).toFixed(2)}`).join(" ") + " Z";
      const [lx, ly] = el.labelAt ? pt(m, el.labelAt) : centroid(m, el.points);
      return (
        <g key={key}>
          <path
            d={d}
            fill={el.fill ?? "color-mix(in oklch, var(--chart-2) 10%, transparent)"}
            stroke={INK}
            strokeWidth={2}
            strokeOpacity={0.9}
            strokeDasharray={el.dashed ? "7 5" : undefined}
          />
          {el.label && labelText(lx, ly - 4, el.label, { size: 18 })}
        </g>
      );
    }
    case "angle": {
      const [ax, ay] = pt(m, el.at);
      const [fx, fy] = pt(m, el.from);
      const [tx, ty] = pt(m, el.to);
      const a1 = Math.atan2(fy - ay, fx - ax);
      const a2 = Math.atan2(ty - ay, tx - ax);
      let delta = a2 - a1;
      while (delta > Math.PI) delta -= 2 * Math.PI;
      while (delta < -Math.PI) delta += 2 * Math.PI;
      const rr = (el.radius ?? 0.9) * m.scale;
      const x1 = ax + rr * Math.cos(a1);
      const y1 = ay + rr * Math.sin(a1);
      const x2 = ax + rr * Math.cos(a2);
      const y2 = ay + rr * Math.sin(a2);
      const largeArc = Math.abs(delta) > Math.PI ? 1 : 0;
      const sweep = delta > 0 ? 1 : 0;
      const mid = a1 + delta / 2;
      const lr = rr * 1.6;
      return (
        <g key={key}>
          <path
            d={`M${x1.toFixed(2)},${y1.toFixed(2)} A${rr.toFixed(2)},${rr.toFixed(2)} 0 ${largeArc} ${sweep} ${x2.toFixed(2)},${y2.toFixed(2)}`}
            fill="none"
            stroke={ACCENT}
            strokeWidth={2.5}
          />
          {el.label && labelText(ax + lr * Math.cos(mid), ay + lr * Math.sin(mid), el.label, { fill: ACCENT, size: 18 })}
        </g>
      );
    }
    case "rightAngle": {
      const [ax, ay] = pt(m, el.at);
      const [fx, fy] = pt(m, el.from);
      const [tx, ty] = pt(m, el.to);
      const ux = fx - ax;
      const uy = fy - ay;
      const vx = tx - ax;
      const vy = ty - ay;
      const lu = Math.hypot(ux, uy) || 1;
      const lv = Math.hypot(vx, vy) || 1;
      const s = (el.size ?? 0.7) * m.scale;
      const p1x = ax + (ux / lu) * s;
      const p1y = ay + (uy / lu) * s;
      const p2x = p1x + (vx / lv) * s;
      const p2y = p1y + (vy / lv) * s;
      const p3x = ax + (vx / lv) * s;
      const p3y = ay + (vy / lv) * s;
      return (
        <path
          key={key}
          d={`M${p1x.toFixed(2)},${p1y.toFixed(2)} L${p2x.toFixed(2)},${p2y.toFixed(2)} L${p3x.toFixed(2)},${p3y.toFixed(2)}`}
          fill="none"
          stroke={INK}
          strokeWidth={2}
        />
      );
    }
    case "ticks": {
      const [a, b] = el.on;
      const [x1, y1] = pt(m, a);
      const [x2, y2] = pt(m, b);
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2;
      const dx = x2 - x1;
      const dy = y2 - y1;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;
      const positions =
        el.count === 1 ? [0] : el.count === 2 ? [-len * 0.16, len * 0.16] : [-len * 0.22, 0, len * 0.22];
      const half = 7;
      return (
        <g key={key} stroke={ACCENT2} strokeWidth={2.5} strokeLinecap="round">
          {positions.map((off, i) => {
            const cx = mx + (dx / len) * off;
            const cy = my + (dy / len) * off;
            return <line key={i} x1={cx - nx * half} y1={cy - ny * half} x2={cx + nx * half} y2={cy + ny * half} />;
          })}
        </g>
      );
    }
    case "parallels": {
      const [a, b] = el.on;
      const [x1, y1] = pt(m, a);
      const [x2, y2] = pt(m, b);
      const count = el.arrows ?? 1;
      const marks: ReactNode[] = [];
      for (let i = 0; i < count; i++) {
        const t = (i + 1) / (count + 1);
        const px = x1 + (x2 - x1) * t;
        const py = y1 + (y2 - y1) * t;
        const ang = Math.atan2(y2 - y1, x2 - x1);
        const bx = px - 8 * Math.cos(ang);
        const by = py - 8 * Math.sin(ang);
        const tipx = px + 8 * Math.cos(ang);
        const tipy = py + 8 * Math.sin(ang);
        marks.push(
          <path
            key={i}
            d={`M${bx.toFixed(1)},${by.toFixed(1)} L${px.toFixed(1)},${py.toFixed(1)} L${tipx.toFixed(1)},${tipy.toFixed(1)}`}
            fill="none"
            stroke={ACCENT}
            strokeWidth={2.5}
            strokeLinecap="round"
            strokeLinejoin="round"
          />,
        );
      }
      return <g key={key}>{marks}</g>;
    }
    case "label": {
      const [x, y] = el.offset ? pt(m, [el.at[0] + el.offset[0], el.at[1] + el.offset[1]]) : pt(m, el.at);
      return <g key={key}>{labelText(x, y, el.text, { anchor: el.anchor })}</g>;
    }
    case "region": {
      const d =
        el.points.map((p, i) => `${i === 0 ? "M" : "L"}${m.X(p[0]).toFixed(2)},${m.Y(p[1]).toFixed(2)}`).join(" ") + " Z";
      const [lx, ly] = el.labelAt ? pt(m, el.labelAt) : centroid(m, el.points);
      return (
        <g key={key}>
          <path
            d={d}
            fill={el.fill ?? "color-mix(in oklch, var(--chart-1) 18%, transparent)"}
            stroke={ACCENT}
            strokeWidth={1.5}
            strokeOpacity={0.9}
          />
          {el.label && labelText(lx, ly, el.label, { fill: ACCENT, size: 16 })}
        </g>
      );
    }
    case "curve": {
      const pts = el.points.map((p) => pt(m, p));
      const d = pathThrough(pts, el.smooth ?? false);
      const last = pts[pts.length - 1];
      const prev = pts[pts.length - 2];
      return (
        <g key={key}>
          <path
            d={d}
            fill="none"
            stroke={INK}
            strokeWidth={2.5}
            strokeOpacity={0.9}
            strokeDasharray={el.dashed ? "8 6" : undefined}
          />
          {el.arrow && last && prev && arrowHead(prev[0], prev[1], last[0], last[1], INK)}
          {el.label && last && labelText(last[0] + 8, last[1] - 8, el.label, { anchor: "start" })}
        </g>
      );
    }
  }
}

// ---------------------------------------------------------------------------
// Public component
// ---------------------------------------------------------------------------

export type GeometryDiagramProps = {
  diagram: GeometryDiagram;
  /** Number of construction steps revealed (undefined = show everything). */
  step?: number;
  className?: string;
};

export default function GeometryDiagramView({ diagram, step, className }: GeometryDiagramProps) {
  const view = diagram.view ?? { x: [-10, 10] as [number, number], y: [-10, 10] as [number, number] };
  const m = makeMapper(view);
  const [xmin, xmax] = view.x;
  const [ymin, ymax] = view.y;

  const elements = diagram.elements.filter((el) => {
    const s = el.step;
    return step === undefined || s === undefined || s <= step;
  });

  const gridLines: ReactNode[] = [];
  if (diagram.grid) {
    for (let x = Math.ceil(xmin); x <= Math.floor(xmax); x++) {
      const [x1, y1] = pt(m, [x, ymin]);
      const [x2, y2] = pt(m, [x, ymax]);
      gridLines.push(<line key={`gx${x}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={GRID} strokeWidth={1} />);
    }
    for (let y = Math.ceil(ymin); y <= Math.floor(ymax); y++) {
      const [x1, y1] = pt(m, [xmin, y]);
      const [x2, y2] = pt(m, [xmax, y]);
      gridLines.push(<line key={`gy${y}`} x1={x1} y1={y1} x2={x2} y2={y2} stroke={GRID} strokeWidth={1} />);
    }
  }

  let axesNode: ReactNode = null;
  if (diagram.axes && xmin <= 0 && xmax >= 0 && ymin <= 0 && ymax >= 0) {
    const [x1, y1] = pt(m, [xmin, 0]);
    const [x2, y2] = pt(m, [xmax, 0]);
    const [x3, y3] = pt(m, [0, ymin]);
    const [x4, y4] = pt(m, [0, ymax]);
    axesNode = (
      <g stroke={MUTED} strokeWidth={1.5}>
        <line x1={x1} y1={y1} x2={x2} y2={y2} />
        <line x1={x3} y1={y3} x2={x4} y2={y4} />
        {arrowHead(x1, y1, x2, y2, MUTED, 7)}
        {arrowHead(x3, y3, x4, y4, MUTED, 7)}
        {labelText(x2 - 4, y1 - 8, "x", { anchor: "end", fill: MUTED })}
        {labelText(x3 + 10, y4 + 4, "y", { anchor: "start", fill: MUTED })}
      </g>
    );
  }

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className ?? "h-auto w-full"}
      role="img"
      aria-label={diagram.caption ?? "Geometry diagram"}
    >
      {gridLines}
      {axesNode}
      {elements.map((el, i) => renderElement(el, m, view, i))}
    </svg>
  );
}
