import type { Lesson, MarkStep, Question } from "../../../types.ts";
import { mq, qst } from "../quadlib.ts";
import { quadGraph, tableFigure, valuesTable, withFigure } from "../figures.ts";

const PRINCIPLES: Question["markscheme"]["principles"] = [
  {
    kind: "definition",
    name: "Substitution",
    statement:
      "Replace the variable by the given value or expression, using brackets, then expand and simplify.",
  },
  {
    kind: "property",
    name: "Symmetry of quadratics",
    statement:
      "Values of $f$ at inputs equidistant from the axis of symmetry are equal.",
  },
];

function partsQ(
  id: string,
  d: "foundation" | "core" | "challenge",
  stem: string,
  parts: { label: string; prompt: string; marks: number }[],
  steps: MarkStep[],
  finalAnswer: string,
): Question {
  return mq({
    id,
    difficulty: d,
    stem,
    parts,
    steps,
    finalAnswer,
    principles: PRINCIPLES,
  });
}

/* ---------- Set 10: examination-style mixed questions ---------- */

const s10: Question[] = [
  partsQ(
    "bank-u3-exam-q01",
    "foundation",
    "The function $f$ is defined by $f(x)=2x^2-7x+3$. Show all working.",
    [
      { label: "a", prompt: "Find $f(2)$.", marks: 2 },
      { label: "b", prompt: "Find $f(-1)$.", marks: 2 },
    ],
    [
      qst("Substitute $x=2$.", "f(2)=2(2)^2-7(2)+3", "M", 1, "a"),
      qst("Evaluate.", "2(4)-14+3=8-14+3=-3", "A", 1, "a"),
      qst(
        "Substitute $x=-1$ with brackets.",
        "f(-1)=2(-1)^2-7(-1)+3",
        "M",
        1,
        "b",
      ),
      qst("Evaluate.", "2(1)+7+3=12", "A", 1, "b"),
    ],
    "$f(2)=-3,\\quad f(-1)=12$",
  ),
  partsQ(
    "bank-u3-exam-q02",
    "foundation",
    "The function $g$ is defined by $g(x)=3(x-2)^2-5$. Show all working.",
    [
      { label: "a", prompt: "Find $g(0)$.", marks: 2 },
      { label: "b", prompt: "Find $g(4)$.", marks: 2 },
      {
        label: "c",
        prompt: "Explain why your answers to (a) and (b) are equal.",
        marks: 1,
      },
    ],
    [
      qst("Substitute $x=0$.", "g(0)=3(0-2)^2-5=3(4)-5", "M", 1, "a"),
      qst("Evaluate.", "g(0)=12-5=7", "A", 1, "a"),
      qst("Substitute $x=4$.", "g(4)=3(4-2)^2-5=3(4)-5", "M", 1, "b"),
      qst("Evaluate.", "g(4)=12-5=7", "A", 1, "b"),
      qst(
        "Compare: both inputs are 2 units from the vertex $x=2$, so the squared term is equal.",
        "$g(0)=g(4)$ because $0$ and $4$ are equidistant from the axis of symmetry $x=2$.",
        "R",
        1,
        "c",
      ),
    ],
    "$g(0)=g(4)=7$",
  ),
  partsQ(
    "bank-u3-exam-q03",
    "core",
    "Given $h(x)=x^2-6x+11$, calculate $h(2)$ and $h(4)$. Hence explain the relationship between these two values.",
    [
      {
        label: "",
        prompt: "Find $h(2)$, $h(4)$ and explain the relationship.",
        marks: 4,
      },
    ],
    [
      qst("Substitute $x=2$.", "h(2)=2^2-6(2)+11=4-12+11", "M", 1),
      qst("Evaluate.", "h(2)=3", "A", 1),
      qst("Substitute $x=4$.", "h(4)=4^2-6(4)+11=16-24+11", "M", 1),
      qst(
        "Evaluate and explain.",
        "h(4)=3$; $2$ and $4$ are equidistant from the axis of symmetry $x=3$, so the values are equal.",
        "R",
        1,
      ),
    ],
    "$h(2)=h(4)=3$ \\;(\\text{symmetric about } x=3)",
  ),
  partsQ(
    "bank-u3-exam-q04",
    "core",
    "A quadratic function is defined as $f(x)=ax^2+bx+c$. Given $a=2$, $b=-3$, $c=4$, calculate $f(-2)$.",
    [{ label: "", prompt: "Calculate $f(-2)$.", marks: 3 }],
    [
      qst(
        "Write the function with the given coefficients.",
        "f(x)=2x^2-3x+4",
        "M",
      ),
      qst("Substitute $x=-2$.", "f(-2)=2(-2)^2-3(-2)+4=8+6+4", "M"),
      qst("State the value.", "f(-2)=18", "A"),
    ],
    "$f(-2)=18$",
  ),
  partsQ(
    "bank-u3-exam-q05",
    "core",
    "The function $p$ is defined by $p(x)=x^2+4x+k$. Given that $p(2)=15$, find the value of $k$.",
    [{ label: "", prompt: "Find $k$.", marks: 3 }],
    [
      qst(
        "Substitute $x=2$ and $p(2)=15$.",
        "2^2+4(2)+k=15 \\Rightarrow 4+8+k=15",
        "M",
      ),
      qst("Simplify.", "12+k=15", "M"),
      qst("Solve for $k$.", "k=3", "A"),
    ],
    "$k=3$",
  ),
  partsQ(
    "bank-u3-exam-q06",
    "core",
    "Given $f(x)=2(x+1)^2-7$, find the values of $x$ for which $f(x)=11$.",
    [{ label: "", prompt: "Find the values of $x$.", marks: 4 }],
    [
      qst("Set the function equal to 11.", "2(x+1)^2-7=11", "M"),
      qst(
        "Isolate the squared bracket.",
        "2(x+1)^2=18 \\Rightarrow (x+1)^2=9",
        "M",
      ),
      qst("Take square roots of both sides.", "x+1=\\pm 3", "M"),
      qst("Solve each case.", "x=2 \\text{ or } x=-4", "A"),
    ],
    "$x=2 \\text{ or } x=-4$",
  ),
  partsQ(
    "bank-u3-exam-q07",
    "core",
    "A quadratic expression is given by $E=3x^2-2xy+y^2$. Calculate $E$ when $x=2$ and $y=-3$.",
    [{ label: "", prompt: "Calculate $E$.", marks: 3 }],
    [
      qst("Substitute both values.", "E=3(2)^2-2(2)(-3)+(-3)^2", "M"),
      qst("Evaluate each term.", "E=12+12+9", "M"),
      qst("State the value.", "E=33", "A"),
    ],
    "$E=33$",
  ),
  partsQ(
    "bank-u3-exam-q08",
    "challenge",
    "Given $f(x)=x^2-10x+21$, calculate $f(3)$, $f(5)$ and $f(7)$. Identify any equal values and explain why they are equal.",
    [
      {
        label: "",
        prompt:
          "Calculate the three values, identify equal values and explain.",
        marks: 4,
      },
    ],
    [
      qst(
        "Evaluate $f(3)$, $f(5)$ and $f(7)$.",
        "$f(3)=9-30+21=0,\\quad f(5)=25-50+21=-4,\\quad f(7)=49-70+21=0$",
        "M",
      ),
      qst("Identify equal values.", "$f(3)=f(7)=0$", "A"),
      qst(
        "Explain using symmetry.",
        "$3$ and $7$ are equidistant from the axis of symmetry $x=5$, so $f(3)=f(7)$.",
        "R",
      ),
    ],
    "$f(3)=0,\\ f(5)=-4,\\ f(7)=0;\\ f(3)=f(7)$",
  ),
];

