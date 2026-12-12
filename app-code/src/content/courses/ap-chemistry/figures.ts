import type { DiagramSpecInput } from "../../../explainer/schema.ts";

/**
 * Shared figure factories for AP Chemistry.
 *
 * Re-exports all CIE IGCSE Chemistry figure factories (particle models,
 * apparatus, graphs, energy profiles, electrochemistry) plus the shared
 * table/process/graph factories. AP-specific factories below use the
 * `apChem` prefix.
 */
export * from "../cie-igcse-chemistry/figures.ts";

type LabeledSpec = Extract<DiagramSpecInput, { kind: "labeled" }>;
type ChemShape = LabeledSpec["shapes"][number];
type ChemLbl = LabeledSpec["labels"][number];

// ---------------------------------------------------------------------------
// AP Chemistry custom figures
// ---------------------------------------------------------------------------

/**
 * Labelled atom: nucleus containing protons and neutrons, surrounded by
 * electron shells with electrons. Uses plain unicode subscripts in labels.
 */
export function apChemAtomFigure(opts?: {
  symbol?: string;
  /** Electrons per shell, innermost first, e.g. [2, 8, 1] for Na. */
  shells?: number[];
  caption?: string;
}): DiagramSpecInput {
  const W = 400;
  const H = 340;
  const cx = 200;
  const cy = 170;
  const shells = opts?.shells ?? [2, 8, 1];
  const shapes: ChemShape[] = [];
  const labels: ChemLbl[] = [];

  // nucleus
  shapes.push({
    t: "circle",
    cx,
    cy,
    r: 34,
    fill: "url(#g-rose)",
    stroke: "#be123c",
    strokeWidth: 3,
  });
  // protons (red +) and neutrons (grey) inside nucleus
  const nucleons: [number, number, string][] = [
    [cx - 10, cy - 8, "#ef4444"],
    [cx + 10, cy - 8, "#94a3b8"],
    [cx - 10, cy + 10, "#94a3b8"],
    [cx + 10, cy + 10, "#ef4444"],
    [cx, cy - 16, "#ef4444"],
    [cx, cy + 18, "#94a3b8"],
  ];
  for (const [nx, ny, f] of nucleons) {
    shapes.push({
      t: "circle",
      cx: nx,
      cy: ny,
      r: 8,
      fill: f,
      stroke: "#334155",
      strokeWidth: 1,
    });
  }
  labels.push({
    text: `nucleus (${opts?.symbol ?? "atom"})`,
    at: [cx, cy + 52],
    target: [cx, cy + 34],
    anchor: "middle",
  });

  // electron shells + electrons
  const maxShell = shells.length;
  for (let i = 0; i < maxShell; i++) {
    const r = 70 + i * 42;
    shapes.push({
      t: "ellipse",
      cx,
      cy,
      rx: r,
      ry: r * 0.55,
      fill: "none",
      stroke: "#64748b",
      strokeWidth: 1.5,
      opacity: 0.7,
    });
    const n = shells[i];
    for (let e = 0; e < n; e++) {
      const ang = (e / Math.max(n, 1)) * Math.PI * 2 - Math.PI / 2;
      const ex = cx + Math.cos(ang) * r;
      const ey = cy + Math.sin(ang) * r * 0.55;
      shapes.push({
        t: "circle",
        cx: ex,
        cy: ey,
        r: 7,
        fill: "#3b82f6",
        stroke: "#1d4ed8",
        strokeWidth: 1.5,
      });
    }
  }

  labels.push(
    { text: "proton (+1)", at: [70, 120], target: [cx - 10, cy - 8] },
    { text: "neutron (0)", at: [70, 150], target: [cx + 10, cy - 8] },
    { text: "electron (−1)", at: [330, 90], target: [cx + 70, cy - 38] },
    { text: "electron shells / orbitals", at: [330, 250], target: [cx + 60, cy + 30] },
    { text: "Z = protons = electrons (neutral)", at: [cx, H - 12], anchor: "middle" },
  );

  return {
    kind: "labeled",
    view: { width: W, height: H },
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Atom structure — protons and neutrons in the nucleus, electrons in shells",
  };
}

/**
 * Radioactive decay cartoon: unstable nucleus emitting an alpha particle,
 * a beta electron and a gamma photon. Labels show the changes to A and Z.
 */
