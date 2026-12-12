import type { Lesson, Question } from "../../../types.ts";
import type { DiagramSpecInput } from "../../../../explainer/schema.ts";
import { withFigure } from "../figures.ts";
import { eqQuestion, openQuestion, wordEqQuestion } from "./alg6.ts";
const C1: Question[] = [];
const C2: Question[] = [];
const C3: Question[] = [];
const C4: Question[] = [];
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s1-q01",
    difficulty: "foundation",
    eq: "3x+5-2=18",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s1-q02",
    difficulty: "foundation",
    eq: "4a-7+3=20",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s1-q03",
    difficulty: "foundation",
    eq: "5y+8-6=27",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s1-q04",
    difficulty: "foundation",
    eq: "6m-9+4=31",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s1-q05",
    difficulty: "foundation",
    eq: "7p+5-3=37",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s1-q06",
    difficulty: "foundation",
    eq: "2x+9-5=18",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s1-q07",
    difficulty: "foundation",
    eq: "8b-6+2=36",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s1-q08",
    difficulty: "foundation",
    eq: "9n+7-4=48",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s1-q09",
    difficulty: "foundation",
    eq: "5k-8+3=20",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s1-q10",
    difficulty: "foundation",
    eq: "12t+6-10=44",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s2-q01",
    difficulty: "foundation",
    eq: "3x+4*2=20",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s2-q02",
    difficulty: "foundation",
    eq: "5a-3*4=13",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s2-q03",
    difficulty: "foundation",
    eq: "2y+5*3=25",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s2-q04",
    difficulty: "foundation",
    eq: "6m-2*5=20",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s2-q05",
    difficulty: "foundation",
    eq: "4p+3*6=34",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s2-q06",
    difficulty: "foundation",
    eq: "7x-4*3=23",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s2-q07",
    difficulty: "foundation",
    eq: "8b+2*5=34",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s2-q08",
    difficulty: "foundation",
    eq: "9n-3*4=42",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s2-q09",
    difficulty: "foundation",
    eq: "5k+6*2=37",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s2-q10",
    difficulty: "foundation",
    eq: "10t-5*3=35",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s3-q01",
    difficulty: "core",
    eq: "2(x+3)+4=18",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s3-q02",
    difficulty: "core",
    eq: "3(a-2)+5=20",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s3-q03",
    difficulty: "core",
    eq: "4(y+1)-6=22",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s3-q04",
    difficulty: "core",
    eq: "5(m-3)+7=32",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s3-q05",
    difficulty: "core",
    eq: "2(3p+4)-5=21",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s3-q06",
    difficulty: "core",
    eq: "3(2x-5)+8=17",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s3-q07",
    difficulty: "core",
    eq: "4(2b+3)-7=33",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s3-q08",
    difficulty: "core",
    eq: "5(3n-2)+4=49",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s3-q09",
    difficulty: "core",
    eq: "2(4k+5)-3=35",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s3-q10",
    difficulty: "core",
    eq: "3(5t-4)+6=57",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s4-q01",
    difficulty: "core",
    eq: "-3x+5-2=15",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s4-q02",
    difficulty: "core",
    eq: "-4a+7+3=-10",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s4-q03",
    difficulty: "core",
    eq: "-5y-4+9=20",
  }),
);
C1.push(
  eqQuestion({ id: "bank-u6-eq3-s4-q04", difficulty: "core", eq: "6m-8-5=23" }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s4-q05",
    difficulty: "core",
    eq: "-2p+10-4=16",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s4-q06",
    difficulty: "core",
    eq: "7x-12+5=28",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s4-q07",
    difficulty: "core",
    eq: "-8b+6-2=-20",
  }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s4-q08",
    difficulty: "core",
    eq: "-3n-7+4=14",
  }),
);
C1.push(
  eqQuestion({ id: "bank-u6-eq3-s4-q09", difficulty: "core", eq: "5k-9-6=10" }),
);
C1.push(
  eqQuestion({
    id: "bank-u6-eq3-s4-q10",
    difficulty: "core",
    eq: "-6t+8+4=-12",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s5-q01",
    difficulty: "core",
    eq: "-2(x+3)+4=-10",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s5-q02",
    difficulty: "core",
    eq: "-3(a-4)+5=20",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s5-q03",
    difficulty: "core",
    eq: "4(2y-3)-5=15",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s5-q04",
    difficulty: "core",
    eq: "-5(m+2)+7=-18",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s5-q05",
    difficulty: "core",
    eq: "3(2p-4)-2=16",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s5-q06",
    difficulty: "core",
    eq: "-4(2x-3)+5=21",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s5-q07",
    difficulty: "core",
    eq: "2(3b+5)-4=30",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s5-q08",
    difficulty: "core",
    eq: "-3(2n-5)+4=25",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s5-q09",
    difficulty: "core",
    eq: "5(2k-3)-2=23",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s5-q10",
    difficulty: "core",
    eq: "-2(4t+3)+7=-19",
  }),
);
C2.push(
  eqQuestion({ id: "bank-u6-eq3-s6-q01", difficulty: "core", eq: "3x+5=x+13" }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s6-q02",
    difficulty: "core",
    eq: "5a-4=2a+11",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s6-q03",
    difficulty: "core",
    eq: "7y+3=4y+18",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s6-q04",
    difficulty: "core",
    eq: "6m-5=2m+15",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s6-q05",
    difficulty: "core",
    eq: "8p+2=5p+17",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s6-q06",
    difficulty: "core",
    eq: "9x-7=3x+23",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s6-q07",
    difficulty: "core",
    eq: "4b+12=7b-3",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s6-q08",
    difficulty: "core",
    eq: "10n-8=6n+16",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s6-q09",
    difficulty: "core",
    eq: "12k+5=7k+30",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s6-q10",
    difficulty: "core",
    eq: "15t-9=9t+27",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s7-q01",
    difficulty: "core",
    eq: "2(x+3)=x+9",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s7-q02",
    difficulty: "core",
    eq: "3(a+2)=2a+11",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s7-q03",
    difficulty: "core",
    eq: "4(y-1)=2y+6",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s7-q04",
    difficulty: "core",
    eq: "5(m+2)=3m+18",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s7-q05",
    difficulty: "core",
    eq: "3(2p-1)=5p+7",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s7-q06",
    difficulty: "core",
    eq: "2(3x+4)=4x+18",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s7-q07",
    difficulty: "core",
    eq: "4(2b-3)=5b+9",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s7-q08",
    difficulty: "core",
    eq: "3(3n+2)=7n+14",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s7-q09",
    difficulty: "core",
    eq: "5(2k-1)=7k+13",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s7-q10",
    difficulty: "core",
    eq: "4(3t+2)=8t+24",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s8-q01",
    difficulty: "core",
    eq: "(x)/(2)+3=8",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s8-q02",
    difficulty: "core",
    eq: "(2a)/(3)+4=10",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s8-q03",
    difficulty: "core",
    eq: "(3y)/(4)-2=7",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s8-q04",
    difficulty: "core",
    eq: "(5m)/(2)+3=18",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s8-q05",
    difficulty: "core",
    eq: "(2p)/(5)-4=6",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s8-q06",
    difficulty: "core",
    eq: "(3x)/(7)+5=11",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s8-q07",
    difficulty: "core",
    eq: "(4b)/(3)-6=10",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s8-q08",
    difficulty: "core",
    eq: "(5n)/(4)+2=12",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s8-q09",
    difficulty: "core",
    eq: "(3k)/(5)-7=8",
  }),
);
C2.push(
  eqQuestion({
    id: "bank-u6-eq3-s8-q10",
    difficulty: "core",
    eq: "(7t)/(2)+4=25",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s9-q01",
    difficulty: "core",
    eq: "(x+3)/(2)+4=9",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s9-q02",
    difficulty: "core",
    eq: "(2a-5)/(3)+2=7",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s9-q03",
    difficulty: "core",
    eq: "(3y+4)/(5)-1=4",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s9-q04",
    difficulty: "core",
    eq: "(4m-2)/(3)+5=11",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s9-q05",
    difficulty: "core",
    eq: "(2p+7)/(4)-3=2",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s9-q06",
    difficulty: "core",
    eq: "(3(x-2))/(4)+5=11",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s9-q07",
    difficulty: "core",
    eq: "(2(a+3))/(5)-4=2",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s9-q08",
    difficulty: "core",
    eq: "(5(y-1))/(3)+2=12",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s9-q09",
    difficulty: "core",
    eq: "(3(2m+1))/(4)-2=7",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s9-q10",
    difficulty: "core",
    eq: "(2(3t-5))/(7)+3=9",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s10-q01",
    difficulty: "challenge",
    eq: "2.5x+3.5-1=12.5",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s10-q02",
    difficulty: "challenge",
    eq: "1.5a-2.5+4=10.5",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s10-q03",
    difficulty: "challenge",
    eq: "0.5y+3.5=8",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s10-q04",
    difficulty: "challenge",
    eq: "2.5m-1.5=11",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s10-q05",
    difficulty: "challenge",
    eq: "1.2p+2.4-0.6=7.8",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s10-q06",
    difficulty: "challenge",
    eq: "3.5x-2.5=11.5",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s10-q07",
    difficulty: "challenge",
    eq: "0.4b+1.2=4.4",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s10-q08",
    difficulty: "challenge",
    eq: "2.5n+3.5=16",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s10-q09",
    difficulty: "challenge",
    eq: "1.5k-0.5k+4=14",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s10-q10",
    difficulty: "challenge",
    eq: "2.4t-1.2=10.8",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s11-q01",
    difficulty: "challenge",
    eq: "3(x+4)-2x=17",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s11-q02",
    difficulty: "challenge",
    eq: "5(2a-3)-3a=20",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s11-q03",
    difficulty: "challenge",
    eq: "4(3y+2)-5y=31",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s11-q04",
    difficulty: "challenge",
    eq: "6(m-2)+3m=24",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s11-q05",
    difficulty: "challenge",
    eq: "2(4p+3)-3(p-2)=25",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s11-q06",
    difficulty: "challenge",
    eq: "5(2x-3)-2(x+4)=19",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s11-q07",
    difficulty: "challenge",
    eq: "3(4b-5)+2(b+3)=31",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s11-q08",
    difficulty: "challenge",
    eq: "4(3n+2)-3(2n-1)=27",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s11-q09",
    difficulty: "challenge",
    eq: "5(2k-4)-3(k+2)=16",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s11-q10",
    difficulty: "challenge",
    eq: "6(2t-3)-4(t+1)=20",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s12-q01",
    difficulty: "challenge",
    eq: "(x)/(2)+3=(x)/(4)+6",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s12-q02",
    difficulty: "challenge",
    eq: "(2a)/(3)+5=(a)/(3)+9",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s12-q03",
    difficulty: "challenge",
    eq: "(3y)/(4)-2=(y)/(2)+4",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s12-q04",
    difficulty: "challenge",
    eq: "(5m)/(6)+3=(m)/(3)+8",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s12-q05",
    difficulty: "challenge",
    eq: "(2p-1)/(3)=(p+5)/(2)",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s12-q06",
    difficulty: "challenge",
    eq: "(3x+2)/(4)=(x+7)/(2)",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s12-q07",
    difficulty: "challenge",
    eq: "(2(a-3))/(5)=(a+4)/(3)",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s12-q08",
    difficulty: "challenge",
    eq: "(3(y+2))/(4)=(2y-1)/(3)",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s12-q09",
    difficulty: "challenge",
    eq: "(5(2m-1))/(3)=(3m+7)/(2)",
  }),
);
C3.push(
  eqQuestion({
    id: "bank-u6-eq3-s12-q10",
    difficulty: "challenge",
    eq: "(2(3t+4))/(5)-(t-1)/(2)=7",
  }),
);
C4.push(
  eqQuestion({
    id: "bank-u6-eq3-s14-q01",
    difficulty: "challenge",
    eq: "3(2x-5)-2(4x+1)=17",
  }),
);
C4.push(
  eqQuestion({
    id: "bank-u6-eq3-s14-q02",
    difficulty: "challenge",
    eq: "5(3a-2)-4(2a+3)=2a+7",
  }),
);
C4.push(
  eqQuestion({
    id: "bank-u6-eq3-s14-q03",
    difficulty: "challenge",
    eq: "2(3y-4)+5=3(y+2)+4",
  }),
);
C4.push(
  eqQuestion({
    id: "bank-u6-eq3-s14-q04",
    difficulty: "challenge",
    eq: "4(2m-3)-3(m+5)=2(m-1)",
  }),
);
C4.push(
  eqQuestion({
    id: "bank-u6-eq3-s14-q05",
    difficulty: "challenge",
    eq: "(3x-2)/(5)+(x+1)/(2)=7",
  }),
);
C4.push(
  eqQuestion({
    id: "bank-u6-eq3-s14-q06",
    difficulty: "challenge",
    eq: "(2a+3)/(4)-(a-1)/(3)=5",
  }),
);
C4.push(
  eqQuestion({
    id: "bank-u6-eq3-s14-q07",
    difficulty: "challenge",
    eq: "0.4(5y-3)+0.2(3y+4)=8",
  }),
);
C4.push(
  eqQuestion({
    id: "bank-u6-eq3-s14-q08",
    difficulty: "challenge",
    eq: "3[2x-(x-4)]-2(x+1)=15",
  }),
);
C4.push(
  eqQuestion({
    id: "bank-u6-eq3-s14-q09",
    difficulty: "challenge",
    eq: "(2(3m-1))/(5)+(m+2)/(3)=6",
  }),
);
C4.push(
  eqQuestion({
    id: "bank-u6-eq3-s14-q10",
    difficulty: "challenge",
    eq: "(3(2t+1))/(4)-(2(t-3))/(5)=8",
  }),
);
C4.push(
  wordEqQuestion({
    id: "bank-u6-eq3-s13-q01",
    difficulty: "core",
    story:
      "Three times a number increased by 7 is equal to 34. Find the number.",
    eq: "3x+7=34",
  }),
);
C4.push(
  wordEqQuestion({
    id: "bank-u6-eq3-s13-q02",
    difficulty: "core",
    story:
      "Five times a number decreased by 12 is equal to 38. Find the number.",
    eq: "5x-12=38",
  }),
);
C4.push(
  wordEqQuestion({
    id: "bank-u6-eq3-s13-q03",
    difficulty: "core",
    story:
      "Twice a number increased by 9 is equal to three times the same number minus 4. Find the number.",
    eq: "2x+9=3x-4",
  }),
);
C4.push(
  wordEqQuestion({
    id: "bank-u6-eq3-s13-q04",
    difficulty: "core",
    story:
      "A rectangle has a length 5 cm greater than its width. Its perimeter is 50 cm. Find its dimensions.",
    eq: "2x+2(x+5)=50",
  }),
);
C4.push(
  wordEqQuestion({
    id: "bank-u6-eq3-s13-q05",
    difficulty: "core",
    story: "The sum of three consecutive integers is 72. Find the integers.",
    eq: "x+(x+1)+(x+2)=72",
  }),
);
C4.push(
  wordEqQuestion({
    id: "bank-u6-eq3-s13-q06",
    difficulty: "core",
    story:
      "A taxi charges Ksh 150 as a fixed fee and Ksh 35 per kilometre. A passenger pays Ksh 570. Find the distance travelled.",
    eq: "150+35x=570",
  }),
);
C4.push(
  wordEqQuestion({
    id: "bank-u6-eq3-s13-q07",
    difficulty: "core",
    story:
      "A student buys 4 identical exercise books and a pen costing Ksh 50. The total cost is Ksh 250. Find the price of each exercise book.",
    eq: "4x+50=250",
  }),
);
C4.push(
  wordEqQuestion({
    id: "bank-u6-eq3-s13-q08",
    difficulty: "core",
    story:
      "A father is four times as old as his son. In 5 years, their combined ages will be 65. Find their present ages.",
    eq: "5x+10=65",
  }),
);
C4.push(
  wordEqQuestion({
    id: "bank-u6-eq3-s13-q09",
    difficulty: "core",
    story:
      "A school has some learners. If 12 learners leave, the remaining number is twice the number of learners in another class, which has 18 learners. Find the original number.",
    eq: "x-12=36",
  }),
);
C4.push(
  wordEqQuestion({
    id: "bank-u6-eq3-s13-q10",
    difficulty: "core",
    story:
      "A water tank is initially half full. After adding 120 litres, it becomes three-quarters full. Find the tank's total capacity.",
    eq: "x/2+120=3x/4",
  }),
);
const lesson63Content = {
  sections: [
    {
      heading: "Strategy",
      body: "Expand brackets, collect like terms on each side, then move all variable terms to one side and constants to the other. Finish with inverse operations.",
    },
    {
      heading: "Variables on both sides",
      body: "Subtract the smaller variable term from both sides (or divide by the coefficient) so the variable appears on only one side.",
      figure: {
        kind: "graph",
        x: [-2, 8],
        y: [-8, 30],
        grid: true,
        axes: true,
        series: [
          {
            kind: "fn",
            fn: { name: "linear", a: 5, b: -3 },
            label: "$y=5x-3$",
          },
          { kind: "fn", fn: { name: "linear", a: 2, b: 9 }, label: "$y=2x+9$" },
        ],
        points: [{ at: [4, 17], label: "$(4,17)$" }],
        caption:
          "The equation $5x-3=2x+9$ is solved where the two lines meet: $x=4$.",
      } satisfies DiagramSpecInput,
    },
    {
      heading: "Fractions and decimals",
      body: "Multiply every term by the lowest common denominator, or by a power of 10 for decimals, to clear them before solving.",
    },
  ],
  keyFormulas: [
    {
      name: "Collecting terms",
      statement: "$ax+b=cx+d \\Rightarrow (a-c)x=d-b$.",
    },
    {
      name: "Clearing fractions",
      statement: "Multiply both sides by the LCM of all denominators.",
    },
  ],
  workedExample: {
    problem: "Solve $3(x-2)+4=2x+9$.",
    solution:
      "Expand: $3x-6+4=2x+9$, so $3x-2=2x+9$. Subtract $2x$ from both sides: $x-2=9$. Add 2: $x=11$. Check: $3(9)+4=31$ and $2(11)+9=31$.",
    figure: {
      kind: "graph",
      x: [-2, 14],
      y: [-10, 40],
      grid: true,
      axes: true,
      series: [
        { kind: "fn", fn: { name: "linear", a: 3, b: -2 }, label: "$y=3x-2$" },
        { kind: "fn", fn: { name: "linear", a: 2, b: 9 }, label: "$y=2x+9$" },
      ],
      points: [{ at: [11, 31], label: "$(11,31)$" }],
      caption:
        "After expanding, the equation $3x-2=2x+9$ is solved at the intersection $(11,31)$.",
    } satisfies DiagramSpecInput,
  },
};

