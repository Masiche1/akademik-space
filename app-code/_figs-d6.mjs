import {
  gf, fn, pl, pts, gpt, geo, pt, seg, lin, circ, poly, ang, lbl, cur, tbl,
  ch, mcq, num, np, open, pr, st, ms, Q,
} from "./_figs-helpers.mjs";

const LN2 = 0.6931471805599453;

// f(x)=2x+1 and its inverse, reflected in y=x; ptsArr = graph point markers
const invFig = (fA, fB, fiA, fiB, ptsArr = []) =>
  gf([-5, 6], [-6, 9], [
    { kind: "fn", fn: { name: "linear", a: 1, b: 0, c: 0 }, label: "$y=x$", dashed: true },
    fn("linear", fA, fB, 0, "$y=f(x)$"),
    fn("linear", fiA, fiB, 0, "$y=f^{-1}(x)$"),
  ], { points: ptsArr, caption: "$f^{-1}$ is the reflection of $f$ in the line $y=x$." });

const Vfig = (k, c, view, caption) =>
  gf(view[0], view[1], [
    pl([[view[0][0], Math.abs(view[0][0] - k) + c], [k, c], [view[0][1], Math.abs(view[0][1] - k) + c]],
      c < 0 ? `$y=|x-${k}|-${-c}$` : `$y=|x-${k}|+${c}$`),
  ], { caption });

