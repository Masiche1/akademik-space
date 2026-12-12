import {
  fr,
  ftex,
  countPartsQ,
  pq,
  pst,
  ansQ,
  binomPmf,
  binomCdf,
  binomSf,
  geomPmf,
  poisPmf,
  poisCdf,
  poisSf,
  normCdf,
  normBetween,
  normInv,
  type Frac,
} from "./problib.ts";
import type { Difficulty, MarkStep, Question } from "../../../types.ts";

/* ------------------------------------------------------------------ */
/* Shared part spec                                                    */
/* ------------------------------------------------------------------ */

type Part = {
  label?: string;
  prompt: string;
  fav: number;
  favTex?: string;
  favReason?: string;
};

const finish = (spec: {
  id: string;
  difficulty: Difficulty;
  stem: string;
  total: number | string;
  totalTex?: string;
  parts: Part[];
  finalAnswer: string;
  commonErrors?: string[];
}): Question =>
  countPartsQ({
    id: spec.id,
    difficulty: spec.difficulty,
    stem: spec.stem,
    total: spec.total,
    totalTex: spec.totalTex,
    parts: spec.parts,
    finalAnswer: spec.finalAnswer,
    commonErrors: spec.commonErrors,
  });

/* ------------------------------------------------------------------ */
/* Die                                                                 */
/* ------------------------------------------------------------------ */

/** Fair die with `sides` faces; each part lists favourable faces. */
export function dieQ(o: {
  id: string;
  difficulty: Difficulty;
  sides?: number;
  stemPrefix?: string;
  parts: { prompt: string; favFaces: number[]; favReason?: string }[];
  finalAnswer: string;
}): Question {
  const n = o.sides ?? 6;
  return finish({
    id: o.id,
    difficulty: o.difficulty,
    stem: `${o.stemPrefix ?? `A fair ${n === 6 ? "six-sided" : `${n}-sided`} die is rolled once.`} Find the probability of obtaining ${o.parts.length > 1 ? "each of the following." : "the following."}`,
    total: n,
    parts: o.parts.map((p) => ({
      label: undefined,
      prompt: p.prompt,
      fav: p.favFaces.length,
      favTex: `{${p.favFaces.join(",")}}`,
      favReason: p.favReason,
    })),
    finalAnswer: o.finalAnswer,
  });
}

/* ------------------------------------------------------------------ */
/* Coin flips                                                          */
/* ------------------------------------------------------------------ */

/** `n` fair coins; part spec gives number of heads required (exact). */
export function coinsQ(o: {
  id: string;
  difficulty: Difficulty;
  n?: number;
  stemPrefix?: string;
  parts: { prompt: string; heads: number; favReason?: string }[];
  finalAnswer: string;
}): Question {
  const n = o.n ?? 2;
  const total = Math.pow(2, n);
  const c = (k: number) => {
    // binomial coefficient
    let r = 1;
    for (let i = 0; i < k; i++) r = (r * (n - i)) / (i + 1);
    return r;
  };
  return finish({
    id: o.id,
    difficulty: o.difficulty,
    stem: `${o.stemPrefix ?? `${n} fair coins are tossed.`} Find the probability of ${o.parts.length > 1 ? "each of the following." : "the following."}`,
    total,
    totalTex: `2^{${n}}`,
    parts: o.parts.map((p) => ({
      prompt: p.prompt,
      fav: c(p.heads),
      favTex: `\\binom{${n}}{${p.heads}}=${c(p.heads)}`,
      favReason: p.favReason,
    })),
    finalAnswer: o.finalAnswer,
  });
}

/* ------------------------------------------------------------------ */
/* Standard 52-card deck                                               */
/* ------------------------------------------------------------------ */

const SUITS = ["hearts", "diamonds", "clubs", "spades"] as const;
const RANKS = [
  "ace",
  "two",
  "three",
  "four",
  "five",
  "six",
  "seven",
  "eight",
  "nine",
  "ten",
  "jack",
  "queen",
  "king",
] as const;

export type CardPred = (rank: string, suit: string) => boolean;

const COURT = new Set(["jack", "queen", "king"]);
const RED = new Set(["hearts", "diamonds"]);

/** Predicates helpers for card questions. */
export const cardIs = {
  rank:
    (...rs: string[]): CardPred =>
    (r) =>
      rs.includes(r),
  suit:
    (...ss: string[]): CardPred =>
    (_r, s) =>
      ss.includes(s),
  red: (): CardPred => (_r, s) => RED.has(s),
  black: (): CardPred => (_r, s) => !RED.has(s),
  face: (): CardPred => (r) => COURT.has(r),
  ace: (): CardPred => (r) => r === "ace",
  picture: (): CardPred => (r) => COURT.has(r),
  number: (): CardPred => (r) => !COURT.has(r) && r !== "ace",
  evenRank: (): CardPred => (r) =>
    ["two", "four", "six", "eight", "ten"].includes(r),
  oddRank: (): CardPred => (r) =>
    ["three", "five", "seven", "nine", "ace"].includes(r),
};