/** Graph of two lines meeting at `pt`. */
const meet2 = (
  m1: number,
  c1: number,
  m2: number,
  c2: number,
  pt: [number, number],
  x: [number, number],
  y: [number, number],
  caption: string,
): DiagramSpecInput => ({
  kind: "graph",
  x,
  y,
  grid: true,
  axes: true,
  series: [
    { kind: "fn", fn: { name: "linear", a: m1, b: c1 }, label: "$L_1$" },
    { kind: "fn", fn: { name: "linear", a: m2, b: c2 }, label: "$L_2$" },
  ],
  points: [{ at: pt, label: `(${pt[0]},${pt[1]})` }],
  caption,
});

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
      id: "bank-u6-eq3-fig-q01",
      difficulty: "core",
      stem: "The graph shows the lines $y=2(x-1)+5$ and $y=11$. First simplify the left side, then use the intersection to solve $2(x-1)+5=11$.",
      steps: [
        eqStep("Simplify: $2(x-1)+5=2x+3$.", "$2x+3=11$", "M"),
        eqStep("Read the intersection: $(4,11)$, so $x=4$.", "$x=4$", "A"),
      ],
      finalAnswer: "$x=4$",
      commonErrors: ["Expanding to $2x-1$ — the $+5$ is outside the brackets."],
    }),
    meet2(
      2,
      3,
      0,
      11,
      [4, 11],
      [-4, 10],
      [-5, 25],
      "The lines $y=2x+3$ and $y=11$ meet at $(4,11).",
    ),
  ),
);