export default {
  "lesson-2-3": {
    sections: [
      {
        concept: "s3-find", heading: "The swap-and-solve method",
        fig: invFig(2, 1, 0.5, -0.5, [gpt([1, 3], "$(1,3)$"), gpt([3, 1], "$(3,1)$")]),
      },
      {
        concept: "s3-find", heading: "Domain and range swap",
        fig: tbl(["", "$f(x)=2x+1$", "$f^{-1}(x)=\\frac{x-1}{2}$"], [
          ["Domain", "all real $x$", "all real $x$"],
          ["Range", "all real $y$", "all real $y$"],
        ], { title: "Domain of $f$ = range of $f^{-1}$" }),
      },
      {
        concept: "s3-properties", heading: "Two fundamental properties",
        fig: tbl(["Property", "Statement"], [
          ["Undo", "$f(f^{-1}(x))=x$ and $f^{-1}(f(x))=x$"],
          ["Increasing", "If $f$ is increasing, $f^{-1}$ is also increasing"],
        ], { title: "Key facts about inverse functions" }),
      },
      {
        concept: "s3-properties", heading: "Graphical meaning",
        fig: invFig(2, 1, 0.5, -0.5),
      },
    ],
    we: {
      "s3-find": invFig(2, 1, 0.5, -0.5, [gpt([1, 3], "$(1,3)$"), gpt([3, 1], "$(3,1)$")]),
      "s3-properties": gf([-5, 6], [-6, 9], [
        { kind: "fn", fn: { name: "linear", a: 1, b: 0, c: 0 }, label: "$y=x$", dashed: true },
        fn("linear", 2, 1, 0, "$y=2x+1$"),
        fn("linear", 0.5, -0.5, 0, "$y=\\frac{x-1}{2}$"),
      ], { points: [gpt([1, 3], "$(1,3)$"), gpt([3, 1], "$(3,1)$")], caption: "The point $(1,3)$ on $f$ maps to $(3,1)$ on $f^{-1}$ — coordinates swap." }),
    },
    questions: {
      "s3-find": [
        Q("core", 2, "The graph shows $y=f(x)$ and $y=f^{-1}(x)$ reflected in $y=x$. Given $f(x)=3x-2$, find $f^{-1}(7)$.",
          invFig(3, -2, 1 / 3, 2 / 3, [gpt([3, 7], "$(3,7)$"), gpt([7, 3], "$(7,3)$")]),
          num([np("f⁻¹(7)", 3)]),
          ms(
            [pr("technique", "Swap-and-solve", "$f^{-1}(7)$ is the $x$ with $f(x)=7$: solve $3x-2=7$.")],
            [
              st("$3x=9 \\Rightarrow x=3$; check on graph: $(3,7)$ on $f$ ↔ $(7,3)$ on $f^{-1}$.", 1, "M"),
              st("$f^{-1}(7)=3$.", 1, "A"),
            ],
            "3",
            ["Finding $f(7)=19$ instead — inverse asks which input gives output $7$."],
          )),
      ],
      "s3-properties": [
        Q("core", 1, "The diagram shows $y=f(x)$ and $y=f^{-1}(x)$ symmetric about $y=x$. Which point must lie on $f^{-1}$ if $(2,5)$ lies on $f$?",
          gf([-5, 6], [-6, 9], [
            { kind: "fn", fn: { name: "linear", a: 1, b: 0, c: 0 }, label: "$y=x$", dashed: true },
            fn("linear", 2, 1, 0, "$y=f(x)$"),
            fn("linear", 0.5, -0.5, 0, "$y=f^{-1}(x)$"),
          ], { points: [gpt([2, 5], "$(2,5)$"), gpt([5, 2], "?")], caption: "Reflection in $y=x$ swaps the coordinates." }),
          mcq([
            ch("a", "$(5,2)$"), ch("b", "$(2,-5)$"), ch("c", "$(5,5)$"), ch("d", "$(-2,5)$"),
          ], "a"),
          ms(
            [pr("property", "Reflection", "$f^{-1}$ is the mirror image of $f$ in $y=x$: $(a,b)\\leftrightarrow(b,a)$.")],
            [st("$(2,5)\\to(5,2)$.", 1, "B")],
            "$(5,2)$",
            ["Negating instead of swapping — reflection in $y=x$ swaps coordinates."],
          )),
      ],
    },
  },

  "lesson-2-4": {
    sections: [
      {
        concept: "s4-graph", heading: "The V-shape",
        fig: Vfig(2, -1, [[-1, 5], [-5, 7]], "The graph of $y=|x-2|-1$ is V-shaped with vertex $(2,-1)$."),
      },
      {
        concept: "s4-graph", heading: "Where the 'corner' comes from",
        fig: tbl(["$x$", "$x-2$", "$|x-2|-1$"], [
          ["0", "$-2$", "1"], ["1", "$-1$", "0"], ["2", "0", "$-1$"],
          ["3", "1", "0"], ["4", "2", "1"],
        ], { title: "Values for $y=|x-2|-1$", strongRows: [2] }),
      },
      {
        concept: "s4-equations", heading: "Equations",
        fig: gf([-1, 6], [-3, 7], [
          pl([[0, 1], [2, -1], [4, 1]], "$y=|x-2|-1$"),
          { kind: "fn", fn: { name: "linear", a: 0, b: 1, c: 0 }, label: "$y=1$", dashed: true },
        ], { points: [gpt([0, 1], "$(0,1)$"), gpt([4, 1], "$(4,1)$")], caption: "$|x-2|-1=1$ gives $x=0$ or $x=4$." }),
      },
      {
        concept: "s4-equations", heading: "Inequalities",
        fig: gf([-1, 6], [-3, 7], [
          pl([[0, 1], [2, -1], [4, 1]], "$y=|x-2|-1$"),
          { kind: "fn", fn: { name: "linear", a: 0, b: 1, c: 0 }, label: "$y=1$", dashed: true },
        ], { caption: "$|x-2|-1<1$ holds strictly between the intersections $x=0$ and $x=4$." }),
      },
    ],
    we: {
      "s4-graph": Vfig(2, -1, [[-1, 6], [-5, 7]], "Vertex $(2,-1)$; arms have gradients $\\pm1$."),
      "s4-equations": gf([-1, 6], [-3, 7], [
        pl([[0, 1], [2, -1], [4, 1]], "$y=|x-2|-1$"),
        { kind: "fn", fn: { name: "linear", a: 0, b: 1, c: 0 }, label: "$y=1$", dashed: true },
      ], { points: [gpt([0, 1]), gpt([4, 1])], caption: "Intersections at $x=0$ and $x=4$ solve $|x-2|-1=1$." }),
    },
    questions: {
      "s4-graph": [
        Q("core", 1, "The graph shows $y=|x-2|-1$. Write down the coordinates of the vertex.",
          Vfig(2, -1, [[-1, 6], [-5, 7]], "V-shape with vertex on the x-axis's right."),
          mcq([
            ch("a", "$(2,-1)$"), ch("b", "$(-2,-1)$"), ch("c", "$(2,1)$"), ch("d", "$(-1,2)$"),
          ], "a"),
          ms(
            [pr("property", "Modulus vertex", "The vertex of $y=|x-h|+k$ is $(h,k)$.")],
            [st("Vertex $(2,-1)$.", 1, "B")],
            "$(2,-1)$",
            ["Sign error: $|x-2|$ shifts RIGHT to $x=2$, not left."],
          )),
      ],
      "s4-equations": [
        Q("core", 2, "The graph shows $y=|x-2|-1$ meeting the line $y=1$ at two points. Solve $|x-2|-1=1$.",
          gf([-1, 6], [-3, 7], [
            pl([[0, 1], [2, -1], [4, 1]], "$y=|x-2|-1$"),
            { kind: "fn", fn: { name: "linear", a: 0, b: 1, c: 0 }, label: "$y=1$", dashed: true },
          ], { points: [gpt([0, 1], "A"), gpt([4, 1], "B")], caption: "Intersections A and B." }),
          mcq([
            ch("a", "$x=0$ or $x=4$"), ch("b", "$x=2$ only"), ch("c", "$x=-1$ or $x=5$"), ch("d", "$x=1$ or $x=3$"),
          ], "a"),
          ms(
            [pr("technique", "Two cases", "$|x-2|=2 \\Rightarrow x-2=\\pm2$.")],
            [
              st("$x-2=2 \\Rightarrow x=4$; $x-2=-2 \\Rightarrow x=0$.", 1, "M"),
              st("Matches the intersections on the graph.", 1, "A"),
            ],
            "$x=0$ or $x=4$",
            ["Keeping only the positive case $x=4$ — modulus equations have two solutions."],
          )),
      ],
    },
  },

  "lesson-2-5": {
    sections: [
      {
        concept: "s5-exp", heading: "Growth and decay",
        fig: gf([-3, 4], [-1, 16], [
          fn("exp", 1, LN2, 0, "$y=2^x$"),
        ], { caption: "$y=2^x$ doubles every time $x$ increases by $1$." }),
      },
      {
        concept: "s5-exp", heading: "Solving",
        fig: tbl(["Equation", "$x$"], [
          ["$2^x=8$", "3"], ["$2^x=32$", "5"], ["$3^x=81$", "4"], ["$5^x=\\frac{1}{25}$", "$-2$"],
        ], { title: "Equating to a power of the base" }),
      },
      {
        concept: "s5-logs", heading: "Definition",
        fig: tbl(["Log form", "Index form"], [
          ["$\\log_2 8=3$", "$2^3=8$"],
          ["$\\log_3 81=4$", "$3^4=81$"],
          ["$\\log_5 \\frac{1}{25}=-2$", "$5^{-2}=\\frac{1}{25}$"],
        ], { title: "$\\log_a b = c \\iff a^c=b$" }),
      },
      {
        concept: "s5-logs", heading: "Laws",
        fig: tbl(["Law", "Statement"], [
          ["Product", "$\\log_a(xy)=\\log_a x+\\log_a y$"],
          ["Quotient", "$\\log_a\\frac{x}{y}=\\log_a x-\\log_a y$"],
          ["Power", "$\\log_a x^n=n\\log_a x$"],
          ["Change of base", "$\\log_a b=\\frac{\\log b}{\\log a}$"],
        ], { title: "Logarithm laws" }),
      },
    ],
    we: {
      "s5-exp": gf([-3, 4], [-1, 16], [
        fn("exp", 1, LN2, 0, "$y=2^x$"),
      ], { points: [gpt([3, 8], "$(3,8)$")], caption: "$2^x=32$ when $x=5$ since $2^5=32$." }),
      "s5-logs": tbl(["Step", "$\\log_2 32$"], [
        ["Index form", "$2^?=32$"], ["Recognise", "$32=2^5$"], ["Answer", "$\\log_2 32=5$"],
      ], { title: "Evaluating a logarithm", strongRows: [2] }),
    },
    questions: {
      "s5-exp": [
        Q("core", 1, "The graph shows $y=2^x$. Solve $2^x=32$.",
          gf([-3, 4], [-1, 36], [
            fn("exp", 1, LN2, 0, "$y=2^x$"),
          ], { points: [gpt([3, 8], "$(3,8)$"), gpt([5, 32], "$(5,32)$", [0.5, 0.5])], caption: "Find the $x$ where the curve reaches $y=32$." }),
          num([np("x", 5)]),
          ms(
            [pr("technique", "Equate to a power", "$32=2^5$, so $x=5$.")],
            [st("$2^5=32 \\Rightarrow x=5$; matches graph point $(5,32)$.", 1, "B")],
            "5",
            ["Answering $32$ — confusing the output value with the exponent."],
          )),
      ],
      "s5-logs": [
        Q("core", 1, "The table shows the definition $\\log_a b=c \\iff a^c=b$. Evaluate $\\log_3 81$.",
          tbl(["Log form", "Index form"], [
            ["$\\log_2 8=3$", "$2^3=8$"],
            ["$\\log_3 81=?$", "$3^?=81$"],
            ["$\\log_5 \\frac{1}{25}=-2$", "$5^{-2}=\\frac{1}{25}$"],
          ], { title: "Converting between forms", strongRows: [1] }),
          num([np("log₃ 81", 4)]),
          ms(
            [pr("technique", "Definition", "$\\log_3 81=4$ since $3^4=81$.")],
            [st("$3^4=81$, so $\\log_3 81=4$.", 1, "B")],
            "4",
            ["Writing $81$ — the answer is the exponent, not the argument."],
          )),
      ],
    },
  },
};