/** Count cards matching a predicate. */
export const countCards = (pred: CardPred): number => {
  let n = 0;
  for (const s of SUITS) for (const r of RANKS) if (pred(r, s)) n++;
  return n;
};

export function cardsQ(o: {
  id: string;
  difficulty: Difficulty;
  stemPrefix?: string;
  parts: { prompt: string; pred: CardPred; favReason?: string }[];
  finalAnswer: string;
}): Question {
  return finish({
    id: o.id,
    difficulty: o.difficulty,
    stem: `${o.stemPrefix ?? "A card is selected randomly from a standard deck of 52 cards."} Find the probability of selecting ${o.parts.length > 1 ? "each of the following." : "the following."}`,
    total: 52,
    parts: o.parts.map((p) => ({
      prompt: p.prompt,
      fav: countCards(p.pred),
      favReason: p.favReason,
    })),
    finalAnswer: o.finalAnswer,
  });
}

/* ------------------------------------------------------------------ */
/* Multiset (bags, boxes, counters, tickets...)                        */
/* ------------------------------------------------------------------ */

/**
 * One item chosen from a multiset {label: count}. Parts specify which
 * labels are favourable; `exclude` inverts (all except those labels).
 */
export function multisetQ(o: {
  id: string;
  difficulty: Difficulty;
  items: Record<string, number>;
  itemTex?: string;
  pick?: number;
  stemPrefix?: string;
  parts: {
    prompt: string;
    favLabels?: string[];
    excludeLabels?: string[];
    favReason?: string;
  }[];
  finalAnswer: string;
}): Question {
  const pick = o.pick ?? 1;
  const entries = Object.entries(o.items);
  const totalItems = entries.reduce((s, [, c]) => s + c, 0);
  const total =
    pick === 1
      ? totalItems
      : (() => {
          // combinations with repetition not handled; use combinations of distinct positions
          let num = 1,
            den = 1;
          for (let i = 1; i <= pick; i++) {
            num *= totalItems - pick + i;
            den *= i;
          }
          return num / den;
        })();
  const favOf = (labels?: string[], excl?: string[]) => {
    const set = new Set(labels ?? []);
    const ex = new Set(excl ?? []);
    if (pick === 1) {
      return entries
        .filter(([l]) => (labels ? set.has(l) : !ex.has(l)))
        .reduce((s, [, c]) => s + c, 0);
    }
    // for pick>1, approximate via combinations over favourable/total pools is
    // complex; restrict to pick=1 usage
    return 0;
  };
  return finish({
    id: o.id,
    difficulty: o.difficulty,
    stem: `${
      o.stemPrefix ??
      `A bag contains ${
        o.itemTex ??
        Object.entries(o.items)
          .map(([l, c]) => `${c} ${l}`)
          .join(", ")
      }.`
    } One ${pick === 1 ? "ball" : "set of balls"} is selected at random. Find the probability of selecting ${o.parts.length > 1 ? "each of the following." : "the following."}`,
    total,
    totalTex: pick === 1 ? `${totalItems}` : `\\binom{${totalItems}}{${pick}}`,
    parts: o.parts.map((p) => {
      const fav = favOf(p.favLabels, p.excludeLabels);
      return {
        prompt: p.prompt,
        fav,
        favTex: pick === 1 ? `${fav}` : `\\binom{${fav}}{${pick}}`,
        favReason: p.favReason,
      };
    }),
    finalAnswer: o.finalAnswer,
  });
}

/* ------------------------------------------------------------------ */
/* Integer range 1..n                                                  */
/* ------------------------------------------------------------------ */

/** Integer chosen uniformly from 1..n; parts give explicit favourable lists or predicates. */
export function rangeQ(o: {
  id: string;
  difficulty: Difficulty;
  n: number;
  stemPrefix?: string;
  parts: {
    prompt: string;
    fav?: number[];
    pred?: (x: number) => boolean;
    favReason?: string;
  }[];
  finalAnswer: string;
}): Question {
  const favOf = (p: (typeof o.parts)[0]) =>
    p.fav
      ? p.fav.length
      : Array.from({ length: o.n }, (_, i) => i + 1).filter(p.pred!).length;
  return finish({
    id: o.id,
    difficulty: o.difficulty,
    stem: `${o.stemPrefix ?? `A number is selected randomly from the integers 1 to ${o.n} inclusive.`} Find the probability that the number ${o.parts.length > 1 ? "is each of the following." : "is the following."}`,
    total: o.n,
    parts: o.parts.map((p) => ({
      prompt: p.prompt,
      fav: favOf(p),
      favTex: p.fav ? `{${p.fav.join(",")}}` : undefined,
      favReason: p.favReason,
    })),
    finalAnswer: o.finalAnswer,
  });
}

/* ------------------------------------------------------------------ */
/* Word letters                                                         */
/* ------------------------------------------------------------------ */

