import {
  gf, fn, pts, gpt, geo, pt, seg, lin, circ, poly, ang, lbl, cur, reg, tbl,
  ch, mcq, num, np, open, pr, st, ms, Q,
} from "./_figs-helpers.mjs";

// Shared reusable figures
const parabola154 = gf([-1, 6], [-2, 13], [fn("quadratic", 1, -5, 6, "$y=x^2-5x+6$")], {
  points: [gpt([2, 0], "2"), gpt([3, 0], "3"), gpt([0, 6], "6")],
  caption: "The curve crosses the x-axis at $x=2$ and $x=3$.",
});
const threeParabolas = gf([-1, 5], [-2, 6], [
  fn("quadratic", 1, -4, 3, "$\\Delta>0$"),
  fn("quadratic", 1, -2, 1, "$\\Delta=0$"),
  fn("quadratic", 1, 0, 1, "$\\Delta<0$"),
]);
const parabola169 = gf([-6, 1], [-1, 5], [fn("quadratic", 1, 6, 9, "$y=(x+3)^2$")], {
  points: [gpt([-3, 0], "repeated root")],
});
const discTable = tbl(
  ["$\\Delta=b^2-4ac$", "Roots", "Curve and x-axis"],
  [
    ["$\\Delta>0$", "two distinct real", "crosses twice"],
    ["$\\Delta=0$", "one repeated real", "touches once (tangent)"],
    ["$\\Delta<0$", "no real roots", "never meets"],
  ],
  { title: "Nature of roots" },
);

