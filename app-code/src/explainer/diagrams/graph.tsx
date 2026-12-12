/**
 * Graph/chart renderer.
 *
 * Renders a `GraphDiagram` spec: axes, optional grid, function series
 * (evaluated safely from a small built-in set — never arbitrary code),
 * polylines, labelled points and dashed asymptotes.
 */
import { useMemo, type ReactNode } from "react";
import type { GraphDiagram, GraphFn } from "../schema.ts";

const INK = "var(--foreground)";
const AXIS = "var(--muted-foreground)";
const GRID = "var(--border)";
const SERIES_COLORS = ["var(--chart-1)", "var(--chart-2)", "var(--chart-3)", "var(--chart-4)", "var(--chart-5)"];

function evalFn(fn: GraphFn, x: number): number {
  const { name, a, b, c } = fn;
  switch (name) {
    case "linear":
      return a * x + b;
    case "quadratic":
      return a * x * x + b * x + c;
    case "cubic":
      return a * x * x * x + b * x * x + c * x;
    case "sin":
      return a * Math.sin(b * x + c);
    case "cos":
      return a * Math.cos(b * x + c);
    case "tan":
      return a * Math.tan(b * x + c);
    case "exp":
      return a * Math.exp(b * x) + c;
    case "log":
      return a * Math.log(b * x) + c;
    case "sqrt":
      return a * Math.sqrt(Math.max(0, b * x + c));
    case "reciprocal":
      return a / (b * x + c);
    case "abs":
      return a * Math.abs(b * x + c);
  }
}

/** 1-2-5 "nice" tick step for a range. */
function niceStep(range: number, target = 8): number {
  const raw = range / target;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 5 ? 5 : 10;
  return step * mag;
}

function fmtTick(v: number): string {
  return Number.isInteger(v) ? String(v) : v.toFixed(1).replace(/\.0$/, "");
}

function visible(step: number | undefined, current: number | undefined): boolean {
  return current === undefined || step === undefined || step <= current;
}

export type GraphDiagramProps = {
  diagram: GraphDiagram;
  step?: number;
  className?: string;
};

