import type { Lesson, Question } from "../../../types.ts";
import type { DiagramSpecInput } from "../../../../explainer/schema.ts";
import { valuesTable, withFigure } from "../figures.ts";
import { expandQuestion, openQuestion } from "./alg6.ts";
const C1: Question[] = [];
const C2: Question[] = [];
const C3: Question[] = [];
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s1-q01",
    difficulty: "foundation",
    expr: "2(x+3)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s1-q02",
    difficulty: "foundation",
    expr: "3(x+4)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s1-q03",
    difficulty: "foundation",
    expr: "4(x+5)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s1-q04",
    difficulty: "foundation",
    expr: "5(x+2)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s1-q05",
    difficulty: "foundation",
    expr: "6(x+7)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s1-q06",
    difficulty: "foundation",
    expr: "3(a+6)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s1-q07",
    difficulty: "foundation",
    expr: "4(y+8)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s1-q08",
    difficulty: "foundation",
    expr: "7(m+3)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s1-q09",
    difficulty: "foundation",
    expr: "8(p+2)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s1-q10",
    difficulty: "foundation",
    expr: "9(t+5)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s2-q01",
    difficulty: "foundation",
    expr: "2(x-3)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s2-q02",
    difficulty: "foundation",
    expr: "3(x-5)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s2-q03",
    difficulty: "foundation",
    expr: "4(x-2)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s2-q04",
    difficulty: "foundation",
    expr: "5(x-6)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s2-q05",
    difficulty: "foundation",
    expr: "6(x-4)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s2-q06",
    difficulty: "foundation",
    expr: "3(a-7)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s2-q07",
    difficulty: "foundation",
    expr: "4(y-9)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s2-q08",
    difficulty: "foundation",
    expr: "7(m-5)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s2-q09",
    difficulty: "foundation",
    expr: "8(p-3)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s2-q10",
    difficulty: "foundation",
    expr: "9(t-4)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s3-q01",
    difficulty: "core",
    expr: "-2(x+3)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s3-q02",
    difficulty: "core",
    expr: "-3(x+5)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s3-q03",
    difficulty: "core",
    expr: "-4(x-2)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s3-q04",
    difficulty: "core",
    expr: "-5(x-4)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s3-q05",
    difficulty: "core",
    expr: "-6(2x+3)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s3-q06",
    difficulty: "core",
    expr: "-3(2a-5)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s3-q07",
    difficulty: "core",
    expr: "-4(3y+2)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s3-q08",
    difficulty: "core",
    expr: "-7(2m-3)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s3-q09",
    difficulty: "core",
    expr: "-5(3p-4)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s3-q10",
    difficulty: "core",
    expr: "-8(2t+1)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s4-q01",
    difficulty: "core",
    expr: "2(x+3)+4",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s4-q02",
    difficulty: "core",
    expr: "3(x-2)+5",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s4-q03",
    difficulty: "core",
    expr: "4(2x+1)-3",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s4-q04",
    difficulty: "core",
    expr: "5(x+4)-2x",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s4-q05",
    difficulty: "core",
    expr: "3(2a-5)+4a",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s4-q06",
    difficulty: "core",
    expr: "2(3y+4)-5y",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s4-q07",
    difficulty: "core",
    expr: "4(2m-3)+3m",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s4-q08",
    difficulty: "core",
    expr: "5(3p+2)-4p",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s4-q09",
    difficulty: "core",
    expr: "6(2t-1)+3t",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s4-q10",
    difficulty: "core",
    expr: "7(2x+3)-5x+4",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s5-q01",
    difficulty: "core",
    expr: "(x+2)(x+3)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s5-q02",
    difficulty: "core",
    expr: "(x+4)(x+5)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s5-q03",
    difficulty: "core",
    expr: "(x+1)(x+6)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s5-q04",
    difficulty: "core",
    expr: "(x+3)(x+7)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s5-q05",
    difficulty: "core",
    expr: "(x+2)(x+8)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s5-q06",
    difficulty: "core",
    expr: "(x+5)(x+6)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s5-q07",
    difficulty: "core",
    expr: "(x+4)(x+7)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s5-q08",
    difficulty: "core",
    expr: "(x+3)(x+9)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s5-q09",
    difficulty: "core",
    expr: "(x+6)(x+8)",
  }),
);
C1.push(
  expandQuestion({
    id: "bank-u6-exp-s5-q10",
    difficulty: "core",
    expr: "(x+5)(x+9)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s6-q01",
    difficulty: "core",
    expr: "(x-2)(x-3)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s6-q02",
    difficulty: "core",
    expr: "(x-4)(x-5)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s6-q03",
    difficulty: "core",
    expr: "(x-1)(x-6)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s6-q04",
    difficulty: "core",
    expr: "(x-3)(x-7)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s6-q05",
    difficulty: "core",
    expr: "(x-2)(x-8)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s6-q06",
    difficulty: "core",
    expr: "(x-5)(x-6)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s6-q07",
    difficulty: "core",
    expr: "(x-4)(x-7)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s6-q08",
    difficulty: "core",
    expr: "(x-3)(x-9)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s6-q09",
    difficulty: "core",
    expr: "(x-6)(x-8)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s6-q10",
    difficulty: "core",
    expr: "(x-5)(x-9)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s7-q01",
    difficulty: "core",
    expr: "(x+3)(x-2)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s7-q02",
    difficulty: "core",
    expr: "(x+4)(x-5)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s7-q03",
    difficulty: "core",
    expr: "(x-3)(x+6)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s7-q04",
    difficulty: "core",
    expr: "(x-7)(x+2)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s7-q05",
    difficulty: "core",
    expr: "(x+5)(x-4)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s7-q06",
    difficulty: "core",
    expr: "(x-6)(x+3)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s7-q07",
    difficulty: "core",
    expr: "(x+8)(x-2)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s7-q08",
    difficulty: "core",
    expr: "(x-5)(x+7)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s7-q09",
    difficulty: "core",
    expr: "(x+9)(x-4)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s7-q10",
    difficulty: "core",
    expr: "(x-8)(x+5)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s8-q01",
    difficulty: "core",
    expr: "(2x+1)(x+3)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s8-q02",
    difficulty: "core",
    expr: "(2x+3)(x+4)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s8-q03",
    difficulty: "core",
    expr: "(3x+2)(x+5)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s8-q04",
    difficulty: "core",
    expr: "(4x+1)(x+2)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s8-q05",
    difficulty: "core",
    expr: "(3x+4)(2x+1)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s8-q06",
    difficulty: "core",
    expr: "(2x+5)(3x+2)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s8-q07",
    difficulty: "core",
    expr: "(4x+3)(2x+5)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s8-q08",
    difficulty: "core",
    expr: "(5x+2)(2x+3)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s8-q09",
    difficulty: "core",
    expr: "(3x+5)(4x+1)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s8-q10",
    difficulty: "core",
    expr: "(5x+4)(3x+2)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s9-q01",
    difficulty: "core",
    expr: "(2x-1)(x+3)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s9-q02",
    difficulty: "core",
    expr: "(3x-2)(x+4)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s9-q03",
    difficulty: "core",
    expr: "(2x+5)(x-3)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s9-q04",
    difficulty: "core",
    expr: "(4x-3)(x+2)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s9-q05",
    difficulty: "core",
    expr: "(3x+1)(2x-5)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s9-q06",
    difficulty: "core",
    expr: "(2x-3)(3x+4)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s9-q07",
    difficulty: "core",
    expr: "(5x-2)(2x-1)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s9-q08",
    difficulty: "core",
    expr: "(4x+3)(2x-5)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s9-q09",
    difficulty: "core",
    expr: "(3x-4)(5x+2)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s9-q10",
    difficulty: "core",
    expr: "(5x-3)(3x-2)",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s10-q01",
    difficulty: "challenge",
    expr: "(x+2)^2",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s10-q02",
    difficulty: "challenge",
    expr: "(x+4)^2",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s10-q03",
    difficulty: "challenge",
    expr: "(x+5)^2",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s10-q04",
    difficulty: "challenge",
    expr: "(x-3)^2",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s10-q05",
    difficulty: "challenge",
    expr: "(x-6)^2",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s10-q06",
    difficulty: "challenge",
    expr: "(2x+3)^2",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s10-q07",
    difficulty: "challenge",
    expr: "(3x+2)^2",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s10-q08",
    difficulty: "challenge",
    expr: "(2x-5)^2",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s10-q09",
    difficulty: "challenge",
    expr: "(4x-3)^2",
  }),
);
C2.push(
  expandQuestion({
    id: "bank-u6-exp-s10-q10",
    difficulty: "challenge",
    expr: "(5x+2)^2",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s11-q01",
    difficulty: "challenge",
    expr: "(x+3)(x-3)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s11-q02",
    difficulty: "challenge",
    expr: "(x+5)(x-5)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s11-q03",
    difficulty: "challenge",
    expr: "(x+7)(x-7)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s11-q04",
    difficulty: "challenge",
    expr: "(2x+3)(2x-3)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s11-q05",
    difficulty: "challenge",
    expr: "(3x+4)(3x-4)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s11-q06",
    difficulty: "challenge",
    expr: "(4x+5)(4x-5)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s11-q07",
    difficulty: "challenge",
    expr: "(5a+2)(5a-2)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s11-q08",
    difficulty: "challenge",
    expr: "(3y+7)(3y-7)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s11-q09",
    difficulty: "challenge",
    expr: "(6m+1)(6m-1)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s11-q10",
    difficulty: "challenge",
    expr: "(7p+3)(7p-3)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s12-q01",
    difficulty: "challenge",
    expr: "(x+2)(y+3)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s12-q02",
    difficulty: "challenge",
    expr: "(a+4)(b+5)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s12-q03",
    difficulty: "challenge",
    expr: "(m+3)(n+2)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s12-q04",
    difficulty: "challenge",
    expr: "(2x+3)(y+4)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s12-q05",
    difficulty: "challenge",
    expr: "(3a+2)(b+5)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s12-q06",
    difficulty: "challenge",
    expr: "(2m-3)(n+4)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s12-q07",
    difficulty: "challenge",
    expr: "(x-5)(2y+3)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s12-q08",
    difficulty: "challenge",
    expr: "(3p+4)(2q-1)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s12-q09",
    difficulty: "challenge",
    expr: "(2a-5)(3b-2)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s12-q10",
    difficulty: "challenge",
    expr: "(4m+3)(2n+5)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s13-q01",
    difficulty: "challenge",
    expr: "2(x+3)(x+4)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s13-q02",
    difficulty: "challenge",
    expr: "3(x+2)(x+5)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s13-q03",
    difficulty: "challenge",
    expr: "2(x-3)(x+4)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s13-q04",
    difficulty: "challenge",
    expr: "4(x-2)(x-5)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s13-q05",
    difficulty: "challenge",
    expr: "3(2x+1)(x+2)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s13-q06",
    difficulty: "challenge",
    expr: "2(3x-4)(x+5)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s13-q07",
    difficulty: "challenge",
    expr: "5(x+2)(2x-3)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s13-q08",
    difficulty: "challenge",
    expr: "3(2x-1)(3x+4)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s13-q09",
    difficulty: "challenge",
    expr: "4(3x+2)(2x-5)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s13-q10",
    difficulty: "challenge",
    expr: "2(4x-3)(3x+2)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s14-q01",
    difficulty: "challenge",
    expr: "2(x+3)+3(x+4)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s14-q02",
    difficulty: "challenge",
    expr: "4(x-2)-3(x+5)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s14-q03",
    difficulty: "challenge",
    expr: "3(2x+1)+2(x-4)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s14-q04",
    difficulty: "challenge",
    expr: "5(3a-2)-2(a+4)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s14-q05",
    difficulty: "challenge",
    expr: "4(2y+3)+3(3y-5)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s14-q06",
    difficulty: "challenge",
    expr: "2(3m-4)-5(m+2)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s14-q07",
    difficulty: "challenge",
    expr: "3(2p+5)+4(3p-2)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s14-q08",
    difficulty: "challenge",
    expr: "5(2t-3)-2(4t+1)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s14-q09",
    difficulty: "challenge",
    expr: "3(x+2)(x+1)+2x",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s14-q10",
    difficulty: "challenge",
    expr: "2(x-3)(x+4)-5x",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s15-q01",
    difficulty: "challenge",
    expr: "(2x+3)(3x-4)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s15-q02",
    difficulty: "challenge",
    expr: "(4x-5)(3x+2)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s15-q03",
    difficulty: "challenge",
    expr: "(3a+2b)(2a-5b)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s15-q04",
    difficulty: "challenge",
    expr: "(2x-3y)^2",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s15-q05",
    difficulty: "challenge",
    expr: "(3a+4b)^2",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s15-q06",
    difficulty: "challenge",
    expr: "(5m-2n)(5m+2n)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s15-q07",
    difficulty: "challenge",
    expr: "(2x+3)(x-4)+(x+2)(3x-1)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s15-q08",
    difficulty: "challenge",
    expr: "2(3x-2)^2-3(x+1)(x-2)",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s15-q09",
    difficulty: "challenge",
    expr: "(2a-b)(3a+4b)-(a+2b)^2",
  }),
);
C3.push(
  expandQuestion({
    id: "bank-u6-exp-s15-q10",
    difficulty: "challenge",
    expr: "(x+2)(x-3)(x+4)",
  }),
);
const lesson65Content = {
  sections: [
    {
      heading: "Single brackets",
      body: "Multiply every term inside the bracket by the outside factor: $3(x+4)=3x+12$. With a negative factor, every sign flips.",
    },
    {
      heading: "Double brackets",
      body: "Use FOIL: multiply First, Outer, Inner, Last terms. $(x+2)(x+3)=x^2+3x+2x+6=x^2+5x+6$.",
      figure: areaModel(
        3,
        2,
        "The area model for $(x+3)(x+2)$ splits into four regions.",
      ),
    },
    {
      heading: "Special products",
      body: "$(a+b)^2=a^2+2ab+b^2$ and $(a-b)^2=a^2-2ab+b^2$ \u2014 do not write $a^2+b^2$. Also $(a+b)(a-b)=a^2-b^2$. Three brackets expand pairwise: expand two, then multiply by the third.",
    },
  ],
  keyFormulas: [
    { name: "Single bracket", statement: "$c(a+b)=ca+cb$." },
    { name: "FOIL", statement: "$(a+b)(c+d)=ac+ad+bc+bd$." },
    {
      name: "Squares",
      statement:
        "$(a+b)^2=a^2+2ab+b^2$, $\\; (a-b)^2=a^2-2ab+b^2$, $\\; (a+b)(a-b)=a^2-b^2$.",
    },
  ],
  workedExample: {
    problem: "Expand $(x+2)(x+5)$ and simplify.",
    solution: "FOIL: $x^2+5x+2x+10=x^2+7x+10$.",
    figure: areaModel(
      5,
      2,
      "The area model for $(x+5)(x+2)$ gives $x^2+5x+2x+10$.",
    ),
  },
};