/* ---------- Set 11: higher-level challenge (algebraic substitution) ---------- */

function expandQ(
  id: string,
  d: "core" | "challenge",
  stem: string,
  steps: MarkStep[],
  finalAnswer: string,
): Question {
  return mq({
    id,
    difficulty: d,
    stem,
    steps,
    finalAnswer,
    principles: PRINCIPLES,
  });
}

const s11: Question[] = [
  expandQ(
    "bank-u3-chal-q01",
    "core",
    "Given $f(x)=2x^2-8x+5$, find $f(a+1)$ in its expanded form.",
    [
      qst("Substitute $x=a+1$.", "f(a+1)=2(a+1)^2-8(a+1)+5", "M"),
      qst("Expand the bracket.", "2(a^2+2a+1)-8a-8+5=2a^2+4a+2-8a-8+5", "M"),
      qst("Collect like terms.", "f(a+1)=2a^2-4a-1", "A"),
    ],
    "$f(a+1)=2a^2-4a-1$",
  ),
  expandQ(
    "bank-u3-chal-q02",
    "core",
    "Given $g(x)=x^2-3x+2$, simplify $g(2a)$.",
    [
      qst("Substitute $x=2a$.", "g(2a)=(2a)^2-3(2a)+2", "M"),
      qst("Simplify powers and products.", "g(2a)=4a^2-6a+2", "A"),
    ],
    "$g(2a)=4a^2-6a+2$",
  ),
  expandQ(
    "bank-u3-chal-q03",
    "challenge",
    "Given $h(x)=3x^2+2x-4$, find $h(a-2)$ in expanded form.",
    [
      qst("Substitute $x=a-2$.", "h(a-2)=3(a-2)^2+2(a-2)-4", "M"),
      qst("Expand the bracket.", "3(a^2-4a+4)+2a-4-4=3a^2-12a+12+2a-8", "M"),
      qst("Collect like terms.", "h(a-2)=3a^2-10a+4", "A"),
    ],
    "$h(a-2)=3a^2-10a+4$",
  ),
  expandQ(
    "bank-u3-chal-q04",
    "challenge",
    "If $f(x)=x^2+5x+6$, simplify $f(x+2)-f(x)$.",
    [
      qst("Find $f(x+2)$.", "f(x+2)=(x+2)^2+5(x+2)+6=x^2+9x+20", "M"),
      qst("Subtract $f(x)$.", "f(x+2)-f(x)=(x^2+9x+20)-(x^2+5x+6)$", "M"),
      qst("Simplify.", "f(x+2)-f(x)=4x+14", "A"),
    ],
    "$f(x+2)-f(x)=4x+14$",
  ),
  expandQ(
    "bank-u3-chal-q05",
    "challenge",
    "If $g(x)=2x^2-3x+1$, find $g(a)-g(-a)$.",
    [
      qst(
        "Write both evaluations.",
        "$g(a)=2a^2-3a+1,\\quad g(-a)=2a^2+3a+1$",
        "M",
      ),
      qst(
        "Subtract and simplify.",
        "g(a)-g(-a)=(2a^2-3a+1)-(2a^2+3a+1)=-6a",
        "A",
      ),
    ],
    "$g(a)-g(-a)=-6a$",
  ),
  expandQ(
    "bank-u3-chal-q06",
    "challenge",
    "Given $f(x)=x^2-4x+7$, find the value of $f(a)+f(-a)$.",
    [
      qst(
        "Write both evaluations.",
        "$f(a)=a^2-4a+7,\\quad f(-a)=a^2+4a+7$",
        "M",
      ),
      qst(
        "Add and simplify.",
        "f(a)+f(-a)=2a^2+14$ (the linear terms cancel)",
        "A",
      ),
    ],
    "$f(a)+f(-a)=2a^2+14$",
  ),
  expandQ(
    "bank-u3-chal-q07",
    "challenge",
    "Given $h(x)=2x^2+bx+3$ and $h(2)=15$, find $b$, then calculate $h(-2)$.",
    [
      qst(
        "Substitute $x=2$ and $h(2)=15$.",
        "2(4)+2b+3=15 \\Rightarrow 8+2b+3=15",
        "M",
      ),
      qst("Solve for $b$.", "2b=4 \\Rightarrow b=2", "M"),
      qst("Evaluate $h(-2)$ with $b=2$.", "h(-2)=2(4)-4+3=8-4+3=7", "A"),
    ],
    "$b=2,\\quad h(-2)=7$",
  ),
  expandQ(
    "bank-u3-chal-q08",
    "challenge",
    "Given $f(x)=ax^2+bx+3$, $f(1)=8$ and $f(-1)=4$, determine $a$ and $b$.",
    [
      qst(
        "Form two equations.",
        "$a+b+3=8$ and $a-b+3=4$, i.e. $a+b=5$ and $a-b=1$",
        "M",
      ),
      qst(
        "Solve simultaneously.",
        "Adding: $2a=6 \\Rightarrow a=3$; then $b=2$",
        "M",
      ),
      qst("State the coefficients.", "$a=3,\\ b=2$", "A"),
    ],
    "$a=3,\\quad b=2$",
  ),
  expandQ(
    "bank-u3-chal-q09",
    "challenge",
    "If $f(x)=x^2-6x+8$, find $f(a+1)-f(a)$.",
    [
      qst("Find $f(a+1)$.", "f(a+1)=(a+1)^2-6(a+1)+8=a^2-4a+3", "M"),
      qst(
        "Subtract $f(a)$ and simplify.",
        "f(a+1)-f(a)=(a^2-4a+3)-(a^2-6a+8)=2a-5",
        "A",
      ),
    ],
    "$f(a+1)-f(a)=2a-5$",
  ),
  expandQ(
    "bank-u3-chal-q10",
    "challenge",
    "Given $g(x)=2x^2+px+q$, $g(1)=5$ and $g(-1)=9$, determine $p$ and $q$.",
    [
      qst(
        "Form two equations.",
        "$2+p+q=5$ and $2-p+q=9$, i.e. $p+q=3$ and $-p+q=7$",
        "M",
      ),
      qst(
        "Solve simultaneously.",
        "Adding: $2q=10 \\Rightarrow q=5$, then $p=-2$",
        "M",
      ),
      qst("State the coefficients.", "$p=-2,\\quad q=5$", "A"),
    ],
    "$p=-2,\\quad q=5$",
  ),
  withFigure(
    partsQ(
      "bank-u3-exam-q09",
      "core",
      "Given $f(x)=x^2-8x+16$, the table shows selected values of $f$. Determine all values of $x$ in the table for which $f(x)=9$, and explain the pattern using symmetry.",
      [
        {
          label: "",
          prompt: "Find the values of $x$ with $f(x)=9$ and explain.",
          marks: 4,
        },
      ],
      [
        qst(
          "Read the table to find where $f(x)=9$.",
          "f(1)=9\\ \\text{and}\\ f(7)=9",
          "M",
        ),
        qst("Identify the axis of symmetry.", "x=\\frac{1+7}{2}=4", "M"),
        qst(
          "Explain using symmetry.",
          "1 and 7 are equidistant from $x=4$, so $f(1)=f(7)$.",
          "R",
        ),
        qst("State the answer.", "x=1\\ \\text{or}\\ x=7", "A"),
      ],
      "$x=1$ or $x=7$ (symmetric about $x=4$)",
    ),
    valuesTable("f(x)", [1, 4, 7], [9, 0, 9], {
      title: "Values of $f(x)=x^2-8x+16$",
    }),
  ),
  withFigure(
    partsQ(
      "bank-u3-exam-q10",
      "challenge",
      "The graph shows $f(x)=x^2-8x+16$. Use the graph and symmetry to find the value of $f(1)$ and explain why $f(1)=f(7)$.",
      [
        {
          label: "",
          prompt: "Find $f(1)$ and explain the equality $f(1)=f(7)$.",
          marks: 4,
        },
      ],
      [
        qst("Read $f(1)$ from the graph.", "f(1)=1-8+16=9", "M"),
        qst("Read $f(7)$ from the graph.", "f(7)=49-56+16=9", "M"),
        qst("Identify the axis of symmetry.", "x=4", "M"),
        qst(
          "Explain the equality.",
          "1 and 7 are equidistant from $x=4$, so $f(1)=f(7)=9$.",
          "R",
        ),
      ],
      "$f(1)=f(7)=9$ (symmetric about $x=4$)",
    ),
    quadGraph(1, -8, 16, {
      x: [-2, 10],
      y: [-3, 25],
      points: [
        { at: [1, 9], label: "$f(1)=9$" },
        { at: [7, 9], label: "$f(7)=9$" },
      ],
      label: "$f(x)=x^2-8x+16$",
      caption:
        "The marked points are at the same height, symmetric about $x=4$.",
    }),
  ),
];

