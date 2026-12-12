import type { Difficulty, Question } from "../../../types.ts";
import { manualQ } from "./numlib2.ts";

type St = { r: string; w?: string; c?: "M" | "A" | "B" | "R" };
const ev = (o: { id: string; difficulty: Difficulty; stem: string; steps: St[]; finalAnswer: string; commonErrors?: string[] }): Question =>
  manualQ({ id:o.id, difficulty:o.difficulty, stem:o.stem, steps:o.steps.map(s => ({ reasoning:s.r, working:s.w, code:s.c ?? "M" })), finalAnswer:o.finalAnswer, commonErrors:o.commonErrors ?? [
    "Confusing divisor and remainder: a remainder must satisfy $0\\leq r<d$.",
    "Using prime factors as if they were multiplied once; include each factor with its highest power.",
    "Treating congruence modulo $n$ as ordinary equality.",
  ]});

export const lesson = {
  id:"u8-number-theory", unitId:"unit-8", title:"Advanced Integers and Number Theory",
  description:"Divisibility, integer division, remainders, modular arithmetic, GCD, LCM, prime factorisation and congruences.",
  questions:[
    ev({id:"bank-u8-number-theory-q01",difficulty:"core",stem:"Find the quotient and remainder when $537$ is divided by $28$. Verify the division algorithm.",steps:[
      {r:"Find the greatest multiple of 28 not exceeding 537.",w:"28\\times19=532",c:"M"},
      {r:"Subtract; the remainder must be less than 28.",w:"537=28\\times19+5",c:"M"},
      {r:"State quotient and remainder.",w:"$q=19$, $r=5$",c:"A"}
    ],finalAnswer:"$537=28\\times19+5$; quotient $19$, remainder $5$"}),
    ev({id:"bank-u8-number-theory-q02",difficulty:"foundation",stem:"Without listing multiples, determine whether $2\\,496$ is divisible by $9$.",steps:[
      {r:"Use the digit-sum test: a number is divisible by 9 when its digit sum is divisible by 9.",w:"$2+4+9+6=21",c:"M"},
      {r:"Compare 21 with a multiple of 9.",w:"21 is not divisible by 9.",c:"A"},
      {r:"State the conclusion.",w:"$2496$ is not divisible by $9$.",c:"A"}
    ],finalAnswer:"No; $2496$ is not divisible by $9$"}),
    ev({id:"bank-u8-number-theory-q03",difficulty:"core",stem:"A number leaves remainder $6$ when divided by $11$. State a formula for all such integers.",steps:[
      {r:"The division algorithm gives $n=11q+r$, where $q$ is an integer.",w:"$n=11q+6$",c:"M"},
      {r:"This describes positive and negative integers because $q\\in\\mathbb Z$.",w:"$n\\equiv6\\pmod{11}$",c:"A"}
    ],finalAnswer:"$n=11q+6$, $q\\in\\mathbb Z$, equivalently $n\\equiv6\\pmod{11}$"}),
    ev({id:"bank-u8-number-theory-q04",difficulty:"core",stem:"Calculate $47\\mod 8$, $29\\mod 7$, and $-13\\mod 5$.",steps:[
      {r:"For positive numbers, divide and retain the remainder.",w:"$47=5\\times8+7$, $29=4\\times7+1$",c:"M"},
      {r:"For negative input, choose a remainder between 0 and 4.",w:"$-13=(-3)\\times5+2$, so $-13\\equiv2\\pmod5$",c:"M"},
      {r:"Record the residues.",w:"$7$, $1$, $2$",c:"A"}
    ],finalAnswer:"$47\\bmod8=7$, $29\\bmod7=1$, $-13\\bmod5=2$"}),
    ev({id:"bank-u8-number-theory-q05",difficulty:"challenge",stem:"Simplify $37^2\\mod 12$ using modular reduction.",steps:[
      {r:"Reduce the base first: $37\\equiv1\\pmod{12}$.",w:"$37=3\\times12+1$",c:"M"},
      {r:"Use $(a\\bmod n)^2\\bmod n$; powers preserve congruence.",w:"$37^2\\equiv1^2\\equiv1\\pmod{12}$",c:"A"}
    ],finalAnswer:"$37^2\\bmod12=1$"}),
    ev({id:"bank-u8-number-theory-q06",difficulty:"core",stem:"Find $\\gcd(126,210)$ and $\\operatorname{lcm}(126,210)$.",steps:[
      {r:"Prime-factor both numbers.",w:"$126=2\\times3^2\\times7$, $210=2\\times3\\times5\\times7$",c:"M"},
      {r:"GCD takes the least power of every common prime.",w:"$\\gcd=2\\times3\\times7=42$",c:"M"},
      {r:"LCM takes the greatest power from either factorisation.",w:"$\\operatorname{lcm}=2\\times3^2\\times5\\times7=630$",c:"A"}
    ],finalAnswer:"GCD $=42$; LCM $=630$"}),
    ev({id:"bank-u8-number-theory-q07",difficulty:"challenge",stem:"The product of two numbers is $1\\,260$. Their LCM is $315$. Find their GCD.",steps:[
      {r:"Use $\\gcd(a,b)\\times\\operatorname{lcm}(a,b)=ab$.",w:"$\\gcd\\times315=1260$",c:"M"},
      {r:"Divide to find the GCD.",w:"$1260\\div315=4$",c:"A"}
    ],finalAnswer:"$4$"}),
    ev({id:"bank-u8-number-theory-q08",difficulty:"challenge",stem:"Use prime factorisation to find the smallest positive integer that is divisible by $18$, $30$ and $42$.",steps:[
      {r:"Write prime-power factorisations.",w:"$18=2\\times3^2$, $30=2\\times3\\times5$, $42=2\\times3\\times7$",c:"M"},
      {r:"Take the greatest power of each prime appearing.",w:"$\\operatorname{lcm}=2\\times3^2\\times5\\times7",c:"M"},
      {r:"Calculate the value.",w:"$630$",c:"A"}
    ],finalAnswer:"$630$"}),
    ev({id:"bank-u8-number-theory-q09",difficulty:"challenge",stem:"Solve the congruence $5x\\equiv1\\pmod7$. Give $x$ modulo $7$.",steps:[
      {r:"Test the residues $0$ to $6$, or note that $5\\times3=15\\equiv1\\pmod7$.",w:"$5\\times3=15=2\\times7+1$",c:"M"},
      {r:"State all solutions modulo $7$.",w:"$x\\equiv3\\pmod7$",c:"A"}
    ],finalAnswer:"$x\\equiv3\\pmod7$"}),
    ev({id:"bank-u8-number-theory-q10",difficulty:"challenge",stem:"Show that $10^{100}-1$ is divisible by $9$ without expanding the power.",steps:[
      {r:"The decimal place-value congruence gives $10\\equiv1\\pmod9$.",w:"$10^{100}\\equiv1^{100}\\equiv1\\pmod9$",c:"M"},
      {r:"Subtract 1 and interpret divisibility.",w:"$10^{100}-1\\equiv0\\pmod9$",c:"A"}
    ],finalAnswer:"$10^{100}-1$ is divisible by $9$"})
  ]
};
