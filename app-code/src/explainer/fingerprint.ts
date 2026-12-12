/**
 * Lesson content fingerprinting.
 *
 * Every explainer stores `sourceHash` — a deterministic hash of the lesson
 * content it was generated from. When lesson content changes, the hash no
 * longer matches and the explainer is marked stale until regenerated.
 */

/** Recursively sort object keys so the hash is independent of key order. */
function canonicalize(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(canonicalize);
  if (value !== null && typeof value === "object") {
    const out: Record<string, unknown> = {};
    for (const key of Object.keys(value as Record<string, unknown>).sort()) {
      out[key] = canonicalize((value as Record<string, unknown>)[key]);
    }
    return out;
  }
  return value;
}

/** FNV-1a 32-bit hash → 8-char hex string. */
function fnv1a(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

/** Fields of a lesson that affect explainer content (explainer excluded). */
function lessonPayload(lesson: unknown): unknown {
  if (lesson === null || typeof lesson !== "object") return lesson;
  const { explainer: _explainer, ...rest } = lesson as Record<string, unknown>;
  return rest;
}

/**
 * Stable fingerprint of a lesson's educational content.
 * Pass the `Lesson` object (or any structurally similar object).
 */
export function lessonFingerprint(lesson: unknown): string {
  return fnv1a(JSON.stringify(canonicalize(lessonPayload(lesson))));
}