const questions: Question[] = [...s10, ...s11];

export const lesson313: Lesson = {
  id: "bank-u3-evaluating-exam",
  code: "3-3",
  title:
    "Evaluating Quadratic Expressions: Exam-Style and Algebraic Substitution",
  goal: "I CAN answer multi-part evaluation questions and substitute algebraic expressions such as $a+1$ or $2a$ into a quadratic.",
  standards: ["HSA-SSE.A.2", "HSA-REI.A.1", "HSA-SSE.B.3"],
  vocabulary: [
    {
      term: "Algebraic substitution",
      definition:
        "Replacing $x$ by an expression such as $a+1$ or $2a$, then expanding and simplifying.",
    },
    {
      term: "Axis of symmetry",
      definition:
        "The vertical line through the vertex; inputs equidistant from it give equal function values.",
    },
  ],
  concepts: [
    {
      id: "bank-u3-evaluating-exam",
      title: "Exam-style evaluation",
      skill:
        "Combine substitution, function notation, symmetry arguments and parameter determination in examination-style questions.",
      lesson: {
        sections: [
          {
            heading: "Multi-part questions",
            body: "Answer each part separately, show every substitution, and give exact values. For bracketed forms evaluate the bracket before squaring.",
          },
          {
            heading: "Algebraic inputs",
            body: "For $f(a+1)$ substitute $x=a+1$ everywhere, expand $(a+1)^2$ carefully, then collect like terms. For $f(x+2)-f(x)$ expand both and subtract.",
            figure: tableFigure(
              [
                {
                  title: "$f(x)=x^2+5x+6$",
                  columns: ["$x$", "$f(x)$", "$f(x+2)$", "$f(x+2)-f(x)$"],
                  rows: [
                    ["$0$", "$6$", "$20$", "$14$"],
                    ["$1$", "$12$", "$30$", "$18$"],
                    ["$2$", "$20$", "$42$", "$22$"],
                  ],
                },
              ],
              "The difference $f(x+2)-f(x)$ is linear: it equals $4x+14$.",
            ),
          },
          {
            heading: "Finding parameters",
            body: "When $f(1)=8$ and $f(-1)=4$ give two linear equations in $a$ and $b$; solve them simultaneously.",
          },
        ],
        keyFormulas: [
          {
            name: "Substitution",
            statement:
              "Replace $x$ by the given number or expression in every term.",
          },
          {
            name: "Expansion",
            statement:
              "$(a+b)^2=a^2+2ab+b^2$; collect like terms after substituting.",
          },
        ],
        workedExample: {
          problem: "Given $f(x)=x^2-6x+8$, find $f(a+1)-f(a)$.",
          solution:
            "$f(a+1)=a^2-4a+3$, so $f(a+1)-f(a)=(a^2-4a+3)-(a^2-6a+8)=2a-5$.",
        },
      },
      questions,
    },
  ],
};
