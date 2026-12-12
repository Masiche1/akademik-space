/**
 * Akademik Explainer Engine — canonical content schema.
 *
 * An `ExplainerSpec` is the single source of truth for a lesson explainer.
 * The interactive player renders it directly; the same spec can later drive
 * video rendering, audio narration pipelines or printable transcripts without
 * regenerating the educational content.
 *
 * All text fields follow the platform math convention: $...$ inline math and
 * $$...$$ display math rendered by MathText/KaTeX. `narration` must be
 * speakable plain English — write mathematics as words ("x squared"), never
 * as LaTeX, because it is read aloud by speech synthesis.
 */
import { z } from "zod";

// ---------------------------------------------------------------------------
// Shared primitives
// ---------------------------------------------------------------------------

/** 2-D point/coordinate. In geometry specs, y points UP (math convention). */
export const vec2 = z.tuple([z.number(), z.number()]);
export type Vec2 = z.infer<typeof vec2>;

/** Progressive-reveal step number. Elements with a smaller `step` appear earlier. */
const stepField = { step: z.number().int().positive().optional() };

/** Caption for a construction/reveal step, indexed from 1. */
export const diagramStep = z.object({
  title: z.string(),
  detail: z.string().optional(),
});
export type DiagramStep = z.infer<typeof diagramStep>;

// ---------------------------------------------------------------------------
// Diagram spec — geometry & constructions
// ---------------------------------------------------------------------------
//
// Coordinates are in "math space": x right, y up. The renderer maps them into
// the SVG view. All lengths (segment endpoints, radii) use the same units.
// Set `view.x`/`view.y` to the visible range; defaults are -10..10 both axes.

const geometryElement = z.discriminatedUnion("t", [
  z.object({
    t: z.literal("point"),
    at: vec2,
    label: z.string().optional(),
    labelOffset: vec2.optional(),
    ...stepField,
  }),
  z.object({
    t: z.literal("segment"),
    from: vec2,
    to: vec2,
    dashed: z.boolean().optional(),
    /** Draw an arrowhead at `to` — use for vectors. */
    arrow: z.boolean().optional(),
    label: z.string().optional(),
    labelOffset: vec2.optional(),
    ...stepField,
  }),
  z.object({
    /** Infinite ray starting at `from` passing through `through`. */
    t: z.literal("ray"),
    from: vec2,
    through: vec2,
    dashed: z.boolean().optional(),
    ...stepField,
  }),
  z.object({
    /** Infinite straight line through two points. */
    t: z.literal("line"),
    through: z.tuple([vec2, vec2]),
    dashed: z.boolean().optional(),
    ...stepField,
  }),
  z.object({
    t: z.literal("circle"),
    center: vec2,
    r: z.number().positive(),
    dashed: z.boolean().optional(),
    label: z.string().optional(),
    ...stepField,
  }),
  z.object({
    /** Filled (optionally stroked) polygon. First vertex is not repeated. */
    t: z.literal("polygon"),
    points: z.array(vec2).min(3),
    fill: z.string().optional(),
    dashed: z.boolean().optional(),
    label: z.string().optional(),
    labelAt: vec2.optional(),
    ...stepField,
  }),
  z.object({
    /**
     * Angle marker: arc centred at `at` between the rays `at -> from` and
     * `at -> to`. `label` renders inside/near the arc.
     */
    t: z.literal("angle"),
    at: vec2,
    from: vec2,
    to: vec2,
    radius: z.number().positive().optional(),
    label: z.string().optional(),
    ...stepField,
  }),
  z.object({
    /** Small square marker denoting a right angle at `at`. */
    t: z.literal("rightAngle"),
    at: vec2,
    from: vec2,
    to: vec2,
    size: z.number().positive().optional(),
    ...stepField,
  }),
  z.object({
    /** Equal-length tick marks across a segment (congruent sides). */
    t: z.literal("ticks"),
    on: z.tuple([vec2, vec2]),
    count: z.union([z.literal(1), z.literal(2), z.literal(3)]),
    ...stepField,
  }),
  z.object({
    /** Arrow marks along a segment — denotes parallel lines. */
    t: z.literal("parallels"),
    on: z.tuple([vec2, vec2]),
    arrows: z.union([z.literal(1), z.literal(2), z.literal(3)]).optional(),
    ...stepField,
  }),
  z.object({
    /** Free-standing text label at a math-space position. */
    t: z.literal("label"),
    at: vec2,
    text: z.string(),
    offset: vec2.optional(),
    anchor: z.enum(["start", "middle", "end"]).optional(),
    ...stepField,
  }),
  z.object({
    /** Shaded region (e.g. sector, segment of a circle, enclosure). */
    t: z.literal("region"),
    points: z.array(vec2).min(3),
    fill: z.string().optional(),
    label: z.string().optional(),
    labelAt: vec2.optional(),
    ...stepField,
  }),
  z.object({
    /** Smooth/straight polyline — loci, vectors paths, function sketches. */
    t: z.literal("curve"),
    points: z.array(vec2).min(2),
    smooth: z.boolean().optional(),
    dashed: z.boolean().optional(),
    arrow: z.boolean().optional(),
    label: z.string().optional(),
    ...stepField,
  }),
]);
export type GeometryElement = z.infer<typeof geometryElement>;