export function apChemDecayFigure(opts?: {
  caption?: string;
}): DiagramSpecInput {
  const W = 640;
  const H = 340;
  const shapes: ChemShape[] = [];
  const labels: ChemLbl[] = [];

  // parent nucleus (left)
  shapes.push({
    t: "circle",
    cx: 140,
    cy: 170,
    r: 70,
    fill: "url(#g-rose)",
    stroke: "#be123c",
    strokeWidth: 3,
  });
  shapes.push({
    t: "circle",
    cx: 118,
    cy: 150,
    r: 14,
    fill: "#fecaca",
    stroke: "#be123c",
    strokeWidth: 1.5,
  });
  shapes.push({
    t: "circle",
    cx: 160,
    cy: 190,
    r: 14,
    fill: "#fecaca",
    stroke: "#be123c",
    strokeWidth: 1.5,
  });
  shapes.push({
    t: "circle",
    cx: 165,
    cy: 140,
    r: 10,
    fill: "#e2e8f0",
    stroke: "#475569",
    strokeWidth: 1.5,
  });
  labels.push({
    text: "parent nucleus ᴬzX",
    at: [140, 262],
    target: [140, 240],
    anchor: "middle",
  });

  // daughter nucleus (right)
  shapes.push({
    t: "circle",
    cx: 500,
    cy: 170,
    r: 62,
    fill: "url(#g-blue)",
    stroke: "#1d4ed8",
    strokeWidth: 3,
  });
  shapes.push({
    t: "circle",
    cx: 482,
    cy: 155,
    r: 12,
    fill: "#dbeafe",
    stroke: "#1d4ed8",
    strokeWidth: 1.5,
  });
  shapes.push({
    t: "circle",
    cx: 518,
    cy: 185,
    r: 12,
    fill: "#dbeafe",
    stroke: "#1d4ed8",
    strokeWidth: 1.5,
  });
  labels.push({
    text: "daughter nucleus ᴬ⁻⁴z⁻²Y",
    at: [500, 252],
    target: [500, 232],
    anchor: "middle",
  });

  // alpha particle travelling right (helium nucleus: 2p + 2n cluster)
  const ax = 300;
  shapes.push({
    t: "circle",
    cx: ax,
    cy: 120,
    r: 13,
    fill: "#fbbf24",
    stroke: "#b45309",
    strokeWidth: 2,
  });
  shapes.push({
    t: "circle",
    cx: ax - 12,
    cy: 132,
    r: 8,
    fill: "#fde68a",
    stroke: "#b45309",
    strokeWidth: 1.5,
  });
  shapes.push({
    t: "circle",
    cx: ax + 12,
    cy: 132,
    r: 8,
    fill: "#fde68a",
    stroke: "#b45309",
    strokeWidth: 1.5,
  });
  shapes.push({
    t: "line",
    x1: 230,
    y1: 120,
    x2: 380,
    y2: 120,
    stroke: "#b45309",
    strokeWidth: 2,
    dashed: true,
  });
  labels.push({
    text: "α particle ⁴₂He (A −4, Z −2)",
    at: [ax, 82],
    target: [ax, 105],
    anchor: "middle",
  });

  // beta electron emitted downward
  const bx = 210;
  shapes.push({
    t: "circle",
    cx: bx,
    cy: 285,
    r: 9,
    fill: "#22c55e",
    stroke: "#15803d",
    strokeWidth: 2,
  });
  shapes.push({
    t: "line",
    x1: bx + 12,
    y1: 268,
    x2: bx - 4,
    y2: 296,
    stroke: "#15803d",
    strokeWidth: 2,
    dashed: true,
  });
  labels.push({
    text: "β⁻ electron (neutron → proton; Z +1)",
    at: [330, 310],
    target: [bx, 285],
    anchor: "middle",
  });

  // gamma photon: wavy path upward
  shapes.push({
    t: "path",
    d: "M 330 60 q 12 -14 24 0 q 12 14 24 0 q 12 -14 24 0",
    fill: "none",
    stroke: "#7c3aed",
    strokeWidth: 3,
  });
  labels.push({
    text: "γ photon (no change in A or Z)",
    at: [430, 40],
    target: [400, 58],
    anchor: "middle",
  });

  return {
    kind: "labeled",
    view: { width: W, height: H },
    shapes,
    labels,
    caption:
      opts?.caption ??
      "Nuclear decay: α, β⁻ and γ emissions from an unstable nucleus.",
  };
}

/**
 * Half-life decay curve: fraction remaining vs number of half-lives,
 * built on the shared `graphFigure` wrapper. Exported as a convenience so
 * lesson files get a consistent caption/axis labelling.
 */
export function apChemHalfLifeFigure(opts?: {
  halfLives?: number;
  caption?: string;
}): DiagramSpecInput {
  const n = opts?.halfLives ?? 5;
  const points: [number, number][] = [];
  for (let i = 0; i <= n; i++) {
    points.push([i, Math.pow(0.5, i)]);
  }
  // points series are polylines — need >=2 points; n>=1 guaranteed
  return {
    kind: "graph",
    x: [-0.3, n + 0.6] as [number, number],
    y: [-0.05, 1.1] as [number, number],
    grid: true,
    axes: true,
    series: [
      {
        kind: "points",
        points,
        color: "#1d4ed8",
        label: "fraction remaining",
      },
    ],
    points: points.map(([x, y]) => ({
      at: [x, y] as [number, number],
      label: x === 0 ? "N₀" : x === 1 ? "½N₀" : undefined,
      labelOffset: [0.2, 0.3] as [number, number],
    })),
    caption:
      opts?.caption ??
      "Half-life: fraction of radioactive nuclei remaining vs number of half-lives.",
  };
}