/** A letter chosen from a word; parts specify character predicates. */
export function lettersQ(o: {
  id: string;
  difficulty: Difficulty;
  word: string;
  stemPrefix?: string;
  parts: { prompt: string; chars: string[]; favReason?: string }[];
  finalAnswer: string;
}): Question {
  const counts = new Map<string, number>();
  for (const ch of o.word.toUpperCase())
    counts.set(ch, (counts.get(ch) ?? 0) + 1);
  return finish({
    id: o.id,
    difficulty: o.difficulty,
    stem: `${o.stemPrefix ?? `A letter is selected randomly from the word ${o.word.toUpperCase()}.`} Find the probability of selecting ${o.parts.length > 1 ? "each of the following." : "the following."}`,
    total: o.word.length,
    parts: o.parts.map((p) => {
      const fav = p.chars.reduce(
        (s, c) => s + (counts.get(c.toUpperCase()) ?? 0),
        0,
      );
      return {
        prompt: p.prompt,
        fav,
        favTex: `{${p.chars.join("")}}`,
        favReason: p.favReason,
      };
    }),
    finalAnswer: o.finalAnswer,
  });
}

/* ------------------------------------------------------------------ */
/* Spinner / numbered tickets                                          */
/* ------------------------------------------------------------------ */

/** Spinner or tickets numbered 1..n. */
export function numberedQ(o: {
  id: string;
  difficulty: Difficulty;
  n: number;
  context?: string;
  stemPrefix?: string;
  parts: {
    prompt: string;
    fav?: number[];
    pred?: (x: number) => boolean;
    favReason?: string;
  }[];
  finalAnswer: string;
}): Question {
  const favOf = (p: (typeof o.parts)[0]) =>
    p.fav
      ? p.fav.length
      : Array.from({ length: o.n }, (_, i) => i + 1).filter(p.pred!).length;
  const ctx =
    o.stemPrefix ??
    (o.context ??
      `A spinner is divided into ${o.n} equal sections numbered 1 to ${o.n}.`) +
      ` Find the probability of obtaining ${o.parts.length > 1 ? "each of the following." : "the following."}`;
  return finish({
    id: o.id,
    difficulty: o.difficulty,
    stem: ctx,
    total: o.n,
    parts: o.parts.map((p) => ({
      prompt: p.prompt,
      fav: favOf(p),
      favTex: p.fav ? `{${p.fav.join(",")}}` : undefined,
      favReason: p.favReason,
    })),
    finalAnswer: o.finalAnswer,
  });
}

/* ------------------------------------------------------------------ */
/* Class / group selection                                             */
/* ------------------------------------------------------------------ */

/** Pick one person from a class described by subgroup counts. */
export function classQ(o: {
  id: string;
  difficulty: Difficulty;
  groups: Record<string, number>;
  totalLabel?: string;
  stemPrefix?: string;
  parts: {
    prompt: string;
    favGroups?: string[];
    excludeGroups?: string[];
    fav?: number;
    favTex?: string;
    favReason?: string;
  }[];
  finalAnswer: string;
}): Question {
  const total = Object.values(o.groups).reduce((s, c) => s + c, 0);
  const desc =
    o.stemPrefix ??
    `A class has ${Object.entries(o.groups)
      .map(([g, c]) => `${c} ${g}`)
      .join(" and ")}. One student is selected randomly.`;
  return finish({
    id: o.id,
    difficulty: o.difficulty,
    stem: `${desc} Find the probability that the selected student ${o.parts.length > 1 ? "is each of the following." : "is the following."}`,
    total,
    parts: o.parts.map((p) => {
      let fav = p.fav ?? 0;
      if (p.favGroups)
        fav = p.favGroups.reduce((s, g) => s + (o.groups[g] ?? 0), 0);
      if (p.excludeGroups)
        fav =
          total - p.excludeGroups.reduce((s, g) => s + (o.groups[g] ?? 0), 0);
      return {
        prompt: p.prompt,
        fav,
        favTex: p.favTex ?? `${fav}`,
        favReason: p.favReason,
      };
    }),
    finalAnswer: o.finalAnswer,
  });
}

/* ------------------------------------------------------------------ */
/* Two-stage experiments (with/without replacement, conditional)       */
/* ------------------------------------------------------------------ */

/**
 * Two draws from a multiset. `replace` toggles replacement.
 * Each part describes favourable first/second outcomes via label sets.
 */