export const geometryDiagram = z.object({
  kind: z.literal("geometry"),
  /** Visible math-space window. Y grows upward. */
  view: z
    .object({
      x: z.tuple([z.number(), z.number()]),
      y: z.tuple([z.number(), z.number()]),
    })
    .optional(),
  /** Draw a coordinate grid. */
  grid: z.boolean().optional(),
  /** Draw x/y axes through the origin. */
  axes: z.boolean().optional(),
  elements: z.array(geometryElement).min(1),
  /** Human-readable names for each reveal step (index = step number - 1). */
  steps: z.array(diagramStep).optional(),
  caption: z.string().optional(),
});
export type GeometryDiagram = z.infer<typeof geometryDiagram>;

// ---------------------------------------------------------------------------
// Diagram spec — labelled illustration ("near-real" SVG figures)
// ---------------------------------------------------------------------------
//
// For biology, chemistry, physics and geography figures: a stylised SVG
// illustration built from primitives plus leader-line labels. Agents compose
// figures from `shapes`; `labels` attach names to parts. `fill` accepts any
// CSS colour, "none", or one of the built-in gradients: url(#g-blue),
// url(#g-green), url(#g-amber), url(#g-rose), url(#g-violet), url(#g-slate),
// url(#g-cyan), url(#g-lime).

const artShape = z.discriminatedUnion("t", [
  z.object({
    t: z.literal("rect"),
    x: z.number(),
    y: z.number(),
    w: z.number().positive(),
    h: z.number().positive(),
    rx: z.number().nonnegative().optional(),
    fill: z.string().optional(),
    stroke: z.string().optional(),
    strokeWidth: z.number().positive().optional(),
    opacity: z.number().min(0).max(1).optional(),
    rotate: z.number().optional(),
    ...stepField,
  }),
  z.object({
    t: z.literal("circle"),
    cx: z.number(),
    cy: z.number(),
    r: z.number().positive(),
    fill: z.string().optional(),
    stroke: z.string().optional(),
    strokeWidth: z.number().positive().optional(),
    opacity: z.number().min(0).max(1).optional(),
    ...stepField,
  }),
  z.object({
    t: z.literal("ellipse"),
    cx: z.number(),
    cy: z.number(),
    rx: z.number().positive(),
    ry: z.number().positive(),
    fill: z.string().optional(),
    stroke: z.string().optional(),
    strokeWidth: z.number().positive().optional(),
    opacity: z.number().min(0).max(1).optional(),
    rotate: z.number().optional(),
    ...stepField,
  }),
  z.object({
    t: z.literal("path"),
    /** SVG path data, e.g. "M0 0 C ...". */
    d: z.string(),
    fill: z.string().optional(),
    stroke: z.string().optional(),
    strokeWidth: z.number().positive().optional(),
    opacity: z.number().min(0).max(1).optional(),
    ...stepField,
  }),
  z.object({
    t: z.literal("line"),
    x1: z.number(),
    y1: z.number(),
    x2: z.number(),
    y2: z.number(),
    stroke: z.string().optional(),
    strokeWidth: z.number().positive().optional(),
    dashed: z.boolean().optional(),
    ...stepField,
  }),
]);
export type ArtShape = z.infer<typeof artShape>;

