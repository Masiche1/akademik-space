/**
 * ExplainerPlayer — cinematic playback for an `ExplainerSpec` (spec v2).
 *
 * The spec is a flat timeline of narrated beats grouped into visual scenes.
 * Playback is a single continuous "video": beats advance automatically in
 * sync with narration (Web Speech API `onend`, with a timed fallback when
 * voice is off or unsupported), and beat cues progressively reveal diagram
 * steps, worked-example steps, answers and list items.
 *
 * Controls are deliberately minimal: play/pause, replay, narration volume
 * and fullscreen. There are no in-video interactions — practice happens in
 * the lesson's question sets.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Maximize, Minimize, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react";
import { Button } from "@/components/ui/button.tsx";
import MathText from "@/components/math-text.tsx";
import { cn } from "@/lib/utils.ts";
import { SceneView } from "./scenes.tsx";
import {
  captionFor,
  estimateBeatSeconds,
  flattenBeats,
  revealState,
  speakable,
  supportsSpeech,
} from "./playback.ts";
import type { ExplainerSpec } from "./schema.ts";

// ---------------------------------------------------------------------------
// Types + helpers
// ---------------------------------------------------------------------------

type Status = "idle" | "playing" | "paused" | "ended";

/** Stage aspect bounds: never narrower than 3:4, never wider than 16:9. */
const MAX_ASPECT = 16 / 9;
const MIN_ASPECT = 3 / 4;

function stageSizeFor(w: number, h: number): { w: number; h: number } {
  if (w <= 0 || h <= 0) return { w: 0, h: 0 };
  const ar = w / h;
  if (ar > MAX_ASPECT) return { w: h * MAX_ASPECT, h };
  if (ar < MIN_ASPECT) return { w, h: w / MIN_ASPECT };
  return { w, h };
}

// ---------------------------------------------------------------------------
// Component
// ---------------------------------------------------------------------------

export type ExplainerPlayerProps = {
  spec: ExplainerSpec;
  /** Lesson title shown in the header when the spec has no title. */
  fallbackTitle?: string;
  /** Accepted for API compatibility; playback always starts at the beginning. */
  storageKey?: string;
  className?: string;
};