export function twoDrawQ(o: {
  id: string;
  difficulty: Difficulty;
  items: Record<string, number>;
  itemNoun?: string;
  replace?: boolean;
  stemPrefix?: string;
  parts: {
    label?: string;
    prompt: string;
    /** favourable labels for draw 1 (default: any) */
    first?: string[];
    /** favourable labels for draw 2 (default: any) */
    second?: string[];
    /** second draw must have the same label as the first */
    same?: boolean;
    /** event holds in either order: (first∈F1,second∈F2) or (first∈F2,second∈F1) */
    either?: boolean;
    /** custom probability as a Frac — overrides counting */
    prob?: Frac;
    probTex?: string;
    working?: string;
  }[];
  finalAnswer: string;
}): Question {
  const entries = Object.entries(o.items);
  const N = entries.reduce((s, [, c]) => s + c, 0);
  const totalPairs = o.replace ? N * N : N * (N - 1);
  /** ordered pairs (a in A, b in B); same-label pairs lose one without replacement */
  const pairsCount = (A?: string[], B?: string[]) => {
    let s = 0;
    for (const [l1, c1] of entries) {
      if (A && !A.includes(l1)) continue;
      for (const [l2, c2] of entries) {
        if (B && !B.includes(l2)) continue;
        s += l1 === l2 && !o.replace ? c1 * (c2 - 1) : c1 * c2;
      }
    }
    return s;
  };
  /** pairs where both draws share a label */
  const samePairs = () =>
    entries.reduce((s, [, c]) => s + (o.replace ? c * c : c * (c - 1)), 0);
  const sameSet = (a?: string[], b?: string[]) =>
    !!a && !!b && a.length === b.length && a.every((x) => b.includes(x));
  const steps: Parameters<typeof ansQ>[0]["lines"] = [];
  const partSpecs: { label: string; prompt: string; marks: number }[] = [];
  const labels = "abcdefghijklmnopqrstuvwxyz";
  const multi = o.parts.length > 1;
  o.parts.forEach((p, i) => {
    const label = p.label ?? labels[i];
    if (multi) partSpecs.push({ label, prompt: p.prompt, marks: 2 });
    if (p.prob) {
      steps.push(
        pst(
          `Apply the given probability for this part.`,
          p.working ?? p.probTex ?? ftex(p.prob),
          "M",
          1,
          multi ? label : undefined,
        ),
        pst(
          `Hence the probability is ${ftex(p.prob)}.`,
          `P=${ftex(p.prob)}`,
          "A",
          multi ? 1 : 2,
          multi ? label : undefined,
        ),
      );
      return;
    }
    let favPairs: number;
    let work: string;
    if (p.same) {
      favPairs = samePairs();
      work = `P=\\frac{${favPairs}}{${o.replace ? `${N}\\times${N}` : `${N}\\times${N - 1}`}}`;
    } else if (p.either && p.first && p.second && !sameSet(p.first, p.second)) {
      favPairs = pairsCount(p.first, p.second) + pairsCount(p.second, p.first);
      work = `P=\\frac{${pairsCount(p.first, p.second)}+${pairsCount(p.second, p.first)}}{${o.replace ? `${N}\\times${N}` : `${N}\\times${N - 1}`}}`;
    } else {
      favPairs = pairsCount(p.first, p.second);
      work = `P=\\frac{${favPairs}}{${o.replace ? `${N}\\times${N}` : `${N}\\times${N - 1}`}}`;
    }
    const prob = fr(favPairs, totalPairs);
    const pl = multi ? label : undefined;
    steps.push(
      pst(
        o.replace
          ? `The draws are independent: multiply the two probabilities.`
          : `Without replacement, count the favourable ordered pairs of draws.`,
        work,
        "M",
        1,
        pl,
      ),
      pst(
        `Hence the probability is ${ftex(prob)}.`,
        `P=${ftex(prob)}`,
        "A",
        1,
        pl,
      ),
    );
  });
  void partSpecs;
  const noun = o.itemNoun ?? "ball";
  return pq({
    id: o.id,
    difficulty: o.difficulty,
    stem: `${
      o.stemPrefix ??
      `A bag contains ${Object.entries(o.items)
        .map(([l, c]) => `${c} ${l} ${noun}${c > 1 ? "s" : ""}`)
        .join(", ")}.`
    } Two ${noun}s are selected ${o.replace ? "with" : "without"} replacement. Find the probability of ${o.parts.length > 1 ? "each of the following." : "the following."}`,
    steps,
    finalAnswer: o.finalAnswer,
    parts: multi ? partSpecs : undefined,
    commonErrors: [
      "Treating draws without replacement as independent.",
      "Forgetting that 'one of each colour' requires two different draws.",
    ],
  });
}

/* ------------------------------------------------------------------ */
/* Two dice / die-and-other enumeration                                */
/* ------------------------------------------------------------------ */

/** Two dice (possibly different sizes); parts give predicates on (a,b). */
export function dice2Q(o: {
  id: string;
  difficulty: Difficulty;
  s1?: number;
  s2?: number;
  stemPrefix?: string;
  parts: {
    prompt: string;
    pred: (a: number, b: number) => boolean;
    favReason?: string;
  }[];
  finalAnswer: string;
}): Question {
  const s1 = o.s1 ?? 6,
    s2 = o.s2 ?? 6;
  const favOf = (p: (typeof o.parts)[0]) => {
    let n = 0;
    for (let a = 1; a <= s1; a++)
      for (let b = 1; b <= s2; b++) if (p.pred(a, b)) n++;
    return n;
  };
  return finish({
    id: o.id,
    difficulty: o.difficulty,
    stem: `${o.stemPrefix ?? `Two fair ${s1 === 6 ? "six-sided" : `${s1}-sided`} dice${s1 === s2 ? "" : ` and ${s2}-sided dice`} are rolled.`} Find the probability that ${o.parts.length > 1 ? "each of the following occurs." : "the following occurs."}`,
    total: s1 * s2,
    totalTex: `${s1}\\times${s2}`,
    parts: o.parts.map((p) => ({
      prompt: p.prompt,
      fav: favOf(p),
      favReason: p.favReason,
    })),
    finalAnswer: o.finalAnswer,
  });
}

