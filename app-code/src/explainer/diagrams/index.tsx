/**
 * Diagram renderer dispatcher + shared figure chrome.
 *
 * `DiagramView` renders any `DiagramSpec` and, when the spec declares
 * `steps`, shows the current construction-step caption so learners can follow
 * progressive reveals.
 */
import MathText, { MathInline } from "@/components/math-text.tsx";
import type { DiagramSpec } from "../schema.ts";
import GeometryDiagramView from "./geometry.tsx";
import LabeledDiagramView from "./labeled.tsx";
import ProcessDiagramView from "./process.tsx";
import GraphDiagramView from "./graph.tsx";
import ImageDiagramView from "./image.tsx";
import TableDiagramView from "./table.tsx";

export { GeometryDiagramView, LabeledDiagramView, ProcessDiagramView, GraphDiagramView, ImageDiagramView, TableDiagramView };

export type DiagramViewProps = {
  diagram: DiagramSpec;
  /** Current reveal step (1-based). Undefined shows everything. */
  step?: number;
  /** Maximum step available (defaults to number of declared steps). */
  maxStep?: number;
  className?: string;
};

function stepInfo(diagram: DiagramSpec): { steps?: { title: string; detail?: string }[] } {
  return "steps" in diagram && Array.isArray(diagram.steps) ? { steps: diagram.steps } : {};
}

export default function DiagramView({ diagram, step, maxStep, className }: DiagramViewProps) {
  const { steps } = stepInfo(diagram);
  const total = steps?.length ?? maxStep ?? 0;
  const current = step ?? total;

  return (
    <figure className={className}>
      <div className="overflow-hidden rounded-xl border bg-white dark:bg-card">
        {diagram.kind === "geometry" && <GeometryDiagramView diagram={diagram} step={step} />}
        {diagram.kind === "labeled" && <LabeledDiagramView diagram={diagram} step={step} />}
        {diagram.kind === "process" && <ProcessDiagramView diagram={diagram} step={step} />}
        {diagram.kind === "graph" && <GraphDiagramView diagram={diagram} step={step} />}
        {diagram.kind === "image" && <ImageDiagramView diagram={diagram} step={step} />}
        {diagram.kind === "table" && <TableDiagramView diagram={diagram} step={step} />}
      </div>
      {(steps || diagram.caption) && (
        <figcaption className="space-y-1.5 pt-2">
          {steps && total > 0 && (
            <div className="flex flex-wrap items-center gap-1.5" aria-label="Construction steps">
              {steps.map((s, i) => {
                const n = i + 1;
                const active = n === current;
                const done = n < current;
                return (
                  <span
                    key={i}
                    title={s.detail}
                    className={
                      "rounded-full border px-2.5 py-0.5 text-[11px] font-medium " +
                      (active
                        ? "border-primary bg-primary/10 text-primary"
                        : done
                          ? "border-border bg-muted text-muted-foreground"
                          : "border-border text-muted-foreground/70")
                    }
                  >
                    <MathInline text={`${n}. ${s.title}`} />
                  </span>
                );
              })}
            </div>
          )}
          {steps?.[current - 1]?.detail && (
            <MathText className="text-sm text-muted-foreground" text={steps[current - 1]!.detail!} />
          )}
          {!steps?.length && diagram.caption && (
            <MathText className="text-sm text-muted-foreground" text={diagram.caption} />
          )}
        </figcaption>
      )}
    </figure>
  );
}