C2.push(
  withFigure(
    openQuestion({
      id: "bank-u6-eq3-fig-q02",
      difficulty: "core",
      stem: "The graph shows the lines $y=4x-1$ and $y=x+11$. The solution of $4x-1=x+11$ is the $x$-coordinate of their intersection. Find $x$.",
      steps: [
        eqStep("Read the intersection point from the graph.", "$(4,15)$", "M"),
        eqStep("The $x$-coordinate is the solution.", "$x=4$", "A"),
      ],
      finalAnswer: "$x=4$",
      commonErrors: [
        "Subtracting $x$ only from one side — collect variable terms on both sides first.",
      ],
    }),
    meet2(
      4,
      -1,
      1,
      11,
      [4, 15],
      [-3, 12],
      [-5, 20],
      "The lines $y=4x-1$ and $y=x+11$ meet at $(4,15).",
    ),
  ),
);

C3.push(
  withFigure(
    openQuestion({
      id: "bank-u6-eq3-fig-q03",
      difficulty: "core",
      stem: "The graph shows the lines $y=\\frac{x}{2}+3$ and $y=7$. The solution of $\\frac{x}{2}+3=7$ is the $x$-coordinate of their intersection. Find $x$.",
      steps: [
        eqStep("Read the intersection point from the graph.", "$(8,7)$", "M"),
        eqStep("The $x$-coordinate is the solution.", "$x=8$", "A"),
      ],
      finalAnswer: "$x=8$",
      commonErrors: [
        "Multiplying only part of the equation by 2 — multiply every term.",
      ],
    }),
    meet2(
      0.5,
      3,
      0,
      7,
      [8, 7],
      [-4, 14],
      [-2, 10],
      "The lines $y=\\frac{x}{2}+3$ and $y=7$ meet at $(8,7).",
    ),
  ),
);

