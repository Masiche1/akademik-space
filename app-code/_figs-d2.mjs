import {
  gf, fn, pts, gpt, geo, pt, seg, lin, circ, poly, ang, lbl, cur, reg, tbl,
  ch, mcq, num, np, open, pr, st, ms, Q,
} from "./_figs-helpers.mjs";

const LN3 = 1.0986122886681098;
const LN2 = 0.6931471805599453;

// unit-circle helper: arc of radius r from angle a0 to a1 (degrees)
const arcPts = (r, a0, a1, step = 15) => {
  const out = [];
  const n = Math.max(1, Math.round((a1 - a0) / step));
  for (let i = 0; i <= n; i++) {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180;
    out.push([+(r * Math.cos(a)).toFixed(3), +(r * Math.sin(a)).toFixed(3)]);
  }
  return out;
};
const pol = (deg, r = 3) => [+(r * Math.cos((deg * Math.PI) / 180)).toFixed(3), +(r * Math.sin((deg * Math.PI) / 180)).toFixed(3)];

const sectorFig = (r, deg, view, caption, angleLabel) =>
  geo(view, [
    circ([0, 0], r, { dashed: true }),
    reg([[0, 0], ...arcPts(r, 0, deg, 10)]),
    seg([0, 0], [r, 0]),
    seg([0, 0], pol(deg, r)),
    ang([0, 0], [r, 0], pol(deg, r), { radius: r * 0.28, label: angleLabel ?? `${deg}°` }),
    pt([0, 0], "O", [0.3, -0.4]),
    lbl([r * 0.55, r * 0.75], "$A$"),
    lbl([r * 0.75, r * 0.45], "$B$"),
  ], { caption });

const rightTri = (opp, adj, hyp, caption) =>
  geo({ x: [-1.5, 5.5], y: [-1.5, 4.5] }, [
    poly([[0, 0], [4, 0], [4, 3]], { fill: "url(#g-blue)" }),
    { t: "rightAngle", at: [4, 0], from: [0, 0], to: [4, 3] },
    ang([0, 0], [4, 0], [4, 3], { radius: 0.9, label: "\\theta" }),
    ...(adj ? [lbl([2, -0.55], `$${adj}$`)] : []),
    lbl([4.55, 1.5], `$${opp}$`),
    lbl([1.7, 2.2], `$${hyp}$`),
  ], { caption });

const trigEqGraph = (yval, eqLatex, ptsLabel, view) =>
  gf(view[0], view[1], [
    fn("cos", 1, 1, 0, "$y=\\cos x$"),
    { kind: "fn", fn: { name: "linear", a: 0, b: yval, c: 0 }, label: "$y=" + eqLatex + "$", dashed: true },
  ], {
    points: ptsLabel,
    caption: "Solutions of $\\cos x = " + eqLatex + "$ for $0 \\le x < 2\\pi$.",
  });

