import {
  gf, fn, pts, gpt, geo, pt, seg, lin, circ, poly, ang, lbl, cur, reg, tbl,
  ch, mcq, num, np, open, pr, st, ms, Q,
} from "./_figs-helpers.mjs";

const LN2 = 0.6931471805599453;

export default {
  "lesson-4-1": {
    sections: [
      {
        concept: "s1-arithmetic", heading: "Recognising the pattern",
        fig: tbl(["$n$", "$u_n$"], [
          ["1", "5"], ["2", "9"], ["3", "13"], ["4", "17"], ["5", "21"], ["6", "25"],
        ], { title: "First terms of $5,9,13,\\dots$" }),
      },
      {
        concept: "s1-geometric", heading: "Constant ratio",
        fig: gf([0, 6], [0, 110], [fn("exp", 1.5, LN2, 0, "$u_n=1.5\\times 2^n$")], {
          caption: "Geometric growth $3,6,12,\\dots$ plotted against $n$ is exponential.",
        }),
      },
    ],
    we: {
      "s1-arithmetic": gf([0, 6], [0, 25], [
        pts([[1, 5], [2, 9], [3, 13], [4, 17], [5, 21]], "terms"),
        fn("linear", 4, 1, 0, "$u_n=4n+1$"),
      ], { caption: "Constant difference $d=4$ gives a straight-line graph." }),
      "s1-geometric": tbl(["$n$", "$u_n$", "$u_{n+1}/u_n$"], [
        ["1", "3", "2"], ["2", "6", "2"], ["3", "12", "2"], ["4", "24", "2"], ["5", "48", "2"],
      ], { title: "First terms of $3,6,12,\\dots$", strongRows: [4] }),
    },
    questions: {
      "s1-arithmetic": [
        Q("core", 2, "The graph shows the first five terms of an arithmetic sequence plotted against $n$; they lie on the line $u_n=4n+1$. Find the 10th term.",
          gf([0, 6], [0, 25], [
            pts([[1, 5], [2, 9], [3, 13], [4, 17], [5, 21]], "terms"),
            fn("linear", 4, 1, 0, "$u_n=4n+1$"),
          ]),
          num([np("u₁₀", 41)]),
          ms(
            [pr("formula", "nth term", "$u_n=a+(n-1)d$; here $a=5$, $d=4$.")],
            [
              st("Read $a=5$ and $d=4$ from the graph.", 1, "M"),
              st("$u_{10}=5+9\\times4=41$.", 1, "A"),
            ],
            "41",
            ["Using $u_{10}=5+10\\times4=45$ — off-by-one in the formula."],
          )),
      ],
      "s1-geometric": [
        Q("core", 2, "The table shows the first four terms of a geometric sequence. Find the 6th term.",
          tbl(["$n$", "$u_n$", "ratio $u_{n+1}/u_n$"], [
            ["1", "2", "3"], ["2", "6", "3"], ["3", "18", "3"], ["4", "54", "3"],
          ], { title: "Geometric sequence" }),
          num([np("u₆", 486)]),
          ms(
            [pr("formula", "nth term", "$u_n=ar^{n-1}$ with $a=2$, $r=3$.")],
            [
              st("Read $a=2$ and common ratio $r=3$ from the table.", 1, "M"),
              st("$u_6=2\\times3^5=2\\times243=486$.", 1, "A"),
            ],
            "486",
            ["Computing $2\\times3^6=1458$ — using $n$ instead of $n-1$."],
          )),
      ],
    },
  },

  "lesson-4-6": {
    sections: [
      {
        concept: "s6-recurrence", heading: "Reading the notation",
        fig: geo({ x: [-1, 10], y: [-1.5, 3] }, [
          poly([[-0.5, -0.8], [2.5, -0.8], [2.5, 0.8], [-0.5, 0.8]], { fill: "url(#g-blue)" }),
          poly([[7.5, -0.8], [10.5, -0.8], [10.5, 0.8], [7.5, 0.8]], { fill: "url(#g-green)" }),
          seg([2.7, 0], [7.3, 0], { arrow: true }),
          lbl([1, 0], "$u_n$"),
          lbl([9, 0], "$u_{n+1}$"),
          lbl([5, 1.5], "$u_{n+1}=u_n^2-1$"),
        ], { caption: "Each term feeds back into the rule to produce the next." }),
      },
      {
        concept: "s6-converge", heading: "Fixed points",
        fig: gf([0, 7], [7.5, 10.5], [
          pts([[1, 10], [2, 9], [3, 8.5], [4, 8.25], [5, 8.125], [6, 8.0625]], "iterates"),
          { kind: "fn", fn: { name: "linear", a: 0, b: 8, c: 0 }, label: "limit $8$", dashed: true },
        ], { caption: "Iterates of $u_{n+1}=0.5u_n+4$ close in on the fixed point $8$." }),
      },
    ],
    we: {
      "s6-recurrence": tbl(["$n$", "$u_n$"], [
        ["1", "2"], ["2", "3"], ["3", "8"], ["4", "63"],
      ], { title: "$u_1=2$,\\quad $u_{n+1}=u_n^2-1$" }),
      "s6-converge": tbl(["$n$", "$u_n$"], [
        ["1", "10"], ["2", "9"], ["3", "8.5"], ["4", "8.25"],
        ["5", "8.125"], ["6", "8.0625"], ["7", "8.03125"],
      ], { title: "$u_1=10$,\\quad $u_{n+1}=0.5u_n+4$", strongRows: [6] }),
    },
    questions: {
      "s6-recurrence": [
        Q("core", 2, "The table shows the first four terms of a sequence defined by $u_1=1$ and $u_{n+1}=2u_n+1$. Find $u_5$.",
          tbl(["$n$", "$u_n$"], [
            ["1", "1"], ["2", "3"], ["3", "7"], ["4", "15"],
          ], { title: "Sequence terms" }),
          num([np("u₅", 31)]),
          ms(
            [pr("technique", "Iterate the rule", "Apply $u_{n+1}=2u_n+1$ repeatedly.")],
            [
              st("$u_5=2(15)+1=31$.", 1, "M"),
              st("Answer: $31$.", 1, "A"),
            ],
            "31",
            ["Adding 1 instead of doubling: $15+1=16$."],
          )),
      ],
      "s6-converge": [
        Q("core", 1, "The graph shows iterates of a recurrence relation approaching a dashed horizontal line. State the value the sequence is converging to.",
          gf([0, 7], [7.5, 10.5], [
            pts([[1, 10], [2, 9], [3, 8.5], [4, 8.25], [5, 8.125], [6, 8.0625]], "iterates"),
            { kind: "fn", fn: { name: "linear", a: 0, b: 8, c: 0 }, dashed: true },
          ], { caption: "The iterates level off at the dashed line." }),
          num([np("limit", 8)]),
          ms(
            [pr("concept", "Convergence", "A convergent recurrence approaches its fixed point $L$ where $L=f(L)$.")],
            [st("The iterates approach the dashed line at $y=8$, so the limit is $8$.", 1, "B")],
            "8",
            ["Reading the last plotted value $8.0625$ instead of the limit."],
          )),
      ],
    },
  },

  "lesson-5-1": {
    sections: [
      {
        concept: "s1-lines", heading: "Gradient and equation",
        fig: geo({ x: [-1.5, 5], y: [-1.5, 10] }, [
          lin([-1, -1], [4, 9]),
          seg([0, 1], [3, 1], { dashed: true }),
          seg([3, 1], [3, 7], { dashed: true }),
          lbl([1.5, 0.4], "$3$"),
          lbl([3.5, 4], "$6$"),
          lbl([3.2, 9.3], "$y=2x+1$"),
        ], { caption: "Gradient $=\\frac{\\text{rise}}{\\text{run}}=\\frac{6}{3}=2$." }),
      },
      {
        concept: "s1-circles", heading: "Equation",
        fig: geo({ x: [-6, 6], y: [-6, 6] }, [
          circ([0, 0], 5),
          seg([0, 0], [3, 4]),
          pt([0, 0], "O", [0.3, 0.3]),
          pt([3, 4], "P(3,4)"),
        ], { caption: "$x^2+y^2=25$: centre $(0,0)$, radius $5$." }),
      },
    ],
    we: {
      "s1-lines": geo({ x: [-6, 8], y: [-6, 10] }, [
        lin([-1, -4], [3, 8]),
        pt([2, 5], "P(2,5)"),
        lbl([3.6, 8.6], "$y=3x-1$"),
      ], { caption: "Given line $y=3x-1$ and point $P(2,5)$." }),
      "s1-circles": geo({ x: [-3, 9], y: [-8, 4] }, [
        circ([3, -2], 5),
        seg([3, -2], [8, -2]),
        pt([3, -2], "C(3,-2)"),
        pt([8, -2], "P"),
      ], { caption: "Circle through $C(3,-2)$ and $P(8,-2)$: radius $5$." }),
    },
    questions: {
      "s1-lines": [
        Q("core", 1, "The diagram shows the lines $y=x+2$ and $y=-x+6$ crossing at the point $P$. Write down the coordinates of $P$.",
          geo({ x: [-2, 7], y: [-1, 8] }, [
            lin([-1, 1], [4, 6]),
            lin([0, 6], [6, 0]),
            pt([2, 4], "P"),
          ], { caption: "The two lines intersect at $P$." }),
          mcq([
            ch("a", "$(2,4)$"), ch("b", "$(4,2)$"), ch("c", "$(3,3)$"), ch("d", "$(1,5)$"),
          ], "a"),
          ms(
            [pr("technique", "Solve simultaneously", "At the intersection both equations hold: $x+2=-x+6$.")],
            [st("$2x=4 \\Rightarrow x=2$, then $y=4$: $P=(2,4)$.", 1, "B")],
            "$(2,4)$",
            ["Swapping coordinates to $(4,2)$ — check which equation each satisfies."],
          )),
      ],
      "s1-circles": [
        Q("core", 2, "The diagram shows a circle with centre $C(3,-2)$ passing through $P(8,-2)$. Write down the equation of the circle.",
          geo({ x: [-3, 9], y: [-8, 4] }, [
            circ([3, -2], 5),
            seg([3, -2], [8, -2]),
            pt([3, -2], "C(3,-2)"),
            pt([8, -2], "P(8,-2)"),
          ]),
          mcq([
            ch("a", "$(x-3)^2+(y+2)^2=25$"), ch("b", "$(x+3)^2+(y-2)^2=25$"),
            ch("c", "$(x-3)^2+(y+2)^2=5$"), ch("d", "$(x-8)^2+(y+2)^2=25$"),
          ], "a"),
          ms(
            [pr("formula", "Circle equation", "$(x-h)^2+(k-y)^2=r^2$... centre $(h,k)$, radius $r$.")],
            [
              st("Radius $CP=8-3=5$; centre $(3,-2)$.", 1, "M"),
              st("Equation: $(x-3)^2+(y+2)^2=25$.", 1, "A"),
            ],
            "$(x-3)^2+(y+2)^2=25$",
            ["Sign errors on the centre: $(y-2)$ instead of $(y+2)$ for centre $y=-2$."],
          )),
      ],
    },
  },

  "lesson-5-2": {
    sections: [
      {
        concept: "s2-tangent", heading: "The perpendicularity trick",
        fig: geo({ x: [-3, 8], y: [-1, 9] }, [
          circ([0, 0], 5),
          seg([0, 0], [3, 4]),
          lin([7, 1], [-1, 7]),
          { t: "rightAngle", at: [3, 4], from: [0, 0], to: [7, 1] },
          pt([0, 0], "O", [0.3, 0.3]),
          pt([3, 4], "P"),
        ], { caption: "The tangent at $P$ is perpendicular to the radius $OP$." }),
      },
      {
        concept: "s2-intersection", heading: "Substitution method",
        fig: geo({ x: [-6, 6], y: [-6, 7] }, [
          circ([0, 0], 5),
          lin([-6, -1], [1, 6]),
          pt([0, 5], "A"),
          pt([-5, 0], "B"),
        ], { caption: "Substituting $y=x+5$ into $x^2+y^2=25$ gives the intersection points." }),
      },
    ],
    we: {
      "s2-tangent": geo({ x: [-3, 8], y: [-1, 9] }, [
        circ([0, 0], 5),
        seg([0, 0], [3, 4]),
        lin([7, 1], [-1, 7]),
        { t: "rightAngle", at: [3, 4], from: [0, 0], to: [7, 1] },
        pt([0, 0], "O", [0.3, 0.3]),
        pt([3, 4], "P(3,4)"),
      ], { caption: "Tangent at $P(3,4)$: perpendicular to $OP$, gradient $-\\frac34$." }),
      "s2-intersection": geo({ x: [-6, 6], y: [-6, 7] }, [
        circ([0, 0], 5),
        lin([-6, -1], [1, 6]),
        pt([0, 5], "$(0,5)$"),
        pt([-5, 0], "$(-5,0)$"),
        pt([0, 0], "O", [0.3, 0.3]),
      ], { caption: "$y=x+5$ meets $x^2+y^2=25$ at $(0,5)$ and $(-5,0)$." }),
    },
    questions: {
      "s2-tangent": [
        Q("core", 3, "The diagram shows the circle $x^2+y^2=13$ with centre $O$. The tangent at $P(3,2)$ has equation $3x+2y=13$. Find the $y$-intercept of the tangent.",
          geo({ x: [-3, 7], y: [-3, 7] }, [
            circ([0, 0], 3.606),
            seg([0, 0], [3, 2]),
            lin([5, -1], [1, 5]),
            { t: "rightAngle", at: [3, 2], from: [0, 0], to: [5, -1] },
            pt([0, 0], "O", [0.3, 0.3]),
            pt([3, 2], "P(3,2)"),
          ]),
          num([np("y-intercept", 6.5)]),
          ms(
            [pr("technique", "Intercept from equation", "Set $x=0$ in $3x+2y=13$.")],
            [
              st("$2y=13 \\Rightarrow y=6.5$; the tangent crosses the y-axis at $(0,6.5)$.", 1, "M"),
              st("Check on diagram: the tangent passes above the circle's top.", 1, "M"),
              st("$y$-intercept $=6.5$.", 1, "A"),
            ],
            "6.5",
            ["Setting $y=0$ instead — that gives the x-intercept $\\frac{13}{3}$."],
          )),
      ],
      "s2-intersection": [
        Q("core", 2, "The diagram shows the circle $x^2+y^2=25$ and the line $y=-x+5$. Write down the coordinates of the points of intersection.",
          geo({ x: [-2, 7], y: [-2, 7] }, [
            circ([0, 0], 5),
            lin([-1, 6], [6, -1]),
            pt([0, 5], "A"),
            pt([5, 0], "B"),
            pt([0, 0], "O", [0.3, 0.3]),
          ], { caption: "The line cuts the circle at $A$ and $B$." }),
          mcq([
            ch("a", "$(0,5)$ and $(5,0)$"), ch("b", "$(5,0)$ and $(-5,0)$"),
            ch("c", "$(0,5)$ and $(0,-5)$"), ch("d", "$(1,4)$ and $(4,1)$"),
          ], "a"),
          ms(
            [pr("technique", "Read intersections", "Substitute $y=-x+5$ into $x^2+y^2=25$: $x^2+(-x+5)^2=25$.")],
            [
              st("$2x^2-10x=0 \\Rightarrow x=0$ or $x=5$; points $(0,5)$ and $(5,0)$.", 1, "M"),
              st("Matches the diagram.", 1, "A"),
            ],
            "$(0,5)$ and $(5,0)$",
            ["Reading $(1,4)$ and $(4,1)$ — those do not lie on $y=-x+5$."],
          )),
      ],
    },
  },

  "lesson-5-3": {
    sections: [
      {
        concept: "s3-linear", heading: "Why linearise",
        fig: tbl(["$x$", "$x^2$", "$y=3x^2-4$"], [
          ["$-2$", "4", "8"], ["$-1$", "1", "$-1$"], ["$0$", "0", "$-4$"],
          ["$1$", "1", "$-1$"], ["$2$", "4", "8"],
        ], { title: "Values for $y=3x^2-4$" }),
      },
      {
        concept: "s3-linear", heading: "Common linear forms",
        fig: tbl(["Equation", "Plot to get a line", "Gradient", "Intercept"], [
          ["$y=mx+c$", "$y$ vs $x$", "$m$", "$c$"],
          ["$y=mx^2+c$", "$y$ vs $x^2$", "$m$", "$c$"],
          ["$y=\\frac{a}{x}+c$", "$y$ vs $\\frac1x$", "$a$", "$c$"],
          ["$y=ab^x$", "$\\log y$ vs $x$", "$\\log b$", "$\\log a$"],
        ], { title: "Linearisation guide" }),
      },
    ],
    we: {
      "s3-linear": gf([-1, 5], [-6, 10], [
        pts([[0, -4], [1, -1], [4, 8]], "points"),
        fn("linear", 3, -4, 0, "$y=3x^2-4$ against $x^2$"),
      ], { caption: "Plotting $y$ against $x^2$ gives gradient $3$, intercept $-4$." }),
    },
    questions: {
      "s3-linear": [
        Q("core", 2, "The graph shows $y$ plotted against $x^2$ for the equation $y=3x^2-4$; the points lie on a straight line. Write down the gradient and the $y$-intercept of this line.",
          gf([-1, 5], [-6, 10], [
            pts([[0, -4], [1, -1], [4, 8]], "points"),
            fn("linear", 3, -4, 0, "$y=3x^2-4$"),
          ], { caption: "The horizontal axis is $x^2$, not $x$." }),
          num([np("Gradient", 3), np("Intercept", -4)]),
          ms(
            [pr("technique", "Linear form", "$y=3x^2-4$ is linear in $x^2$: gradient $3$, intercept $-4$.")],
            [
              st("Gradient $=\\frac{8-(-1)}{4-1}=3$; intercept read at $x^2=0$ is $-4$.", 1, "M"),
              st("Gradient $3$, intercept $-4$.", 1, "A"),
            ],
            "gradient $3$, intercept $-4$",
            ["Reporting the curve's vertex or confusing $x$ with $x^2$ on the axis."],
          )),
      ],
    },
  },
};