/** Schematic area model for $(x+p)(x+q)$ split into four labelled regions. */
function areaModel(p: number, q: number, caption: string): DiagramSpecInput {
  const c = (n: number) => (n === 1 ? "" : `${n}`);
  return {
    kind: "geometry",
    view: { x: [-2, 9], y: [-2.2, 7] },
    grid: false,
    axes: false,
    elements: [
      {
        t: "polygon",
        points: [
          [0, 0],
          [8, 0],
          [8, 6],
          [0, 6],
        ],
        fill: "url(#g-blue)",
      },
      { t: "segment", from: [5, 0], to: [5, 6] },
      { t: "segment", from: [0, 4], to: [8, 4] },
      { t: "label", at: [2.5, 2], text: "$x^2$", anchor: "middle" },
      { t: "label", at: [6.5, 2], text: `$${c(p)}x$`, anchor: "middle" },
      { t: "label", at: [2.5, 5], text: `$${c(q)}x$`, anchor: "middle" },
      { t: "label", at: [6.5, 5], text: `$${p * q}$`, anchor: "middle" },
      { t: "label", at: [2.5, -0.6], text: "$x$", anchor: "middle" },
      { t: "label", at: [6.5, -0.6], text: `$${p}$`, anchor: "middle" },
      { t: "label", at: [4, -1.5], text: `$(x+${p})$`, anchor: "middle" },
      { t: "label", at: [-0.7, 2], text: "$x$", anchor: "middle" },
      { t: "label", at: [-0.7, 5], text: `$${q}$`, anchor: "middle" },
      { t: "label", at: [-1.5, 3], text: `$(x+${q})$`, anchor: "middle" },
    ],
    caption,
  };
}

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
      id: "bank-u6-exp-fig-q01",
      difficulty: "foundation",
      stem: "The diagram shows a rectangle of length $(x+4)$ and width $(x+1)$. Write an expression for its area in terms of $x$.",
      steps: [
        eqStep("Area = length × width = $(x+4)(x+1)$.", "$(x+4)(x+1)$", "M"),
        eqStep("Expand and simplify.", "$x^2+5x+4$", "A"),
      ],
      finalAnswer: "$x^2+5x+4$",
      commonErrors: ["Missing the middle terms — $(x+4)(x+1)\\neq x^2+4$."],
    }),
    areaModel(
      4,
      1,
      "Area model for $(x+4)(x+1)$: regions $x^2$, $4x$, $x$ and $4$.",
    ),
  ),
);

