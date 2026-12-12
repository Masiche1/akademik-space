# Akademik Explainer Engine — authoring guide for content agents

Every `Lesson` may carry an `explainer?: ExplainerSpec` — a guided, scene-based
visual explainer rendered by `ExplainerPlayer` (`src/explainer/`). The same spec
is the canonical asset: it can later drive narration audio, video rendering or
printable transcripts without regenerating content.

**Read first:** `src/content/types.ts` (lesson model), `src/explainer/schema.ts`
(the full spec), `src/explainer/validate.ts` (what tests enforce), and the worked
example `src/content/courses/cie-igcse-maths/unit-4/explainer-4-1.ts`.

## File layout convention

Keep explainers out of the lesson file. For a lesson `lesson-N-M.ts` in a unit
folder, create `explainer-N-M.ts` beside it:

```ts
// explainer-N-M.ts
import type { ExplainerSpec } from "../../../../explainer/schema.ts"; // adjust depth
export const lessonNMExplainer: ExplainerSpec = { ... };
```

Then in the lesson file:

```ts
import { lessonNMExplainer } from "./explainer-N-M.ts";
// ...inside the Lesson object:
explainer: lessonNMExplainer,
```

## Spec shape

```ts
{
  title?: string,
  sourceHash?: string,          // REQUIRED — see "Fingerprint" below
  scenes: SceneSpec[]           // min 2
}
```

### Scenes

Every scene has: `kind`, `narration` (required, speakable), optional `title`,
`caption`, `durationSec`, `id`.

| kind | Purpose | Payload |
|---|---|---|
| `intro` | Title card | `subtitle?`, `badges?: string[]` |
| `concept` | Teaching text + optional diagram/formulas/vocab | `body?`, `sections?`, `keyFormulas?`, `diagram?`, `vocab?` |
| `steps` | Worked example, progressive reveal | `problem`, `steps[{working?,reasoning?}]`, `finalAnswer?`, `commonErrors?`, `predict?`, `diagram?` |
| `diagram` | Figure walkthrough with step controls | `body?`, `diagram` |
| `check` | Knowledge check | `question{stem, choices?, correctChoiceId?, explanation}` |
| `summary` | Recap | `points[]`, `keyFormulas?` |
| `vocab` | Terminology cards | `terms[{term,definition}]` |

Recommended structure: `intro → concept(s) → diagram(s)/steps → check → summary → vocab?`.
Adapt to the lesson — a simple lesson may need only 4–5 scenes; a complex one 8–10.
Do not pad.

### Narration rules (spoken aloud by TTS)

- Write plain spoken English. **No LaTeX** — say "x squared", "one hundred and
  eighty degrees", "n minus two".
- The on-screen `caption`/`body`/`working`/`explanation` fields DO support
  `$...$` / `$$...$$` math and `**bold**` — use them for notation.
- `narration` should paraphrase, not read the on-screen text verbatim.
- `durationSec` is optional; the player estimates from word count (~2.4 wps).
  Set it only when the estimate is clearly wrong (e.g. scenes with long silences).

### Text formatting (same as lessons)

- Inline math `$...$`, display `$$...$$`, bold `**x**`, paragraphs `\n\n`,
  lists lines starting `- `.
- **Every LaTeX backslash is doubled** in TS source: `$x^2$`, `$\\frac{a}{b}$`,
  `$180^\\circ$`. Single backslashes break rendering.
- `steps[].working` uses MathText format (wrap math in `$...$`).

## Diagram engine

`diagram` payloads are a discriminated union on `kind`:
`geometry | labeled | process | graph`. All support progressive reveal:
give elements/stages/series a `step: n` and declare `steps: [{title, detail?}]`
so the player shows step captions and reveal controls.

### `geometry` — shapes & constructions

Math-space coords, **y points UP**. Set `view: {x:[min,max], y:[min,max]}`
(default ±10). Optional `grid`, `axes`.

Elements (`t`):

| element | fields | renders |
|---|---|---|
| `point` | `at`, `label?`, `labelOffset?` | dot + label |
| `segment` | `from`, `to`, `dashed?`, `arrow?` (vector), `label?` | straight segment |
| `ray` | `from`, `through` | ray clipped to view |
| `line` | `through: [p1,p2]` | infinite line clipped to view |
| `circle` | `center`, `r` | circle (r in math units) |
| `polygon` | `points[]`, `fill?`, `label?`, `labelAt?` | filled polygon |
| `angle` | `at` (vertex), `from`, `to` (points on the rays), `radius?`, `label?` | arc + label |
| `rightAngle` | `at`, `from`, `to`, `size?` | right-angle square |
| `ticks` | `on:[a,b]`, `count:1-3` | congruency ticks |
| `parallels` | `on:[a,b]`, `arrows?:1-3` | parallel-line arrow marks |
| `label` | `at`, `text`, `offset?`, `anchor?` | free text |
| `region` | `points[]`, `fill?`, `label?` | shaded region |
| `curve` | `points[]`, `smooth?`, `dashed?`, `arrow?`, `label?` | polyline/smooth locus |

**Construction recipes**

- *Perpendicular bisector of AB*: points A,B; `segment` AB; `circle` centre A
  through B radius; `circle` centre B through A; `point` at intersections;
  `segment`/`line` through intersections; `rightAngle` marker at midpoint on AB.
- *Angle bisector*: `angle` marker; rays from vertex through points on each arm;
  `ticks` count 1 on both new segments; intersection point.