/** One die and one spinner/integer 1..m. */
export function dieIntQ(o: {
  id: string;
  difficulty: Difficulty;
  die?: number;
  n: number;
  stemPrefix?: string;
  parts: {
    prompt: string;
    pred: (die: number, x: number) => boolean;
    favReason?: string;
  }[];
  finalAnswer: string;
}): Question {
  const d = o.die ?? 6;
  const favOf = (p: (typeof o.parts)[0]) => {
    let n = 0;
    for (let a = 1; a <= d; a++)
      for (let b = 1; b <= o.n; b++) if (p.pred(a, b)) n++;
    return n;
  };
  return finish({
    id: o.id,
    difficulty: o.difficulty,
    stem: `${o.stemPrefix ?? `A fair six-sided die and a spinner numbered 1 to ${o.n} are used.`} Find the probability that ${o.parts.length > 1 ? "each of the following occurs." : "the following occurs."}`,
    total: d * o.n,
    totalTex: `${d}\\times${o.n}`,
    parts: o.parts.map((p) => ({
      prompt: p.prompt,
      fav: favOf(p),
      favReason: p.favReason,
    })),
    finalAnswer: o.finalAnswer,
  });
}

/* ------------------------------------------------------------------ */
/* Committee / combination selection                                   */
/* ------------------------------------------------------------------ */

const nCrL = (n: number, r: number): number => {
  if (r < 0 || r > n) return 0;
  r = Math.min(r, n - r);
  let num = 1,
    den = 1;
  for (let i = 1; i <= r; i++) {
    num *= n - r + i;
    den *= i;
  }
  return num / den;
};

/**
 * Committee of size k chosen from groups. Total = C(N,k).
 * Each part: `pick` = exact numbers per group (product of combinations),
 * or `fav`/`favTex` for hand-computed counts.
 */
export function committeeQ(o: {
  id: string;
  difficulty: Difficulty;
  groups: Record<string, number>;
  size: number;
  itemNoun?: string;
  stemPrefix?: string;
  parts: {
    label?: string;
    prompt: string;
    pick?: Record<string, number>;
    atLeast?: Record<string, number>;
    fav?: number;
    favTex?: string;
    favReason?: string;
  }[];
  finalAnswer: string;
}): Question {
  const N = Object.values(o.groups).reduce((s, c) => s + c, 0);
  const total = nCrL(N, o.size);
  const noun = o.itemNoun ?? "students";
  const favOf = (p: (typeof o.parts)[0]): { fav: number; tex?: string } => {
    if (p.fav !== undefined) return { fav: p.fav, tex: p.favTex };
    if (p.pick) {
      let fav = 1;
      const bits: string[] = [];
      for (const [g, k] of Object.entries(p.pick)) {
        fav *= nCrL(o.groups[g] ?? 0, k);
        bits.push(`\\binom{${o.groups[g]}}{${k}}`);
      }
      return { fav, tex: bits.join("\\times") };
    }
    if (p.atLeast) {
      // sum over all pick vectors meeting minima — enumerate
      const gs = Object.keys(o.groups);
      let fav = 0;
      const rec = (i: number, left: number, acc: number) => {
        if (i === gs.length) {
          if (left === 0) {
            let ok = true,
              ways = 1;
            // need per-group counts — track via array instead
            void ok;
            void ways;
          }
          return;
        }
        void acc;
      };
      void rec;
      // simpler: iterate over count vectors
      const mins = p.atLeast;
      const ranges = gs.map((g) => [0, Math.min(o.groups[g], o.size)] as const);
      const vec: number[] = new Array(gs.length).fill(0);
      const enumRec = (i: number, left: number) => {
        if (i === gs.length) {
          if (left !== 0) return;
          let ok = true,
            ways = 1;
          gs.forEach((g, j) => {
            if ((vec[j] ?? 0) < (mins[g] ?? 0)) ok = false;
            ways *= nCrL(o.groups[g], vec[j] ?? 0);
          });
          if (ok) fav += ways;
          return;
        }
        for (let k = 0; k <= Math.min(o.groups[gs[i]], left); k++) {
          vec[i] = k;
          enumRec(i + 1, left - k);
        }
      };
      enumRec(0, o.size);
      return { fav, tex: `${fav}` };
    }
    return { fav: 0 };
  };
  const parts = o.parts.map((p) => {
    const { fav, tex } = favOf(p);
    return {
      label: p.label,
      prompt: p.prompt,
      fav,
      favTex: tex ?? `${fav}`,
      favReason: p.favReason,
    };
  });
  return finish({
    id: o.id,
    difficulty: o.difficulty,
    stem: `${
      o.stemPrefix ??
      `A committee of ${o.size} ${noun} is selected from ${Object.entries(
        o.groups,
      )
        .map(([g, c]) => `${c} ${g}`)
        .join(" and ")}.`
    } Find the probability that the committee ${o.parts.length > 1 ? "satisfies each of the following." : "satisfies the following."}`,
    total,
    totalTex: `\\binom{${N}}{${o.size}}=${total}`,
    parts,
    finalAnswer: o.finalAnswer,
  });
}