C2.push(
  withFigure(
    openQuestion({
      id: "bank-u6-exp-fig-q02",
      difficulty: "core",
      stem: "The diagram shows a square of side $(x+3)$. Write an expression for its area.",
      steps: [
        eqStep("Area = side² = $(x+3)^2=(x+3)(x+3)$.", "$(x+3)^2$", "M"),
        eqStep("Expand: $x^2+3x+3x+9$.", "$x^2+6x+9$", "A"),
      ],
      finalAnswer: "$x^2+6x+9$",
      commonErrors: [
        "Writing $x^2+9$ — the middle term $2\\times3x=6x$ is required.",
      ],
    }),
    areaModel(
      3,
      3,
      "Area model for $(x+3)^2$: regions $x^2$, $3x$, $3x$ and $9$.",
    ),
  ),
);

C3.push(
  withFigure(
    openQuestion({
      id: "bank-u6-exp-fig-q03",
      difficulty: "challenge",
      stem: "The table shows values of $(x+4)(x-4)$ for different $x$. Write the expression in its simplest form.",
      steps: [
        eqStep("Expand: $x^2-4x+4x-16$.", "$x^2-16$", "M"),
        eqStep(
          "The middle terms cancel — difference of two squares.",
          "$x^2-16$",
          "A",
        ),
      ],
      finalAnswer: "$x^2-16$",
      commonErrors: [
        "Writing $x^2-8x-16$ or forgetting the middle terms cancel.",
      ],
    }),
    valuesTable("E(x)", [1, 2, 3, 4], [-15, -12, -7, 0], {
      title: "Values of $(x+4)(x-4)$",
      caption: "The values equal $x^2-16$.",
    }),
  ),
);

