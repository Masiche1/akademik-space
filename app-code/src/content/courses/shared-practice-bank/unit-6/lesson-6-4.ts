import type { Lesson, Question } from "../../../types.ts";
import type { DiagramSpecInput } from "../../../../explainer/schema.ts";
import { valuesTable, withFigure } from "../figures.ts";
import { openQuestion, simpQuestion } from "./alg6.ts";
const C1: Question[] = [];
const C2: Question[] = [];
const C3: Question[] = [];
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s1-q01",
    difficulty: "foundation",
    expr: "3x+5x",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s1-q02",
    difficulty: "foundation",
    expr: "7a+2a",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s1-q03",
    difficulty: "foundation",
    expr: "9y-4y",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s1-q04",
    difficulty: "foundation",
    expr: "6m+3m-2m",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s1-q05",
    difficulty: "foundation",
    expr: "8p-3p+5p",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s1-q06",
    difficulty: "foundation",
    expr: "4x+7x-6x",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s1-q07",
    difficulty: "foundation",
    expr: "10a-3a-2a",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s1-q08",
    difficulty: "foundation",
    expr: "5y+8y-4y",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s1-q09",
    difficulty: "foundation",
    expr: "12m-5m+2m",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s1-q10",
    difficulty: "foundation",
    expr: "15p-7p-3p",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s2-q01",
    difficulty: "foundation",
    expr: "3x+4+5x",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s2-q02",
    difficulty: "foundation",
    expr: "7a+3+2a",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s2-q03",
    difficulty: "foundation",
    expr: "9y-5+4y",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s2-q04",
    difficulty: "foundation",
    expr: "6m+8-2m",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s2-q05",
    difficulty: "foundation",
    expr: "5p+7+3p-2",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s2-q06",
    difficulty: "foundation",
    expr: "8x-4+2x+6",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s2-q07",
    difficulty: "foundation",
    expr: "4a+9-3a+5",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s2-q08",
    difficulty: "foundation",
    expr: "10y-6+3y-2",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s2-q09",
    difficulty: "foundation",
    expr: "7m+4-5m+8",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s2-q10",
    difficulty: "foundation",
    expr: "12p-9-4p+3",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s3-q01",
    difficulty: "foundation",
    expr: "3x+4y+2x",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s3-q02",
    difficulty: "foundation",
    expr: "5a+3b+2a",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s3-q03",
    difficulty: "foundation",
    expr: "7x-2y+4y",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s3-q04",
    difficulty: "foundation",
    expr: "6m+3n-2m",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s3-q05",
    difficulty: "foundation",
    expr: "8p-3q+5p",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s3-q06",
    difficulty: "foundation",
    expr: "4x+5y-2x+3y",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s3-q07",
    difficulty: "foundation",
    expr: "9a-4b-3a+2b",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s3-q08",
    difficulty: "foundation",
    expr: "7m+2n-5m+6n",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s3-q09",
    difficulty: "foundation",
    expr: "10p-3q-4p+5q",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s3-q10",
    difficulty: "foundation",
    expr: "6x+3y-2x-5y",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s4-q01",
    difficulty: "core",
    expr: "-3x+7x",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s4-q02",
    difficulty: "core",
    expr: "-5a+2a",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s4-q03",
    difficulty: "core",
    expr: "8y-12y",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s4-q04",
    difficulty: "core",
    expr: "-6m-3m",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s4-q05",
    difficulty: "core",
    expr: "4p-9p+2p",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s4-q06",
    difficulty: "core",
    expr: "-7x+3x-5x",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s4-q07",
    difficulty: "core",
    expr: "10a-15a+2a",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s4-q08",
    difficulty: "core",
    expr: "-8y+4y+6y",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s4-q09",
    difficulty: "core",
    expr: "-12m+5m-3m",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s4-q10",
    difficulty: "core",
    expr: "9p-14p-2p",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s5-q01",
    difficulty: "core",
    expr: "3x+2y+5x+4y",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s5-q02",
    difficulty: "core",
    expr: "7a+3b-2a+5b",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s5-q03",
    difficulty: "core",
    expr: "8m-4n+3m+6n",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s5-q04",
    difficulty: "core",
    expr: "5p+7q-2p-3q",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s5-q05",
    difficulty: "core",
    expr: "9x-3y+4-2x+5y+6",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s5-q06",
    difficulty: "core",
    expr: "6a+2b-5+3a-4b+8",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s5-q07",
    difficulty: "core",
    expr: "4m-7n+9-2m+3n-5",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s5-q08",
    difficulty: "core",
    expr: "10p+3q-6+2p-8q+4",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s5-q09",
    difficulty: "core",
    expr: "12x-5y+7-4x+2y-3",
  }),
);
C1.push(
  simpQuestion({
    id: "bank-u6-simp-s5-q10",
    difficulty: "core",
    expr: "8a-6b+10-3a+9b-4",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s6-q01",
    difficulty: "core",
    expr: "3(x+2)+2x",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s6-q02",
    difficulty: "core",
    expr: "4(a+3)+5a",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s6-q03",
    difficulty: "core",
    expr: "2(y+5)+3(y+1)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s6-q04",
    difficulty: "core",
    expr: "5(m+2)+2(m+4)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s6-q05",
    difficulty: "core",
    expr: "3(p+4)+4(p+2)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s6-q06",
    difficulty: "core",
    expr: "2(x+3)+3(x+5)+x",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s6-q07",
    difficulty: "core",
    expr: "4(a+2)+2(a+6)-a",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s6-q08",
    difficulty: "core",
    expr: "3(y+4)+5(y+2)-2y",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s6-q09",
    difficulty: "core",
    expr: "2(m+5)+3(m+1)+4m",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s6-q10",
    difficulty: "core",
    expr: "5(p+2)+2(p+3)-3p",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s7-q01",
    difficulty: "core",
    expr: "5x-(2x+3)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s7-q02",
    difficulty: "core",
    expr: "7a-(3a+4)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s7-q03",
    difficulty: "core",
    expr: "8y-(5y-2)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s7-q04",
    difficulty: "core",
    expr: "6m-(2m-7)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s7-q05",
    difficulty: "core",
    expr: "9p-(4p+5)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s7-q06",
    difficulty: "core",
    expr: "3(x+4)-(x+2)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s7-q07",
    difficulty: "core",
    expr: "5(a+3)-2(a+1)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s7-q08",
    difficulty: "core",
    expr: "4(y+5)-3(y-2)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s7-q09",
    difficulty: "core",
    expr: "6(m-2)-2(m+4)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s7-q10",
    difficulty: "core",
    expr: "7(p+3)-4(p-5)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s8-q01",
    difficulty: "core",
    expr: "3(x+2)+2(x+4)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s8-q02",
    difficulty: "core",
    expr: "4(a-3)+3(a+5)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s8-q03",
    difficulty: "core",
    expr: "5(y+2)-2(y-4)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s8-q04",
    difficulty: "core",
    expr: "6(m-1)-3(m+2)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s8-q05",
    difficulty: "core",
    expr: "2(p+5)+4(p-3)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s8-q06",
    difficulty: "core",
    expr: "3(2x+1)-2(x-4)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s8-q07",
    difficulty: "core",
    expr: "5(2a-3)+3(a+2)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s8-q08",
    difficulty: "core",
    expr: "4(3y+2)-2(2y-5)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s8-q09",
    difficulty: "core",
    expr: "3(2m-1)-5(m-4)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s8-q10",
    difficulty: "core",
    expr: "2(4p+3)+3(2p-5)",
  }),
);
C2.push(
  simpQuestion({ id: "bank-u6-simp-s9-q01", difficulty: "core", expr: "3x*2" }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s9-q02",
    difficulty: "core",
    expr: "12a/3",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s9-q03",
    difficulty: "core",
    expr: "4y*3-5y",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s9-q04",
    difficulty: "core",
    expr: "18m/6+2m",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s9-q05",
    difficulty: "core",
    expr: "5p*2-3p",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s9-q06",
    difficulty: "core",
    expr: "24x/4+3x",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s9-q07",
    difficulty: "core",
    expr: "3a*4-5a+2a",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s9-q08",
    difficulty: "core",
    expr: "30y/5+4y-2y",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s9-q09",
    difficulty: "core",
    expr: "6m*2-8m+3m",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s9-q10",
    difficulty: "core",
    expr: "40p/8+7p-3p",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s10-q01",
    difficulty: "challenge",
    expr: "(x)/(2)+(x)/(2)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s10-q02",
    difficulty: "challenge",
    expr: "(3a)/(4)+(a)/(4)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s10-q03",
    difficulty: "challenge",
    expr: "(5y)/(6)-(y)/(6)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s10-q04",
    difficulty: "challenge",
    expr: "(2m)/(3)+(m)/(3)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s10-q05",
    difficulty: "challenge",
    expr: "(3p)/(5)+(2p)/(5)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s10-q06",
    difficulty: "challenge",
    expr: "(x)/(2)+(x)/(3)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s10-q07",
    difficulty: "challenge",
    expr: "(a)/(4)+(a)/(2)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s10-q08",
    difficulty: "challenge",
    expr: "(5y)/(6)-(y)/(3)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s10-q09",
    difficulty: "challenge",
    expr: "(2m)/(5)+(3m)/(10)",
  }),
);
C2.push(
  simpQuestion({
    id: "bank-u6-simp-s10-q10",
    difficulty: "challenge",
    expr: "(3p)/(4)-(p)/(6)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s11-q01",
    difficulty: "challenge",
    expr: "x*x",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s11-q02",
    difficulty: "challenge",
    expr: "a^2*a^3",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s11-q03",
    difficulty: "challenge",
    expr: "y^5/y^2",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s11-q04",
    difficulty: "challenge",
    expr: "m^3*m^4",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s11-q05",
    difficulty: "challenge",
    expr: "p^6/p^3",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s11-q06",
    difficulty: "challenge",
    expr: "x^2*x*x^3",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s11-q07",
    difficulty: "challenge",
    expr: "a^7/a^4",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s11-q08",
    difficulty: "challenge",
    expr: "y^2*y^3/y",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s11-q09",
    difficulty: "challenge",
    expr: "m^5*m^2/m^3",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s11-q10",
    difficulty: "challenge",
    expr: "p^8/p^2*p",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s12-q01",
    difficulty: "challenge",
    expr: "3x+2(x+4)-5",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s12-q02",
    difficulty: "challenge",
    expr: "4a-3(a-2)+7",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s12-q03",
    difficulty: "challenge",
    expr: "5y+2(3y-4)-6y",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s12-q04",
    difficulty: "challenge",
    expr: "6m-4(m+3)+2m",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s12-q05",
    difficulty: "challenge",
    expr: "3p+5(2p-1)-4(p+2)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s12-q06",
    difficulty: "challenge",
    expr: "2(x+5)-3(x-2)+4x",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s12-q07",
    difficulty: "challenge",
    expr: "4(a-3)+2(3a+1)-5a",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s12-q08",
    difficulty: "challenge",
    expr: "5(y+2)-3(2y-4)+y",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s12-q09",
    difficulty: "challenge",
    expr: "3(2m+5)-2(4m-3)+m",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s12-q10",
    difficulty: "challenge",
    expr: "4(3p-2)-3(2p+5)+5p",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s13-q01",
    difficulty: "challenge",
    expr: "(6x)/(3)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s13-q02",
    difficulty: "challenge",
    expr: "(12a^2)/(4a)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s13-q03",
    difficulty: "challenge",
    expr: "(15y^3)/(5y)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s13-q04",
    difficulty: "challenge",
    expr: "(18m^2)/(6m)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s13-q05",
    difficulty: "challenge",
    expr: "(20p^3)/(4p^2)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s13-q06",
    difficulty: "challenge",
    expr: "(8x+12)/(4)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s13-q07",
    difficulty: "challenge",
    expr: "(10a^2+15a)/(5a)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s13-q08",
    difficulty: "challenge",
    expr: "(12y^2-18y)/(6y)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s13-q09",
    difficulty: "challenge",
    expr: "(15m^2+20m)/(5m)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s13-q10",
    difficulty: "challenge",
    expr: "(18p^3-24p^2)/(6p^2)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s14-q01",
    difficulty: "challenge",
    expr: "2(x+3)+3(x+2)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s14-q02",
    difficulty: "challenge",
    expr: "4(a-2)-2(a+5)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s14-q03",
    difficulty: "challenge",
    expr: "3(x+4)+2(2x-1)-x",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s14-q04",
    difficulty: "challenge",
    expr: "5(y-2)-3(2y+1)+4y",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s14-q05",
    difficulty: "challenge",
    expr: "2(3m+4)-4(m-2)+m",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s14-q06",
    difficulty: "challenge",
    expr: "3(2p-5)+2(4p+1)-5p",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s14-q07",
    difficulty: "challenge",
    expr: "4(x+2)-2(3x-5)+3(x-1)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s14-q08",
    difficulty: "challenge",
    expr: "5(a-3)+3(2a+4)-4(a+2)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s14-q09",
    difficulty: "challenge",
    expr: "2(3y+5)-3(y-4)+4(2y-1)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s14-q10",
    difficulty: "challenge",
    expr: "3(2m-1)-2(4m+3)+5(m+2)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s15-q01",
    difficulty: "challenge",
    expr: "3(2x-5)-2(3x+4)+7",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s15-q02",
    difficulty: "challenge",
    expr: "4(3a+2)-3(2a-5)+2(a-7)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s15-q03",
    difficulty: "challenge",
    expr: "5(x-2)-2[3x-(x+4)]",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s15-q04",
    difficulty: "challenge",
    expr: "3[2y-(y-5)]-4(y+2)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s15-q05",
    difficulty: "challenge",
    expr: "2(3m+4)-3[2m-(m-5)]",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s15-q06",
    difficulty: "challenge",
    expr: "(3x)/(4)+(5x)/(6)-(x)/(3)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s15-q07",
    difficulty: "challenge",
    expr: "(2a+3)/(4)+(3a-1)/(2)",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s15-q08",
    difficulty: "challenge",
    expr: "2x^2+3x-5x^2+7x-4",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s15-q09",
    difficulty: "challenge",
    expr: "3a^2-2ab+5a^2+7ab-4b^2",
  }),
);
C3.push(
  simpQuestion({
    id: "bank-u6-simp-s15-q10",
    difficulty: "challenge",
    expr: "2(3x-1)^2-3(x+2)(x-1)",
  }),
);
const lesson64Content = {
  sections: [
    {
      heading: "Like terms",
      body: "Only terms with identical variable parts can be combined: $3x+5x=8x$, but $3x+5y$ cannot be simplified further.",
      figure: valuesTable("f(x)", [1, 2, 3], [8, 16, 24], {
        title: "Values of $3x+5x$",
        caption: "The values are all multiples of $8$, matching $8x$.",
      }),
    },
    {
      heading: "Brackets",
      body: "A positive bracket keeps the signs of its terms; a negative bracket reverses them: $-(a-b)=-a+b$. Multiply every term inside by the factor outside.",
    },
    {
      heading: "Indices",
      body: "When multiplying or dividing powers of the same base, add or subtract the indices: $x^3 \\times x^2 = x^5$, $y^7 \\div y^4 = y^3$. Powers of a product follow $(ab)^n=a^nb^n$.",
    },
  ],
  keyFormulas: [
    { name: "Collecting", statement: "$ax+bx=(a+b)x$." },
    { name: "Bracket removal", statement: "$c(a+b)=ca+cb$; $-(a+b)=-a-b$." },
    {
      name: "Indices",
      statement:
        "$a^m \\times a^n=a^{m+n}$, $\\; a^m \\div a^n=a^{m-n}$ (\\; $a\\neq0$), $\\; a^0=1$.",
    },
  ],
  workedExample: {
    problem: "Simplify $3x+2(x+4)-5$.",
    solution: "Expand: $3x+2x+8-5$. Collect like terms: $5x+3$.",
    figure: valuesTable("E(x)", [1, 2, 3], [8, 13, 18], {
      title: "Values of $3x+2(x+4)-5$",
      caption: "The values $8, 13, 18$ match the simplified form $5x+3$.",
    }),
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
      id: "bank-u6-simp-fig-q01",
      difficulty: "foundation",
      stem: "The table shows values of an expression for different values of $x$. The expression is a single term $kx$. Use the table to find $k$.",
      steps: [
        eqStep("Read any row: at $x=2$ the value is $14$.", "$2k=14$", "M"),
        eqStep("Solve for $k$.", "$k=7$", "A"),
      ],
      finalAnswer: "$k=7$ (the expression is $7x$)",
      commonErrors: [
        "Reading the value at $x=1$ ($7$) as $k$ without checking another row.",
      ],
    }),
    valuesTable("f(x)", [1, 2, 3, 4], [7, 14, 21, 28], {
      title: "Values of the expression",
      caption: "Each value is $k$ times $x$.",
    }),
  ),
);