- *Parallel line through P*: `parallels` marks; transversal; copy angle with
  `angle` + `ticks`; line through P.
- *Triangle exterior angle*: `polygon` triangle; `ray` extending one side past a
  vertex; `angle` for exterior; `angle` small for the two interior opposites.
- *Polygon triangulation*: `polygon` n-gon; `segment` diagonals from one vertex;
  `label` "(n − 2) triangles".

Tips: keep `view` tight around the figure; use `labelOffset` to keep labels off
lines; `angle.from`/`angle.to` are **points on the two rays**, not directions —
any point on each ray works.

### `labeled` — near-real labelled figures (biology, chemistry, physics, geography)

Pixel space, **y DOWN**, `view:{width,height}` (e.g. 800×500). Compose `shapes`
from primitives: `rect`, `circle`, `ellipse`, `path` (SVG `d`), `line` — each
with `fill`, `stroke`, `strokeWidth`, `opacity`, and `rect`/`ellipse` also
`rx`/`rotate`.

- `fill` accepts CSS colours, `"none"`, or built-in gradients:
  `url(#g-blue|green|amber|rose|violet|slate|cyan|lime|peach|teal)`,
  plus special `url(#g-membrane)`, `url(#g-nucleus)`, `url(#g-organ)`.
- `labels: [{text, at:[x,y], target?:[x,y], anchor?}]` draw leader lines from the
  label to `target` (defaults to `at`) with a dot on the target.
- Layer order = array order; draw background → organelles → membranes → labels.
- For "near-real" quality: use gradients for volume, overlap shapes for depth,
  add small `ellipse` highlights (white, low opacity) for shine, and keep
  labels outside the figure edge with leader lines.

### `process` — flows and cycles

`{layout:"row"|"column"|"cycle", loop?, stages:[{title, detail?, icon?}]}`.
Icons: see `PROCESS_ICONS` in `schema.ts` (atom, dna, flask, microscope, leaf,
droplets, zap, cpu, code, network, brain, calculator, ruler, compass, triangle,
git-branch, repeat, globe, map, database, clock, …). Numbered badges are added
automatically; `loop:true` shows a repeat indicator.

### `graph` — functions and charts

Math-space `x:[min,max]`, `y:[min,max]`. `grid`/`axes` default true.

- Series `kind:"fn"` with `fn:{name,a,b,c}` — names: `linear`, `quadratic`,
  `cubic`, `sin`, `cos`, `tan`, `exp`, `log`, `sqrt`, `reciprocal`, `abs`.
  Example: `{name:"quadratic", a:1, b:0, c:-4}` → x²−4.
- Series `kind:"points"` — polyline through explicit `[x,y]` points.
- `points:[{at,label?,labelOffset?}]` — marked points.
- `asymptotes:[{axis:"x"|"y", at:number}]` — dashed guides.
- Series/points support `color` (CSS color; defaults cycle through chart palette),
  `label` (legend), `dashed`, `step`.

## Check scenes

Embed a snapshot of a real lesson question: `stem` (MathText), optional MCQ
`choices` + `correctChoiceId`, and `explanation` (the worked answer — reuse the
markscheme's `finalAnswer`/reasoning, rewritten for students). If `choices` is
present, `correctChoiceId` is required (tests enforce this).

## `predict` interactions (steps scenes)

`predict:{prompt, answer, hint?}` adds a try-it-yourself reveal at the end of a
worked example. Use for one quick check per explainer at most.

## Fingerprint & freshness (IMPORTANT)

`sourceHash` is the lesson's content fingerprint. The test suite fails if it is
missing/mismatched, so **every lesson edit requires regenerating the explainer**.

Compute it with Node (type stripping, no build needed):

```bash
cd app-code
cat > hash.tmp.ts <<'EOF'
import { lessonFingerprint } from "./src/explainer/fingerprint.ts";
import { lessonXX } from "./src/content/courses/<course>/<unit>/lesson-X-Y.ts";
console.log(lessonFingerprint(lessonXX));
EOF
node hash.tmp.ts   # prints e.g. FINGERPRINT 3856ac40
rm hash.tmp.ts
```

Put the printed value in `sourceHash`. The fingerprint excludes the `explainer`
field itself, so adding/editing the explainer does not change it.

## Workflow for agents

1. Read the lesson file fully — goal, vocabulary, every concept's sections,
   keyFormulas, workedExample, and skim questions/markschemes for checks and
   commonErrors.
2. Choose scenes: cover ALL concepts in the lesson (multi-concept lessons need
   scenes per concept), hit the learning goal, use the worked example(s).
3. Author `explainer-N-M.ts`, wire `explainer:` into the lesson, compute and set
   `sourceHash`.
4. Validate: `pnpm vitest run src/explainer/explainer.test.ts` (schema + freshness),
   `pnpm test` (all content), `pnpm lint`, `pnpm build`.
5. Self-review: every number/formula in the explainer must match the lesson;
   diagrams must be geometrically correct (check angle positions, labels).

## Quality bar

- Narration sounds like a warm, precise teacher — no filler, no reading slides aloud.
- Every formula/angle/number verified against the lesson content.
- Diagrams must be geometrically accurate: angle arcs between the correct rays,
  parallel marks on the right lines, labels placed unambiguously.
- `check` explanations teach the reasoning, not just the answer.
- No emojis. British/international English consistent with the lesson.