export const figureLabel = z.object({
  text: z.string(),
  /** Label anchor point in figure coordinates. */
  at: vec2,
  /** Point on the figure the leader line touches. Defaults to `at`. */
  target: vec2.optional(),
  anchor: z.enum(["start", "middle", "end"]).optional(),
  ...stepField,
});
export type FigureLabel = z.infer<typeof figureLabel>;

export const labeledDiagram = z.object({
  kind: z.literal("labeled"),
  /** Viewport size in px (aspect preserved). */
  view: z.object({ width: z.number().positive(), height: z.number().positive() }),
  /**
   * Optional clip/path helpers are not supported — keep shapes inside
   * 0..width / 0..height.
   */
  shapes: z.array(artShape).min(1),
  labels: z.array(figureLabel).default([]),
  steps: z.array(diagramStep).optional(),
  caption: z.string().optional(),
});
export type LabeledDiagram = z.infer<typeof labeledDiagram>;

// ---------------------------------------------------------------------------
// Diagram spec — process / flow
// ---------------------------------------------------------------------------

/** Curated icon set for process stages (Lucide names). */
export const PROCESS_ICONS = [
  "atom",
  "dna",
  "flask",
  "flask-conical",
  "microscope",
  "leaf",
  "droplets",
  "zap",
  "battery",
  "magnet",
  "thermometer",
  "cpu",
  "code",
  "network",
  "brain",
  "book-open",
  "calculator",
  "ruler",
  "compass",
  "triangle",
  "circle-dot",
  "git-branch",
  "repeat",
  "arrow-right",
  "check-circle",
  "x-circle",
  "clock",
  "globe",
  "map",
  "database",
] as const;

export const processStage = z.object({
  title: z.string(),
  detail: z.string().optional(),
  icon: z.enum(PROCESS_ICONS).optional(),
  ...stepField,
});
export type ProcessStage = z.infer<typeof processStage>;

export const processDiagram = z.object({
  kind: z.literal("process"),
  layout: z.enum(["row", "column", "cycle"]).default("row"),
  stages: z.array(processStage).min(2),
  /** Show a return arrow from last stage back to first (loops/cycles). */
  loop: z.boolean().optional(),
  steps: z.array(diagramStep).optional(),
  caption: z.string().optional(),
});
export type ProcessDiagram = z.infer<typeof processDiagram>;

// ---------------------------------------------------------------------------
// Diagram spec — graph / chart
// ---------------------------------------------------------------------------

export const graphFn = z.object({
  name: z.enum([
    "linear",
    "quadratic",
    "cubic",
    "sin",
    "cos",
    "tan",
    "exp",
    "log",
    "sqrt",
    "reciprocal",
    "abs",
  ]),
  a: z.number().default(1),
  b: z.number().default(0),
  c: z.number().default(0),
});
export type GraphFn = z.infer<typeof graphFn>;

export const graphSeries = z.discriminatedUnion("kind", [
  z.object({
    kind: z.literal("fn"),
    fn: graphFn,
    color: z.string().optional(),
    label: z.string().optional(),
    dashed: z.boolean().optional(),
    ...stepField,
  }),
  z.object({
    kind: z.literal("points"),
    /** Polyline through these math-space points. */
    points: z.array(vec2).min(2),
    color: z.string().optional(),
    label: z.string().optional(),
    dashed: z.boolean().optional(),
    ...stepField,
  }),
]);
export type GraphSeries = z.infer<typeof graphSeries>;

export const graphDiagram = z.object({
  kind: z.literal("graph"),
  x: z.tuple([z.number(), z.number()]),
  y: z.tuple([z.number(), z.number()]),
  grid: z.boolean().default(true),
  axes: z.boolean().default(true),
  series: z.array(graphSeries).min(1),
  points: z
    .array(
      z.object({
        at: vec2,
        label: z.string().optional(),
        labelOffset: vec2.optional(),
        ...stepField,
      }),
    )
    .default([]),
  asymptotes: z
    .array(z.object({ axis: z.enum(["x", "y"]), at: z.number() }))
    .optional(),
  width: z.number().positive().default(640),
  height: z.number().positive().default(420),
  steps: z.array(diagramStep).optional(),
  caption: z.string().optional(),
});
export type GraphDiagram = z.infer<typeof graphDiagram>;

// ---------------------------------------------------------------------------
// Diagram spec — image / figure asset
// ---------------------------------------------------------------------------