export default {
  "lesson-1-1": {
    sections: [
      { concept: "s1-solve", heading: "Factorising", fig: parabola154 },
      { concept: "s1-discriminant", heading: "Discriminant", fig: discTable },
      { concept: "s1-discriminant", heading: "Geometric meaning", fig: threeParabolas },
    ],
    we: { "s1-solve": parabola154, "s1-discriminant": parabola169 },
    questions: {
      "s1-solve": [
        Q("foundation", 2, "The graph shows the curve $y=x^2-5x+6$. Write down the solutions of $x^2-5x+6=0$.", parabola154,
          num([np("x", 2), np("x", 3)], true),
          ms(
            [pr("property", "Roots from graph", "The solutions of $y=0$ are the x-coordinates where the curve crosses the x-axis.")],
            [
              st("Read the x-intercepts from the graph.", 1, "B", "x=2 \\text{ and } x=3"),
              st("Both intercepts are solutions.", 1, "A"),
            ],
            "$x=2$ or $x=3$",
            ["Reading the y-intercept $(0,6)$ as a solution."],
          )),
      ],
      "s1-discriminant": [
        Q("core", 1, "The graph shows $y=x^2-6x+k$. Use the graph to find the value of $k$.",
          gf([0, 6], [-2, 10], [fn("quadratic", 1, -6, 8, "$y=x^2-6x+k$")], {
            points: [gpt([2, 0], "2"), gpt([4, 0], "4"), gpt([0, 8], "k")],
          }),
          mcq([ch("a", "$8$"), ch("b", "$-8$"), ch("c", "$6$"), ch("d", "$-6$")], "a"),
          ms(
            [pr("property", "y-intercept", "For $y=ax^2+bx+c$ the curve crosses the y-axis at $(0,c)$.")],
            [st("The graph crosses the y-axis at $8$, so $k=8$.", 1, "B")],
            "$k=8$",
            ["Using the vertex or a root instead of the y-intercept."],
          )),
      ],
    },
  },

  "lesson-1-2": {
    sections: [
      {
        concept: "s2-solve", heading: "Method",
        fig: geo({ x: [-5.5, 5.5], y: [-1.2, 1.2] }, [
          lin([-5, 0], [5, 0]),
          reg([[-5, 0.15], [-2, 0.15], [-2, 0.55], [-5, 0.55]], { fill: "url(#g-blue)" }),
          reg([[2, 0.15], [5, 0.15], [5, 0.55], [2, 0.55]], { fill: "url(#g-blue)" }),
          pt([-2, 0], "-2", [0, -0.45]),
          pt([2, 0], "2", [0, -0.45]),
          lbl([-4.4, 0.4], "$x<-2$"),
          lbl([4.4, 0.4], "$x>2$"),
        ], { caption: "$x^2-4>0$ holds outside the roots $-2$ and $2$." }),
      },
      {
        concept: "s2-special", heading: "Repeated root",
        fig: gf([-1, 5], [-1, 6], [fn("quadratic", 1, -4, 4, "$y=(x-2)^2$")], {
          points: [gpt([2, 0], "touches at $x=2$")],
        }),
      },
    ],
    we: {
      "s2-solve": gf([-4.5, 4.5], [-5, 13], [fn("quadratic", 1, 0, -4, "$y=x^2-4$")], {
        points: [gpt([-2, 0], "-2"), gpt([2, 0], "2")],
      }),
      "s2-special": gf([-4, 2], [-1, 10], [fn("quadratic", 1, 2, 5, "$y=x^2+2x+5$")], {
        points: [gpt([-1, 4], "vertex")],
        caption: "The curve never meets the x-axis.",
      }),
    },
    questions: {
      "s2-solve": [
        Q("core", 1, "The graph shows $y=x^2-4$. Write down the values of $x$ for which $y<0$.",
          gf([-4, 4], [-5, 9], [fn("quadratic", 1, 0, -4, "$y=x^2-4$")], {
            points: [gpt([-2, 0], "-2"), gpt([2, 0], "2")],
          }),
          mcq([ch("a", "$x<-2$ or $x>2$"), ch("b", "$-2<x<2$"), ch("c", "$x>2$"), ch("d", "$-2<x<0$")], "b"),
          ms(
            [pr("property", "Sign of quadratic", "Between two distinct roots an upward parabola is negative; outside it is positive.")],
            [st("$y<0$ between the roots: $-2<x<2$.", 1, "B")],
            "$-2<x<2$",
            ["Choosing the region outside the roots — that is where $y>0$."],
          )),
      ],
      "s2-special": [
        Q("challenge", 2, "The graph shows $y=x^2+2x+5$, which lies entirely above the x-axis. Solve $x^2+2x+5>0$.",
          gf([-4, 2], [-1, 10], [fn("quadratic", 1, 2, 5, "$y=x^2+2x+5$")], {
            points: [gpt([-1, 4], "vertex")],
          }),
          mcq([ch("a", "$x>-1$"), ch("b", "$x<-1$"), ch("c", "for all real $x$"), ch("d", "no real solutions")], "c"),
          ms(
            [pr("property", "Discriminant", "$\\Delta=2^2-4(1)(5)=-16<0$, so the curve never touches the axis.")],
            [
              st("The curve is always above the x-axis, so $y>0$ everywhere.", 1, "M"),
              st("Hence $x^2+2x+5>0$ for all real $x$.", 1, "A"),
            ],
            "for all real $x$",
            ["Trying to factorise instead of using the discriminant/graph."],
          )),
      ],
    },
  },

  "lesson-1-3": {
    sections: [
      {
        concept: "s3-method", heading: "Method",
        fig: geo({ x: [-1, 5.5], y: [-1.5, 5.5] }, [
          poly([[0, 0], [3, 0], [3, 3], [0, 3]], { fill: "url(#g-blue)" }),
          poly([[3, 0], [4, 0], [4, 3], [3, 3]], { fill: "url(#g-green)" }),
          poly([[0, 3], [3, 3], [3, 4], [0, 4]], { fill: "url(#g-green)" }),
          poly([[3, 3], [4, 3], [4, 4], [3, 4]], { fill: "url(#g-amber)" }),
          lbl([1.5, 1.5], "$x^2$"),
          lbl([3.5, 1.5], "$3x$"),
          lbl([1.5, 3.5], "$3x$"),
          lbl([3.5, 3.5], "$9$"),
        ], { caption: "$x^2+6x+9=(x+3)^2$: square plus two $3x$ rectangles plus $9$." }),
      },
      {
        concept: "s3-vertex", heading: "Reading the vertex",
        fig: gf([0, 4], [0, 6], [fn("quadratic", 1, -4, 5, "$y=x^2-4x+5$")], {
          points: [gpt([2, 1], "vertex $(2,1)$")],
        }),
      },
    ],
    we: {
      "s3-method": gf([-1, 9], [-14, 13], [fn("quadratic", 1, -8, 3, "$y=x^2-8x+3$")], {
        points: [gpt([4, -13], "vertex $(4,-13)$"), gpt([0, 3], "3")],
      }),
      "s3-vertex": gf([-1, 7], [0, 13], [fn("quadratic", 1, -6, 11, "$y=x^2-6x+11$")], {
        points: [gpt([3, 2], "vertex $(3,2)$")],
      }),
    },
    questions: {
      "s3-method": [
        Q("core", 1, "The graph shows $y=x^2-8x+3$ with vertex $(4,-13)$. Write $y$ in the form $(x-h)^2+k$.",
          gf([-1, 9], [-14, 5], [fn("quadratic", 1, -8, 3, "$y=x^2-8x+3$")], {
            points: [gpt([4, -13], "$(4,-13)$")],
          }),
          mcq([
            ch("a", "$(x-4)^2-13$"), ch("b", "$(x-4)^2+13$"), ch("c", "$(x+4)^2-13$"), ch("d", "$(x-4)^2-11$"),
          ], "a"),
          ms(
            [pr("technique", "Vertex form", "$(x-h)^2+k$ has vertex $(h,k)$; compare with the vertex on the graph.")],
            [st("Vertex $(4,-13)$ gives $h=4$, $k=-13$, so $y=(x-4)^2-13$.", 1, "B")],
            "$(x-4)^2-13$",
            ["Sign error: writing $(x+4)^2$ for a vertex at $x=4$."],
          )),
      ],
      "s3-vertex": [
        Q("core", 1, "The graph shows $y=2x^2-8x+1$. Write down the coordinates of the minimum point.",
          gf([-1, 5], [-8, 12], [fn("quadratic", 2, -8, 1, "$y=2x^2-8x+1$")], {
            points: [gpt([2, -7], "minimum")],
          }),
          mcq([ch("a", "$(2,-7)$"), ch("b", "$(-2,-7)$"), ch("c", "$(4,-7)$"), ch("d", "$(2,1)$")], "a"),
          ms(
            [pr("technique", "Vertex of $ax^2+bx+c$", "Minimum at $x=-\\frac{b}{2a}$; substitute back for $y$.")],
            [
              st("$x=-\\frac{-8}{2(2)}=2$; $y=2(4)-16+1=-7$.", 1, "M"),
              st("Minimum point is $(2,-7)$.", 1, "A"),
            ],
            "$(2,-7)$",
            ["Forgetting to halve $b$ by $2a$ — using $x=-b/a$ instead."],
          )),
      ],
    },
  },

  "lesson-1-4": {
    sections: [
      {
        concept: "s4-sketch", heading: "Features to show",
        fig: gf([-2, 4], [-5, 12], [fn("quadratic", 1, -2, -3, "$y=x^2-2x-3$")], {
          points: [gpt([-1, 0], "-1"), gpt([3, 0], "3"), gpt([1, -4], "vertex"), gpt([0, -3], "-3")],
        }),
      },
      {
        concept: "s4-applications", heading: "Common patterns",
        fig: tbl(["Situation", "Equation formed"], [
          ["Consecutive integers with product 42", "$n(n+1)=42$"],
          ["Rectangle, length 2 more than width, area 30", "$w(w+2)=30$"],
          ["Two numbers sum 10 with product 21", "$x(10-x)=21$"],
        ], { title: "Quadratic models" }),
      },
    ],
    we: {
      "s4-sketch": gf([-1, 5], [-2, 6], [fn("quadratic", 1, -4, 3, "$y=x^2-4x+3$")], {
        points: [gpt([1, 0], "1"), gpt([3, 0], "3"), gpt([2, -1], "vertex"), gpt([0, 3], "3")],
      }),
      "s4-applications": geo({ x: [-1, 8], y: [-1.5, 7.5] }, [
        poly([[0, 0], [7, 0], [7, 6], [0, 6]], { fill: "url(#g-blue)" }),
        lbl([3.5, -0.7], "$7$"),
        lbl([-0.7, 3], "$6$"),
        lbl([3.5, 3], "$42$"),
      ], { caption: "$6\\times7=42$ — consecutive integers." }),
    },
    questions: {
      "s4-sketch": [
        Q("foundation", 1, "The graph shows $y=x^2-4x+3$. Write down the coordinates of the points where the graph crosses the x-axis.",
          gf([-1, 5], [-2, 6], [fn("quadratic", 1, -4, 3, "$y=x^2-4x+3$")], {
            points: [gpt([1, 0], "?"), gpt([3, 0], "?"), gpt([2, -1], "vertex")],
          }),
          mcq([
            ch("a", "$(1,0)$ and $(3,0)$"), ch("b", "$(-1,0)$ and $(-3,0)$"),
            ch("c", "$(0,1)$ and $(0,3)$"), ch("d", "$(2,-1)$ only"),
          ], "a"),
          ms(
            [pr("property", "x-intercepts", "Where $y=0$ the curve crosses the x-axis.")],
            [st("Crossings at $x=1$ and $x=3$, so the points are $(1,0)$ and $(3,0)$.", 1, "B")],
            "$(1,0)$ and $(3,0)$",
            ["Giving $x$-values only, or reading the y-intercept $(0,3)$."],
          )),
      ],
      "s4-applications": [
        Q("core", 3, "The diagram shows a rectangle with width $w$ cm and length $(w+2)$ cm. Its area is $30$ cm$^2$, so $w(w+2)=30$. Solve for $w$, rejecting any solution that is not possible for a length.",
          geo({ x: [-1, 8], y: [-1.5, 8] }, [
            poly([[0, 0], [4.5, 0], [4.5, 6.5], [0, 6.5]], { fill: "url(#g-blue)" }),
            lbl([2.25, -0.7], "$w$"),
            lbl([5.1, 3.25], "$(w+2)$"),
            lbl([2.25, 3.25], "$30\\text{ cm}^2$"),
          ]),
          num([np("w", 4.57, { unit: "cm", tolerance: 0.01 })]),
          ms(
            [pr("technique", "Forming the equation", "Area = length $\\times$ width gives $w(w+2)=30$.")],
            [
              st("Expand: $w^2+2w-30=0$.", 1, "M"),
              st("Quadratic formula: $w=\\frac{-2\\pm\\sqrt{4+120}}{2}=-1\\pm\\sqrt{31}$.", 1, "M"),
              st("Reject $w=-1-\\sqrt{31}<0$; length must be positive, so $w=\\sqrt{31}-1\\approx4.57$ cm.", 1, "A"),
            ],
            "$w=\\sqrt{31}-1\\approx4.57$ cm",
            ["Accepting the negative root $w=-1-\\sqrt{31}$."],
          )),
      ],
    },
  },

  "lesson-2-1": {
    sections: [
      {
        concept: "s1-domain", heading: "The idea",
        fig: gf([-1, 6], [-1, 3], [fn("sqrt", 1, 1, -1, "$y=\\sqrt{x-1}$")], {
          points: [gpt([1, 0], "1")],
          caption: "The curve starts at $x=1$: the domain is $x\\geq1$.",
        }),
      },
      {
        concept: "s1-range", heading: "What the range captures",
        fig: gf([-3, 3], [-2, 8], [fn("quadratic", 1, 0, -1, "$y=x^2-1$")], {
          points: [gpt([0, -1], "minimum")],
        }),
      },
    ],
    we: {
      "s1-domain": gf([-3, 3], [-1, 3], [pts([
        [-2, 0], [-1.5, 1.32], [-1, 1.73], [-0.5, 1.94], [0, 2],
        [0.5, 1.94], [1, 1.73], [1.5, 1.32], [2, 0],
      ], "$y=\\sqrt{4-x^2}$")], {
        points: [gpt([-2, 0], "-2"), gpt([2, 0], "2")],
      }),
      "s1-range": gf([-3, 3], [-5, 3], [fn("quadratic", -1, 0, 2, "$y=2-x^2$")], {
        points: [gpt([0, 2], "maximum")],
      }),
    },
    questions: {
      "s1-domain": [
        Q("foundation", 1, "The graph shows $y=\\sqrt{x-1}$. State the domain of $f$.",
          gf([-1, 6], [-1, 3], [fn("sqrt", 1, 1, -1, "$y=\\sqrt{x-1}$")], {
            points: [gpt([1, 0], "1")],
          }),
          mcq([ch("a", "$x\\geq1$"), ch("b", "$x\\leq1$"), ch("c", "$x\\geq0$"), ch("d", "$x>1$")], "a"),
          ms(
            [pr("definition", "Domain", "The set of $x$-values for which $f(x)$ is defined.")],
            [st("The curve exists only for $x\\geq1$, so the domain is $x\\geq1$.", 1, "B")],
            "$x\\geq1$",
            ["Reading the y-values instead of the x-values."],
          )),
      ],
      "s1-range": [
        Q("core", 1, "The graph shows $y=2-x^2$. Write down the range of $f$.",
          gf([-3, 3], [-5, 3], [fn("quadratic", -1, 0, 2, "$y=2-x^2$")], {
            points: [gpt([0, 2], "2")],
          }),
          mcq([ch("a", "$y\\leq2$"), ch("b", "$y\\geq2$"), ch("c", "$-2\\leq y\\leq2$"), ch("d", "$y\\leq-2$")], "a"),
          ms(
            [pr("definition", "Range", "The set of $y$-values the curve actually takes.")],
            [st("The maximum is $2$ and the curve decreases without bound, so $y\\leq2$.", 1, "B")],
            "$y\\leq2$",
            ["Confusing range with domain, or including values above the vertex."],
          )),
      ],
    },
  },

  "lesson-2-2": {
    sections: [
      {
        concept: "s2-evaluate", heading: "What composition means",
        fig: geo({ x: [-7, 11], y: [-2, 2.5] }, [
          poly([[-6, -0.8], [-3, -0.8], [-3, 0.8], [-6, 0.8]], { fill: "url(#g-blue)" }),
          poly([[0, -0.8], [3, -0.8], [3, 0.8], [0, 0.8]], { fill: "url(#g-green)" }),
          poly([[6, -0.8], [9, -0.8], [9, 0.8], [6, 0.8]], { fill: "url(#g-amber)" }),
          lbl([-4.5, 0], "$x$"),
          lbl([1.5, 0], "$g(x)$"),
          lbl([7.5, 0], "$f(g(x))$"),
          seg([-2.9, 0], [-0.1, 0], { arrow: true }),
          seg([3.1, 0], [5.9, 0], { arrow: true }),
          lbl([-1.5, 1.3], "$g$"),
          lbl([4.5, 1.3], "$f$"),
        ], { caption: "Feed $x$ into $g$ first, then into $f$: $fg(x)=f(g(x))$." }),
      },
      {
        concept: "s2-find", heading: "The recovery technique",
        fig: gf([-6, 3], [-8, 18], [
          fn("linear", 1, -2, 0, "$g(x)=x-2$"),
          fn("quadratic", 1, 4, 5, "$fg(x)=(x+2)^2+1$"),
        ], { points: [gpt([-2, 1], "vertex")], caption: "The composite $fg$ is a parabola with vertex $(-2,1)$; undo $g$ to recover $f$." }),
      },
    ],
    we: {
      "s2-evaluate": gf([-5, 6], [-8, 12], [
        fn("linear", 1, 4, 0, "$f(x)=x+4$"),
        fn("linear", 2, -1, 0, "$g(x)=2x-1$"),
      ], {
        points: [gpt([3, 5], "$g(3)=5$"), gpt([5, 9], "$fg(3)=9$"), gpt([3, 7], "$f(3)=7$")],
      }),
      "s2-find": gf([-6, 2], [-2, 18], [fn("quadratic", 1, 4, 5, "$fg(x)=x^2+4x+5$"), fn("linear", 1, -2, 0, "$g(x)=x-2$")], {
        points: [gpt([-2, 1], "vertex")],
      }),
    },
    questions: {
      "s2-evaluate": [
        Q("core", 2, "The graph shows $y=f(x)$ and $y=g(x)$. Use the graph to find $g(f(2))$.",
          gf([-5, 7], [-8, 13], [
            fn("linear", 1, 4, 0, "$f(x)=x+4$"),
            fn("linear", 2, -1, 0, "$g(x)=2x-1$"),
          ]),
          num([np("g(f(2))", 11)]),
          ms(
            [pr("technique", "Order of composition", "$g(f(2))$ means apply $f$ first, then $g$.")],
            [
              st("From the graph $f(2)=6$.", 1, "M"),
              st("Then $g(6)=2(6)-1=11$.", 1, "A"),
            ],
            "11",
            ["Computing $f(g(2))$ instead — wrong order."],
          )),
      ],
      "s2-find": [
        Q("challenge", 3, "The graph shows $y=fg(x)=(x+2)^2+1$ and $y=g(x)=x-2$. Given that $fg(x)=f(x-2)$, find $f(x)$.",
          gf([-6, 3], [-2, 18], [
            fn("quadratic", 1, 4, 5, "$fg(x)=(x+2)^2+1$"),
            fn("linear", 1, -2, 0, "$g(x)=x-2$"),
          ], { points: [gpt([-2, 1], "vertex")], caption: "Undo the shift $g(x)=x-2$ to recover $f$." }),
          open(),
          ms(
            [pr("technique", "Recovery", "Replace $x$ by $x+2$ inside $fg$ to undo $g(x)=x-2$.")],
            [
              st("$f(x-2)=(x+2)^2+1$; let $u=x-2$ so $x=u+2$.", 1, "M"),
              st("$f(u)=(u+4)^2+1$, hence $f(x)=(x+4)^2+1$.", 1, "M"),
              st("Check: $fg(x)=f(x-2)=(x+2)^2+1$ ✓.", 1, "A"),
            ],
            "$f(x)=(x+4)^2+1$",
            ["Replacing $x$ by $x-2$ again instead of $x+2$."],
          )),
      ],
    },
  },
};