/* ------------------------------------------------------------------ */
/* Two independent integers / generic product space                    */
/* ------------------------------------------------------------------ */

/** Two values chosen independently from 1..n (with replacement). */
export function intPairQ(o: {
  id: string;
  difficulty: Difficulty;
  n: number;
  domainTex?: string;
  stemPrefix?: string;
  parts: {
    prompt: string;
    pred: (x: number, y: number) => boolean;
    favReason?: string;
  }[];
  finalAnswer: string;
}): Question {
  const favOf = (p: (typeof o.parts)[0]) => {
    let n = 0;
    for (let x = 1; x <= o.n; x++)
      for (let y = 1; y <= o.n; y++) if (p.pred(x, y)) n++;
    return n;
  };
  return finish({
    id: o.id,
    difficulty: o.difficulty,
    stem: `${o.stemPrefix ?? `Two integers are selected independently from ${o.domainTex ?? `the integers 1 to ${o.n} inclusive`}.`} Find the probability that ${o.parts.length > 1 ? "each of the following occurs." : "the following occurs."}`,
    total: o.n * o.n,
    totalTex: `${o.n}^2`,
    parts: o.parts.map((p) => ({
      prompt: p.prompt,
      fav: favOf(p),
      favReason: p.favReason,
    })),
    finalAnswer: o.finalAnswer,
  });
}

/* ------------------------------------------------------------------ */
/* Binomial distribution                                               */
/* ------------------------------------------------------------------ */

const fmt4 = (x: number) => x.toFixed(4);

/**
 * X ~ B(n,p). Each part selects an event:
 *  - `k`:        P(X = k)
 *  - `lo`,`hi`:  P(lo <= X <= hi)
 *  - `lo` only:  P(X >= lo)
 *  - `hi` only:  P(X <= hi)
 *  - `prob`:     explicit override value (used for inverse problems)
 */
export function binQ(o: {
  id: string;
  difficulty: Difficulty;
  n: number;
  p: number;
  stemPrefix?: string;
  variable?: string;
  parts: {
    label?: string;
    prompt: string;
    k?: number;
    lo?: number;
    hi?: number;
    prob?: number;
    probTex?: string;
  }[];
  finalAnswer: string;
}): Question {
  const v = o.variable ?? "X";
  const probOf = (p: (typeof o.parts)[0]): number => {
    if (p.prob !== undefined) return p.prob;
    if (p.k !== undefined) return binomPmf(o.n, o.p, p.k);
    if (p.lo !== undefined && p.hi !== undefined)
      return binomCdf(o.n, o.p, p.hi) - binomCdf(o.n, o.p, p.lo - 1);
    if (p.lo !== undefined) return binomSf(o.n, o.p, p.lo);
    if (p.hi !== undefined) return binomCdf(o.n, o.p, p.hi);
    return 0;
  };
  const texOf = (p: (typeof o.parts)[0]): string => {
    if (p.probTex) return p.probTex;
    if (p.k !== undefined)
      return `\\binom{${o.n}}{${p.k}}(${o.p})^{${p.k}}(${1 - o.p})^{${o.n - p.k}}`;
    if (p.lo !== undefined && p.hi !== undefined)
      return `P(${p.lo}\\le ${v}\\le ${p.hi})`;
    if (p.lo !== undefined) return `P(${v}\\ge ${p.lo})`;
    if (p.hi !== undefined) return `P(${v}\\le ${p.hi})`;
    return "";
  };
  const steps: MarkStep[] = [];
  const partSpecs: { label: string; prompt: string; marks: number }[] = [];
  const labels = "abcdefghijklmnopqrstuvwxyz";
  const multi = o.parts.length > 1;
  o.parts.forEach((p, i) => {
    const label = p.label ?? labels[i];
    if (multi) partSpecs.push({ label, prompt: p.prompt, marks: 2 });
    const pl = multi ? label : undefined;
    const prob = probOf(p);
    steps.push(
      pst(
        `Evaluate the binomial probability for ${p.prompt}.`,
        `${texOf(p)}\\approx${fmt4(prob)}`,
        "M",
        1,
        pl,
      ),
      pst(
        `Hence the probability is ${fmt4(prob)}.`,
        `P\\approx${fmt4(prob)}`,
        "A",
        multi ? 1 : 2,
        pl,
      ),
    );
  });
  return pq({
    id: o.id,
    difficulty: o.difficulty,
    stem: `$${v}\\sim B(${o.n},${o.p})${o.stemPrefix ? `. ${o.stemPrefix}` : "."} Find the probability that ${
      o.parts.length > 1 ? "each of the following occurs." : "the following occurs."
    }`,
    steps,
    parts: multi ? partSpecs : undefined,
    finalAnswer: o.finalAnswer,
  });
}