export default function GraphDiagramView({ diagram, step, className }: GraphDiagramProps) {
  const { width, height } = { width: diagram.width, height: diagram.height };
  const [xmin, xmax] = diagram.x;
  const [ymin, ymax] = diagram.y;
  const pad = { l: 44, r: 14, t: 14, b: 34 };
  const iw = width - pad.l - pad.r;
  const ih = height - pad.t - pad.b;
  const X = (x: number) => pad.l + ((x - xmin) / (xmax - xmin)) * iw;
  const Y = (y: number) => pad.t + ((ymax - y) / (ymax - ymin)) * ih;

  const xStep = niceStep(xmax - xmin);
  const yStep = niceStep(ymax - ymin);

  const series = useMemo(
    () =>
      diagram.series
        .map((s, i) => ({ s, i }))
        .filter(({ s }) => visible(s.step, step)),
    [diagram.series, step],
  );
  const points = diagram.points.filter((p) => visible(p.step, step));

  // Sample a function series into an SVG path, breaking on non-finite values.
  const fnPaths = useMemo(() => {
    const out: { d: string; color: string; label?: string; dashed?: boolean; i: number }[] = [];
    series.forEach(({ s, i }) => {
      if (s.kind !== "fn") return;
      const N = 240;
      let d = "";
      let pen = false;
      for (let k = 0; k <= N; k++) {
        const x = xmin + ((xmax - xmin) * k) / N;
        const y = evalFn(s.fn, x);
        if (!Number.isFinite(y) || y < ymin || y > ymax) {
          pen = false;
          continue;
        }
        const px = X(x);
        const py = Y(y);
        d += `${pen ? "L" : "M"}${px.toFixed(2)},${py.toFixed(2)}`;
        pen = true;
      }
      out.push({ d, color: s.color ?? SERIES_COLORS[i % SERIES_COLORS.length], label: s.label, dashed: s.dashed, i });
    });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [series, xmin, xmax, ymin, ymax]);

  const polylinePaths = series.flatMap(({ s, i }) => {
    if (s.kind !== "points") return [];
    const d = s.points.map((p, k) => `${k === 0 ? "M" : "L"}${X(p[0]).toFixed(2)},${Y(p[1]).toFixed(2)}`).join(" ");
    return [{ d, color: s.color ?? SERIES_COLORS[i % SERIES_COLORS.length], label: s.label, dashed: s.dashed }];
  });

  // Legend entries.
  const legend = [
    ...fnPaths.map((p) => ({ label: p.label, color: p.color })),
    ...polylinePaths.map((p) => ({ label: p.label, color: p.color })),
  ].filter((l) => l.label);

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className ?? "h-auto w-full"}
      role="img"
      aria-label={diagram.caption ?? "Graph"}
    >
      {/* grid */}
      {diagram.grid &&
        (() => {
          const els: ReactNode[] = [];
          for (let x = Math.ceil(xmin / xStep) * xStep; x <= xmax; x += xStep) {
            els.push(<line key={`gx${x}`} x1={X(x)} y1={pad.t} x2={X(x)} y2={height - pad.b} stroke={GRID} strokeWidth={1} />);
          }
          for (let y = Math.ceil(ymin / yStep) * yStep; y <= ymax; y += yStep) {
            els.push(<line key={`gy${y}`} x1={pad.l} y1={Y(y)} x2={width - pad.r} y2={Y(y)} stroke={GRID} strokeWidth={1} />);
          }
          return els;
        })()}

      {/* plot border */}
      <rect x={pad.l} y={pad.t} width={iw} height={ih} fill="none" stroke={AXIS} strokeWidth={1.25} />

      {/* axes through zero when in range */}
      {diagram.axes && (
        <g stroke={AXIS} strokeWidth={1.5}>
          {ymin <= 0 && ymax >= 0 && <line x1={pad.l} y1={Y(0)} x2={width - pad.r} y2={Y(0)} />}
          {xmin <= 0 && xmax >= 0 && <line x1={X(0)} y1={pad.t} x2={X(0)} y2={height - pad.b} />}
        </g>
      )}

      {/* tick labels */}
      {diagram.grid &&
        (() => {
          const els: ReactNode[] = [];
          for (let x = Math.ceil(xmin / xStep) * xStep; x <= xmax; x += xStep) {
            if (x === 0) continue;
            els.push(
              <text key={`tx${x}`} x={X(x)} y={height - pad.b + 16} textAnchor="middle" fontSize={11} fill={AXIS}>
                {fmtTick(x)}
              </text>,
            );
          }
          for (let y = Math.ceil(ymin / yStep) * yStep; y <= ymax; y += yStep) {
            if (y === 0) continue;
            els.push(
              <text key={`ty${y}`} x={pad.l - 6} y={Y(y) + 4} textAnchor="end" fontSize={11} fill={AXIS}>
                {fmtTick(y)}
              </text>,
            );
          }
          return els;
        })()}

      {/* asymptotes */}
      {diagram.asymptotes?.map((a, i) =>
        a.axis === "x" ? (
          <line key={`as${i}`} x1={pad.l} y1={Y(a.at)} x2={width - pad.r} y2={Y(a.at)} stroke={AXIS} strokeWidth={1.5} strokeDasharray="8 6" />
        ) : (
          <line key={`as${i}`} x1={X(a.at)} y1={pad.t} x2={X(a.at)} y2={height - pad.b} stroke={AXIS} strokeWidth={1.5} strokeDasharray="8 6" />
        ),
      )}

      {/* series */}
      {fnPaths.map((p) => (
        <path key={`fn${p.i}`} d={p.d} fill="none" stroke={p.color} strokeWidth={2.75} strokeDasharray={p.dashed ? "9 6" : undefined} strokeLinejoin="round" strokeLinecap="round" />
      ))}
      {polylinePaths.map((p, i) => (
        <path key={`pl${i}`} d={p.d} fill="none" stroke={p.color} strokeWidth={2.75} strokeDasharray={p.dashed ? "9 6" : undefined} strokeLinejoin="round" strokeLinecap="round" />
      ))}

      {/* labelled points */}
      {points.map((p, i) => {
        const [px, py] = [X(p.at[0]), Y(p.at[1])];
        const [ox, oy] = p.labelOffset ?? [0, -10];
        return (
          <g key={`pt${i}`}>
            <circle cx={px} cy={py} r={4.5} fill={SERIES_COLORS[0]} stroke="var(--background)" strokeWidth={1.5} />
            {p.label && (
              <text x={px + ox} y={py + oy} textAnchor="middle" fontSize={13} fontWeight={600} fill={INK} style={{ paintOrder: "stroke", stroke: "var(--background)", strokeWidth: 4, strokeLinejoin: "round" }}>
                {p.label}
              </text>
            )}
          </g>
        );
      })}

      {/* legend */}
      {legend.length > 0 && (
        <g fontSize={12}>
          {legend.slice(0, 4).map((l, i) => {
            const lx = width - pad.r - 16 - i * 110;
            const ly = pad.t + 8;
            return (
              <g key={i}>
                <line x1={lx} y1={ly} x2={lx + 22} y2={ly} stroke={l.color} strokeWidth={3} />
                <text x={lx + 28} y={ly + 4} fill={INK}>
                  {l.label}
                </text>
              </g>
            );
          })}
        </g>
      )}
    </svg>
  );
}
