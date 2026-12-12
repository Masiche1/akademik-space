import type { Lesson, Question } from "../../../types.ts";
import { compoundFigure, rightTriangleFigure, withFigure } from "../figures.ts";
import { mkQuestion, qstep, type MarkCode } from "./quadratics.ts";

const PRINCIPLES: Question["markscheme"]["principles"] = [
  {
    kind: "property",
    name: "Pythagoras",
    statement: "$a^2+b^2=c^2$ for a right-angled triangle.",
  },
  {
    kind: "property",
    name: "Area of a circle",
    statement: "$A=\\pi r^2$ and circumference $C=2\\pi r$.",
  },
];

function word(
  id: string,
  difficulty: "foundation" | "core" | "challenge",
  stem: string,
  steps: { text: string; code: MarkCode; marks: number }[],
  answer: string,
  note?: string,
): Question {
  return mkQuestion({
    id,
    difficulty,
    stem,
    principles: PRINCIPLES,
    steps: steps.map((s, i) => qstep(s.text, s.text, s.code, s.marks)),
    finalAnswer: `$${answer}$`,
    examinerNote: note,
  });
}

const questions: Question[] = [
  word(
    "bank-u2-geom-q01",
    "foundation",
    "A rectangle has length $x+4$ and width $x-2$. Its area is 12 cm². Find $x$ and the dimensions.",
    [
      {
        text: "Form the equation $(x+4)(x-2)=12$, so $x^2+2x-8=12$ and $x^2+2x-20=0$.",
        code: "M",
        marks: 1,
      },
      {
        text: "Solve by the quadratic formula: $x=\\frac{-2\\pm\\sqrt{4+80}}{2}=\\frac{-2\\pm9.17}{2}$; take the positive root $x\\approx3.59$.",
        code: "M",
        marks: 1,
      },
      {
        text: "Dimensions are approximately $7.59$ cm by $1.59$ cm.",
        code: "A",
        marks: 1,
      },
    ],
    "$x\\approx3.59$, dimensions $7.59$ cm and $1.59$ cm",
    "Reject the negative root because width must be positive.",
  ),
  word(
    "bank-u2-geom-q02",
    "foundation",
    "A right triangle has legs $x$ and $x+3$, and hypotenuse 13 cm. Find $x$.",
    [
      {
        text: "$x^2+(x+3)^2=13^2$, so $2x^2+6x+9=169$ and $x^2+3x-80=0$.",
        code: "M",
        marks: 1,
      },
      {
        text: "$(x+8)(x-10)=0$, so $x=10$ (reject $-8$).",
        code: "M",
        marks: 1,
      },
      { text: "The legs are $10$ cm and $13$ cm.", code: "A", marks: 1 },
    ],
    "$x=10$",
    "Check $10^2+13^2=169$.",
  ),
  word(
    "bank-u2-geom-q03",
    "foundation",
    "A circle has radius $r$. Its area is 78.5 cm². Find $r$.",
    [
      { text: "$\\pi r^2=78.5$, so $r^2=25$.", code: "M", marks: 1 },
      { text: "$r=5$ (radius is positive).", code: "A", marks: 1 },
    ],
    "$r=5$ cm",
    "Take the positive square root.",
  ),
  word(
    "bank-u2-geom-q04",
    "foundation",
    "The perimeter of a rectangle is 30 cm and its area is 54 cm². Find the dimensions.",
    [
      {
        text: "Let sides be $x$ and $15-x$: $x(15-x)=54$, so $x^2-15x+54=0$.",
        code: "M",
        marks: 1,
      },
      {
        text: "$(x-6)(x-9)=0$, so sides are $6$ cm and $9$ cm.",
        code: "M",
        marks: 1,
      },
    ],
    "$6$ cm by $9$ cm",
    "Check perimeter and area.",
  ),
  word(
    "bank-u2-geom-q05",
    "foundation",
    "A number squared is 9 more than 4 times the number. Find the number.",
    [
      { text: "$x^2=4x+9$, so $x^2-4x-9=0$.", code: "M", marks: 1 },
      {
        text: "$x=\\frac{4\\pm\\sqrt{16+36}}{2}=2\\pm\\sqrt{13}$.",
        code: "A",
        marks: 1,
      },
    ],
    "$x=2\\pm\\sqrt{13}$",
    "Give exact values.",
  ),
  word(
    "bank-u2-geom-q06",
    "foundation",
    "A square has side $x$ and a rectangle has length $x+2$ and width $x-1$. They have the same area. Find $x$.",
    [
      {
        text: "$x^2=(x+2)(x-1)=x^2+x-2$, so $0=x-2$ and $x=2$.",
        code: "M",
        marks: 1,
      },
      {
        text: "Check: square area $4$, rectangle $4\\times1=4$.",
        code: "A",
        marks: 1,
      },
    ],
    "$x=2$",
    "The equation is linear after expanding.",
  ),
  word(
    "bank-u2-geom-q07",
    "foundation",
    "Two consecutive integers have a product of 56. Find them.",
    [
      {
        text: "$n(n+1)=56$, so $n^2+n-56=0$ and $(n+8)(n-7)=0$.",
        code: "M",
        marks: 1,
      },
      {
        text: "Take positive $n=7$; integers are $7$ and $8$.",
        code: "A",
        marks: 1,
      },
    ],
    "$7$ and $8$",
    "Reject $n=-8$.",
  ),
  word(
    "bank-u2-geom-q08",
    "foundation",
    "A right triangle has hypotenuse $x+2$ and legs $x$ and $x+1$. Find $x$.",
    [
      {
        text: "$x^2+(x+1)^2=(x+2)^2$, so $2x^2+2x+1=x^2+4x+4$ and $x^2-2x-3=0$.",
        code: "M",
        marks: 1,
      },
      { text: "$(x-3)(x+1)=0$, so $x=3$.", code: "M", marks: 1 },
      { text: "Hypotenuse is $5$, legs $3$ and $4$.", code: "A", marks: 1 },
    ],
    "$x=3$",
    "Recognise the 3-4-5 triple.",
  ),
  word(
    "bank-u2-geom-q09",
    "foundation",
    "A rectangle's length is twice its width. Its area is 50 cm². Find the dimensions.",
    [
      { text: "$2w^2=50$, so $w^2=25$ and $w=5$.", code: "M", marks: 1 },
      { text: "Length is $10$ cm.", code: "A", marks: 1 },
    ],
    "$5$ cm by $10$ cm",
    "Reject negative width.",
  ),
  word(
    "bank-u2-geom-q10",
    "foundation",
    "The sum of a number and its square is 30. Find the number.",
    [
      {
        text: "$x+x^2=30$, so $x^2+x-30=0$ and $(x+6)(x-5)=0$.",
        code: "M",
        marks: 1,
      },
      { text: "$x=5$ or $x=-6$.", code: "A", marks: 1 },
    ],
    "$x=5$ or $x=-6$",
    "Both satisfy the equation.",
  ),
  word(
    "bank-u2-geom-q11",
    "core",
    "A rectangle has perimeter 40 cm and area 75 cm². Find the dimensions.",
    [
      {
        text: "Sides $x$ and $20-x$: $x(20-x)=75$, so $x^2-20x+75=0$.",
        code: "M",
        marks: 1,
      },
      {
        text: "$(x-5)(x-15)=0$, so sides are $5$ cm and $15$ cm.",
        code: "M",
        marks: 1,
      },
    ],
    "$5$ cm by $15$ cm",
    "Check perimeter is 40 and area 75.",
  ),
  word(
    "bank-u2-geom-q12",
    "core",
    "A right triangle has legs $x-1$ and $x+1$, and hypotenuse $x+2$. Find $x$.",
    [
      {
        text: "$(x-1)^2+(x+1)^2=(x+2)^2$, so $2x^2+2=x^2+4x+4$ and $x^2-4x-2=0$.",
        code: "M",
        marks: 1,
      },
      {
        text: "$x=\\frac{4\\pm\\sqrt{16+8}}{2}=2\\pm\\sqrt6$; take positive $x=2+\\sqrt6$.",
        code: "A",
        marks: 1,
      },
    ],
    "$x=2+\\sqrt6$",
    "Exact surd form.",
  ),
  word(
    "bank-u2-geom-q13",
    "core",
    "A circle's circumference is 44 cm. Find its area.",
    [
      { text: "$2\\pi r=44$, so $r=\\frac{22}{\\pi}$.", code: "M", marks: 1 },
      {
        text: "$A=\\pi r^2=\\pi\\left(\\frac{22}{\\pi}\\right)^2=\\frac{484}{\\pi}$.",
        code: "A",
        marks: 1,
      },
    ],
    "$A=\\frac{484}{\\pi}$ cm²",
    "Use $A=\\pi r^2$.",
  ),
  word(
    "bank-u2-geom-q14",
    "core",
    "The area of a rectangle is 60 cm² and its length is 3 cm more than its width. Find the dimensions.",
    [
      { text: "$w(w+3)=60$, so $w^2+3w-60=0$.", code: "M", marks: 1 },
      {
        text: "$w=\\frac{-3\\pm\\sqrt{9+240}}{2}=\\frac{-3\\pm\\sqrt{249}}{2}$; positive root $w=\\frac{-3+\\sqrt{249}}{2}$.",
        code: "A",
        marks: 1,
      },
    ],
    "$w=\\frac{-3+\\sqrt{249}}{2}$ cm",
    "Exact value; length is $w+3$.",
  ),
  word(
    "bank-u2-geom-q15",
    "core",
    "Two numbers differ by 5 and their product is 24. Find the numbers.",
    [
      {
        text: "$x(x+5)=24$, so $x^2+5x-24=0$ and $(x+8)(x-3)=0$.",
        code: "M",
        marks: 1,
      },
      { text: "Numbers are $3$ and $8$.", code: "A", marks: 1 },
    ],
    "$3$ and $8$",
    "Take the positive pair.",
  ),
  word(
    "bank-u2-geom-q16",
    "core",
    "A square and a rectangle have the same perimeter. The square has side 6 cm and the rectangle has length 8 cm. Find the rectangle's width.",
    [
      {
        text: "Perimeter is 24 cm; rectangle $2(8+w)=24$, so $w=4$ cm.",
        code: "M",
        marks: 1,
      },
      {
        text: "Check area: square 36, rectangle 32 (not equal, but perimeter matches).",
        code: "A",
        marks: 1,
      },
    ],
    "$w=4$ cm",
    "The question is about perimeter, not area.",
  ),
  word(
    "bank-u2-geom-q17",
    "core",
    "A right triangle has hypotenuse $2x+1$ and legs $x$ and $x+4$. Find $x$.",
    [
      {
        text: "$x^2+(x+4)^2=(2x+1)^2$, so $2x^2+8x+16=4x^2+4x+1$ and $2x^2-4x-15=0$.",
        code: "M",
        marks: 1,
      },
      {
        text: "$x=\\frac{4\\pm\\sqrt{16+120}}{4}=\\frac{4\\pm\\sqrt{136}}{4}=1\\pm\\sqrt{34}/2$; take positive.",
        code: "A",
        marks: 1,
      },
    ],
    "$x=1+\\frac{\\sqrt{34}}{2}$",
    "Exact surd form.",
  ),
  word(
    "bank-u2-geom-q18",
    "core",
    "A rectangle's length is $x+5$ and width is $x-3$. Its area is 33 cm². Find $x$.",
    [
      {
        text: "$(x+5)(x-3)=33$, so $x^2+2x-15=33$ and $x^2+2x-48=0$.",
        code: "M",
        marks: 1,
      },
      { text: "$(x+8)(x-6)=0$, so $x=6$.", code: "M", marks: 1 },
      { text: "Dimensions are $11$ cm and $3$ cm.", code: "A", marks: 1 },
    ],
    "$x=6$",
    "Reject $x=-8$ because width must be positive.",
  ),
  word(
    "bank-u2-geom-q19",
    "core",
    "The product of two consecutive even integers is 168. Find the integers.",
    [
      {
        text: "Let integers be $2n$ and $2n+2$: $4n(n+1)=168$, so $n^2+n-42=0$ and $(n+7)(n-6)=0$.",
        code: "M",
        marks: 1,
      },
      { text: "Take $n=6$: integers are $12$ and $14$.", code: "A", marks: 1 },
    ],
    "$12$ and $14$",
    "Reject negative $n$.",
  ),
  word(
    "bank-u2-geom-q20",
    "core",
    "A circle has diameter $d$. Its area is 154 cm². Find $d$.",
    [
      {
        text: "$\\pi(d/2)^2=154$, so $d^2=\\frac{616}{\\pi}$.",
        code: "M",
        marks: 1,
      },
      {
        text: "$d=\\sqrt{\\frac{616}{\\pi}}\\approx14.0$ cm.",
        code: "A",
        marks: 1,
      },
    ],
    "$d=\\sqrt{\\frac{616}{\\pi}}$ cm",
    "Diameter is twice the radius.",
  ),
  word(
    "bank-u2-geom-q21",
    "challenge",
    "A rectangle has length $2x+3$ and width $x-1$. Its area is 30 cm². Find $x$ and the dimensions.",
    [
      {
        text: "$(2x+3)(x-1)=30$, so $2x^2+x-3=30$ and $2x^2+x-33=0$.",
        code: "M",
        marks: 1,
      },
      {
        text: "$x=\\frac{-1\\pm\\sqrt{1+264}}{4}=\\frac{-1\\pm\\sqrt{265}}{4}$; positive root $x=\\frac{-1+\\sqrt{265}}{4}$.",
        code: "A",
        marks: 1,
      },
    ],
    "$x=\\frac{-1+\\sqrt{265}}{4}$; dimensions $2x+3$ and $x-1$",
    "Exact surd form; check positivity.",
  ),
  word(
    "bank-u2-geom-q22",
    "challenge",
    "A right triangle has hypotenuse $x+5$ and legs $x$ and $x+2$. Find $x$.",
    [
      {
        text: "$x^2+(x+2)^2=(x+5)^2$, so $2x^2+4x+4=x^2+10x+25$ and $x^2-6x-21=0$.",
        code: "M",
        marks: 1,
      },
      {
        text: "$x=\\frac{6\\pm\\sqrt{36+84}}{2}=3\\pm\\sqrt{30}$; take positive $x=3+\\sqrt{30}$.",
        code: "A",
        marks: 1,
      },
    ],
    "$x=3+\\sqrt{30}$",
    "Exact surd form.",
  ),
  word(
    "bank-u2-geom-q23",
    "challenge",
    "A circle has radius $x+1$ and circumference $10\\pi$ cm. Find $x$.",
    [
      {
        text: "$2\\pi(x+1)=10\\pi$, so $x+1=5$ and $x=4$.",
        code: "M",
        marks: 1,
      },
      { text: "Check area: $\\pi(5)^2=25\\pi$ cm².", code: "A", marks: 1 },
    ],
    "$x=4$",
    "Linear after cancelling $\\pi$.",
  ),
  word(
    "bank-u2-geom-q24",
    "challenge",
    "The area of a rectangle is 48 cm² and its perimeter is 28 cm. Find the dimensions.",
    [
      {
        text: "Sides $x$ and $14-x$: $x(14-x)=48$, so $x^2-14x+48=0$.",
        code: "M",
        marks: 1,
      },
      {
        text: "$(x-6)(x-8)=0$, so sides are $6$ cm and $8$ cm.",
        code: "M",
        marks: 1,
      },
    ],
    "$6$ cm by $8$ cm",
    "Check perimeter 28 and area 48.",
  ),
  word(
    "bank-u2-geom-q25",
    "challenge",
    "A number is 3 more than its square root. Find the number.",
    [
      {
        text: "Let $y=\\sqrt{x}$: $x=y^2$ and $y^2=y+3$, so $y^2-y-3=0$.",
        code: "M",
        marks: 1,
      },
      {
        text: "$y=\\frac{1\\pm\\sqrt{13}}{2}$; take positive $y=\\frac{1+\\sqrt{13}}{2}$, so $x=y^2$.",
        code: "A",
        marks: 1,
      },
    ],
    "$x=\\left(\\frac{1+\\sqrt{13}}{2}\\right)^2$",
    "Substitute back carefully.",
  ),
  word(
    "bank-u2-geom-q26",
    "challenge",
    "A right triangle has legs $2x-1$ and $x+2$, and hypotenuse $2x+1$. Find $x$.",
    [
      {
        text: "$(2x-1)^2+(x+2)^2=(2x+1)^2$, so $4x^2-4x+1+x^2+4x+4=4x^2+4x+1$ and $x^2-4x+4=0$.",
        code: "M",
        marks: 1,
      },
      { text: "$(x-2)^2=0$, so $x=2$.", code: "M", marks: 1 },
      { text: "Check: legs $3$ and $4$, hypotenuse $5$.", code: "A", marks: 1 },
    ],
    "$x=2$",
    "Repeated root; verify the 3-4-5 triple.",
  ),
  word(
    "bank-u2-geom-q27",
    "challenge",
    "A rectangle has length $3x$ and width $x+1$. Its area is 40 cm². Find $x$.",
    [
      { text: "$3x(x+1)=40$, so $3x^2+3x-40=0$.", code: "M", marks: 1 },
      {
        text: "$x=\\frac{-3\\pm\\sqrt{9+480}}{6}=\\frac{-3\\pm\\sqrt{489}}{6}$; positive root $x=\\frac{-3+\\sqrt{489}}{6}$.",
        code: "A",
        marks: 1,
      },
    ],
    "$x=\\frac{-3+\\sqrt{489}}{6}$",
    "Exact surd form.",
  ),
  word(
    "bank-u2-geom-q28",
    "challenge",
    "The product of two consecutive odd integers is 143. Find the integers.",
    [
      {
        text: "Let integers be $2n-1$ and $2n+1$: $(2n-1)(2n+1)=4n^2-1=143$, so $n^2=36$ and $n=6$.",
        code: "M",
        marks: 1,
      },
      { text: "Integers are $11$ and $13$.", code: "A", marks: 1 },
    ],
    "$11$ and $13$",
    "Use difference of squares.",
  ),
  word(
    "bank-u2-geom-q29",
    "challenge",
    "A circle has radius $x-2$ and area $9\\pi$ cm². Find $x$.",
    [
      {
        text: "$\\pi(x-2)^2=9\\pi$, so $(x-2)^2=9$ and $x-2=\\pm3$.",
        code: "M",
        marks: 1,
      },
      {
        text: "$x=5$ or $x=-1$; radius must be positive, so $x=5$.",
        code: "A",
        marks: 1,
      },
    ],
    "$x=5$",
    "Reject $x=-1$ because radius $x-2$ would be negative.",
  ),
  word(
    "bank-u2-geom-q30",
    "challenge",
    "A rectangle has perimeter 50 cm and length 3 times its width. Find the dimensions.",
    [
      { text: "$2(3w+w)=50$, so $8w=50$ and $w=6.25$.", code: "M", marks: 1 },
      { text: "Length is $18.75$ cm.", code: "A", marks: 1 },
    ],
    "$6.25$ cm by $18.75$ cm",
    "Linear after substitution.",
  ),
  word(
    "bank-u2-geom-q31",
    "challenge",
    "A right triangle has hypotenuse $x+7$ and legs $x+1$ and $x+3$. Find $x$.",
    [
      {
        text: "$(x+1)^2+(x+3)^2=(x+7)^2$, so $2x^2+8x+10=x^2+14x+49$ and $x^2-6x-39=0$.",
        code: "M",
        marks: 1,
      },
      {
        text: "$x=\\frac{6\\pm\\sqrt{36+156}}{2}=3\\pm\\sqrt{48}=3\\pm4\\sqrt3$; take positive $x=3+4\\sqrt3$.",
        code: "A",
        marks: 1,
      },
    ],
    "$x=3+4\\sqrt3$",
    "Exact surd form.",
  ),
  word(
    "bank-u2-geom-q32",
    "challenge",
    "A rectangle has area $x^2+7x+12$ cm². Factorise to find possible side lengths.",
    [
      { text: "$x^2+7x+12=(x+3)(x+4)$.", code: "M", marks: 1 },
      {
        text: "Possible dimensions are $x+3$ cm and $x+4$ cm.",
        code: "A",
        marks: 1,
      },
    ],
    "$(x+3)$ cm and $(x+4)$ cm",
    "Check by expanding.",
  ),
  word(
    "bank-u2-geom-q33",
    "challenge",
    "The sum of the squares of two consecutive integers is 85. Find the integers.",
    [
      {
        text: "$n^2+(n+1)^2=85$, so $2n^2+2n+1=85$ and $n^2+n-42=0$.",
        code: "M",
        marks: 1,
      },
      {
        text: "$(n+7)(n-6)=0$, take $n=6$: integers are $6$ and $7$.",
        code: "M",
        marks: 1,
      },
      { text: "Check: $36+49=85$.", code: "A", marks: 1 },
    ],
    "$6$ and $7$",
    "Reject negative $n$.",
  ),
  word(
    "bank-u2-geom-q34",
    "challenge",
    "A circle has radius $x$ and circumference $8\\pi$ cm. Find its area.",
    [
      { text: "$2\\pi x=8\\pi$, so $x=4$.", code: "M", marks: 1 },
      { text: "$A=\\pi(4)^2=16\\pi$ cm².", code: "A", marks: 1 },
    ],
    "$A=16\\pi$ cm²",
    "Linear first, then area.",
  ),
  word(
    "bank-u2-geom-q35",
    "challenge",
    "A rectangle has length $x+8$ and width $x+2$. Its area is 80 cm². Find $x$.",
    [
      {
        text: "$(x+8)(x+2)=80$, so $x^2+10x+16=80$ and $x^2+10x-64=0$.",
        code: "M",
        marks: 1,
      },
      {
        text: "$(x+16)(x-4)=0$, take $x=4$: dimensions $12$ cm and $6$ cm.",
        code: "M",
        marks: 1,
      },
    ],
    "$x=4$",
    "Reject $x=-16$.",
  ),
  word(
    "bank-u2-geom-q36",
    "challenge",
    "A right triangle has legs $x-2$ and $x+2$, and hypotenuse $x+4$. Find $x$.",
    [
      {
        text: "$(x-2)^2+(x+2)^2=(x+4)^2$, so $2x^2+8=x^2+8x+16$ and $x^2-8x+8=0$.",
        code: "M",
        marks: 1,
      },
      {
        text: "$x=\\frac{8\\pm\\sqrt{64-32}}{2}=4\\pm2\\sqrt2$; take positive $x=4+2\\sqrt2$.",
        code: "A",
        marks: 1,
      },
    ],
    "$x=4+2\\sqrt2$",
    "Exact surd form.",
  ),
  word(
    "bank-u2-geom-q37",
    "challenge",
    "The product of two numbers is 48 and one is 5 more than the other. Find the numbers.",
    [
      {
        text: "$x(x+5)=48$, so $x^2+5x-48=0$ and $(x+? )$; use formula.",
        code: "M",
        marks: 1,
      },
      {
        text: "$x=\\frac{-5\\pm\\sqrt{25+192}}{2}=\\frac{-5\\pm\\sqrt{217}}{2}$; positive root $x=\\frac{-5+\\sqrt{217}}{2}$.",
        code: "A",
        marks: 1,
      },
    ],
    "$x=\\frac{-5+\\sqrt{217}}{2}$",
    "Exact surd form; the other number is $x+5$.",
  ),
  word(
    "bank-u2-geom-q38",
    "challenge",
    "A rectangle has area 90 cm² and length is 1 cm more than twice its width. Find the width.",
    [
      { text: "$w(2w+1)=90$, so $2w^2+w-90=0$.", code: "M", marks: 1 },
      {
        text: "$w=\\frac{-1\\pm\\sqrt{1+720}}{4}=\\frac{-1\\pm\\sqrt{721}}{4}$; positive root $w=\\frac{-1+\\sqrt{721}}{4}$.",
        code: "A",
        marks: 1,
      },
    ],
    "$w=\\frac{-1+\\sqrt{721}}{4}$",
    "Exact surd form.",
  ),
  word(
    "bank-u2-geom-q39",
    "challenge",
    "A circle has diameter $x+6$ and circumference $20\\pi$ cm. Find $x$.",
    [
      {
        text: "$\\pi(x+6)=20\\pi$, so $x+6=20$ and $x=14$.",
        code: "M",
        marks: 1,
      },
      { text: "Check radius is $10$ cm.", code: "A", marks: 1 },
    ],
    "$x=14$",
    "Diameter is twice the radius.",
  ),
  word(
    "bank-u2-geom-q40",
    "challenge",
    "A rectangle has length $x+10$ and width $x+4$. Its area is 120 cm². Find $x$ and the dimensions.",
    [
      {
        text: "$(x+10)(x+4)=120$, so $x^2+14x+40=120$ and $x^2+14x-80=0$.",
        code: "M",
        marks: 1,
      },
      {
        text: "$(x+20)(x-4)=0$, take $x=4$: dimensions $14$ cm and $8$ cm.",
        code: "M",
        marks: 1,
      },
    ],
    "$x=4$",
    "Reject $x=-20$.",
  ),
  withFigure(
    mkQuestion({
      id: "bank-u2-geom-q41",
      difficulty: "core",
      stem: "A rectangular garden has length $x+8$ m and width $x-3$ m. Its area is 60 m². Find $x$ and the dimensions.",
      principles: PRINCIPLES,
      steps: [
        qstep(
          "Form the area equation and rearrange to standard form.",
          "(x+8)(x-3)=60 \\Rightarrow x^2+5x-24=60 \\Rightarrow x^2+5x-84=0",
          "M",
        ),
        qstep(
          "Factorise and apply the zero-product property.",
          "(x+12)(x-7)=0 \\Rightarrow x=-12\\ \\text{or}\\ x=7",
          "M",
        ),
        qstep(
          "Reject $x=-12$ since $x-3$ must be positive; state $x$ and check.",
          "x=7\\ \\text{(dimensions }15\\times4=60\\text{)}",
          "A",
        ),
      ],
      finalAnswer: "$x=7$; dimensions $15$ m by $4$ m",
      examinerNote: "Reject $x=-12$; $15\\times4=60$ confirms.",
    }),
    compoundFigure(
      [
        [0, 0],
        [10, 0],
        [10, 4],
        [0, 4],
      ],
      [
        { at: [5, -0.45], text: "$x+8$" },
        { at: [-0.55, 2], text: "$x-3$", offset: [-0.4, 0] },
      ],
      { caption: "Length $x+8$, width $x-3$ (diagram not to scale)." },
    ),
  ),
  withFigure(
    mkQuestion({
      id: "bank-u2-geom-q42",
      difficulty: "challenge",
      stem: "A right-angled triangle has legs $x$ and $x+4$ and hypotenuse $x+5$. Use Pythagoras' theorem to find the exact value of $x$.",
      principles: PRINCIPLES,
      steps: [
        qstep(
          "Apply $a^2+b^2=c^2$ and expand.",
          "x^2+(x+4)^2=(x+5)^2 \\Rightarrow 2x^2+8x+16=x^2+10x+25",
          "M",
        ),
        qstep(
          "Rearrange to standard form and solve by the quadratic formula.",
          "x^2-2x-9=0 \\Rightarrow x=\\frac{2\\pm\\sqrt{4+36}}{2}=1\\pm\\sqrt{10}",
          "M",
        ),
        qstep(
          "Reject the negative root since lengths must be positive.",
          "x=1+\\sqrt{10}",
          "A",
        ),
      ],
      finalAnswer: "$x=1+\\sqrt{10}$",
      examinerNote:
        "Check: legs $1+\\sqrt{10}$ and $5+\\sqrt{10}$, hypotenuse $6+\\sqrt{10}$.",
    }),
    rightTriangleFigure({
      adjacent: "$x$",
      opposite: "$x+4$",
      hypotenuse: "$x+5$",
      caption:
        "Right-angled triangle with legs $x$, $x+4$ and hypotenuse $x+5$.",
    }),
  ),
];

