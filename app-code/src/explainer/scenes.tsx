/**
 * Scene renderers for the cinematic ExplainerPlayer (spec v2).
 *
 * Scenes are purely presentational: the player drives a `RevealState` built
 * from beat cues, and content appears progressively as beats advance. All
 * layouts are sized relative to the stage via container-query units (cqw)
 * so the frame stays responsive without scrolling.
 */
import MathText, { DisplayMath } from "@/components/math-text.tsx";
import { Badge } from "@/components/ui/badge.tsx";
import DiagramView from "./diagrams/index.tsx";
import type { RevealState } from "./playback.ts";
import type { SceneSpec } from "./schema.ts";

// ---------------------------------------------------------------------------
// Type aliases + shared bits
// ---------------------------------------------------------------------------

type IntroSceneSpec = Extract<SceneSpec, { kind: "intro" }>;
type ConceptSceneSpec = Extract<SceneSpec, { kind: "concept" }>;
type StepsSceneSpec = Extract<SceneSpec, { kind: "steps" }>;
type DiagramSceneSpec = Extract<SceneSpec, { kind: "diagram" }>;
type SummarySceneSpec = Extract<SceneSpec, { kind: "summary" }>;
type VocabSceneSpec = Extract<SceneSpec, { kind: "vocab" }>;

export type SceneViewProps = {
  scene: SceneSpec;
  reveal: RevealState;
};

const animateIn = "animate-in fade-in slide-in-from-bottom-2 duration-500";

function SceneTitle({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="shrink-0 font-serif text-[clamp(13px,3cqw,30px)] font-semibold leading-tight tracking-tight">
      {children}
    </h3>
  );
}

function SceneSub({ children }: { children: React.ReactNode }) {
  return <p className="shrink-0 text-[clamp(9px,1.5cqw,14px)] text-muted-foreground">{children}</p>;
}

function KeyFormulas({ items }: { items: { name: string; statement: string }[] }) {
  return (
    <div className="flex shrink-0 flex-wrap gap-[0.8cqw]">
      {items.map((f) => (
        <div
          key={f.name}
          className="flex items-baseline gap-[0.6cqw] rounded-lg border bg-muted/50 px-[1.2cqw] py-[0.7cqw]"
        >
          <span className="text-[clamp(8px,1.2cqw,12px)] font-semibold uppercase tracking-wide text-muted-foreground">
            {f.name}
          </span>
          <MathText className="text-[clamp(9px,1.5cqw,15px)] font-medium" text={f.statement} />
        </div>
      ))}
    </div>
  );
}

/** Diagram that letterboxes inside whatever space it is given. */
function DiagramStage({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-0 min-w-0 flex-1 items-center justify-center [&_figure]:flex [&_figure]:h-full [&_figure]:w-full [&_figure]:flex-col [&_figure>div]:h-[72%] [&_figure>div]:shrink-0 [&_figure_svg]:h-full [&_figure_svg]:w-full [&_figcaption]:min-h-0 [&_figcaption]:flex-1 [&_figcaption]:overflow-hidden">
      {children}
    </div>
  );
}

/** Current diagram reveal step: explicit cue wins; otherwise progressive if cues exist. */
function diagramStepFor(scene: { beats: { diagramStep?: number }[]; diagram?: unknown }, reveal: RevealState): number | undefined {
  const hasDiagram = "diagram" in scene && !!scene.diagram;
  if (!hasDiagram) return undefined;
  const anyCue = scene.beats.some((b) => b.diagramStep !== undefined);
  if (!anyCue) return undefined;
  return reveal.diagramStep ?? 0;
}

// ---------------------------------------------------------------------------
// intro
// ---------------------------------------------------------------------------