C2.push(
  withFigure(
    openQuestion({
      id: "bank-u6-simp-fig-q02",
      difficulty: "core",
      stem: "The table shows values of $2(x+3)-x$ for different $x$. Write the expression in its simplest form.",
      steps: [
        eqStep("Expand the bracket: $2x+6-x$.", "$2x+6-x$", "M"),
        eqStep("Collect like terms.", "$x+6$", "A"),
      ],
      finalAnswer: "$x+6$",
      commonErrors: [
        "Expanding to $2x+3$ — every term inside the bracket is multiplied by 2.",
      ],
    }),
    valuesTable("E(x)", [1, 2, 3], [7, 8, 9], {
      title: "Values of $2(x+3)-x$",
      caption: "The values increase by 1 as $x$ increases by 1.",
    }),
  ),
);

C3.push(
  withFigure(
    openQuestion({
      id: "bank-u6-simp-fig-q03",
      difficulty: "core",
      stem: "The table shows values of $\\frac{x^3}{x}$ for different $x$. Write the expression in its simplest form using the laws of indices.",
      steps: [
        eqStep(
          "Apply $a^m \\div a^n = a^{m-n}$: $x^3 \\div x = x^{3-1}$.",
          "$x^2$",
          "M",
        ),
        eqStep("State the simplest form.", "$x^2$", "A"),
      ],
      finalAnswer: "$x^2$",
      commonErrors: [
        "Writing $x^3$ — dividing by $x=x^1$ reduces the index by 1.",
      ],
    }),
    valuesTable("E(x)", [1, 2, 3, 4], [1, 4, 9, 16], {
      title: "Values of $\\frac{x^3}{x}$",
      caption: "The values are perfect squares.",
    }),
  ),
);