export const lesson218: Lesson = {
  id: "bank-u2-quadratic-applications",
  code: "2-8",
  title: "Quadratic Applications: Geometry and Word Problems",
  goal: "I CAN translate geometry and word problems into quadratic equations and solve them in context.",
  standards: ["HSA-CED.A.1", "HSG-SRT.C.8"],
  vocabulary: [
    {
      term: "Pythagoras",
      definition: "$a^2+b^2=c^2$ for right-angled triangles.",
    },
    {
      term: "Area",
      definition: "Space enclosed by a shape; used to set up equations.",
    },
    { term: "Perimeter", definition: "Total distance around a shape." },
  ],
  concepts: [
    {
      id: "bank-u2-quadratic-applications",
      title: "Quadratic applications",
      skill:
        "Model real situations with quadratic equations using area, perimeter, Pythagoras, or number relationships, then solve and interpret.",
      lesson: {
        sections: [
          {
            heading: "Strategy",
            body: "Define variables, draw or sketch if helpful, write one equation, solve, and reject impossible values (negative lengths, non-integer counts when required).",
          },
          {
            heading: "Geometry",
            body: "Area problems often give $(x+a)(x+b)=k$; perimeter problems give linear relations; Pythagoras gives $a^2+b^2=c^2$.",
            figure: rightTriangleFigure({
              adjacent: "$a$",
              opposite: "$b$",
              hypotenuse: "$c$",
              caption: "$a^2+b^2=c^2$ for a right-angled triangle.",
            }),
          },
          {
            heading: "Interpretation",
            body: "Always check the solution in the original context and give units; exact surds are preferred unless decimals are requested.",
          },
        ],
        keyFormulas: [
          { name: "Area of rectangle", statement: "$A=lw$" },
          { name: "Pythagoras", statement: "$a^2+b^2=c^2$" },
          { name: "Circle area", statement: "$A=\\pi r^2$" },
        ],
        workedExample: {
          problem:
            "A rectangle has length $x+5$ and width $x-2$ with area 36 cm². Find $x$.",
          solution:
            "$(x+5)(x-2)=36 \\Rightarrow x^2+3x-46=0$; use the quadratic formula and keep the positive root.",
          figure: compoundFigure(
            [
              [0, 0],
              [10, 0],
              [10, 4],
              [0, 4],
            ],
            [
              { at: [5, -0.45], text: "$x+5$" },
              { at: [-0.55, 2], text: "$x-2$", offset: [-0.4, 0] },
            ],
            {
              caption:
                "Rectangle with length $x+5$ and width $x-2$ (diagram not to scale).",
            },
          ),
        },
      },
      questions,
    },
  ],
};
