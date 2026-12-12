/**
 * Image-figure renderer — real image assets with pinned hotspot labels.
 *
 * Used for the hybrid approach: hand-drawn SVG `labeled` diagrams for precise
 * synced illustrations, and real figures (anatomy, photos, CC-licensed art)
 * for topics where realistic artwork matters. Hotspot positions are fractions
 * of the rendered image box, so they stay aligned at any display size.
 *
 * Progressive reveal works like the other diagram kinds: a hotspot's `step`
 * gates it, and the spec's `steps` array drives the shared caption chrome.
 */
import type { ImageDiagram, ImageHotspot } from "../schema.ts";
import { MathInline } from "@/components/math-text.tsx";

const LEADER = "var(--muted-foreground)";
const DEFAULT_OFFSET: [number, number] = [0, -0.08];

function visible(step: number | undefined, current: number | undefined): boolean {
  return current === undefined || step === undefined || step <= current;
}

/** Label chip centre, in image fractions. */
function labelPos(h: ImageHotspot): [number, number] {
  if (h.labelAt) return h.labelAt;
  const [ox, oy] = h.offset ?? DEFAULT_OFFSET;
  return [h.at[0] + ox, h.at[1] + oy];
}

export type ImageDiagramProps = {
  diagram: ImageDiagram;
  step?: number;
  className?: string;
};

export default function ImageDiagramView({ diagram, step }: ImageDiagramProps) {
  const shown = diagram.hotspots.filter((h) => visible(h.step, step));
  const boxStyle = diagram.view
    ? { aspectRatio: `${diagram.view.width} / ${diagram.view.height}` }
    : undefined;

  return (
    <div className="relative" style={boxStyle}>
      <img
        src={diagram.src}
        alt={diagram.alt}
        draggable={false}
        className={
          diagram.view
            ? "absolute inset-0 h-full w-full object-contain"
            : "block h-auto w-full"
        }
      />
      {shown.length > 0 && (
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          {shown.map((h, i) => {
            const [tx, ty] = h.at;
            const [lx, ly] = labelPos(h);
            // Leader line: horizontal stub from the label, then to the point.
            const midX = lx + (tx - lx) * 0.45;
            return (
              <polyline
                key={`leader-${i}`}
                points={`${lx * 100},${ly * 100} ${midX * 100},${ly * 100} ${tx * 100},${ty * 100}`}
                fill="none"
                stroke={LEADER}
                strokeWidth={1.5}
                vectorEffect="non-scaling-stroke"
                opacity={0.85}
              />
            );
          })}
        </svg>
      )}
      {shown.map((h, i) => {
        const [tx, ty] = h.at;
        const [lx, ly] = labelPos(h);
        return (
          <div key={`hotspot-${i}`} className="contents">
            <span
              className="absolute z-10 size-2 -translate-x-1/2 -translate-y-1/2 rounded-full"
              style={{ left: `${tx * 100}%`, top: `${ty * 100}%`, background: LEADER }}
            />
            <span
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-md border bg-background/90 px-1.5 py-0.5 text-[11px] font-semibold shadow-sm"
              style={{ left: `${lx * 100}%`, top: `${ly * 100}%` }}
            >
              <MathInline text={h.text} />
            </span>
          </div>
        );
      })}
    </div>
  );
}