export const lesson64: Lesson = {
  id: "bank-u6-simplifying-expressions",
  code: "6-4",
  title: "Simplifying Algebraic Expressions",
  goal: "I CAN simplify algebraic expressions by collecting like terms, removing brackets and applying the laws of indices.",
  standards: ["HSA-SSE.A.1", "HSA-SSE.A.2"],
  vocabulary: [
    {
      term: "Like terms",
      definition:
        "Terms with the same variable parts, e.g. $3x$ and $-5x$; their coefficients can be added.",
    },
    {
      term: "Collecting like terms",
      definition:
        "Combining terms that differ only in their coefficients into a single term.",
    },
    {
      term: "Laws of indices",
      definition:
        "Rules for powers: $a^m \\times a^n = a^{m+n}$, $a^m \\div a^n = a^{m-n}$, $(a^m)^n=a^{mn}$.",
    },
  ],
  concepts: [
    {
      id: "bank-u6-simp-c1",
      title: "Collecting like terms",
      skill: "Combine terms with the same variables and simplify constants.",
      lesson: lesson64Content,
      questions: C1,
    },
    {
      id: "bank-u6-simp-c2",
      title: "Removing brackets",
      skill:
        "Expand positive and negative brackets, including brackets on both sides of an expression.",
      lesson: lesson64Content,
      questions: C2,
    },
    {
      id: "bank-u6-simp-c3",
      title: "Fractions, indices and advanced simplification",
      skill:
        "Simplify expressions involving fractional coefficients, powers and mixed operations.",
      lesson: lesson64Content,
      questions: C3,
    },
  ],
};