export default {
  "lesson-3-1": {
    sections: [
      {
        concept: "s1-radians", heading: "Converting",
        fig: tbl(["Degrees", "Radians"], [
          ["$30^\\circ$", "$\\frac{\\pi}{6}$"], ["$45^\\circ$", "$\\frac{\\pi}{4}$"],
          ["$60^\\circ$", "$\\frac{\\pi}{3}$"], ["$90^\\circ$", "$\\frac{\\pi}{2}$"],
          ["$120^\\circ$", "$\\frac{2\\pi}{3}$"], ["$180^\\circ$", "$\\pi$"],
          ["$270^\\circ$", "$\\frac{3\\pi}{2}$"], ["$360^\\circ$", "$2\\pi$"],
        ], { title: "Degree ↔ radian pairs" }),
      },
      {
        concept: "s1-sector", heading: "The two formulae",
        fig: tbl(["Quantity", "Formula"], [
          ["Arc length", "$s=r\\theta$"],
          ["Sector area", "$A=\\frac12 r^2\\theta$"],
          ["Perimeter of sector", "$r\\theta+2r$"],
        ], { title: "Circular measure ($\\theta$ in radians)" }),
      },
    ],
    we: {
      "s1-radians": geo({ x: [-5.5, 5.5], y: [-1.5, 5.2] }, [
        circ([0, 0], 4),
        cur(arcPts(4.35, 0, 135, 15)),
        seg([0, 0], [4, 0]),
        seg([0, 0], [-2.828, 2.828]),
        ang([0, 0], [4, 0], [-2.828, 2.828], { radius: 0.9, label: "135°" }),
        pt([0, 0], "O", [0.3, -0.4]),
        pt([4, 0], "B"),
        pt([-2.828, 2.828], "A", [-0.6, 0.4]),
      ], { caption: "$135^\\circ = \\frac{3\\pi}{4}$ radians." }),
      "s1-sector": sectorFig(4, 60, { x: [-1.5, 5.2], y: [-1.5, 4.2] },
        "Sector with $r=4$ and $\\theta=\\frac{\\pi}{3}$; perimeter $= r\\theta + 2r$."),
    },
    questions: {
      "s1-radians": [
        Q("core", 2, "The diagram shows a sector of a circle with centre $O$ and radius $5$ cm. Angle $AOB = 1.2$ radians. Find the length of the arc $AB$.",
          sectorFig(5, 68.75, { x: [-1.5, 6.2], y: [-1.5, 5.6] }, "Sector with $r=5$ cm and $\\theta=1.2$ rad.", "1.2 rad"),
          num([np("Arc length", 6, { unit: "cm" })]),
          ms(
            [pr("formula", "Arc length", "$s = r\\theta$ with $\\theta$ in radians.")],
            [
              st("Substitute $r=5$ and $\\theta=1.2$.", 1, "M", "$s = 5 \\times 1.2$"),
              st("$s = 6$ cm.", 1, "A"),
            ],
            "6 cm",
            ["Converting to degrees first, or using $\\theta$ in degrees in $s=r\\theta$."],
          )),
      ],
      "s1-sector": [
        Q("core", 3, "The diagram shows a sector of a circle with centre $O$, radius $8$ cm and angle $AOB=\\frac{\\pi}{2}$. Find the area of the sector, giving your answer in terms of $\\pi$.",
          sectorFig(8, 90, { x: [-1.5, 9.2], y: [-1.5, 9.2] }, "Sector with $r=8$ cm and $\\theta=\\frac{\\pi}{2}$."),
          open(),
          ms(
            [pr("formula", "Sector area", "$A=\\frac12 r^2\\theta$.")],
            [
              st("Substitute $r=8$, $\\theta=\\frac{\\pi}{2}$.", 1, "M", "$A=\\frac12(64)\\left(\\frac{\\pi}{2}\\right)$"),
              st("$A=16\\pi$ cm$^2$.", 1, "M"),
              st("Leave in terms of $\\pi$ as requested.", 1, "A"),
            ],
            "$16\\pi$ cm$^2$",
            ["Using degrees in the formula, giving $288\\pi$ — wrong by a factor involving $\\frac{180}{\\pi}$."],
          )),
      ],
    },
  },

  "lesson-3-2": {
    sections: [
      { concept: "s2-basic", heading: "The master identity", fig: geo({ x: [-1.5, 4.5], y: [-1.5, 4] }, [
        circ([0, 0], 3),
        seg([0, 0], [1.93, 2.3]),
        seg([0, 0], [1.93, 0]),
        seg([1.93, 0], [1.93, 2.3], { dashed: true }),
        ang([0, 0], [3, 0], [1.93, 2.3], { radius: 0.8, label: "\\theta" }),
        lbl([0.9, -0.5], "cos $\\theta$"),
        lbl([2.45, 1.3], "sin $\\theta$"),
        lbl([1.93, 2.65], "P"),
        pt([0, 0], "O", [0.3, -0.4]),
      ], { caption: "On the unit circle, $\\sin\\theta$ and $\\cos\\theta$ are the coordinates of $P$." }) },
      {
        concept: "s2-double", heading: "Double angle",
        fig: geo({ x: [-4, 4], y: [-1, 5] }, [
          poly([[0, 3.6], [-2.6, 0], [2.6, 0]], { fill: "url(#g-green)" }),
          ang([0, 3.6], [-2.6, 0], [2.6, 0], { radius: 0.8, label: "2\\theta" }),
          ang([-2.6, 0], [0, 3.6], [2.6, 0], { radius: 0.7, label: "\\theta" }),
          ang([2.6, 0], [0, 3.6], [-2.6, 0], { radius: 0.7, label: "\\theta" }),
          lbl([0, 4.1], "A"), lbl([-2.95, -0.35], "B"), lbl([2.95, -0.35], "C"),
        ], { caption: "Isosceles triangle: apex angle $2\\theta$, base angles $\\theta$." }),
      },
    ],
    we: {
      "s2-basic": rightTri(3, 4, 5, "Right triangle with angle $\\theta$: $\\sin\\theta=\\frac{\\text{opp}}{\\text{hyp}}$, $\\cos\\theta=\\frac{\\text{adj}}{\\text{hyp}}$."),
      "s2-double": geo({ x: [-1.5, 4.2], y: [-1, 4] }, [
        circ([0, 0], 3),
        seg([0, 0], [3, 0]),
        seg([0, 0], [2.298, 1.928]),
        seg([0, 0], [0.521, 2.955]),
        ang([0, 0], [3, 0], [2.298, 1.928], { radius: 0.7, label: "\\theta" }),
        ang([0, 0], [3, 0], [0.521, 2.955], { radius: 1.15, label: "2\\theta" }),
        pt([0, 0], "O", [0.3, -0.4]),
        pt([3, 0], "A"), pt([0.521, 2.955], "C", [0.4, 0.2]),
      ], { caption: "Angle $AOC=2\\theta$ when $\\angle AOB=\\angle BOC=\\theta$." }),
    },
    questions: {
      "s2-basic": [
        Q("core", 2, "In the right-angled triangle shown, the hypotenuse is $5$ and the side opposite $\\theta$ is $3$. Write down $\\cos\\theta$.",
          rightTri(3, null, 5, "Right triangle: hypotenuse $5$, side opposite $\\theta$ is $3$."),
          mcq([ch("a", "$\\frac{3}{5}$"), ch("b", "$\\frac{4}{5}$"), ch("c", "$\\frac{5}{4}$"), ch("d", "$\\frac{3}{4}$")], "b"),
          ms(
            [pr("technique", "Pythagoras then ratio", "Find the adjacent side, then use $\\cos\\theta=\\frac{\\text{adj}}{\\text{hyp}}$.")],
            [
              st("Adjacent side $=\\sqrt{5^2-3^2}=\\sqrt{16}=4$.", 1, "M"),
              st("$\\cos\\theta=\\frac{4}{5}$.", 1, "A"),
            ],
            "$\\cos\\theta=\\frac{4}{5}$",
            ["Writing $\\cos\\theta=\\frac{3}{5}$ — that is $\\sin\\theta$."],
          )),
      ],
      "s2-double": [
        Q("core", 2, "The diagram shows angles $\\theta$ and $2\\theta$ at the centre $O$ of a circle. Given $\\cos\\theta=\\frac{4}{5}$, use $\\cos2\\theta=2\\cos^2\\theta-1$ to find $\\cos2\\theta$.",
          geo({ x: [-1.5, 4.2], y: [-1, 4] }, [
            circ([0, 0], 3),
            seg([0, 0], [3, 0]),
            seg([0, 0], [2.298, 1.928]),
            seg([0, 0], [0.521, 2.955]),
            ang([0, 0], [3, 0], [2.298, 1.928], { radius: 0.7, label: "\\theta" }),
            ang([0, 0], [3, 0], [0.521, 2.955], { radius: 1.15, label: "2\\theta" }),
            pt([0, 0], "O", [0.3, -0.4]),
          ], { caption: "$\\angle AOC = 2\\theta$." }),
          num([np("cos 2θ", 0.28, { tolerance: 0.001 })]),
          ms(
            [pr("formula", "Double angle", "$\\cos2\\theta=2\\cos^2\\theta-1$.")],
            [
              st("Substitute $\\cos\\theta=\\frac45$: $2\\left(\\frac{16}{25}\\right)-1$.", 1, "M"),
              st("$=\\frac{32}{25}-1=\\frac{7}{25}=0.28$.", 1, "A"),
            ],
            "$\\cos2\\theta=\\frac{7}{25}$",
            ["Using $\\cos2\\theta=\\cos^2\\theta-\\sin^2\\theta$ without finding $\\sin\\theta$."],
          )),
      ],
    },
  },

  "lesson-3-3": {
    sections: [
      {
        concept: "s3-basic", heading: "The quadrant method",
        fig: geo({ x: [-4, 4], y: [-4, 4] }, [
          circ([0, 0], 3),
          lin([-3.5, 0], [3.5, 0]), lin([0, -3.5], [0, 3.5]),
          lbl([2.1, 2.1], "I"), lbl([-2.1, 2.1], "II"), lbl([-2.1, -2.1], "III"), lbl([2.1, -2.1], "IV"),
          pt([0, 0], "O", [0.3, -0.4]),
        ], { caption: "Quadrants I–IV; signs of $\\sin\\theta$, $\\cos\\theta$, $\\tan\\theta$ repeat cyclically." }),
      },
      {
        concept: "s3-quadratic", heading: "Reducing to a quadratic",
        fig: tbl(["Equation in $\\cos\\theta$", "$\\cos\\theta$", "$\\theta$ in $[0^\\circ,360^\\circ)$"], [
          ["$\\cos^2\\theta-\\cos\\theta=0$", "$0$ or $1$", "$0^\\circ,90^\\circ,270^\\circ$"],
          ["$2\\cos^2\\theta-1=0$", "$\\pm\\frac{\\sqrt2}{2}$", "$45^\\circ,135^\\circ,225^\\circ,315^\\circ$"],
          ["$\\cos^2\\theta=1$", "$\\pm1$", "$0^\\circ,180^\\circ$"],
        ], { title: "Solving via substitution $u=\\cos\\theta$" }),
      },
    ],
    we: {
      "s3-basic": trigEqGraph(-0.7071067811865476, "-\\frac{\\sqrt2}{2}",
        [gpt([2.36, -0.71], "$135^\\circ$"), gpt([3.93, -0.71], "$225^\\circ$")],
        [[-0.5, 6.8], [-1.6, 1.6]]),
      "s3-quadratic": geo({ x: [-4, 4], y: [-4, 4] }, [
        circ([0, 0], 3, { dashed: true }),
        seg([0, 0], [3, 0]), seg([0, 0], [0, 3]), seg([0, 0], [0, -3]),
        pt([3, 0], "$0^\\circ$", [0.4, -0.4]), pt([0, 3], "$90^\\circ$", [-0.9, 0.3]), pt([0, -3], "$270^\\circ$", [-0.9, -0.3]),
        pt([0, 0], "O", [0.3, -0.4]),
      ], { caption: "$\\cos^2\\theta-\\cos\\theta=0 \\Rightarrow \\cos\\theta=0$ or $1$: solutions $0^\\circ,90^\\circ,270^\\circ$." }),
    },
    questions: {
      "s3-basic": [
        Q("core", 2, "The graph shows $y=\\cos x$ and the line $y=-\\frac12$ for $0\\leq x\\leq2\\pi$. Write down the solutions of $\\cos x=-\\frac12$.",
          trigEqGraph(-0.5, "-\\frac12",
            [gpt([2.09, -0.5], "$120^\\circ$"), gpt([4.19, -0.5], "$240^\\circ$")],
            [[-0.3, 6.6], [-1.6, 1.6]]),
          mcq([
            ch("a", "$120^\\circ$ and $240^\\circ$"), ch("b", "$60^\\circ$ and $300^\\circ$"),
            ch("c", "$120^\\circ$ only"), ch("d", "$240^\\circ$ only"),
          ], "a"),
          ms(
            [pr("technique", "Reading intersections", "Solutions are the x-coordinates of intersections of $y=\\cos x$ with $y=-\\frac12$.")],
            [
              st("Intersections occur at $x=\\frac{2\\pi}{3}$ and $x=\\frac{4\\pi}{3}$.", 1, "M"),
              st("In degrees: $120^\\circ$ and $240^\\circ$.", 1, "A"),
            ],
            "$120^\\circ$ and $240^\\circ$",
            ["Giving $60^\\circ$ and $300^\\circ$ — the positive solutions of $\\cos x=\\frac12$."],
          )),
      ],
      "s3-quadratic": [
        Q("core", 2, "The diagram shows the unit circle with the angles $30^\\circ$, $150^\\circ$, $210^\\circ$ and $330^\\circ$ marked. Which of these angles satisfy $\\sin\\theta=-\\frac12$?",
          geo({ x: [-4, 4], y: [-3, 3] }, [
            circ([0, 0], 3),
            seg([0, 0], pol(30)), seg([0, 0], pol(150)), seg([0, 0], pol(210)), seg([0, 0], pol(330)),
            pt(pol(30), "$30^\\circ$", [0.5, 0.4]), pt(pol(150), "$150^\\circ$", [-0.5, 0.4]),
            pt(pol(210), "$210^\\circ$", [-0.5, -0.4]), pt(pol(330), "$330^\\circ$", [0.5, -0.4]),
            pt([0, 0], "O", [0.3, -0.4]),
          ], { caption: "$\\sin\\theta=-\\frac12$ in quadrants III and IV." }),
          mcq([
            ch("a", "$150^\\circ$ and $210^\\circ$"), ch("b", "$30^\\circ$ and $330^\\circ$"),
            ch("c", "$210^\\circ$ and $330^\\circ$"), ch("d", "$150^\\circ$ and $330^\\circ$"),
          ], "c"),
          ms(
            [pr("property", "Sign of sine", "$\\sin\\theta<0$ in quadrants III and IV.")],
            [
              st("Reference angle is $30^\\circ$; negative sine puts solutions in QIII ($210^\\circ$) and QIV ($330^\\circ$).", 1, "M"),
              st("Answer: $210^\\circ$ and $330^\\circ$.", 1, "A"),
            ],
            "$210^\\circ$ and $330^\\circ$",
            ["Choosing $150^\\circ$ — that has $\\sin\\theta=+\\frac12$ (QII)."],
          )),
      ],
    },
  },

  "lesson-3-4": {
    sections: [
      {
        concept: "s4-basics", heading: "The three basic curves",
        fig: gf([-6.5, 6.5], [-1.6, 1.6], [
          fn("sin", 1, 1, 0, "$y=\\sin x$"),
          fn("cos", 1, 1, 0, "$y=\\cos x$"),
        ], { caption: "One full period is $2\\pi$ for both $\\sin$ and $\\cos$." }),
      },
      {
        concept: "s4-transforms", heading: "The four parameters",
        fig: tbl(["Parameter", "Effect on $y=a\\sin(bx)+d$"], [
          ["$a$", "amplitude $=|a|$ (vertical stretch)"],
          ["$b$", "period $=\\frac{2\\pi}{b}$ (horizontal stretch)"],
          ["$d$", "vertical shift; midline $y=d$"],
          ["phase $c$ in $\\sin(b(x-c))$", "horizontal shift by $c$"],
        ], { title: "Reading $y=a\\sin(bx)+d$" }),
      },
    ],
    we: {
      "s4-basics": gf([-3.5, 3.5], [-4.2, 4.2], [fn("sin", 3, 2, 0, "$y=3\\sin 2x$")], {
        caption: "Amplitude $3$, period $\\pi$ — two full cycles in $-\\pi \\le x \\le \\pi$.",
      }),
      "s4-transforms": gf([-2.4, 2.4], [-7.2, 3.2], [fn("cos", 4, 3, -2, "$y=4\\cos 3x-2$")], {
        caption: "Amplitude $4$, period $\\frac{2\\pi}{3}$, midline $y=-2$.",
      }),
    },
    questions: {
      "s4-basics": [
        Q("foundation", 1, "The graph shows $y=\\sin x$ for $-2\\pi\\leq x\\leq2\\pi$. Write down the period of the curve.",
          gf([-6.5, 6.5], [-1.6, 1.6], [fn("sin", 1, 1, 0, "$y=\\sin x$")], {
            caption: "One full cycle from $0$ to $2\\pi$.",
          }),
          mcq([ch("a", "$2\\pi$"), ch("b", "$\\pi$"), ch("c", "$\\frac{\\pi}{2}$"), ch("d", "$360^\\circ$ only")], "a"),
          ms(
            [pr("property", "Period of sine", "The period of $y=\\sin x$ is $2\\pi$ radians (or $360^\\circ$).")],
            [st("The pattern repeats every $2\\pi$, so the period is $2\\pi$.", 1, "B")],
            "$2\\pi$",
            ["Reading half a cycle ($\\pi$) as the period."],
          )),
      ],
      "s4-transforms": [
        Q("core", 2, "The graph shows $y=2\\cos 2x+1$. Write down the amplitude and the period.",
          gf([-3.5, 3.5], [-2.2, 4.2], [fn("cos", 2, 2, 1, "$y=2\\cos 2x+1$")], {
            caption: "Amplitude $2$, midline $y=1$, period $\\pi$.",
          }),
          num([np("Amplitude", 2), np("Period", 3.1416, { tolerance: 0.001 })]),
          ms(
            [pr("property", "Parameters", "For $y=a\\cos(bx)+d$: amplitude $=|a|$, period $=\\frac{2\\pi}{b}$.")],
            [
              st("Amplitude $=|2|=2$; period $=\\frac{2\\pi}{2}=\\pi\\approx3.14$.", 1, "M"),
              st("Both values correct.", 1, "A"),
            ],
            "Amplitude $2$, period $\\pi$",
            ["Using period $=\\frac{2\\pi}{a}$ or forgetting the factor $b=2$."],
          )),
      ],
    },
  },
};
