import fs from "node:fs";
const p = "C:/Users/HP/Desktop/Akademik Space/app-code/src/content/courses/edx-physics-y11/unit-2/lesson-2-3.ts";
let s = fs.readFileSync(p, "utf8");
const rep = (oldStr, newStr) => {
  if (!s.includes(oldStr)) { console.error("NOT FOUND: " + oldStr.slice(0, 60)); process.exitCode = 1; return; }
  s = s.replace(oldStr, newStr);
};

// 1. Thermal power stations section
rep(
`            heading: "Thermal power stations",
            body: "In a **fossil fuel** power station the energy transfers are:`,
`            heading: "Thermal power stations",
            figure: processFigure({
              stages: [
                { title: "Fuel", subtitle: "chemical energy", icon: "battery" },
                { title: "Steam", subtitle: "thermal energy", icon: "droplets" },
                { title: "Turbine", subtitle: "kinetic energy", icon: "repeat" },
                { title: "Generator", subtitle: "electrical energy", icon: "zap" },
              ],
              caption:
                "Energy transfers in a thermal power station: chemical $\\\\rightarrow$ thermal $\\\\rightarrow$ kinetic $\\\\rightarrow$ electrical.",
            }),
            body: "In a **fossil fuel** power station the energy transfers are:`
);

// 2. Renewable generators section
rep(
`            heading: "Renewable generators",
            body: "- **Wind**: the kinetic energy of moving air turns turbine blades connected to a generator.`,
`            heading: "Renewable generators",
            figure: acctTable(
              ["Resource", "Energy source", "How electricity is made"],
              [
                ["Wind", "Kinetic energy of air", "Blades turn a turbine and generator"],
                ["Hydroelectric", "Gravitational potential of stored water", "Falling water spins turbines"],
                ["Tidal", "Kinetic energy of moving water", "Tide turns turbines in a barrage"],
                ["Solar", "Light energy", "Solar cells convert light directly"],
              ],
              {
                caption:
                  "Renewables use natural flows of energy; none are used up as they generate.",
              },
            ),
            body: "- **Wind**: the kinetic energy of moving air turns turbine blades connected to a generator.`
);

