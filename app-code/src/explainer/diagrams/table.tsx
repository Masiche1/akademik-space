/**
 * Table diagram renderer.
 *
 * Renders a `TableDiagram` spec: one or more panels of columns × rows,
 * side by side (wrapping on narrow screens). Cell and header text goes
 * through `MathInline` so `$...$` LaTeX works inside cells.
 */
import MathInline from "@/components/math-text.tsx";
import type { TableDiagram } from "../schema.ts";

export default function TableDiagramView({
  diagram,
  step,
}: {
  diagram: TableDiagram;
  step?: number;
}) {
  void step;
  return (
    <div className="flex flex-wrap items-start justify-center gap-4 bg-white p-4 dark:bg-card">
      {diagram.panels.map((panel, pi) => (
        <div key={pi} className="min-w-0 flex-1" style={{ flexBasis: diagram.panels.length > 1 ? "22rem" : "100%" }}>
          {panel.title && (
            <div className="mb-1.5 text-center text-sm font-semibold text-foreground">
              <MathInline text={panel.title} />
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-sm">
              <thead>
                <tr>
                  {panel.columns.map((col, ci) => (
                    <th
                      key={ci}
                      className="border border-border bg-muted/60 px-2.5 py-1.5 text-center font-semibold text-foreground"
                    >
                      <MathInline text={col} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {panel.rows.map((row, ri) => {
                  const strong = panel.strongRows?.includes(ri) ?? false;
                  return (
                    <tr key={ri} className={strong ? "font-bold" : undefined}>
                      {panel.columns.map((_, ci) => (
                        <td
                          key={ci}
                          className={
                            "border border-border px-2.5 py-1.5 " +
                            (ci === 0 ? "text-left" : "text-center") +
                            (strong ? " bg-muted/40" : "")
                          }
                        >
                          <MathInline text={row[ci] ?? ""} />
                        </td>
                      ))}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </div>
  );
}
