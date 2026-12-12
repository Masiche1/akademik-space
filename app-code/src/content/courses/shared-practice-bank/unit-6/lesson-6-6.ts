import type { Lesson, Question } from "../../../types.ts";
import { tableFigure, withFigure } from "../figures.ts";
import { fracQuestion, openQuestion } from "./alg6.ts";
const C1: Question[] = [];
const C2: Question[] = [];
const C3: Question[] = [];
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s1-q01",
    difficulty: "foundation",
    fracs: [{ num: "2x^2+4x", den: "2" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s1-q02",
    difficulty: "foundation",
    fracs: [{ num: "6x^2+12x", den: "6" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s1-q03",
    difficulty: "foundation",
    fracs: [{ num: "4x^2-8x", den: "4" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s1-q04",
    difficulty: "foundation",
    fracs: [{ num: "10x^2+15x", den: "5" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s1-q05",
    difficulty: "foundation",
    fracs: [{ num: "12x^2-18x", den: "6" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s1-q06",
    difficulty: "foundation",
    fracs: [{ num: "8x^2+20x", den: "4" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s1-q07",
    difficulty: "foundation",
    fracs: [{ num: "15x^2-25x", den: "5" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s1-q08",
    difficulty: "foundation",
    fracs: [{ num: "18x^2+24x", den: "6" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s1-q09",
    difficulty: "foundation",
    fracs: [{ num: "21x^2-14x", den: "7" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s1-q10",
    difficulty: "foundation",
    fracs: [{ num: "24x^2+36x", den: "12" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s2-q01",
    difficulty: "foundation",
    fracs: [{ num: "x^2+3x", den: "x" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s2-q02",
    difficulty: "foundation",
    fracs: [{ num: "x^2+5x", den: "x" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s2-q03",
    difficulty: "foundation",
    fracs: [{ num: "2x^2+6x", den: "2x" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s2-q04",
    difficulty: "foundation",
    fracs: [{ num: "3x^2-9x", den: "3x" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s2-q05",
    difficulty: "foundation",
    fracs: [{ num: "4x^2+12x", den: "4x" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s2-q06",
    difficulty: "foundation",
    fracs: [{ num: "5x^2-15x", den: "5x" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s2-q07",
    difficulty: "foundation",
    fracs: [{ num: "6x^2+18x", den: "3x" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s2-q08",
    difficulty: "foundation",
    fracs: [{ num: "8x^2-24x", den: "4x" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s2-q09",
    difficulty: "foundation",
    fracs: [{ num: "10x^2+25x", den: "5x" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s2-q10",
    difficulty: "foundation",
    fracs: [{ num: "12x^2-30x", den: "6x" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s3-q01",
    difficulty: "foundation",
    fracs: [{ num: "x^2+5x+6", den: "x+2" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s3-q02",
    difficulty: "foundation",
    fracs: [{ num: "x^2+7x+12", den: "x+3" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s3-q03",
    difficulty: "foundation",
    fracs: [{ num: "x^2+8x+15", den: "x+3" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s3-q04",
    difficulty: "foundation",
    fracs: [{ num: "x^2+9x+20", den: "x+4" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s3-q05",
    difficulty: "foundation",
    fracs: [{ num: "x^2+6x+8", den: "x+2" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s3-q06",
    difficulty: "foundation",
    fracs: [{ num: "x^2+10x+21", den: "x+3" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s3-q07",
    difficulty: "foundation",
    fracs: [{ num: "x^2+11x+30", den: "x+5" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s3-q08",
    difficulty: "foundation",
    fracs: [{ num: "x^2+12x+35", den: "x+7" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s3-q09",
    difficulty: "foundation",
    fracs: [{ num: "x^2+13x+40", den: "x+5" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s3-q10",
    difficulty: "foundation",
    fracs: [{ num: "x^2+14x+48", den: "x+6" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s4-q01",
    difficulty: "core",
    fracs: [{ num: "x^2-5x+6", den: "x-2" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s4-q02",
    difficulty: "core",
    fracs: [{ num: "x^2-7x+12", den: "x-3" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s4-q03",
    difficulty: "core",
    fracs: [{ num: "x^2-8x+15", den: "x-3" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s4-q04",
    difficulty: "core",
    fracs: [{ num: "x^2-9x+20", den: "x-4" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s4-q05",
    difficulty: "core",
    fracs: [{ num: "x^2-6x+8", den: "x-2" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s4-q06",
    difficulty: "core",
    fracs: [{ num: "x^2-10x+21", den: "x-3" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s4-q07",
    difficulty: "core",
    fracs: [{ num: "x^2-11x+30", den: "x-5" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s4-q08",
    difficulty: "core",
    fracs: [{ num: "x^2-12x+35", den: "x-7" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s4-q09",
    difficulty: "core",
    fracs: [{ num: "x^2-13x+40", den: "x-5" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s4-q10",
    difficulty: "core",
    fracs: [{ num: "x^2-14x+48", den: "x-6" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s5-q01",
    difficulty: "core",
    fracs: [{ num: "x^2+x-6", den: "x+3" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s5-q02",
    difficulty: "core",
    fracs: [{ num: "x^2+2x-8", den: "x+4" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s5-q03",
    difficulty: "core",
    fracs: [{ num: "x^2+3x-10", den: "x-2" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s5-q04",
    difficulty: "core",
    fracs: [{ num: "x^2+4x-12", den: "x+6" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s5-q05",
    difficulty: "core",
    fracs: [{ num: "x^2-x-12", den: "x-4" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s5-q06",
    difficulty: "core",
    fracs: [{ num: "x^2-2x-15", den: "x+3" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s5-q07",
    difficulty: "core",
    fracs: [{ num: "x^2-3x-18", den: "x-6" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s5-q08",
    difficulty: "core",
    fracs: [{ num: "x^2-4x-21", den: "x+3" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s5-q09",
    difficulty: "core",
    fracs: [{ num: "x^2+5x-24", den: "x-3" }],
    ops: [],
  }),
);
C1.push(
  fracQuestion({
    id: "bank-u6-frac-s5-q10",
    difficulty: "core",
    fracs: [{ num: "x^2-5x-24", den: "x+3" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s6-q01",
    difficulty: "core",
    fracs: [{ num: "x^2+5x+6", den: "x^2+4x+3" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s6-q02",
    difficulty: "core",
    fracs: [{ num: "x^2+7x+12", den: "x^2+5x+6" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s6-q03",
    difficulty: "core",
    fracs: [{ num: "x^2+8x+15", den: "x^2+6x+8" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s6-q04",
    difficulty: "core",
    fracs: [{ num: "x^2+9x+20", den: "x^2+7x+12" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s6-q05",
    difficulty: "core",
    fracs: [{ num: "x^2+6x+8", den: "x^2+5x+6" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s6-q06",
    difficulty: "core",
    fracs: [{ num: "x^2+10x+21", den: "x^2+8x+15" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s6-q07",
    difficulty: "core",
    fracs: [{ num: "x^2+11x+30", den: "x^2+9x+20" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s6-q08",
    difficulty: "core",
    fracs: [{ num: "x^2+12x+35", den: "x^2+10x+21" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s6-q09",
    difficulty: "core",
    fracs: [{ num: "x^2+13x+40", den: "x^2+11x+30" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s6-q10",
    difficulty: "core",
    fracs: [{ num: "x^2+14x+48", den: "x^2+12x+35" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s7-q01",
    difficulty: "core",
    fracs: [{ num: "x^2-25", den: "x+5" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s7-q02",
    difficulty: "core",
    fracs: [{ num: "x^2-49", den: "x-7" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s7-q03",
    difficulty: "core",
    fracs: [{ num: "x^2-64", den: "x+8" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s7-q04",
    difficulty: "core",
    fracs: [{ num: "4x^2-9", den: "2x+3" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s7-q05",
    difficulty: "core",
    fracs: [{ num: "9x^2-16", den: "3x-4" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s7-q06",
    difficulty: "core",
    fracs: [{ num: "25x^2-36", den: "5x+6" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s7-q07",
    difficulty: "core",
    fracs: [{ num: "16x^2-81", den: "4x-9" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s7-q08",
    difficulty: "core",
    fracs: [{ num: "49x^2-100", den: "7x+10" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s7-q09",
    difficulty: "core",
    fracs: [{ num: "100x^2-121", den: "10x-11" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s7-q10",
    difficulty: "core",
    fracs: [{ num: "121x^2-144", den: "11x+12" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s8-q01",
    difficulty: "core",
    fracs: [{ num: "2x^2+7x+3", den: "2x+1" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s8-q02",
    difficulty: "core",
    fracs: [{ num: "2x^2+9x+10", den: "2x+5" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s8-q03",
    difficulty: "core",
    fracs: [{ num: "3x^2+10x+8", den: "3x+4" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s8-q04",
    difficulty: "core",
    fracs: [{ num: "3x^2+11x+6", den: "3x+2" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s8-q05",
    difficulty: "core",
    fracs: [{ num: "4x^2+11x+6", den: "2x+3" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s8-q06",
    difficulty: "core",
    fracs: [{ num: "5x^2+13x+6", den: "5x+3" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s8-q07",
    difficulty: "core",
    fracs: [{ num: "2x^2-7x+3", den: "2x-1" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s8-q08",
    difficulty: "core",
    fracs: [{ num: "3x^2-10x+8", den: "3x-4" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s8-q09",
    difficulty: "core",
    fracs: [{ num: "4x^2-12x+9", den: "2x-3" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s8-q10",
    difficulty: "core",
    fracs: [{ num: "6x^2+11x+3", den: "3x+1" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s9-q01",
    difficulty: "core",
    fracs: [{ num: "x^2+5x+6", den: "x^2+7x+12" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s9-q02",
    difficulty: "core",
    fracs: [{ num: "x^2-5x+6", den: "x^2-7x+12" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s9-q03",
    difficulty: "core",
    fracs: [{ num: "x^2+x-6", den: "x^2+4x+3" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s9-q04",
    difficulty: "core",
    fracs: [{ num: "x^2-4x-12", den: "x^2-7x+12" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s9-q05",
    difficulty: "core",
    fracs: [{ num: "x^2+3x-10", den: "x^2-4x-12" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s9-q06",
    difficulty: "core",
    fracs: [{ num: "x^2-9", den: "x^2+5x+6" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s9-q07",
    difficulty: "core",
    fracs: [{ num: "x^2-16", den: "x^2-2x-8" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s9-q08",
    difficulty: "core",
    fracs: [{ num: "x^2+6x+9", den: "x^2-9" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s9-q09",
    difficulty: "core",
    fracs: [{ num: "x^2-4x+4", den: "x^2-4" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s9-q10",
    difficulty: "core",
    fracs: [{ num: "x^2+2x-15", den: "x^2-25" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s10-q01",
    difficulty: "challenge",
    fracs: [{ num: "x^2+6x+9", den: "x+3" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s10-q02",
    difficulty: "challenge",
    fracs: [{ num: "x^2-8x+16", den: "x-4" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s10-q03",
    difficulty: "challenge",
    fracs: [{ num: "4x^2+12x+9", den: "2x+3" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s10-q04",
    difficulty: "challenge",
    fracs: [{ num: "9x^2-24x+16", den: "3x-4" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s10-q05",
    difficulty: "challenge",
    fracs: [{ num: "25x^2+30x+9", den: "5x+3" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s10-q06",
    difficulty: "challenge",
    fracs: [{ num: "16x^2-40x+25", den: "4x-5" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s10-q07",
    difficulty: "challenge",
    fracs: [{ num: "36x^2+60x+25", den: "6x+5" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s10-q08",
    difficulty: "challenge",
    fracs: [{ num: "49x^2-70x+25", den: "7x-5" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s10-q09",
    difficulty: "challenge",
    fracs: [{ num: "x^2-10x+25", den: "x-5" }],
    ops: [],
  }),
);
C2.push(
  fracQuestion({
    id: "bank-u6-frac-s10-q10",
    difficulty: "challenge",
    fracs: [{ num: "4x^2-20x+25", den: "2x-5" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s11-q01",
    difficulty: "challenge",
    fracs: [{ num: "x^2+5x+6", den: "x^2-9" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s11-q02",
    difficulty: "challenge",
    fracs: [{ num: "x^2-4x+4", den: "x^2-16" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s11-q03",
    difficulty: "challenge",
    fracs: [{ num: "2x^2+7x+3", den: "x^2-1" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s11-q04",
    difficulty: "challenge",
    fracs: [{ num: "3x^2+10x+8", den: "x^2-4" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s11-q05",
    difficulty: "challenge",
    fracs: [{ num: "x^2-9", den: "2x^2+5x+3" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s11-q06",
    difficulty: "challenge",
    fracs: [{ num: "4x^2-25", den: "2x^2+7x+5" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s11-q07",
    difficulty: "challenge",
    fracs: [{ num: "9x^2-16", den: "3x^2+8x+4" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s11-q08",
    difficulty: "challenge",
    fracs: [{ num: "x^2-25", den: "x^2+2x-15" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s11-q09",
    difficulty: "challenge",
    fracs: [{ num: "4x^2-12x+9", den: "4x^2-9" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s11-q10",
    difficulty: "challenge",
    fracs: [{ num: "9x^2-30x+25", den: "9x^2-25" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s12-q01",
    difficulty: "challenge",
    fracs: [{ num: "x^2+3x", den: "x^2+5x+6" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s12-q02",
    difficulty: "challenge",
    fracs: [{ num: "2x^2-8x", den: "x^2-16" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s12-q03",
    difficulty: "challenge",
    fracs: [{ num: "3x^2+9x", den: "x^2+5x+6" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s12-q04",
    difficulty: "challenge",
    fracs: [{ num: "4x^2-16", den: "2x^2+6x+4" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s12-q05",
    difficulty: "challenge",
    fracs: [{ num: "5x^2-20x", den: "x^2-16" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s12-q06",
    difficulty: "challenge",
    fracs: [{ num: "6x^2+18x", den: "3x^2+12x+9" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s12-q07",
    difficulty: "challenge",
    fracs: [{ num: "2x^2-18", den: "x^2-6x+9" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s12-q08",
    difficulty: "challenge",
    fracs: [{ num: "3x^2-12x+12", den: "x^2-4" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s12-q09",
    difficulty: "challenge",
    fracs: [{ num: "4x^2-25", den: "2x^2+7x+5" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s12-q10",
    difficulty: "challenge",
    fracs: [{ num: "6x^2-24", den: "3x^2-12x+12" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s13-q01",
    difficulty: "challenge",
    fracs: [{ num: "x^2-y^2", den: "x+y" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s13-q02",
    difficulty: "challenge",
    fracs: [{ num: "a^2-b^2", den: "a-b" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s13-q03",
    difficulty: "challenge",
    fracs: [{ num: "x^2+5xy+6y^2", den: "x+2y" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s13-q04",
    difficulty: "challenge",
    fracs: [{ num: "a^2+7ab+12b^2", den: "a+3b" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s13-q05",
    difficulty: "challenge",
    fracs: [{ num: "x^2-9y^2", den: "x-3y" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s13-q06",
    difficulty: "challenge",
    fracs: [{ num: "4a^2-25b^2", den: "2a+5b" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s13-q07",
    difficulty: "challenge",
    fracs: [{ num: "2x^2+7xy+3y^2", den: "2x+y" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s13-q08",
    difficulty: "challenge",
    fracs: [{ num: "3a^2+10ab+8b^2", den: "3a+4b" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s13-q09",
    difficulty: "challenge",
    fracs: [{ num: "x^2-xy-6y^2", den: "x-3y" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s13-q10",
    difficulty: "challenge",
    fracs: [{ num: "4m^2-12mn+9n^2", den: "2m-3n" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s14-q01",
    difficulty: "challenge",
    fracs: [{ num: "x^2+7x+12", den: "x^2-16" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s14-q02",
    difficulty: "challenge",
    fracs: [{ num: "2x^2+5x-3", den: "x^2-1" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s14-q03",
    difficulty: "challenge",
    fracs: [{ num: "3x^2-12x+12", den: "x^2-4" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s14-q04",
    difficulty: "challenge",
    fracs: [{ num: "4x^2-25", den: "2x^2-7x+5" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s14-q05",
    difficulty: "challenge",
    fracs: [{ num: "x^2-2x-15", den: "x^2-25" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s14-q06",
    difficulty: "challenge",
    fracs: [{ num: "6x^2+13x+6", den: "3x^2+7x+2" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s14-q07",
    difficulty: "challenge",
    fracs: [{ num: "8x^2-2", den: "4x^2+4x+1" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s14-q08",
    difficulty: "challenge",
    fracs: [{ num: "9x^2-24x+16", den: "3x^2-7x+4" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s14-q09",
    difficulty: "challenge",
    fracs: [{ num: "2x^2-18", den: "x^2+2x-15" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s14-q10",
    difficulty: "challenge",
    fracs: [{ num: "5x^2-20", den: "5x^2+5x-30" }],
    ops: [],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s15-q01",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-4x+4", den: "x^2-4" },
      { num: "x+2", den: "x-2" },
    ],
    ops: ["*"],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s15-q02",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-9", den: "x^2+5x+6" },
      { num: "x+3", den: "x-3" },
    ],
    ops: ["*"],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s15-q03",
    difficulty: "challenge",
    fracs: [
      { num: "x^2+7x+12", den: "x^2-9" },
      { num: "x+4", den: "x-3" },
    ],
    ops: ["/"],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s15-q04",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-16", den: "x^2+8x+16" },
      { num: "x+4", den: "x-4" },
    ],
    ops: ["*"],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s15-q05",
    difficulty: "challenge",
    fracs: [
      { num: "x^2+3x-10", den: "x^2-4x-12" },
      { num: "x+5", den: "x-6" },
    ],
    ops: ["/"],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s15-q06",
    difficulty: "challenge",
    fracs: [
      { num: "2x^2+7x+3", den: "x^2-1" },
      { num: "x-1", den: "2x+1" },
    ],
    ops: ["*"],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s15-q07",
    difficulty: "challenge",
    fracs: [
      { num: "3x^2-12", den: "x^2-4x+4" },
      { num: "3x+6", den: "x-2" },
    ],
    ops: ["/"],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s15-q08",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-25", den: "x^2+2x-15" },
      { num: "x+5", den: "x-5" },
    ],
    ops: ["*"],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s15-q09",
    difficulty: "challenge",
    fracs: [
      { num: "2x^2-8x", den: "x^2-16" },
      { num: "2x", den: "x+4" },
    ],
    ops: ["/"],
  }),
);
C3.push(
  fracQuestion({
    id: "bank-u6-frac-s15-q10",
    difficulty: "challenge",
    fracs: [
      { num: "x^2-6x+9", den: "x^2-9" },
      { num: "x+3", den: "x-3" },
    ],
    ops: ["*"],
  }),
);
const lesson66Content = {
  sections: [
    {
      heading: "Factorise first",
      figure: tableFigure(
        [
          {
            title: "Check: $\\frac{2x^2+4x}{2}$ vs $x^2+2x$",
            columns: ["$x$", "$\\frac{2x^2+4x}{2}$", "$x^2+2x$"],
            rows: [
              ["1", "3", "3"],
              ["2", "8", "8"],
              ["3", "15", "15"],
            ],
          },
        ],
        "The two columns agree — the fraction simplifies to $x^2+2x$.",
      ),
      body: "Never cancel terms that are merely added or subtracted \u2014 factorise numerator and denominator, then cancel common factors.",
    },
    {
      heading: "Difference of two squares",
      body: "$x^2-a^2=(x-a)(x+a)$ is the key pattern for many denominators.",
    },
    {
      heading: "Chains of fractions",
      body: "When fractions are multiplied or divided, factorise every numerator and denominator first, cancel across the whole expression, then state the restrictions.",
    },
  ],
  keyFormulas: [
    {
      name: "Cancellation",
      statement: "$\\frac{ac}{bc}=\\frac{a}{b}$ for $c\\neq0$.",
    },
    { name: "Difference of squares", statement: "$x^2-a^2=(x-a)(x+a)$." },
    {
      name: "Restrictions",
      statement: "Exclude values making any denominator zero.",
    },
  ],
  workedExample: {
    problem: "Simplify $\\frac{x^2-9}{x^2+5x+6}$.",
    solution:
      "Factorise: $\\frac{(x-3)(x+3)}{(x+2)(x+3)}$. Cancel $(x+3)$: $\\frac{x-3}{x+2}$, with $x\\neq-3,-2$.",
    figure: tableFigure(
      [
        {
          title: "Check: $\\frac{x^2-9}{x^2+5x+6}$ vs $\\frac{x-3}{x+2}$",
          columns: ["$x$", "$\\frac{x^2-9}{x^2+5x+6}$", "$\\frac{x-3}{x+2}$"],
          rows: [
            ["0", "$-\\frac32$", "$-\\frac32$"],
            ["1", "$-\\frac23$", "$-\\frac23$"],
            ["4", "$\\frac16$", "$\\frac16$"],
            ["5", "$\\frac27$", "$\\frac27$"],
          ],
        },
      ],
      "The columns agree wherever both expressions are defined.",
    ),
  },
};

const eqStep = (
  reasoning: string,
  working: string,
  markCode: "M" | "A" | "R",
  marks = 1,
) => ({
  reasoning,
  working,
  markCode,
  marks,
});

C1.push(
  withFigure(
    openQuestion({
      id: "bank-u6-frac-fig-q01",
      difficulty: "foundation",
      stem: "The table shows values of $\\frac{3x^2+6x}{3x}$ and of $x+2$. Write $\\frac{3x^2+6x}{3x}$ in its simplest form.",
      steps: [
        eqStep(
          "Take out the common factor $3x$: $\\frac{3x(x+2)}{3x}$.",
          "$x+2$",
          "M",
        ),
        eqStep("Cancel $3x$ (for $x\\neq0$).", "$x+2$", "A"),
      ],
      finalAnswer: "$x+2$",
      commonErrors: [
        "Cancelling only the 3's and leaving $\\frac{x^2+6x}{x}$ — factorise first.",
      ],
    }),
    tableFigure(
      [
        {
          title: "Values of $\\frac{3x^2+6x}{3x}$ and $x+2$",
          columns: ["$x$", "$\\frac{3x^2+6x}{3x}$", "$x+2$"],
          rows: [
            ["1", "3", "3"],
            ["2", "4", "4"],
            ["3", "5", "5"],
          ],
        },
      ],
      "The columns agree, confirming the simplified form.",
    ),
  ),
);

C2.push(
  withFigure(
    openQuestion({
      id: "bank-u6-frac-fig-q02",
      difficulty: "core",
      stem: "The table shows values of $\\frac{x^2-16}{x+4}$ and of $x-4$. Write $\\frac{x^2-16}{x+4}$ in its simplest form.",
      steps: [
        eqStep(
          "Factorise the numerator as a difference of two squares: $(x-4)(x+4)$.",
          "$\\frac{(x-4)(x+4)}{x+4}$",
          "M",
        ),
        eqStep("Cancel $(x+4)$ (for $x\\neq-4$).", "$x-4$", "A"),
      ],
      finalAnswer: "$x-4$",
      commonErrors: [
        "Cancelling the 16 and 4 term-by-term — only common FACTORS cancel.",
      ],
    }),
    tableFigure(
      [
        {
          title: "Values of $\\frac{x^2-16}{x+4}$ and $x-4$",
          columns: ["$x$", "$\\frac{x^2-16}{x+4}$", "$x-4$"],
          rows: [
            ["0", "$-4$", "$-4$"],
            ["1", "$-3$", "$-3$"],
            ["5", "$1$", "$1$"],
          ],
        },
      ],
      "The columns agree wherever both expressions are defined.",
    ),
  ),
);

C3.push(
  withFigure(
    openQuestion({
      id: "bank-u6-frac-fig-q03",
      difficulty: "challenge",
      stem: "The table shows values of $\\frac{x^2-9}{x+3} \\div \\frac{x-3}{x+1}$ and of $x+1$. Simplify the expression completely.",
      steps: [
        eqStep(
          "Factorise and invert the divisor: $\\frac{(x-3)(x+3)}{x+3} \\times \\frac{x+1}{x-3}$.",
          "$\\frac{(x-3)(x+3)(x+1)}{(x+3)(x-3)}$",
          "M",
        ),
        eqStep("Cancel $(x+3)$ and $(x-3)$.", "$x+1$", "A"),
      ],
      finalAnswer: "$x+1$",
      commonErrors: [
        "Dividing by the second fraction without inverting it first.",
      ],
    }),
    tableFigure(
      [
        {
          title:
            "Values of $\\frac{x^2-9}{x+3} \\div \\frac{x-3}{x+1}$ and $x+1$",
          columns: ["$x$", "Expression", "$x+1$"],
          rows: [
            ["0", "1", "1"],
            ["2", "3", "3"],
            ["4", "5", "5"],
          ],
        },
      ],
      "The columns agree wherever both expressions are defined.",
    ),
  ),
);

export const lesson66: Lesson = {
  id: "bank-u6-algebraic-fractions",
  code: "6-6",
  title: "Simplifying Algebraic Fractions",
  goal: "I CAN simplify algebraic fractions by factorising numerator and denominator and cancelling common factors, including chains of fractions.",
  standards: ["HSA-REI.B.3", "HSA-SSE.A.2"],
  vocabulary: [
    {
      term: "Algebraic fraction",
      definition:
        "A fraction in which the numerator and/or denominator contains algebraic expressions.",
    },
    {
      term: "Restrictions",
      definition:
        "Values of the variable that make a denominator zero; the expression is undefined there.",
    },
  ],
  concepts: [
    {
      id: "bank-u6-frac-c1",
      title: "Common factors and simple quadratics",
      skill:
        "Take out common factors and cancel linear factors after factorising quadratics.",
      lesson: lesson66Content,
      questions: C1,
    },
    {
      id: "bank-u6-frac-c2",
      title: "Quadratics, difference of squares and coefficients",
      skill:
        "Handle harder factorisations including $ax^2+bx+c$ and difference-of-two-squares patterns.",
      lesson: lesson66Content,
      questions: C2,
    },
    {
      id: "bank-u6-frac-c3",
      title: "Chains and mixed challenges",
      skill:
        "Simplify products and quotients of several fractions, stating restrictions.",
      lesson: lesson66Content,
      questions: C3,
    },
  ],
};