// 3. Power and efficiency section
rep(
`            heading: "Power and efficiency",
            body: "The gravitational potential energy of water falling a height $h$ is $E = mgh$, so the power from water flowing at a mass per second is $P = \\\\frac{mgh}{t}$.`,
`            heading: "Power and efficiency",
            figure: labeledFigure({
              width: 360,
              height: 230,
              shapes: [
                { t: "rect", x: 30, y: 90, w: 130, h: 90, rx: 8, fill: "url(#g-blue)", stroke: "#334155", strokeWidth: 2.5 },
                { t: "rect", x: 210, y: 90, w: 120, h: 90, rx: 8, fill: "url(#g-amber)", stroke: "#334155", strokeWidth: 2.5 },
                { t: "line", x1: 160, y1: 135, x2: 210, y2: 135, stroke: "#334155", strokeWidth: 3 },
                { t: "path", d: "M 210 135 L 196 126 L 196 144 Z", fill: "#334155" },
                { t: "line", x1: 300, y1: 110, x2: 330, y2: 80, stroke: "#b91c1c", strokeWidth: 3 },
                { t: "path", d: "M 330 80 L 320 96 L 338 96 Z", fill: "#b91c1c" },
              ],
              labels: [
                { text: "total input power", at: [95, 145], anchor: "middle" },
                { text: "useful electrical output", at: [270, 145], anchor: "middle" },
                { text: "waste heat", at: [300, 55], anchor: "middle" },
                { text: "$\\\\eta = \\\\frac{P_{\\\\text{useful}}}{P_{\\\\text{in}}} \\\\times 100\\\\%$", at: [180, 30], anchor: "middle" },
              ],
              caption:
                "Only part of the input power becomes useful electrical output; the rest is wasted as heat.",
            }),
            body: "The gravitational potential energy of water falling a height $h$ is $E = mgh$, so the power from water flowing at a mass per second is $P = \\\\frac{mgh}{t}`.`
);

// 4. workedExample concept 1
rep(
`        workedExample: {
          problem:
            "A power station receives $600\\\\text{ MW}$ of thermal power from its fuel and produces $240\\\\text{ MW}$ of electrical power. Calculate its efficiency.",
          solution:`,
`        workedExample: {
          problem:
            "A power station receives $600\\\\text{ MW}$ of thermal power from its fuel and produces $240\\\\text{ MW}$ of electrical power. Calculate its efficiency.",
          figure: acctTable(
            ["Quantity", "Power"],
            [
              ["Thermal power input", "$600\\\\text{ MW}$"],
              ["Electrical power output", "$240\\\\text{ MW}$"],
              ["Efficiency $= \\\\frac{\\\\text{output}}{\\\\text{input}} \\\\times 100\\\\%$", "?"],
            ],
            {
              caption: "Only the useful electrical output counts towards efficiency.",
            },
          ),
          solution:`
);

// 5a. Concept 2 sec1 criteria
rep(
`            heading: "Criteria for comparing resources",
            body: "When evaluating an energy resource, compare:`,
`            heading: "Criteria for comparing resources",
            figure: acctTable(
              ["Criterion", "Question to ask"],
              [
                ["Reliability", "Can it supply power whenever it is needed?"],
                ["Cost", "What are the set-up and running costs?"],
                ["Environmental impact", "Emissions, habitat loss, noise, waste?"],
                ["Lifetime", "Is the resource renewable or finite?"],
              ],
              {
                caption:
                  "A fair evaluation compares every resource on the same criteria.",
              },
            ),
            body: "When evaluating an energy resource, compare:`
);

// 5b. Concept 2 sec2 advantages table
rep(
`            heading: "Typical advantages and disadvantages",
            body: "| Resource | Advantage | Disadvantage |`,
`            heading: "Typical advantages and disadvantages",
            figure: compareTables(
              {
                title: "Non-renewable",
                columns: ["Resource", "Advantage", "Disadvantage"],
                rows: [
                  ["Fossil fuels", "Reliable, responds to demand", "CO$_2$ and SO$_2$; will run out"],
                  ["Nuclear", "No CO$_2$ in operation", "Radioactive waste; costly decommissioning"],
                ],
              },
              {
                title: "Renewable",
                columns: ["Resource", "Advantage", "Disadvantage"],
                rows: [
                  ["Wind", "Renewable, no emissions", "Unreliable; noise; harms birds"],
                  ["Solar", "Renewable, no emissions", "No power at night; high set-up cost"],
                  ["Hydroelectric", "Renewable, reliable, can store", "Floods valleys; high set-up cost"],
                ],
              },
              { caption: "Every resource has advantages and disadvantages." },
            ),
            body: "| Resource | Advantage | Disadvantage |`
);

// 5c. Concept 2 sec3 costs and payback
rep(
`            heading: "Costs and payback",
            body: "The **energy used** by a device is $E = Pt$.`,
`            heading: "Costs and payback",
            figure: acctTable(
              ["Quantity", "Equation"],
              [
                ["Energy used", "$E = Pt$ ($P$ in kW, $t$ in h gives kWh)"],
                ["Cost of electricity", "$\\\\text{kWh} \\\\times \\\\text{price per kWh}$"],
                ["Payback time", "$\\\\frac{\\\\text{initial cost}}{\\\\text{saving per year}}$"],
              ],
              {
                caption:
                  "A short payback time means an investment pays for itself quickly.",
              },
            ),
            body: "The **energy used** by a device is $E = Pt$.`
);

// 6. workedExample concept 2
rep(
`        workedExample: {
          problem:
            "A $3.0\\\\text{ kW}$ electric heater runs for 4 hours. Electricity costs $20\\\\text{p}$ per kWh. Calculate the cost.",
          solution:`,
`        workedExample: {
          problem:
            "A $3.0\\\\text{ kW}$ electric heater runs for 4 hours. Electricity costs $20\\\\text{p}$ per kWh. Calculate the cost.",
          figure: acctTable(
            ["Quantity", "Value"],
            [
              ["Heater power", "$3.0\\\\text{ kW}$"],
              ["Time used", "4 hours"],
              ["Price", "$20\\\\text{p}$ per kWh"],
              ["Energy $= Pt$", "? kWh"],
            ],
            {
              caption: "Cost $= \\text{kWh} \\times \\text{price per kWh}$.",
            },
          ),
          solution:`
);

fs.writeFileSync(p, s);
console.log("done, exitCode=" + process.exitCode);
