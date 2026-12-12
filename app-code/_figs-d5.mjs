import {
  gf, fn, pl, pts, gpt, geo, pt, seg, lin, circ, poly, ang, lbl, cur, tbl,
  ch, mcq, num, np, open, pr, st, ms, Q,
} from "./_figs-helpers.mjs";

const bx = (x0, label, fill = "url(#g-blue)") => [
  poly([[x0, -0.6], [x0 + 2.6, -0.6], [x0 + 2.6, 0.6], [x0, 0.6]], { fill }),
  lbl([x0 + 1.3, 0], label),
];

export default {
  "lesson-7-1": {
    sections: [
      {
        concept: "s1-remainder", heading: "Remainder theorem",
        fig: tbl(["$x$", "$f(x)=x^3-2x+5$"], [
          ["$-1$", "6"], ["0", "5"], ["1", "4"], ["2", "9"],
        ], { title: "Evaluating $f$ at small integers", strongRows: [3] }),
      },
      {
        concept: "s1-remainder", heading: "Factor theorem and factorising",
        fig: gf([-2.5, 2.5], [-4, 4], [
          fn("cubic", 1, 0, -2, "$y=x^3-2x$"),
        ], { points: [gpt([-1.41, 0]), gpt([0, 0], "$(0,0)$"), gpt([1.41, 0])], caption: "Roots where the curve crosses the x-axis are factors." }),
      },
    ],
    we: {
      "s1-remainder": tbl(["Step", "$x^3-2x+5 \\div (x-2)$"], [
        ["$x^3 \\div x$", "$x^2$"], ["$2x^2 \\div x$", "$+2x$"], ["$2x \\div x$", "$+2$"],
        ["Remainder", "$f(2)=9$"],
      ], { title: "Polynomial division", strongRows: [4] }),
    },
    questions: {
      "s1-remainder": [
        Q("core", 2, "The diagram shows the remainder theorem: the remainder when $f(x)$ is divided by $(x-a)$ equals $f(a)$. Find the remainder when $f(x)=2x^3-3x+1$ is divided by $(x-2)$.",
          geo({ x: [-0.5, 9], y: [-1.5, 3.5] }, [
            ...bx(0, "$f(x)$"),
            seg([2.7, 0], [4.3, 0], { arrow: true }),
            ...bx(4.5, "$(x-2)$", "url(#g-green)"),
            seg([7.2, 0], [8.8, 0], { arrow: true }),
            ...bx(9, "remainder $=f(2)$", "url(#g-red)"),
          ], { caption: "Substitute $x=2$ into $f$ to get the remainder." }),
          num([np("remainder", 11)]),
          ms(
            [pr("theorem", "Remainder theorem", "Remainder on division by $(x-a)$ is $f(a)$.")],
            [
              st("$f(2)=2(8)-3(2)+1=16-6+1$.", 1, "M"),
              st("$=11$.", 1, "A"),
            ],
            "11",
            ["Using $f(-2)=-16+6+1=-9$ — sign error on the divisor $(x-2)$ means $a=2$, not $-2$."],
          )),
      ],
    },
  },

  "lesson-7-2": {
    sections: [
      {
        concept: "s2-cubics", heading: "Strategy",
        fig: geo({ x: [-0.5, 11.5], y: [-1.5, 3.5] }, [
          ...bx(0, "try $x=\\pm1,\\pm2,\\dots$", "url(#g-blue)"),
          seg([2.7, 0], [3.5, 0], { arrow: true }),
          ...bx(3.7, "divide out $(x-a)$", "url(#g-green)"),
          seg([7.4, 0], [8.2, 0], { arrow: true }),
          ...bx(8.4, "solve quadratic", "url(#g-red)"),
        ], { caption: "Find one root by trial, factorise, then solve the quadratic." }),
      },
      {
        concept: "s2-cubics", heading: "Repeated roots and special forms",
        fig: gf([-3, 3.5], [-3, 22], [
          pl([[-3, 0], [-2, 4], [-1, 4], [0, 2], [1, 0], [1.5, 1.25], [2, 4], [3, 20], [3.5, 42.88]], "$y=(x-1)^2(x+2)$"),
        ], { points: [gpt([-2, 0], "$(-2,0)$"), gpt([1, 0], "$(1,0)$ — touch")], caption: "Repeated root $(1,0)$: the curve touches but does not cross." }),
      },
    ],
    we: {
      "s2-cubics": tbl(["$x$", "$x^3-4x^2+x+6$"], [
        ["$-1$", "0"], ["$1$", "$-2$"], ["$2$", "0"], ["$3$", "0"], ["$4$", "6"],
      ], { title: "Trial values for $x^3-4x^2+x+6$", strongRows: [0, 2, 3] }),
    },
    questions: {
      "s2-cubics": [
        Q("core", 2, "The graph shows $y=x^3-3x^2-4x+12$ crossing the x-axis at three points. Write down the three roots of $x^3-3x^2-4x+12=0$.",
          gf([-2.5, 4.5], [-2, 14], [
            pl([[-2, 0], [-1.5, 9.375], [-1, 12], [-0.5, 11.375], [0, 12], [0.5, 10.375], [1, 6], [1.5, 1.125], [2, 0], [2.5, 0.875], [3, 0], [3.5, 3.375], [4, 12]], "$y=x^3-3x^2-4x+12$"),
          ], { points: [gpt([-2, 0]), gpt([2, 0]), gpt([3, 0])], caption: "Three x-intercepts = three real roots." }),
          mcq([
            ch("a", "$x=-2,\\ 2,\\ 3$"), ch("b", "$x=-2,\\ -3,\\ 2$"),
            ch("c", "$x=2,\\ 3,\\ 4$"), ch("d", "$x=-3,\\ -2,\\ 3$"),
          ], "a"),
          ms(
            [pr("technique", "Read x-intercepts", "Roots of $f(x)=0$ are where the curve meets the x-axis.")],
            [
              st("Intercepts at $x=-2$, $x=2$ and $x=3$.", 1, "M"),
              st("Roots: $-2,\\ 2,\\ 3$.", 1, "A"),
            ],
            "$-2,\\ 2,\\ 3$",
            ["Reading the y-values or intercepts of the wrong axis."],
          )),
      ],
    },
  },

  "lesson-8-1": {
    sections: [
      {
        concept: "s1-simultaneous", heading: "Two linear equations",
        fig: geo({ x: [-2, 5], y: [-2, 7] }, [
          lin([-1, -1], [3, 7]),
          lin([0, 4], [4, 0]),
          pt([1, 3], "$(1,3)$"),
        ], { caption: "Solution = point of intersection." }),
      },
      {
        concept: "s1-simultaneous", heading: "Linear and quadratic",
        fig: geo({ x: [-1.5, 3.5], y: [-2, 5] }, [
          cur([[-1.5, 5.25], [-1, 3], [-0.5, 1.25], [0, 0], [0.5, -0.75], [1, -1], [1.5, -0.75], [2, 0], [2.5, 1.25], [3, 3]]),
          lin([-1, 3], [3, -1]),
          pt([-1, 3], "A"),
          pt([2, 0], "B"),
        ], { caption: "Line meets parabola at up to two points." }),
      },
    ],
    we: {
      "s1-simultaneous": geo({ x: [-2, 5], y: [-3, 8] }, [
        lin([1, 4], [3, -2]),
        lin([1, 4], [5, 2]),
        pt([1, 4], "$(1,4)$"),
      ], { caption: "$3x+y=7$ and $x+2y=9$ meet at $(1,4)$." }),
    },
    questions: {
      "s1-simultaneous": [
        Q("core", 1, "The diagram shows the graphs of $y=x+1$ and $y=3x-5$. Write down the solution of the simultaneous equations.",
          geo({ x: [-2, 5], y: [-4, 7] }, [
            lin([-1, 0], [4, 5]),
            lin([1, -2], [3, 4]),
            pt([3, 4], "$(3,4)$"),
          ], { caption: "The lines intersect at one point." }),
          mcq([
            ch("a", "$x=3,\\ y=4$"), ch("b", "$x=4,\\ y=3$"),
            ch("c", "$x=2,\\ y=3$"), ch("d", "$x=3,\\ y=2$"),
          ], "a"),
          ms(
            [pr("technique", "Graphical solution", "Solve $x+1=3x-5$: $x=3$, then $y=4$.")],
            [st("Intersection $(3,4)$.", 1, "B")],
            "$x=3,\\ y=4$",
            ["Swapping $x$ and $y$ — check both equations at the claimed point."],
          )),
      ],
    },
  },

  "lesson-9-1": {
    sections: [
      {
        concept: "s1-permutations", heading: "Basic permutations",
        fig: tbl(["Arrangement", "Order"], [
          ["ABC", "1st"], ["ACB", "2nd"], ["BAC", "3rd"],
          ["BCA", "4th"], ["CAB", "5th"], ["CBA", "6th"],
        ], { title: "All arrangements of A, B, C: $3!=6$" }),
      },
      {
        concept: "s1-permutations", heading: "Repeated items",
        fig: tbl(["Arrangement", "Order"], [
          ["AAB", "1st"], ["ABA", "2nd"], ["BAA", "3rd"],
        ], { title: "Arrangements of A, A, B: $\\frac{3!}{2!}=3$" }),
      },
    ],
    we: {
      "s1-permutations": geo({ x: [-0.5, 12.5], y: [-1.5, 3.5] }, [
        ...bx(0, "$4$ choices"),
        seg([2.7, 0], [3.5, 0], { arrow: true }),
        ...bx(3.7, "$3$"),
        seg([6.4, 0], [7.2, 0], { arrow: true }),
        ...bx(7.4, "$2$"),
        seg([10.1, 0], [10.9, 0], { arrow: true }),
        ...bx(11, "$1$", "url(#g-red)"),
      ], { caption: "Arranging 4 distinct objects: $4\\times3\\times2\\times1=24$." }),
    },
    questions: {
      "s1-permutations": [
        Q("core", 1, "The diagram shows arranging objects in a row: multiply the number of choices at each stage. In how many ways can 5 different books be arranged on a shelf?",
          geo({ x: [-0.5, 13], y: [-1.5, 3.5] }, [
            ...bx(0, "$5$"),
            seg([2.7, 0], [3.5, 0], { arrow: true }),
            ...bx(3.7, "$4$"),
            seg([6.4, 0], [7.2, 0], { arrow: true }),
            ...bx(7.4, "$3$"),
            seg([10.1, 0], [10.9, 0], { arrow: true }),
            ...bx(11, "$2\\times1$", "url(#g-red)"),
          ], { caption: "Each book placed reduces the choices by one." }),
          num([np("arrangements", 120)]),
          ms(
            [pr("formula", "Factorial", "$n!$ arrangements of $n$ distinct objects.")],
            [st("$5!=5\\times4\\times3\\times2\\times1=120$.", 1, "B")],
            "120",
            ["Computing $5\\times4=20$ and stopping early — all five positions must be filled."],
          )),
      ],
    },
  },

  "lesson-9-2": {
    sections: [
      {
        concept: "s2-combinations", heading: "Combinations",
        fig: tbl(["Pair", "Chosen?"], [
          ["AB", "yes"], ["AC", "yes"], ["AD", "yes"], ["BC", "yes"],
          ["BD", "yes"], ["CD", "yes"], ["BA", "same as AB"], ["CA", "same as AC"],
        ], { title: "Choosing 2 from {A,B,C,D}: $\\binom{4}{2}=6$" }),
      },
      {
        concept: "s2-combinations", heading: "Counting principle and mixed problems",
        fig: geo({ x: [-0.5, 10.5], y: [-1.5, 3.5] }, [
          ...bx(0, "Stage 1: $4$", "url(#g-blue)"),
          seg([2.7, 0], [3.5, 0], { arrow: true }),
          ...bx(3.7, "Stage 2: $\\times3$", "url(#g-green)"),
          seg([7.4, 0], [8.2, 0], { arrow: true }),
          ...bx(8.4, "$=12$", "url(#g-red)"),
        ], { caption: "Multiply across stages; divide when order does not matter." }),
      },
    ],
    we: {
      "s2-combinations": geo({ x: [-0.5, 11], y: [-1.5, 3.5] }, [
        ...bx(0, "$6$"),
        seg([2.7, 0], [3.5, 0], { arrow: true }),
        ...bx(3.7, "$\\times5$"),
        seg([6.4, 0], [7.2, 0], { arrow: true }),
        ...bx(7.4, "$\\times4$"),
        seg([10.1, 0], [10.9, 0], { arrow: true }),
        lbl([12.4, 0], "$\\div\\,3!$"),
      ], { caption: "$\\binom{6}{3}=\\frac{6\\times5\\times4}{3!}=20$ committees." }),
    },
    questions: {
      "s2-combinations": [
        Q("core", 2, "The table lists all pairs chosen from {A,B,C,D,E}; reversed pairs are the same choice. How many ways are there to choose 2 people from a group of 5?",
          tbl(["Pairs", "Count"], [
            ["AB, AC, AD, AE", "4"], ["BC, BD, BE", "3"], ["CD, CE", "2"], ["DE", "1"],
          ], { title: "Choosing 2 from 5 people", strongRows: [3] }),
          num([np("ways", 10)]),
          ms(
            [pr("formula", "Combination", "$\\binom{n}{r}=\\frac{n!}{r!(n-r)!}$; order does not matter.")],
            [
              st("$\\binom{5}{2}=\\frac{5\\times4}{2}=10$, matching the table count $4+3+2+1$.", 1, "M"),
              st("Answer: $10$.", 1, "A"),
            ],
            "10",
            ["Using $5\\times4=20$ without dividing by $2!$ — that counts order."],
          )),
      ],
    },
  },

  "lesson-10-1": {
    sections: [
      {
        concept: "s1-vectors", heading: "Notation and arithmetic",
        fig: geo({ x: [-1, 7], y: [-1, 7] }, [
          seg([0, 0], [4, 2], { arrow: true }),
          seg([0, 0], [4, 0], { dashed: true }),
          seg([4, 0], [4, 2], { dashed: true }),
          lbl([2, -0.5], "$4$"),
          lbl([4.6, 1], "$2$"),
          lbl([4.2, 2.4], "$\\mathbf{a}=(4,2)$"),
        ], { caption: "Components: horizontal $4$, vertical $2$." }),
      },
      {
        concept: "s1-vectors", heading: "Magnitude and unit vectors",
        fig: geo({ x: [-1, 6], y: [-1, 6] }, [
          seg([0, 0], [3, 4], { arrow: true }),
          seg([0, 0], [3, 0], { dashed: true }),
          seg([3, 0], [3, 4], { dashed: true }),
          { t: "rightAngle", at: [3, 0], from: [0, 0], to: [3, 4] },
          lbl([1.5, -0.5], "$3$"),
          lbl([3.6, 2], "$4$"),
          lbl([1.2, 2.4], "$|\\mathbf{v}|=5$"),
        ], { caption: "$|\\mathbf{v}|=\\sqrt{3^2+4^2}=5$; unit vector $=\\frac15(3,4)$." }),
      },
    ],
    we: {
      "s1-vectors": geo({ x: [-1, 7], y: [-1, 7] }, [
        seg([0, 0], [4, 1], { arrow: true }),
        seg([0, 0], [1, 3], { arrow: true }),
        seg([4, 1], [5, 4], { arrow: true }),
        seg([1, 3], [5, 4], { arrow: true }),
        lbl([1.8, 0.2], "$\\mathbf{a}$"),
        lbl([0.2, 1.8], "$\\mathbf{b}$"),
        pt([5, 4], "$(5,4)$"),
        lbl([5.4, 4.2], "$\\mathbf{a}+\\mathbf{b}$"),
      ], { caption: "Parallelogram: $(4,1)+(1,3)=(5,4)$." }),
    },
    questions: {
      "s1-vectors": [
        Q("core", 1, "The diagram shows vector $\\mathbf{u}=(2,3)$ followed by $\\mathbf{v}=(1,-2)$ head-to-tail, with the resultant $\\mathbf{u}+\\mathbf{v}$ shown dashed. Write down $\\mathbf{u}+\\mathbf{v}$.",
          geo({ x: [-1, 5], y: [-2, 5] }, [
            seg([0, 0], [2, 3], { arrow: true }),
            seg([2, 3], [3, 1], { arrow: true }),
            seg([0, 0], [3, 1], { arrow: true, dashed: true }),
            lbl([0.8, 1.8], "$\\mathbf{u}$"),
            lbl([2.6, 2.2], "$\\mathbf{v}$"),
            lbl([1.4, 0.5], "$\\mathbf{u}+\\mathbf{v}$"),
            pt([3, 1], "$(3,1)$"),
          ], { caption: "Add component by component." }),
          mcq([
            ch("a", "$(3,1)$"), ch("b", "$(3,5)$"), ch("c", "$(1,5)$"), ch("d", "$(2,-1)$"),
          ], "a"),
          ms(
            [pr("formula", "Vector addition", "$\\mathbf{u}+\\mathbf{v}=(u_1+v_1,\\ u_2+v_2)$.")],
            [st("$(2+1,\\ 3+(-2))=(3,1)$.", 1, "B")],
            "$(3,1)$",
            ["Adding only the first components or subtracting instead of adding."],
          )),
      ],
    },
  },

  "lesson-10-2": {
    sections: [
      {
        concept: "s2-position", heading: "Position vectors",
        fig: geo({ x: [-1, 7], y: [-1, 9] }, [
          pt([1, 2], "A(1,2)"),
          pt([4, 6], "B(4,6)"),
          seg([1, 2], [4, 6], { arrow: true }),
          lbl([2.4, 5.4], "$\\overrightarrow{AB}=\\mathbf{b}-\\mathbf{a}$"),
        ], { caption: "Position vector of $B$ relative to origin is $\\mathbf{b}$." }),
      },
      {
        concept: "s2-position", heading: "Proving collinearity",
        fig: geo({ x: [-1, 7], y: [-1, 5] }, [
          lin([0, 0], [6, 2]),
          pt([0, 0], "A"),
          pt([2, 0.67], "B"),
          pt([4, 1.33], "C"),
          pt([6, 2], "D"),
        ], { caption: "$\\overrightarrow{AB}$ and $\\overrightarrow{BC}$ are parallel $\\Rightarrow$ collinear." }),
      },
    ],
    we: {
      "s2-position": geo({ x: [-1, 7], y: [-1, 7] }, [
        pt([1, 2], "A(1,2)"),
        pt([5, 4], "B(5,4)"),
        pt([3, 3], "M"),
        seg([1, 2], [5, 4], { arrow: true }),
        seg([1, 2], [3, 3], { dashed: true }),
        seg([3, 3], [5, 4], { dashed: true }),
      ], { caption: "Midpoint $M=\\frac{(1,2)+(5,4)}{2}=(3,3)$." }),
    },
    questions: {
      "s2-position": [
        Q("core", 2, "The diagram shows $P(1,1)$ and $Q(7,4)$ with point $R$ on $PQ$ such that $PR:RQ=2:1$. Write down the coordinates of $R$.",
          geo({ x: [-1, 9], y: [-1, 7] }, [
            pt([1, 1], "P(1,1)"),
            pt([7, 4], "Q(7,4)"),
            pt([5, 3], "R(5,3)"),
            seg([1, 1], [7, 4], { arrow: true }),
            seg([1, 1], [5, 3], { dashed: true }),
            seg([5, 3], [7, 4], { dashed: true }),
            lbl([2.5, 2.2], "$PR$"),
            lbl([6.4, 3.7], "$RQ$"),
          ], { caption: "$R$ divides $PQ$ in the ratio $2:1$." }),
          mcq([
            ch("a", "$(5,3)$"), ch("b", "$(4,\\frac52)$"), ch("c", "$(6,3)$"), ch("d", "$(3,2)$"),
          ], "a"),
          ms(
            [pr("formula", "Section formula", "$R=\\frac{1\\cdot P+2\\cdot Q}{3}$ (ratio $2:1$ weights the nearer point less).")],
            [
              st("$R=\\frac{(1,1)+2(7,4)}{3}=\\frac{(15,9)}{3}=(5,3)$.", 1, "M"),
              st("Matches diagram: $R$ is two-thirds of the way from $P$ to $Q$.", 1, "A"),
            ],
            "$(5,3)$",
            ["Using $\\frac{2P+Q}{3}$ — swapping which point gets weight $2$."],
          )),
      ],
    },
  },
};
