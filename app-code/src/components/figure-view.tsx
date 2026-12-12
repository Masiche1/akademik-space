import { useMemo } from "react";
import { diagramSpec, type DiagramSpecInput } from "@/explainer/schema.ts";
import DiagramView from "@/explainer/diagrams/index.tsx";

/**
 * Renders a content-level `figure` (question, lesson section, worked example).
 * The stored spec is author-facing (`DiagramSpecInput`); it is parsed through
 * the canonical zod schema here so defaults are applied. Invalid figures are
 * reported by `validateUnit` — at render time they degrade to nothing rather
 * than breaking the page.
 */
export default function FigureView({
  figure,
  className,
}: {
  figure: DiagramSpecInput;
  className?: string;
}) {
  const parsed = useMemo(() => diagramSpec.safeParse(figure), [figure]);
  if (!parsed.success) {
    if (import.meta.env.DEV) {
      console.warn("Invalid figure spec:", parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; "));
    }
    return null;
  }
  return <DiagramView diagram={parsed.data} className={className} />;
}
