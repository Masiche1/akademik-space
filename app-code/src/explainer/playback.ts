/**
 * Playback helpers for ExplainerPlayer — kept separate so player.tsx only
 * exports components (fast-refresh friendly).
 *
 * Spec v2: a spec is a flat timeline of beats. Each beat belongs to a scene
 * (the visual stage) and carries narration plus optional reveal cues.
 */
import type { BeatSpec, ExplainerSpec, SceneSpec } from "./schema.ts";

/** One playable unit: a beat resolved to its scene position. */
export type PlaybackBeat = {
  /** Index into `spec.scenes`. */
  sceneIndex: number;
  /** Index of the beat within its scene. */
  beatIndex: number;
  /** Position in the flattened timeline. */
  index: number;
  scene: SceneSpec;
  beat: BeatSpec;
};

/** Flatten scenes → beats into a single playback timeline. */
export function flattenBeats(spec: ExplainerSpec): PlaybackBeat[] {
  const out: PlaybackBeat[] = [];
  spec.scenes.forEach((scene, sceneIndex) => {
    scene.beats.forEach((beat, beatIndex) => {
      out.push({ sceneIndex, beatIndex, index: out.length, scene, beat });
    });
  });
  return out;
}

/** Reveal state accumulated over a scene's beats up to and including `beatIndex`. */
export type RevealState = {
  /** Highest diagram step revealed so far. */
  diagramStep?: number;
  /** Highest worked-example step revealed so far. */
  workingStep?: number;
  /** Whether the worked example's final answer is shown. */
  answer: boolean;
  /** Number of list items shown (points/terms/sections). */
  items?: number;
};

/**
 * Fold a scene's beats up to `beatIndex` into the cumulative reveal state.
 * Cues are monotonic — later beats can only reveal more, never less.
 */
export function revealState(scene: SceneSpec, beatIndex: number): RevealState {
  const state: RevealState = { answer: false };
  scene.beats.slice(0, beatIndex + 1).forEach((b) => {
    if (b.diagramStep !== undefined) state.diagramStep = Math.max(state.diagramStep ?? 0, b.diagramStep);
    if (b.workingStep !== undefined) state.workingStep = Math.max(state.workingStep ?? 0, b.workingStep);
    if (b.answer) state.answer = true;
    if (b.items !== undefined) state.items = Math.max(state.items ?? 0, b.items);
  });
  return state;
}

/**
 * The caption currently on screen: the latest non-empty `caption` declared
 * by the scene's beats up to `beatIndex`, falling back to the scene title.
 */
export function captionFor(scene: SceneSpec, beatIndex: number): string | undefined {
  for (let i = beatIndex; i >= 0; i--) {
    const c = scene.beats[i]?.caption;
    if (c) return c;
  }
  return scene.title;
}

/** Rough narration length estimate: ~140 wpm, clamped. */
export function estimateBeatSeconds(beat: BeatSpec): number {
  if (beat.durationSec) return beat.durationSec;
  const words = beat.narration.trim().split(/\s+/).length;
  return Math.min(60, Math.max(3, Math.round(words / 2.4)));
}

/** Strip markdown/math markup so speech sounds natural. */
export function speakable(text: string): string {
  return text
    .replace(/\$\$([\s\S]+?)\$\$/g, " ")
    .replace(/\$([^$]+)\$/g, " ")
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/\\[a-zA-Z]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function supportsSpeech(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}
