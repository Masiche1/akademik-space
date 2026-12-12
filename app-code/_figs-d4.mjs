import {
  gf, fn, pl, pts, gpt, geo, pt, seg, lin, circ, poly, ang, lbl, cur, tbl,
  ch, mcq, num, np, open, pr, st, ms, Q,
} from "./_figs-helpers.mjs";

const flowBox = (x0, label, fill) => [
  poly([[x0, -0.6], [x0 + 3.4, -0.6], [x0 + 3.4, 0.6], [x0, 0.6]], { fill }),
  lbl([x0 + 1.7, 0], label),
];

export default {
  "lesson-6-1": {
    sections: [
      {
        concept: "s1-rules", heading: "The power rule",
        fig: tbl(["$f(x)$", "$f'(x)$"], [
          ["$x^n$", "$nx^{n-1}$"], ["$3x^4$", "$12x^3$"], ["$-2x$", "$-2$"], ["$7$", "$0$"],
        ], { title: "Differentiation term by term" }),
      },
      {
        concept: "s1-applications", heading: "Gradient at a point",
        fig: gf([-2, 4], [-3, 17], [
          fn("quadratic", 1, 0, 0, "$y=x^2$"),
          fn("linear", 2, -1, 0, "$y=2x-1$"),
        ], { points: [gpt([1, 1], "P(1,1)")], caption: "Tangent to $y=x^2$ at $(1,1)$ has gradient $2$." }),
      },
    ],
    we: {
      "s1-rules": gf([-3, 4], [-2, 10], [
        fn("quadratic", 1, 0, 0, "$y=x^2$"),
        fn("linear", 2, 0, 0, "$\\frac{dy}{dx}=2x$"),
      ], { caption: "The derivative $2x$ gives the gradient of $y=x^2$ at each $x$." }),
      "s1-applications": gf([-2, 4.5], [-4, 18], [
        fn("quadratic", 1, 0, 0, "$y=x^2$"),
        fn("linear", 4, -4, 0, "$y=4x-4$"),
      ], { points: [gpt([2, 4], "P(2,4)")], caption: "Tangent at $(2,4)$: gradient $4$, equation $y=4x-4$." }),
    },
    questions: {
      "s1-rules": [
        Q("core", 1, "The table shows values of $y=x^2$ and its derivative $\\frac{dy}{dx}=2x$ for several $x$. The last entry is missing. Complete the table: find $\\frac{dy}{dx}$ when $x=3$.",
          tbl(["$x$", "$y=x^2$", "$\\frac{dy}{dx}$"], [
            ["$-1$", "1", "$-2$"], ["0", "0", "0"], ["1", "1", "2"],
            ["2", "4", "4"], ["3", "9", "?"],
          ], { title: "$y=x^2$ values" }),
          num([np("dy/dx", 6)]),
          ms(
            [pr("formula", "Power rule", "$\\frac{d}{dx}x^2=2x$.")],
            [st("$\\frac{dy}{dx}=2(3)=6$.", 1, "B")],
            "6",
            ["Answering $9$ — reading $y$ instead of $\\frac{dy}{dx}$."],
          )),
      ],
      "s1-applications": [
        Q("core", 1, "The graph shows $y=x^2$ with the tangent at $P(1,1)$. Write down the equation of the tangent.",
          gf([-2, 4], [-3, 17], [
            fn("quadratic", 1, 0, 0, "$y=x^2$"),
            fn("linear", 2, -1, 0, "$y=2x-1$"),
          ], { points: [gpt([1, 1], "P(1,1)")], caption: "Tangent touches the parabola only at $P$." }),
          mcq([
            ch("a", "$y=2x-1$"), ch("b", "$y=x-1$"), ch("c", "$y=2x+1$"), ch("d", "$y=x+1$"),
          ], "a"),
          ms(
            [pr("technique", "Tangent equation", "Gradient $=f'(1)=2$; use point-slope form.")],
            [st("$y-1=2(x-1) \\Rightarrow y=2x-1$.", 1, "B")],
            "$y=2x-1$",
            ["Using gradient $1$ (the value of $x$) instead of $f'(x)=2x$."],
          )),
      ],
    },
  },

  "lesson-6-2": {
    sections: [
      {
        concept: "s2-rules", heading: "Reversing differentiation",
        fig: tbl(["$f(x)$", "$\\int f(x)\\,dx$"], [
          ["$6x^2$", "$2x^3+c$"], ["$-2x$", "$-x^2+c$"], ["$1$", "$x+c$"],
        ], { title: "Integrating term by term" }),
      },
      {
        concept: "s2-area", heading: "What the definite integral computes",
        fig: geo({ x: [-1, 4.5], y: [-1, 8] }, [
          poly([[0, 0], [3, 0], [3, 6]], { fill: "url(#g-blue)" }),
          lin([-1, -2], [4, 8]),
          lbl([1.4, 2], "$A$"),
          pt([3, 6], "$(3,6)$"),
        ], { caption: "The shaded area is $\\int_0^3 2x\\,dx$." }),
      },
    ],
    we: {
      "s2-rules": tbl(["$f(x)$", "$F(x)=\\int f(x)\\,dx$"], [
        ["$6x^2$", "$2x^3$"], ["$-2x$", "$-x^2$"], ["$1$", "$x$"],
      ], { title: "$\\int(6x^2-2x+1)\\,dx$" }),
      "s2-area": geo({ x: [-1, 4.5], y: [-1, 8] }, [
        poly([[0, 0], [3, 0], [3, 6]], { fill: "url(#g-blue)" }),
        lin([-1, -2], [4, 8]),
        lbl([1.4, 2], "$A=9$"),
        pt([3, 6], "$(3,6)$"),
      ], { caption: "Area under $y=2x$ from $x=0$ to $x=3$ is $9$ units$^2$." }),
    },
    questions: {
      "s2-rules": [
        Q("core", 2, "The table lists four integrals and their results. One result is incorrect. Which integral has the wrong answer?",
          tbl(["Integral", "Result"], [
            ["$\\int 6x^2\\,dx$", "$2x^3+c$"], ["$\\int 4x\\,dx$", "$4x^2+c$"],
            ["$\\int 7\\,dx$", "$7x+c$"], ["$\\int x^3\\,dx$", "$\\frac{x^4}{4}+c$"],
          ], { title: "Integrals", strongRows: [1] }),
          mcq([
            ch("a", "$\\int 6x^2\\,dx$"), ch("b", "$\\int 4x\\,dx$"),
            ch("c", "$\\int 7\\,dx$"), ch("d", "$\\int x^3\\,dx$"),
          ], "b"),
          ms(
            [pr("formula", "Power rule for integration", "$\\int x^n\\,dx=\\frac{x^{n+1}}{n+1}+c$.")],
            [
              st("Check each: $\\int 6x^2=2x^3$ ✓, $\\int 7=7x$ ✓, $\\int x^3=\\frac{x^4}{4}$ ✓.", 1, "M"),
              st("$\\int 4x\\,dx=2x^2+c$, not $4x^2+c$ — coefficient should be $\\frac{4}{2}=2$.", 1, "A"),
            ],
            "Row $\\int 4x\\,dx$",
            ["Thinking $\\int 4x\\,dx=4x^2$ — forgetting to divide by the new power."],
          )),
      ],
      "s2-area": [
        Q("core", 2, "The diagram shows the region bounded by $y=3x$, the x-axis and the line $x=2$. Use integration to find its area.",
          geo({ x: [-1.5, 3.5], y: [-1, 8] }, [
            poly([[0, 0], [2, 0], [2, 6]], { fill: "url(#g-blue)" }),
            lin([-1, -3], [3, 9]),
            pt([2, 6], "$(2,6)$"),
          ], { caption: "Shaded region: $0\\leq x\\leq2$ under $y=3x$." }),
          num([np("Area", 6, { unit: "units²" })]),
          ms(
            [pr("formula", "Definite integral", "Area $=\\int_0^2 3x\\,dx=\\left[\\frac{3x^2}{2}\\right]_0^2$.")],
            [
              st("Integrate: $\\frac{3x^2}{2}$; evaluate $0\\to2$.", 1, "M"),
              st("$\\frac{3(4)}{2}-0=6$ units$^2$.", 1, "A"),
            ],
            "6 units$^2$",
            ["Using $\\int 3x=3x^2$ — missing the $\\frac12$ from the power rule."],
          )),
      ],
    },
  },

  "lesson-6-3": {
    sections: [
      {
        concept: "s3-product", heading: "Product rule",
        fig: geo({ x: [-0.5, 10.5], y: [-1.5, 3.5] }, [
          ...flowBox(0, "$u$", "url(#g-blue)"),
          seg([3.5, 0], [4.3, 0], { arrow: true }),
          ...flowBox(4.5, "$v$", "url(#g-green)"),
          seg([8, 0], [8.8, 0], { arrow: true }),
          ...flowBox(9, "$(uv)'$", "url(#g-red)"),
        ], { caption: "Differentiate $u$ and $v$ separately, then combine." }),
      },
      {
        concept: "s3-chain", heading: "Chain rule",
        fig: geo({ x: [-0.5, 10.5], y: [-1.5, 3.5] }, [
          ...flowBox(0, "$x$", "url(#g-blue)"),
          seg([3.5, 0], [4.3, 0], { arrow: true }),
          ...flowBox(4.5, "$u=f(x)$", "url(#g-green)"),
          seg([8, 0], [8.8, 0], { arrow: true }),
          ...flowBox(9, "$y=g(u)$", "url(#g-red)"),
        ], { caption: "Work from the outside in: $\\frac{dy}{dx}=\\frac{dy}{du}\\cdot\\frac{du}{dx}$." }),
      },
    ],
    we: {
      "s3-product": gf([-2, 5], [-6, 42], [
        fn("cubic", 3, -2, 6, "$y=(x^2+2)(3x-1)=3x^3-2x^2+6x-2$"),
      ], { points: [gpt([1, 7], "P(1,7)")], caption: "Product rule gives $\\frac{dy}{dx}=9x^2-4x+6$; at $x=1$ gradient $=11$." }),
      "s3-chain": gf([-1.5, 2.5], [0, 18], [
        pl([[-1.5, 15.19], [-1, 8], [-0.5, 1.69], [0, 1], [0.5, 1.69], [1, 8], [1.5, 15.19], [2, 27], [2.5, 42.88]], "$y=(x^2+1)^3$"),
        fn("linear", 24, -24, 0, "$y=24x-24$"),
      ], { points: [gpt([1, 8], "P(1,8)")], caption: "Chain rule: tangent to $y=(x^2+1)^3$ at $(1,8)$ is $y=24x-24$." }),
    },
    questions: {
      "s3-product": [
        Q("core", 2, "The diagram shows the product rule: differentiate $u$ and $v$ separately then combine as $(uv)'=u'v+uv'$. For $y=x^2(x+2)$, find $\\frac{dy}{dx}$ when $x=1$.",
          geo({ x: [-0.5, 10.5], y: [-1.5, 3.5] }, [
            ...flowBox(0, "$u=x^2$", "url(#g-blue)"),
            seg([3.5, 0], [4.3, 0], { arrow: true }),
            ...flowBox(4.5, "$v=x+2$", "url(#g-green)"),
            seg([8, 0], [8.8, 0], { arrow: true }),
            ...flowBox(9, "$(uv)'$", "url(#g-red)"),
          ], { caption: "Apply the rule: $u'=2x$, $v'=1$." }),
          num([np("dy/dx", 7)]),
          ms(
            [pr("formula", "Product rule", "$(uv)'=u'v+uv'$ with $u=x^2$, $v=x+2$.")],
            [
              st("$\\frac{dy}{dx}=2x(x+2)+x^2(1)=3x^2+4x$.", 1, "M"),
              st("At $x=1$: $3+4=7$.", 1, "A"),
            ],
            "7",
            ["Using $u'=x$ instead of $u'=2x$ — power rule drops the power by one AND multiplies by it."],
          )),
      ],
      "s3-chain": [
        Q("core", 2, "The graph shows $y=(x^2+1)^3$ with its tangent at $P(1,8)$. Write down the equation of the tangent.",
          gf([-1.5, 2.5], [0, 18], [
            pl([[-1.5, 15.19], [-1, 8], [-0.5, 1.69], [0, 1], [0.5, 1.69], [1, 8], [1.5, 15.19], [2, 27], [2.5, 42.88]], "$y=(x^2+1)^3$"),
            fn("linear", 24, -24, 0, "$y=24x-24$"),
          ], { points: [gpt([1, 8], "P(1,8)")], caption: "Tangent touches only at $P$." }),
          mcq([
            ch("a", "$y=24x-24$"), ch("b", "$y=24x-16$"), ch("c", "$y=8x$"), ch("d", "$y=3x^2+1$"),
          ], "a"),
          ms(
            [pr("formula", "Chain rule", "$\\frac{dy}{dx}=3(x^2+1)^2\\cdot 2x$.")],
            [
              st("At $x=1$: $\\frac{dy}{dx}=3(4)(2)=24$.", 1, "M"),
              st("$y-8=24(x-1)\\Rightarrow y=24x-24$.", 1, "A"),
            ],
            "$y=24x-24$",
            ["Forgetting the inner derivative $2x$: gives gradient $12$ instead of $24$."],
          )),
      ],
    },
  },

  "lesson-6-4": {
    sections: [
      {
        concept: "s4-basic", heading: "The rule",
        fig: tbl(["Term", "$\\frac{d}{dx}$"], [
          ["$x^2$", "$2x$"], ["$y^2$", "$2y\\,\\frac{dy}{dx}$"],
          ["$xy$", "$y+x\\,\\frac{dy}{dx}$"], ["$y^3$", "$3y^2\\,\\frac{dy}{dx}$"],
        ], { title: "Implicit differentiation term by term" }),
      },
      {
        concept: "s4-basic", heading: "Circle example",
        fig: geo({ x: [-6, 7], y: [-6, 8] }, [
          circ([0, 0], 5),
          seg([0, 0], [3, 4]),
          lin([7, 1], [-1, 7]),
          { t: "rightAngle", at: [3, 4], from: [0, 0], to: [7, 1] },
          pt([0, 0], "O", [0.3, 0.3]),
          pt([3, 4], "P(3,4)"),
        ], { caption: "$x^2+y^2=25$: tangent at $(3,4)$ is perpendicular to the radius." }),
      },
      {
        concept: "s4-tangent", heading: "Gradient then equation",
        fig: geo({ x: [-6, 7], y: [-6, 8] }, [
          circ([0, 0], 5),
          seg([0, 0], [3, 4]),
          lin([7, 1], [-1, 7]),
          pt([0, 0], "O", [0.3, 0.3]),
          pt([3, 4], "P(3,4)"),
        ], { caption: "Gradient of $x^2+y^2=25$ at $(3,4)$ is $-\\frac{x}{y}=-\\frac34$." }),
      },
      {
        concept: "s4-tangent", heading: "Normal lines",
        fig: geo({ x: [-6, 7], y: [-6, 8] }, [
          circ([0, 0], 5),
          seg([0, 0], [3, 4]),
          lin([0, 0], [6, 8], { dashed: true }),
          lin([7, 1], [-1, 7]),
          pt([0, 0], "O", [0.3, 0.3]),
          pt([3, 4], "P(3,4)"),
        ], { caption: "The normal at $P$ passes through the centre $O$ (gradient $\\frac43$)." }),
      },
    ],
    we: {
      "s4-basic": tbl(["Step", "$x^2+y^2=25$"], [
        ["Differentiate", "$2x+2y\\frac{dy}{dx}=0$"],
        ["Rearrange", "$\\frac{dy}{dx}=-\\frac{x}{y}$"],
        ["At $(3,4)$", "$\\frac{dy}{dx}=-\\frac34$"],
      ], { title: "Implicit differentiation of the circle", strongRows: [2] }),
      "s4-tangent": geo({ x: [-6, 7], y: [-6, 8] }, [
        circ([0, 0], 5),
        seg([0, 0], [3, 4]),
        lin([0, 0], [6, 8], { dashed: true }),
        lin([7, 1], [-1, 7]),
        pt([0, 0], "O", [0.3, 0.3]),
        pt([3, 4], "P(3,4)"),
      ], { caption: "Normal through $O$: $y=\\frac43x$; tangent: $y=-\\frac34x+\\frac{25}{4}$." }),
    },
    questions: {
      "s4-basic": [
        Q("core", 2, "The diagram shows the circle $x^2+y^2=25$ with point $P(3,4)$ and its radius $OP$. Use implicit differentiation to find the gradient of the curve at $P$.",
          geo({ x: [-6, 7], y: [-6, 8] }, [
            circ([0, 0], 5),
            seg([0, 0], [3, 4]),
            pt([0, 0], "O", [0.3, 0.3]),
            pt([3, 4], "P(3,4)"),
          ], { caption: "Differentiate $x^2+y^2=25$ with respect to $x$." }),
          num([np("gradient", -0.75)]),
          ms(
            [pr("formula", "Implicit differentiation", "$2x+2y\\frac{dy}{dx}=0 \\Rightarrow \\frac{dy}{dx}=-\\frac{x}{y}$.")],
            [
              st("At $(3,4)$: $\\frac{dy}{dx}=-\\frac{3}{4}=-0.75$.", 1, "M"),
              st("Gradient $=-0.75$.", 1, "A"),
            ],
            "$-0.75$",
            ["Dropping the $\\frac{dy}{dx}$ factor on the $y^2$ term, giving gradient $-\\frac{x}{2y}$."],
          )),
      ],
      "s4-tangent": [
        Q("core", 1, "The diagram shows the circle $x^2+y^2=25$ at $P(3,4)$ with tangent and normal. Which equation is the normal at $P$?",
          geo({ x: [-6, 7], y: [-6, 8] }, [
            circ([0, 0], 5),
            seg([0, 0], [3, 4]),
            lin([0, 0], [6, 8], { dashed: true }),
            lin([7, 1], [-1, 7]),
            pt([0, 0], "O", [0.3, 0.3]),
            pt([3, 4], "P(3,4)"),
          ], { caption: "The normal is the dashed line through $O$ and $P$." }),
          mcq([
            ch("a", "$y=\\frac{4}{3}x$"), ch("b", "$y=-\\frac{3}{4}x+\\frac{25}{4}$"),
            ch("c", "$y=\\frac{3}{4}x$"), ch("d", "$y=-\\frac{4}{3}x+\\frac{25}{3}$"),
          ], "a"),
          ms(
            [pr("technique", "Normal through centre", "For a circle the normal at $P$ passes through the centre $O(0,0)$.")],
            [
              st("Gradient $OP=\\frac{4}{3}$, so normal: $y=\\frac43x$.", 1, "M"),
              st("Option (a).", 1, "A"),
            ],
            "$y=\\frac{4}{3}x$",
            ["Choosing (b) — that is the tangent, perpendicular to the normal."],
          )),
      ],
    },
  },
};