/**
 * A label pinned to a point on an image asset. All positions are fractions
 * (0..1) of the image's rendered box, so hotspots stay aligned at any size.
 */
export const imageHotspot = z.object({
  text: z.string(),
  /** Point on the image the label refers to, [x, y] fractions of image size. */
  at: z.tuple([z.number().min(0).max(1), z.number().min(0).max(1)]),
  /** Label centre position, [x, y] fractions. Defaults to `at` + `offset`. */
  labelAt: z
    .tuple([z.number().min(0).max(1), z.number().min(0).max(1)])
    .optional(),
  /**
   * Offset from `at` used when `labelAt` is omitted, in image fractions.
   * Default [0, -0.08] places the label just above the point.
   */
  offset: vec2.optional(),
  /** Reveal step (see `stepField`). */
  ...stepField,
});
export type ImageHotspot = z.infer<typeof imageHotspot>;

export const imageDiagram = z.object({
  kind: z.literal("image"),
  /**
   * Image asset URL. Prefer files under `public/explainer-assets/` referenced
   * as "/explainer-assets/<topic>/<name>.<ext>"; absolute https URLs work too.
   */
  src: z.string().min(1),
  /**
   * Intrinsic pixel size of the asset. Used to reserve the correct aspect
   * ratio before the image loads — keep it accurate or hotspots will drift.
   * Omit to let the image define its own box.
   */
  view: z
    .object({ width: z.number().positive(), height: z.number().positive() })
    .optional(),
  /** Accessible description of the image (required — it carries the meaning). */
  alt: z.string().min(1),
  hotspots: z.array(imageHotspot).default([]),
  steps: z.array(diagramStep).optional(),
  caption: z.string().optional(),
});
export type ImageDiagram = z.infer<typeof imageDiagram>;

// ---------------------------------------------------------------------------
// Table diagram — ledgers, journals, T-accounts, reconciliations, data tables
// ---------------------------------------------------------------------------

export const tablePanel = z.object({
  /** Optional heading above the panel (e.g. "Cash book", "Bank statement"). */
  title: z.string().optional(),
  /** Column header labels; rendered through MathInline ($...$ supported). */
  columns: z.array(z.string()).min(1),
  /**
   * Body rows. Each cell is plain text or $...$ math via MathInline.
   * An empty string renders a blank cell. Rows may be shorter than
   * `columns` — missing cells render blank.
   */
  rows: z.array(z.array(z.string())),
  /** 0-based row indices rendered bold (e.g. totals rows). */
  strongRows: z.array(z.number().int().nonnegative()).optional(),
});
export type TablePanel = z.infer<typeof tablePanel>;

export const tableDiagram = z.object({
  kind: z.literal("table"),
  /**
   * One or more panels rendered side by side (wrapping on narrow screens).
   * Use a single panel for journals/T-accounts; two panels for
   * reconciliations or before/after comparisons.
   */
  panels: z.array(tablePanel).min(1),
  steps: z.array(diagramStep).optional(),
  caption: z.string().optional(),
});
export type TableDiagram = z.infer<typeof tableDiagram>;

// ---------------------------------------------------------------------------
// Diagram union + scene payloads
// ---------------------------------------------------------------------------

export const diagramSpec = z.discriminatedUnion("kind", [
  geometryDiagram,
  labeledDiagram,
  processDiagram,
  graphDiagram,
  imageDiagram,
  tableDiagram,
]);
export type DiagramSpec = z.infer<typeof diagramSpec>;

// ---------------------------------------------------------------------------
// Beats — narration-synced playback units (spec v2)
// ---------------------------------------------------------------------------
//
// A scene is a visual stage; its `beats` are the timed narration units played
// over it. Cue fields on a beat progressively reveal content in sync with the
// spoken narration — diagram construction steps, worked-example steps, the
// final answer, and list items (summary points / vocab terms / sections).

