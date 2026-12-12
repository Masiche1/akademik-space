/**
 * Process / flow diagram renderer.
 *
 * Renders a `ProcessDiagram` spec: stages as cards connected by arrows, in a
 * row, column, or cycle layout. Icons come from a curated Lucide map.
 */
import {
  ArrowRight,
  Atom,
  Battery,
  BookOpen,
  Brain,
  Calculator,
  CircleCheck,
  CircleDot,
  CircleX,
  Clock,
  Code,
  Compass,
  Cpu,
  Database,
  Dna,
  Droplets,
  FlaskConical,
  FlaskRound,
  GitBranch,
  Globe,
  Leaf,
  Magnet,
  Map,
  Microscope,
  Network,
  Repeat,
  Ruler,
  Thermometer,
  Triangle,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ProcessDiagram, ProcessStage } from "../schema.ts";

const ICONS: Record<string, LucideIcon> = {
  atom: Atom,
  dna: Dna,
  flask: FlaskRound,
  "flask-conical": FlaskConical,
  microscope: Microscope,
  leaf: Leaf,
  droplets: Droplets,
  zap: Zap,
  battery: Battery,
  magnet: Magnet,
  thermometer: Thermometer,
  cpu: Cpu,
  code: Code,
  network: Network,
  brain: Brain,
  "book-open": BookOpen,
  calculator: Calculator,
  ruler: Ruler,
  compass: Compass,
  triangle: Triangle,
  "circle-dot": CircleDot,
  "git-branch": GitBranch,
  repeat: Repeat,
  "arrow-right": ArrowRight,
  "check-circle": CircleCheck,
  "x-circle": CircleX,
  clock: Clock,
  globe: Globe,
  map: Map,
  database: Database,
};

function visible(step: number | undefined, current: number | undefined): boolean {
  return current === undefined || step === undefined || step <= current;
}

function StageCard({ stage, index, total }: { stage: ProcessStage; index: number; total: number }) {
  const Icon = stage.icon ? ICONS[stage.icon] : undefined;
  return (
    <div className="flex min-w-0 flex-1 flex-col items-center gap-1.5 rounded-xl border bg-card px-3 py-3 text-center shadow-sm">
      <div className="flex items-center gap-2">
        <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-primary/10 font-mono text-xs font-bold text-primary">
          {index + 1}
        </span>
        {Icon && <Icon className="size-4 text-chart-2" />}
      </div>
      <p className="text-sm font-semibold leading-tight">{stage.title}</p>
      {stage.detail && <p className="text-xs leading-snug text-muted-foreground">{stage.detail}</p>}
      <span className="sr-only">{`Step ${index + 1} of ${total}`}</span>
    </div>
  );
}

function Arrow({ vertical }: { vertical?: boolean }) {
  return vertical ? (
    <ArrowRight className="size-4 shrink-0 rotate-90 text-muted-foreground" />
  ) : (
    <ArrowRight className="size-4 shrink-0 text-muted-foreground" />
  );
}

export type ProcessDiagramProps = {
  diagram: ProcessDiagram;
  step?: number;
  className?: string;
};

export default function ProcessDiagramView({ diagram, step, className }: ProcessDiagramProps) {
  const stages = diagram.stages.filter((s) => visible(s.step, step));
  const layout = diagram.layout;
  const isRow = layout === "row" || layout === "cycle";

  return (
    <div className={className}>
      <div
        className={
          isRow
            ? "flex flex-wrap items-stretch justify-center gap-2"
            : "mx-auto flex max-w-md flex-col items-stretch gap-2"
        }
        role="img"
        aria-label={diagram.caption ?? "Process diagram"}
      >
        {stages.map((stage, i) => (
          <div key={i} className={isRow ? "contents" : "contents"}>
            {i > 0 && <Arrow vertical={!isRow} />}
            <StageCard stage={stage} index={i} total={stages.length} />
          </div>
        ))}
        {diagram.loop && stages.length > 1 && (
          <div className="flex items-center justify-center gap-1 pt-1 text-xs text-muted-foreground">
            <Repeat className="size-3.5" /> repeats / cycles back
          </div>
        )}
      </div>
    </div>
  );
}
