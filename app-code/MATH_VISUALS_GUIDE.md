# Maths Visual Assets — Authoring Guide

Goal: every maths course lesson should use the platform's diagram system
(`figure` fields) and include **new asset-based questions** whose stems require
reading a diagram/graph/table.

Reference implementation (the finished course):
`src/content/courses/cie-igcse-maths/` — see `unit-4/lesson-4-1.ts` for the
question/markscheme pattern and `figures.ts` + `unit-4/figures.ts` for factories.

## The `figure` field

`figure?: DiagramSpecInput` exists on:

- `LessonSection` (concept lesson sections) — `src/content/types.ts`
- `WorkedExample`
- `Question` and `QuestionPart`

Diagram kinds (schema: `src/explainer/schema.ts`):

- `geometry` — math-space coords, **y grows UP**. Elements: `point`,
  `segment`, `ray`, `line`, `circle`, `polygon`, `angle`, `rightAngle`,
  `ticks`, `parallels`, `label`, `region`, `curve`. Set `view:{x:[..],y:[..]}`,
  `grid`/`axes` booleans. Best for shapes, constructions, coordinate work.
- `graph` — `{ kind:"graph", x:[lo,hi], y:[lo,hi], series:[...], points:[...] }`.
  Series: `{kind:"fn", fn:{name:"linear"|"quadratic"|"cubic"|"sin"|"cos"|"tan"|"exp"|"log"|"sqrt"|"reciprocal"|"abs", a,b,c}, label}` or `{kind:"points", points:[[x,y],...]}`.
  Use for function graphs, kinematics, normal curves.
- `table` — `{ kind:"table", panels:[{title?, columns:[...], rows:[[...]], strongRows?}] }`.
  Cells support `$...$` math via MathInline. Use for distributions, tables of
  values, comparisons.
- `process` — stages with icons (flow/cycle diagrams).
- `labeled` — stylised SVG illustration (view {width,height}, shapes+labels).
  Useful for real-world scenes (maps, apparatus). Prefer `geometry`/`graph`/`table`
  for pure maths unless a picture genuinely helps.
- `image` — raster asset under `public/explainer-assets/`; avoid unless needed.

## Reuse the factories

From a lesson file at `courses/<course>/unit-N/lesson-N-M.ts`:

```ts
import {
  graphFigure, coordFigure, coordPoint, coordSegment, coordLine, coordCircle,
  shapeFigure, rectangleFigure, triangleFigure, parallelogramFigure,
  trapeziumFigure, circleAreaFigure, compoundFigure, sectorFigure,
  rightTriangleFigure, triangleRuleFigure, bearingFigure, transformFigure,
  vennFigure, probTree, acctTable, compareTables, processFigure,
  parallelTransversal, straightLineAngles, intersectingLines, triangleFigure as geoTriangle,
  quadrilateralFigure, regularPolygonFigure, trianglePair, similarTrianglePair,
  rectPairFigure, medianAltitudeFigure, circleFigure, twoTangentsFigure,
  solidFigure, solidPairFigure,
} from "../../cie-igcse-maths/figures.ts";
```

NOTE: `triangleFigure` exists in BOTH `figures.ts` (right triangle, base b
height h) and `unit-4/figures.ts` (re-exported, different signature) — the
re-export in `cie-igcse-maths/figures.ts` wins, so check the signature before
use. When in doubt, write the raw `figure: { kind:"geometry", ... }` literal —
it always works. Naming collisions: alias on import if needed.

`coordFigure`/`shapeFigure`/`graphFigure` all take plain options and return
`DiagramSpecInput`.

## What to add, per lesson file

For EACH `concept` in EVERY `lesson-*.ts` of the assigned courses:

1. **Lesson sections**: add a `figure` to at least the sections where a visual
   genuinely helps (graphs for functions, geometry for shapes/angles,
   tables for data). Don't force one onto pure-algebra sections — a
   `graph`/`table`/number-line is fine where it aids understanding.
2. **Worked example**: add `figure` where the example has a visual component.
3. **Questions**: ensure the concept's `questions` include **1–2 NEW
   asset-based questions** (in addition to existing ones) whose stem REQUIRES
   the figure — e.g. "The graph shows … find …", "In the diagram, angle θ …".
   Give each a unique id `...-qN` continuing the existing numbering, a correct
   `markscheme` (principles + steps + finalAnswer + commonErrors where useful),
   and a response type matching the answer (`mcq`, `numeric`, or `open`).
   Figures must be mathematically CONSISTENT with the stem and answer.

### Hard rules

- **Correctness**: labels on diagrams must match values/names used in the
  stem; computed answers must be right. Slope/coordinates/angles must be
  consistent.
- **Maths formatting**: `$...$` inline, `$$...$$` display; LaTeX in labels.
- **IDs**: unique across the course; follow the existing `courseid-uN-...-qN` pattern.
- **No fabricated facts**: figures must be derivable from the stem.
- Keep code style: TypeScript, no comments unless needed, match existing file
  formatting (prettier: 2-space, double quotes, semicolons).
- Do NOT touch files outside your assigned course directories.
- Do NOT modify `types.ts`, `schema.ts`, catalog files, or other courses.

## Verify before finishing

From `app-code/`:

```
npx tsc --noEmit -p tsconfig.app.json
```

must pass (pre-existing errors elsewhere are not yours — check your files'
errors specifically). Optionally `npx prettier --write` on the files you edited.