/* ------------------------------------------------------------------ */
/* Geometric and Poisson distributions                                 */
/* ------------------------------------------------------------------ */

type DistPart = {
  label?: string;
  prompt: string;
  /** P(X = k) */
  k?: number;
  /** P(X <= le) */
  le?: number;
  /** P(X >= ge) */
  ge?: number;
  /** P(X > gt) */
  gt?: number;
  /** P(lo <= X <= hi) */
  lo?: number;
  hi?: number;
  prob?: number;
  probTex?: string;
};

const distSteps = (o: {
  id: string;
  difficulty: Difficulty;
  distTex: string;
  probOf: (p: DistPart) => number;
  texOf: (p: DistPart) => string;
  parts: DistPart[];
  finalAnswer: string;
}): Question => {
  const steps: MarkStep[] = [];
  const partSpecs: { label: string; prompt: string; marks: number }[] = [];
  const labels = "abcdefghijklmnopqrstuvwxyz";
  const multi = o.parts.length > 1;
  o.parts.forEach((p, i) => {
    const label = p.label ?? labels[i];
    if (multi) partSpecs.push({ label, prompt: p.prompt, marks: 2 });
    const pl = multi ? label : undefined;
    const prob = o.probOf(p);
    steps.push(
      pst(
        `Evaluate the distribution probability for ${p.prompt}.`,
        `${o.texOf(p)}\\approx${fmt4(prob)}`,
        "M",
        1,
        pl,
      ),
      pst(
        `Hence the probability is ${fmt4(prob)}.`,
        `P\\approx${fmt4(prob)}`,
        "A",
        multi ? 1 : 2,
        pl,
      ),
    );
  });
  return pq({
    id: o.id,
    difficulty: o.difficulty,
    stem: `${o.distTex} Find the probability that ${
      o.parts.length > 1 ? "each of the following occurs." : "the following occurs."
    }`,
    steps,
    parts: multi ? partSpecs : undefined,
    finalAnswer: o.finalAnswer,
  });
};

/** X ~ Geo(p): number of trials until first success, support k=1,2,... */
export function geoQ(o: {
  id: string;
  difficulty: Difficulty;
  p: number;
  stemPrefix?: string;
  parts: DistPart[];
  finalAnswer: string;
}): Question {
  const cdf = (n: number) => (n >= 1 ? 1 - Math.pow(1 - o.p, n) : 0);
  return distSteps({
    id: o.id,
    difficulty: o.difficulty,
    distTex: `$X\\sim\\mathrm{Geo}(${o.p})${o.stemPrefix ? `. ${o.stemPrefix}` : "."}`,
    probOf: (p) => {
      if (p.prob !== undefined) return p.prob;
      if (p.k !== undefined) return geomPmf(o.p, p.k);
      if (p.lo !== undefined && p.hi !== undefined)
        return cdf(p.hi) - cdf(p.lo - 1);
      if (p.le !== undefined) return cdf(p.le);
      if (p.ge !== undefined) return 1 - cdf(p.ge - 1);
      if (p.gt !== undefined) return Math.pow(1 - o.p, p.gt);
      return 0;
    },
    texOf: (p) => {
      if (p.probTex) return p.probTex;
      if (p.k !== undefined)
        return `(${1 - o.p})^{${p.k - 1}}(${o.p})`;
      if (p.lo !== undefined && p.hi !== undefined)
        return `P(${p.lo}\\le X\\le ${p.hi})`;
      if (p.le !== undefined) return `P(X\\le ${p.le})`;
      if (p.ge !== undefined) return `P(X\\ge ${p.ge})`;
      if (p.gt !== undefined) return `P(X>${p.gt})`;
      return "";
    },
    parts: o.parts,
    finalAnswer: o.finalAnswer,
  });
}