export default function ExplainerPlayer({ spec, fallbackTitle, className }: ExplainerPlayerProps) {
  const beats = useMemo(() => flattenBeats(spec), [spec]);
  const [pos, setPos] = useState(0);
  const [status, setStatus] = useState<Status>("idle");
  const [voiceOn, setVoiceOn] = useState(() => supportsSpeech());
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [stage, setStage] = useState({ w: 0, h: 0 });

  const areaRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);

  const title = spec.title ?? fallbackTitle ?? "Explainer";
  const current = beats[Math.min(pos, beats.length - 1)];
  const sceneIndex = current?.sceneIndex ?? 0;
  const reveal = useMemo(
    () => (current ? revealState(current.scene, current.beatIndex) : { answer: false }),
    [current],
  );
  const caption = useMemo(
    () => (current ? captionFor(current.scene, current.beatIndex) : undefined),
    [current],
  );

  // --- Stage sizing: fit the available area within 3:4 … 16:9 ------------
  useEffect(() => {
    const el = areaRef.current;
    if (!el) return;
    const ro = new ResizeObserver((entries) => {
      const r = entries[0]?.contentRect;
      if (r) setStage(stageSizeFor(r.width, r.height));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // --- Fullscreen state tracking -----------------------------------------
  useEffect(() => {
    const onChange = () => setIsFullscreen(!!document.fullscreenElement);
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  const toggleFullscreen = useCallback(() => {
    if (document.fullscreenElement) void document.exitFullscreen();
    else void rootRef.current?.requestFullscreen();
  }, []);

  // --- Playback engine -----------------------------------------------------
  // Each effect run handles exactly one beat: speak its narration (voice on)
  // or run a timed fallback, then advance. Cleanup cancels speech and timers.
  useEffect(() => {
    if (status !== "playing" || !current) return;
    const { beat } = current;
    const timers: ReturnType<typeof setTimeout>[] = [];
    let finished = false;

    const finish = () => {
      if (finished) return;
      finished = true;
      if (current.index >= beats.length - 1) setStatus("ended");
      else setPos((p) => p + 1);
    };

    if (voiceOn && supportsSpeech()) {
      const utterance = new SpeechSynthesisUtterance(speakable(beat.narration));
      utterance.onend = () => timers.push(setTimeout(finish, 280));
      utterance.onerror = () => timers.push(setTimeout(finish, 280));
      window.speechSynthesis.speak(utterance);
      // Safety net: if `onend` never fires, still advance.
      timers.push(setTimeout(finish, Math.max(estimateBeatSeconds(beat) * 4000, 30000)));
    } else {
      timers.push(setTimeout(finish, estimateBeatSeconds(beat) * 1000));
    }

    return () => {
      finished = true;
      timers.forEach(clearTimeout);
      if (supportsSpeech()) window.speechSynthesis.cancel();
    };
  }, [status, pos, voiceOn, beats, current]);

  // Stop any speech when playback is not running.
  useEffect(() => {
    if (status !== "playing" && supportsSpeech()) window.speechSynthesis.cancel();
  }, [status]);

  const start = useCallback(() => {
    if (status === "ended") setPos(0);
    setStatus("playing");
  }, [status]);

  const replay = useCallback(() => {
    setPos(0);
    setStatus("playing");
  }, []);

  const toggleVoice = useCallback(() => setVoiceOn((v) => !v), []);

  const progress = beats.length > 0 ? ((pos + 1) / beats.length) * 100 : 0;

  // --- Render ---------------------------------------------------------------
  return (
    <div ref={rootRef} className={cn("flex h-full min-h-0 flex-col bg-black", className)}>
      {/* Stage area */}
      <div ref={areaRef} className="relative flex min-h-0 flex-1 items-center justify-center">
        <div
          className="relative overflow-hidden rounded-lg bg-background shadow-2xl"
          style={{ width: stage.w, height: stage.h, containerType: "size" }}
        >
          {/* Scene layer — crossfade between scenes; beats mutate reveal state */}
          <AnimatePresence initial={false}>
            {current && (
              <motion.div
                key={sceneIndex}
                className="absolute inset-0"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.45, ease: "easeInOut" }}
              >
                <SceneView scene={current.scene} reveal={reveal} />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Caption bar */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent px-[3cqw] pt-[4cqw] pb-[1.6cqw]">
            <MathText className="text-[clamp(9px,1.6cqw,15px)] leading-snug text-white/95" text={caption ?? ""} />
          </div>

          {/* Brand watermark */}
          <img
            src="/brand/logo-192.png"
            alt=""
            aria-hidden
            className="pointer-events-none absolute right-[1.4cqw] bottom-[1.4cqw] size-[5cqw] rounded-full opacity-75"
          />

          {/* Center transport overlay */}
          {status !== "playing" && (
            <button
              type="button"
              onClick={status === "ended" ? replay : start}
              aria-label={status === "ended" ? "Watch again" : status === "paused" ? "Resume" : "Play explainer"}
              className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/30 transition-colors hover:bg-black/40"
            >
              <span className="flex size-[9cqw] items-center justify-center rounded-full bg-white/95 text-black shadow-xl">
                {status === "ended" ? <RotateCcw className="size-[4cqw]" /> : <Play className="ml-[0.5cqw] size-[4cqw]" />}
              </span>
            </button>
          )}
        </div>
      </div>

      {/* Control bar: play/pause · replay · progress · volume · fullscreen */}
      <div className="flex shrink-0 items-center gap-2 border-t px-3 py-2">
        <Button
          size="icon-sm"
          variant={status === "playing" ? "secondary" : "default"}
          onClick={() => (status === "playing" ? setStatus("paused") : start())}
          aria-label={status === "playing" ? "Pause" : "Play"}
        >
          {status === "playing" ? <Pause /> : <Play />}
        </Button>
        <Button size="icon-sm" variant="ghost" onClick={replay} aria-label="Replay explainer">
          <RotateCcw />
        </Button>
        <p className="min-w-0 flex-1 truncate px-1 text-xs text-muted-foreground">{title}</p>
        <div className="hidden h-1 w-24 overflow-hidden rounded-full bg-border sm:block" aria-hidden>
          <div className="h-full bg-primary/70 transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
        {supportsSpeech() && (
          <Button
            size="icon-sm"
            variant={voiceOn ? "secondary" : "ghost"}
            onClick={toggleVoice}
            aria-label={voiceOn ? "Mute narration" : "Enable narration"}
            title={voiceOn ? "Mute narration" : "Enable narration"}
          >
            {voiceOn ? <Volume2 /> : <VolumeX />}
          </Button>
        )}
        <Button
          size="icon-sm"
          variant="ghost"
          onClick={toggleFullscreen}
          aria-label={isFullscreen ? "Exit fullscreen" : "Fullscreen"}
        >
          {isFullscreen ? <Minimize /> : <Maximize />}
        </Button>
      </div>
    </div>
  );
}