C4.push(
  withFigure(
    openQuestion({
      id: "bank-u6-eq3-fig-q04",
      difficulty: "challenge",
      stem: "The diagram shows a water tank that is one-third full. After adding 90 litres it becomes two-thirds full. Let $x$ be the tank's capacity in litres. The equation is $\\frac{x}{3}+90=\\frac{2x}{3}$. Solve it.",
      steps: [
        eqStep(
          "Multiply every term by 3 to clear the fractions.",
          "$x+270=2x$",
          "M",
        ),
        eqStep("Subtract $x$ from both sides.", "$x=270$", "A"),
      ],
      finalAnswer: "$x=270$ litres",
      commonErrors: [
        "Multiplying only the left side by 3 — every term on both sides must be multiplied.",
      ],
    }),
    {
      kind: "geometry",
      view: { x: [-0.5, 8.5], y: [-2, 4] },
      grid: false,
      axes: false,
      elements: [
        {
          t: "polygon",
          points: [
            [1, 0],
            [7, 0],
            [7, 3],
            [1, 3],
          ],
          fill: "url(#g-blue)",
        },
        {
          t: "line",
          through: [
            [1, 1],
            [7, 1],
          ],
          dashed: true,
        },
        {
          t: "line",
          through: [
            [1, 2],
            [7, 2],
          ],
          dashed: true,
        },
        {
          t: "label",
          at: [4, -0.8],
          text: "Capacity $x$ litres",
          anchor: "middle",
        },
        {
          t: "label",
          at: [0.2, 0.5],
          text: "one-third full",
          anchor: "middle",
        },
        { t: "label", at: [0.2, 1.5], text: "+90 L", anchor: "middle" },
        { t: "label", at: [4, 2.5], text: "two-thirds full", anchor: "middle" },
      ],
      caption: "A tank going from half full to three-quarters full.",
    } satisfies DiagramSpecInput,
  ),
);