export const lesson65: Lesson = {
  id: "bank-u6-expanding-expressions",
  code: "6-5",
  title: "Expanding Algebraic Expressions",
  goal: "I CAN expand algebraic expressions including double brackets, squared brackets, difference of two squares and products of three brackets.",
  standards: ["HSA-SSE.A.1", "HSA-SSE.A.2"],
  vocabulary: [
    {
      term: "Expanding",
      definition:
        "Removing brackets by multiplying every term inside by the factor outside.",
    },
    { term: "Difference of two squares", definition: "$(a+b)(a-b)=a^2-b^2$." },
  ],
  concepts: [
    {
      id: "bank-u6-exp-c1",
      title: "Expanding single and double brackets",
      skill:
        "Apply the distributive law to one or two brackets, including negative coefficients.",
      lesson: lesson65Content,
      questions: C1,
    },
    {
      id: "bank-u6-exp-c2",
      title: "Squared brackets and special products",
      skill: "Expand $(a\\pm b)^2$ and $(a+b)(a-b)$ correctly.",
      lesson: lesson65Content,
      questions: C2,
    },
    {
      id: "bank-u6-exp-c3",
      title: "Advanced expansion",
      skill:
        "Expand products of three brackets and simplify multi-term expressions.",
      lesson: lesson65Content,
      questions: C3,
    },
  ],
};