function IntroScene({ scene }: { scene: IntroSceneSpec }) {
  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-[1.8cqw] px-[5cqw] text-center">
      {(scene.badges?.length ?? 0) > 0 && (
        <div className="flex flex-wrap justify-center gap-[0.6cqw]">
          {scene.badges!.map((b) => (
            <Badge key={b} variant="secondary" className="font-mono text-[clamp(7px,1.1cqw,10px)]">
              {b}
            </Badge>
          ))}
        </div>
      )}
      <h2 className="max-w-full font-serif text-[clamp(17px,4.6cqw,48px)] leading-[1.05] font-semibold tracking-tight">
        {scene.title ?? "Lesson explainer"}
      </h2>
      {scene.subtitle && (
        <MathText className="max-w-[85%] text-[clamp(10px,1.7cqw,17px)] text-muted-foreground" text={scene.subtitle} />
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// concept
// ---------------------------------------------------------------------------

function ConceptScene({ scene, reveal }: { scene: ConceptSceneSpec; reveal: RevealState }) {
  const hasDiagram = !!scene.diagram;
  const anyItemsCue = scene.beats.some((b) => b.items !== undefined);
  const sectionCount = anyItemsCue ? (reveal.items ?? 0) : (scene.sections?.length ?? 0);
  const sections = scene.sections?.slice(0, sectionCount) ?? [];

  const textCol = (
    <div className="flex min-h-0 min-w-0 flex-col gap-[1cqw] overflow-hidden">
      {scene.title && <SceneTitle>{scene.title}</SceneTitle>}
      {scene.body && (
        <MathText className="min-h-0 overflow-hidden text-[clamp(10px,1.65cqw,16px)] leading-snug" text={scene.body} />
      )}
      {sections.map((s) => (
        <section key={s.heading} className="min-h-0 space-y-[0.3cqw] overflow-hidden">
          <h4 className="text-[clamp(9px,1.4cqw,13px)] font-semibold uppercase tracking-wider text-muted-foreground">
            {s.heading}
          </h4>
          <MathText className="text-[clamp(9px,1.5cqw,14px)] leading-snug" text={s.body} />
        </section>
      ))}
      {scene.keyFormulas && scene.keyFormulas.length > 0 && <KeyFormulas items={scene.keyFormulas} />}
      {scene.vocab && scene.vocab.length > 0 && (
        <div className="flex shrink-0 flex-wrap gap-[0.6cqw]">
          {scene.vocab.map((v) => (
            <div key={v.term} className="rounded-lg border bg-card px-[1cqw] py-[0.6cqw]">
              <div className="text-[clamp(8px,1.3cqw,12px)] font-semibold">
                <MathText text={v.term} />
              </div>
              <div className="text-[clamp(8px,1.2cqw,11px)] text-muted-foreground">
                <MathText text={v.definition} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );

  if (!hasDiagram) {
    return <div className="h-full w-full overflow-hidden p-[2.5cqw]">{textCol}</div>;
  }

  return (
    <div className="flex h-full w-full flex-col gap-[1.2cqw] p-[2cqw] @2xl:flex-row @2xl:items-stretch">
      <div className="flex min-h-0 w-full flex-col @2xl:w-[44%] @2xl:shrink-0">{textCol}</div>
      <DiagramStage>
        <DiagramView diagram={scene.diagram!} step={diagramStepFor(scene, reveal)} />
      </DiagramStage>
    </div>
  );
}

// ---------------------------------------------------------------------------
// steps (worked example — working reveals alongside optional diagram)
// ---------------------------------------------------------------------------

function StepsScene({ scene, reveal }: { scene: StepsSceneSpec; reveal: RevealState }) {
  const anyCue = scene.beats.some((b) => b.workingStep !== undefined || b.answer);
  const shown = anyCue ? (reveal.workingStep ?? 0) : scene.steps.length;
  const visibleSteps = scene.steps.slice(0, shown);
  const dstep = scene.diagram ? diagramStepFor(scene, reveal) : undefined;

  return (
    <div className="flex h-full w-full flex-col gap-[1cqw] overflow-hidden p-[2cqw]">
      <div className="shrink-0 rounded-xl border-2 border-chart-1/30 bg-card px-[1.4cqw] py-[0.9cqw]">
        <p className="pb-[0.3cqw] text-[clamp(7px,1.1cqw,10px)] font-semibold uppercase tracking-wider text-muted-foreground">
          Problem
        </p>
        <MathText className="font-medium text-[clamp(10px,1.7cqw,16px)] leading-snug" text={scene.problem} />
      </div>

      <div className="flex min-h-0 flex-1 gap-[1.4cqw]">
        {scene.diagram && (
          <div className="w-[36%] min-w-0 shrink-0 @2xl:w-[40%]">
            <DiagramStage>
              <DiagramView diagram={scene.diagram} step={dstep} />
            </DiagramStage>
          </div>
        )}
        <ol className="flex min-h-0 min-w-0 flex-1 flex-col gap-[0.7cqw] overflow-hidden">
          {visibleSteps.map((s, i) => (
            <li
              key={i}
              className={`flex min-h-0 gap-[0.9cqw] rounded-lg border bg-card px-[1.1cqw] py-[0.7cqw] ${animateIn}`}
            >
              <span className="flex size-[2.1cqw] shrink-0 items-center justify-center rounded-full bg-primary/10 font-mono text-[clamp(9px,1.4cqw,13px)] font-bold text-primary">
                {i + 1}
              </span>
              <div className="min-w-0 space-y-[0.25cqw] overflow-hidden">
                {s.working && (
                  <div className="rounded-md border bg-muted/40 px-[0.9cqw] py-[0.4cqw]">
                    <DisplayMath className="font-medium text-[clamp(10px,1.6cqw,15px)]" tex={s.working} />
                  </div>
                )}
                {s.reasoning && (
                  <MathText className="text-[clamp(8px,1.35cqw,12px)] leading-snug text-muted-foreground" text={s.reasoning} />
                )}
              </div>
            </li>
          ))}
          {shown === 0 && (
            <li className="flex flex-1 items-center justify-center rounded-lg border border-dashed text-[clamp(9px,1.4cqw,13px)] text-muted-foreground">
              The worked solution appears here as the narration explains each step.
            </li>
          )}
          {reveal.answer && scene.finalAnswer && (
            <li className={`shrink-0 rounded-lg border-2 border-chart-3/50 bg-chart-3/10 px-[1.1cqw] py-[0.7cqw] ${animateIn}`}>
              <p className="text-[clamp(8px,1.2cqw,11px)] font-semibold uppercase tracking-wider text-chart-3">
                Final answer
              </p>
              <MathText className="pt-[0.2cqw] font-medium text-[clamp(10px,1.7cqw,16px)]" text={scene.finalAnswer} />
              {scene.commonErrors && scene.commonErrors.length > 0 && (
                <ul className="pt-[0.4cqw] text-[clamp(8px,1.25cqw,12px)] text-muted-foreground">
                  {scene.commonErrors.map((e, i) => (
                    <li key={i}>• <MathText text={e} /></li>
                  ))}
                </ul>
              )}
            </li>
          )}
        </ol>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// diagram
// ---------------------------------------------------------------------------

function DiagramScene({ scene, reveal }: { scene: DiagramSceneSpec; reveal: RevealState }) {
  const dstep = diagramStepFor(scene, reveal);
  return (
    <div className="flex h-full w-full flex-col gap-[0.8cqw] overflow-hidden p-[2cqw]">
      {scene.title && <SceneTitle>{scene.title}</SceneTitle>}
      {scene.body && (
        <MathText className="shrink-0 text-[clamp(9px,1.5cqw,14px)] leading-snug text-muted-foreground" text={scene.body} />
      )}
      <DiagramStage>
        <DiagramView diagram={scene.diagram} step={dstep} />
      </DiagramStage>
    </div>
  );
}

// ---------------------------------------------------------------------------
// summary / vocab
// ---------------------------------------------------------------------------

function SummaryScene({ scene, reveal }: { scene: SummarySceneSpec; reveal: RevealState }) {
  const anyCue = scene.beats.some((b) => b.items !== undefined);
  const count = anyCue ? (reveal.items ?? 0) : scene.points.length;
  const points = scene.points.slice(0, count);
  return (
    <div className="flex h-full w-full flex-col gap-[1.2cqw] overflow-hidden p-[2.5cqw]">
      {scene.title && <SceneTitle>{scene.title}</SceneTitle>}
      <ul className="flex min-h-0 flex-1 flex-col justify-center gap-[0.8cqw] overflow-hidden">
        {points.map((p, i) => (
          <li
            key={i}
            className={`flex items-start gap-[0.9cqw] rounded-lg border bg-card px-[1.2cqw] py-[0.8cqw] text-[clamp(9px,1.5cqw,15px)] leading-snug ${animateIn}`}
          >
            <span className="mt-[0.15cqw] size-[1.4cqw] shrink-0 rounded-full bg-chart-3" />
            <MathText text={p} />
          </li>
        ))}
      </ul>
      {scene.keyFormulas && scene.keyFormulas.length > 0 && <KeyFormulas items={scene.keyFormulas} />}
    </div>
  );
}

function VocabScene({ scene, reveal }: { scene: VocabSceneSpec; reveal: RevealState }) {
  const anyCue = scene.beats.some((b) => b.items !== undefined);
  const count = anyCue ? (reveal.items ?? 0) : scene.terms.length;
  const terms = scene.terms.slice(0, count);
  return (
    <div className="flex h-full w-full flex-col gap-[1cqw] overflow-hidden p-[2.5cqw]">
      {scene.title && <SceneTitle>{scene.title}</SceneTitle>}
      <dl className="grid min-h-0 flex-1 auto-rows-min grid-cols-1 gap-[0.8cqw] overflow-hidden @xl:grid-cols-2">
        {terms.map((t) => (
          <div key={t.term} className={`rounded-lg border bg-card px-[1.2cqw] py-[0.8cqw] ${animateIn}`}>
            <dt className="text-[clamp(9px,1.5cqw,14px)] font-semibold">
              <MathText text={t.term} />
            </dt>
            <dd className="pt-[0.3cqw] text-[clamp(8px,1.35cqw,13px)] text-muted-foreground">
              <MathText text={t.definition} />
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Dispatcher
// ---------------------------------------------------------------------------

export function SceneView({ scene, reveal }: SceneViewProps) {
  switch (scene.kind) {
    case "intro":
      return <IntroScene scene={scene} />;
    case "concept":
      return <ConceptScene scene={scene} reveal={reveal} />;
    case "steps":
      return <StepsScene scene={scene} reveal={reveal} />;
    case "diagram":
      return <DiagramScene scene={scene} reveal={reveal} />;
    case "summary":
      return <SummaryScene scene={scene} reveal={reveal} />;
    case "vocab":
      return <VocabScene scene={scene} reveal={reveal} />;
  }
}