export const lesson63: Lesson = {
  id: "bank-u6-multi-step-equations",
  code: "6-3",
  title: "Solving Multi-Step Equations",
  goal: "I CAN solve multi-step linear equations involving brackets, variables on both sides, fractions, decimals and word problems.",
  standards: ["HSA-REI.B.3", "HSA-CED.A.1"],
  vocabulary: [
    {
      term: "Like terms",
      definition:
        "Terms that contain the same variables raised to the same powers; they can be combined.",
    },
    {
      term: "Variables on both sides",
      definition:
        "When the unknown appears on both sides of the equation, collect all variable terms on one side first.",
    },
  ],
  concepts: [
    {
      id: "bank-u6-eq3-c1",
      title: "Three-step and bracket equations",
      skill: "Expand brackets and undo several operations in sequence.",
      lesson: lesson63Content,
      questions: C1,
    },
    {
      id: "bank-u6-eq3-c2",
      title: "Variables on both sides",
      skill: "Collect variable terms on one side before solving.",
      lesson: lesson63Content,
      questions: C2,
    },
    {
      id: "bank-u6-eq3-c3",
      title: "Fractions, decimals and complex equations",
      skill: "Clear fractions or decimals first, then solve.",
      lesson: lesson63Content,
      questions: C3,
    },
    {
      id: "bank-u6-eq3-c4",
      title: "Word problems and IB challenge",
      skill:
        "Translate scenarios into equations and solve exam-style multi-step equations.",
      lesson: lesson63Content,
      questions: C4,
    },
  ],
};