/** X ~ Pois(lambda). */
export function poisQ(o: {
  id: string;
  difficulty: Difficulty;
  lambda: number;
  stemPrefix?: string;
  parts: DistPart[];
  finalAnswer: string;
}): Question {
  return distSteps({
    id: o.id,
    difficulty: o.difficulty,
    distTex: `$X\\sim\\mathrm{Pois}(${o.lambda})${o.stemPrefix ? `. ${o.stemPrefix}` : "."}`,
    probOf: (p) => {
      if (p.prob !== undefined) return p.prob;
      if (p.k !== undefined) return poisPmf(o.lambda, p.k);
      if (p.lo !== undefined && p.hi !== undefined)
        return poisCdf(o.lambda, p.hi) - poisCdf(o.lambda, p.lo - 1);
      if (p.le !== undefined) return poisCdf(o.lambda, p.le);
      if (p.ge !== undefined) return poisSf(o.lambda, p.ge);
      if (p.gt !== undefined) return poisSf(o.lambda, p.gt + 1);
      return 0;
    },
    texOf: (p) => {
      if (p.probTex) return p.probTex;
      if (p.k !== undefined)
        return `\\frac{e^{-${o.lambda}}${o.lambda}^{${p.k}}}{${p.k}!}`;
      if (p.lo !== undefined && p.hi !== undefined)
        return `P(${p.lo}\\le X\\le ${p.hi})`;
      if (p.le !== undefined) return `P(X\\le ${p.le})`;
      if (p.ge !== undefined) return `P(X\\ge ${p.ge})`;
      if (p.gt !== undefined) return `P(X>${p.gt})`;
      return "";
    },
    parts: o.parts,
    finalAnswer: o.finalAnswer,
  });
}
/* ------------------------------------------------------------------ */
/* Normal distribution                                                 */
/* ------------------------------------------------------------------ */

type NormPart = {
  label?: string;
  prompt: string;
  /** P(X < lt) or P(X <= le) */
  lt?: number;
  le?: number;
  /** P(X > gt) or P(X >= ge) */
  gt?: number;
  ge?: number;
  /** P(lo <= X <= hi) */
  lo?: number;
  hi?: number;
  /** find x with P(X < x) = quantile */
  quantile?: number;
  /** explicit override */
  prob?: number;
  probTex?: string;
};

/**
 * X ~ N(mu, sigma^2). Parts select events; with `cc: true` integer bounds are
 * continuity-corrected by 0.5 (for normal approximations to discrete counts).
 */
export function normQ(o: {
  id: string;
  difficulty: Difficulty;
  mu: number;
  sigma: number;
  /** parameter notation for distTex, e.g. "\\mu,\\sigma^2" */
  paramTex?: string;
  stemPrefix?: string;
  cc?: boolean;
  parts: NormPart[];
  finalAnswer: string;
}): Question {
  const z = (x: number) => (x - o.mu) / o.sigma;
  const c = o.cc ? 0.5 : 0;
  const valOf = (p: NormPart): number => {
    if (p.prob !== undefined) return p.prob;
    if (p.quantile !== undefined) return o.mu + o.sigma * normInv(p.quantile);
    if (p.lt !== undefined) return normCdf(z(p.lt - c));
    if (p.le !== undefined) return normCdf(z(p.le + c));
    if (p.gt !== undefined) return 1 - normCdf(z(p.gt + c));
    if (p.ge !== undefined) return 1 - normCdf(z(p.ge - c));
    if (p.lo !== undefined && p.hi !== undefined)
      return normBetween(z(p.lo - c), z(p.hi + c));
    return 0;
  };
  const texOf = (p: NormPart): string => {
    if (p.probTex) return p.probTex;
    if (p.quantile !== undefined) return `x=${o.mu}+${o.sigma}\\,z_{${p.quantile}}`;
    if (p.lt !== undefined) return `P(X<${p.lt})`;
    if (p.le !== undefined) return `P(X\\le${p.le})`;
    if (p.gt !== undefined) return `P(X>${p.gt})`;
    if (p.ge !== undefined) return `P(X\\ge${p.ge})`;
    if (p.lo !== undefined && p.hi !== undefined)
      return `P(${p.lo}\\le X\\le ${p.hi})`;
    return "";
  };
  const steps: MarkStep[] = [];
  const partSpecs: { label: string; prompt: string; marks: number }[] = [];
  const labels = "abcdefghijklmnopqrstuvwxyz";
  const multi = o.parts.length > 1;
  o.parts.forEach((p, i) => {
    const label = p.label ?? labels[i];
    if (multi) partSpecs.push({ label, prompt: p.prompt, marks: 2 });
    const pl = multi ? label : undefined;
    const v = valOf(p);
    const isQuant = p.quantile !== undefined || p.prob !== undefined;
    steps.push(
      pst(
        `Evaluate ${p.prompt} for $X\\sim N(${o.mu},${o.sigma}^2)$.`,
        `${texOf(p)}\\approx${fmt4(v)}`,
        "M",
        1,
        pl,
      ),
      pst(
        isQuant ? `Hence $x\\approx${fmt4(v)}$.` : `Hence the probability is ${fmt4(v)}.`,
        isQuant ? `x\\approx${fmt4(v)}` : `P\\approx${fmt4(v)}`,
        "A",
        multi ? 1 : 2,
        pl,
      ),
    );
  });
  const param = o.paramTex ?? `${o.mu},${o.sigma}^2`;
  return pq({
    id: o.id,
    difficulty: o.difficulty,
    stem: `${o.stemPrefix ?? `Let $X\\sim N(${param})$.`} Find ${
      o.parts.length > 1 ? "each of the following." : "the following."
    }`,
    steps,
    parts: multi ? partSpecs : undefined,
    finalAnswer: o.finalAnswer,
  });
}