export const beatSpec = z.object({
  /**
   * Narration read aloud — plain speakable English, the playback clock.
   * Write math as words; no LaTeX. May use **bold** and simple punctuation.
   */
  narration: z.string().min(1),
  /**
   * On-screen caption for this beat (MathText format). When omitted the
   * previous beat's caption in the same scene stays on screen.
   */
  caption: z.string().optional(),
  /** Reveal diagram construction steps up to this number (1-based). */
  diagramStep: z.number().int().positive().optional(),
  /** Reveal worked-example steps up to this number (`steps` scenes only). */
  workingStep: z.number().int().positive().optional(),
  /** Reveal the worked example's final answer and common errors. */
  answer: z.boolean().optional(),
  /** Show only the first N items of the scene's list (points/terms/sections). */
  items: z.number().int().positive().optional(),
  /**
   * Fallback beat length in seconds, used when narration voice is off or
   * unsupported. Defaults to an estimate from the narration word count.
   */
  durationSec: z.number().positive().optional(),
});
export type BeatSpec = z.infer<typeof beatSpec>;

const baseScene = {
  /** Stable id within the spec; auto-generated when omitted. */
  id: z.string().optional(),
  title: z.string().optional(),
  /** Narrated beats played over this scene's visual stage. */
  beats: z.array(beatSpec).min(1),
};

export const sceneSpec = z.discriminatedUnion("kind", [
  z.object({
    ...baseScene,
    kind: z.literal("intro"),
    subtitle: z.string().optional(),
    /** Small badges, e.g. lesson code, curriculum, duration. */
    badges: z.array(z.string()).optional(),
  }),
  z.object({
    ...baseScene,
    kind: z.literal("concept"),
    /** Main teaching text (MathText format). */
    body: z.string().optional(),
    sections: z.array(z.object({ heading: z.string(), body: z.string() })).optional(),
    keyFormulas: z.array(z.object({ name: z.string(), statement: z.string() })).optional(),
    diagram: diagramSpec.optional(),
    /** Vocabulary chips shown under the text. */
    vocab: z.array(z.object({ term: z.string(), definition: z.string() })).optional(),
  }),
  z.object({
    ...baseScene,
    kind: z.literal("steps"),
    /** Worked-example problem statement (MathText format). */
    problem: z.string(),
    /** Solution steps, revealed progressively via beat `workingStep` cues. */
    steps: z
      .array(
        z.object({
          /** Raw LaTeX working, e.g. "10x - x = 7.77\\ldots" (rendered display-mode, like markscheme working). */
          working: z.string().optional(),
          /** Reasoning caption shown under the working. */
          reasoning: z.string().optional(),
        }),
      )
      .min(1),
    finalAnswer: z.string().optional(),
    commonErrors: z.array(z.string()).optional(),
    diagram: diagramSpec.optional(),
  }),
  z.object({
    ...baseScene,
    kind: z.literal("diagram"),
    /** Optional lead-in text above the figure. */
    body: z.string().optional(),
    diagram: diagramSpec,
  }),
  z.object({
    ...baseScene,
    kind: z.literal("summary"),
    points: z.array(z.string()).min(1),
    keyFormulas: z.array(z.object({ name: z.string(), statement: z.string() })).optional(),
  }),
  z.object({
    ...baseScene,
    kind: z.literal("vocab"),
    terms: z.array(z.object({ term: z.string(), definition: z.string() })).min(1),
  }),
]);
export type SceneSpec = z.infer<typeof sceneSpec>;
export type SceneKind = SceneSpec["kind"];

// ---------------------------------------------------------------------------
// Explainer spec
// ---------------------------------------------------------------------------

export const explainerSpec = z.object({
  /** Schema version — bump when the spec format changes. */
  version: z.literal(2).default(2),
  /** Display title; defaults to the lesson title. */
  title: z.string().optional(),
  /**
   * Fingerprint of the lesson content this explainer was generated from.
   * Computed by `lessonFingerprint()` in fingerprint.ts. When the lesson
   * changes this goes stale and the explainer must be regenerated.
   */
  sourceHash: z.string().optional(),
  scenes: z.array(sceneSpec).min(1),
});
export type ExplainerSpec = z.infer<typeof explainerSpec>;
/**
 * Author-facing type: fields with schema defaults (`version`, `grid`,
 * `labels`, …) may be omitted. Always run `parseExplainer` before rendering.
 */
export type ExplainerSpecInput = z.input<typeof explainerSpec>;
/**
 * Author-facing diagram type for content fields (`Question.figure`,
 * `LessonSection.figure`, …). Fields with schema defaults may be omitted.
 * Always run `diagramSpec.parse`/`safeParse` before rendering.
 */
export type DiagramSpecInput = z.input<typeof diagramSpec>;
