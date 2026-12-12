import fs from "node:fs";

const base = "src/content/courses/cie-a-level-computer-science/unit-5";

function patch(file, pairs) {
  const p = `${base}/${file}`;
  let s = fs.readFileSync(p, "utf8");
  for (const [oldStr, newStr] of pairs) {
    const count = s.split(oldStr).length - 1;
    if (count !== 1) {
      console.error(`${file}: anchor found ${count} times: ${oldStr.slice(0, 60)}`);
      process.exitCode = 1;
      continue;
    }
    s = s.replace(oldStr, newStr);
  }
  fs.writeFileSync(p, s);
  console.log(`${file}: patched`);
}

patch("lesson-5-4.ts", [
  [
    'import type { Lesson } from "../../../types.ts";\n\nexport const lesson54: Lesson = {',
    'import type { Lesson } from "../../../types.ts";\nimport {\n  aLevelCsDeadlockFigure,\n  aLevelCsGanttFigure,\n  aLevelCsMemoryFigure,\n  aLevelCsProcessStates,\n} from "../figures.ts";\n\nexport const lesson54: Lesson = {',
  ],
  [
    '            heading: "Process management",\n            body:',
    '            heading: "Process management",\n            figure: aLevelCsProcessStates({\n              caption:\n                "Process lifecycle: the scheduler moves processes between ready and running; I/O or events move them to blocked.",\n            }),\n            body:',
  ],
  [
    '            heading: "Memory management",\n            body:',
    '            heading: "Memory management",\n            figure: aLevelCsMemoryFigure({\n              map: [2, 0, 3, 1],\n              caption:\n                "Paging: the page table maps virtual pages to physical frames — pages need not be contiguous in RAM.",\n            }),\n            body:',
  ],
  [
    '            heading: "Deadlocks and file systems",\n            body:',
    '            heading: "Deadlocks and file systems",\n            figure: aLevelCsDeadlockFigure({\n              caption:\n                "Deadlock: each process holds a resource the other needs — a circular wait that never resolves.",\n            }),\n            body:',
  ],
  [
    '        },\n      ],\n    },\n  ],\n};',
    '        },\n        {\n          id: "ciealc-u5-os-q21",\n          difficulty: "core",\n          totalMarks: 3,\n          stem: "The Gantt chart shows three processes sharing one CPU. State (a) the time at which P2 finishes and (b) the total CPU time spent running P3.",\n          figure: aLevelCsGanttFigure({\n            tasks: [\n              { name: "P1", start: 0, end: 3 },\n              { name: "P2", start: 3, end: 6 },\n              { name: "P3", start: 6, end: 9 },\n            ],\n            horizon: 9,\n            caption:\n              "First-come-first-served schedule: each process runs to completion before the next starts.",\n          }),\n          response: {\n            type: "numeric",\n            parts: [\n              { label: "a", answer: 6 },\n              { label: "b", answer: 3 },\n            ],\n          },\n          markscheme: {\n            principles: [\n              {\n                kind: "skill",\n                name: "Gantt chart reading",\n                statement: "Bar position and length give start, end and duration.",\n              },\n            ],\n            steps: [\n              {\n                part: "a",\n                reasoning: "P2\'s bar ends at time 6.",\n                marks: 1,\n                markCode: "M",\n              },\n              {\n                part: "b",\n                reasoning: "P3 runs from 6 to 9 → 3 time units.",\n                marks: 1,\n                markCode: "A",\n              },\n              {\n                reasoning:\n                  "Reading bar endpoints against the shared time axis rather than guessing.",\n                marks: 1,\n                markCode: "A",\n              },\n            ],\n            finalAnswer: "(a) 6   (b) 3 time units",\n          },\n        },\n      ],\n    },\n  ],\n};',
  ],
]);

patch("lesson-5-5.ts", [
  [
    'import type { Lesson } from "../../../types.ts";\n\nexport const lesson55: Lesson = {',
    'import type { Lesson } from "../../../types.ts";\nimport {\n  aLevelCsFirewallFigure,\n  aLevelCsLayerStackFigure,\n  aLevelCsPacketFigure,\n  acctTable,\n} from "../figures.ts";\n\nexport const lesson55: Lesson = {',
  ],
  [
    '            heading: "Layered models",\n            body:',
    '            heading: "Layered models",\n            figure: aLevelCsLayerStackFigure({\n              layers: [\n                "Application — HTTP, DNS, SMTP, FTP",\n                "Transport — TCP, UDP",\n                "Internet — IP, ICMP",\n                "Network interface — Ethernet, Wi-Fi",\n              ],\n              caption:\n                "TCP/IP stack: each layer communicates with the matching layer on the peer host.",\n            }),\n            body:',
  ],
  [
    '            heading: "Key protocols",\n            body:',
    '            heading: "Key protocols",\n            figure: acctTable(\n              ["Protocol", "Layer / role", "Key property"],\n              [\n                ["TCP", "Transport", "Reliable, ordered, acknowledged"],\n                ["UDP", "Transport", "Fast, connectionless, no guarantees"],\n                ["IP", "Internet", "Routes packets between networks"],\n                ["DNS", "Application", "Translates domain names to IPs"],\n                ["HTTP / HTTPS", "Application", "Web pages; HTTPS adds TLS encryption"],\n              ],\n              {\n                caption:\n                  "Core network protocols and what each one is responsible for.",\n              },\n            ),\n            body:',
  ],
  [
    '            heading: "Security",\n            body:',
    '            heading: "Security",\n            figure: aLevelCsFirewallFigure({\n              caption:\n                "Firewall zones: only the DMZ is reachable from the Internet — the internal LAN stays hidden.",\n            }),\n            body:',
  ],
  [
    '        },\n      ],\n    },\n  ],\n};',
    '        },\n        {\n          id: "ciealc-u5-nt-q19",\n          difficulty: "core",\n          totalMarks: 3,\n          stem: "The diagram shows a message being encapsulated as it descends the protocol stack. State (a) which layer adds the first header and (b) which layer adds the last header before the bits reach the physical medium.",\n          figure: aLevelCsPacketFigure({\n            layers: [\n              "Application data",\n              "Transport: + TCP header",\n              "Network: + IP header",\n              "Data link: + MAC header",\n              "Physical: bits on the wire",\n            ],\n            caption:\n              "Encapsulation: each layer wraps the layer below with its own header.",\n          }),\n          response: { type: "open" },\n          markscheme: {\n            principles: [\n              {\n                kind: "definition",\n                name: "Encapsulation",\n                statement: "Each layer adds a header as the packet descends.",\n              },\n            ],\n            steps: [\n              {\n                part: "a",\n                reasoning:\n                  "The transport layer adds the first header (e.g. TCP port numbers) around the application data.",\n                marks: 1,\n                markCode: "M",\n              },\n              {\n                part: "b",\n                reasoning:\n                  "The data-link layer adds the last header (MAC addresses + FCS) before physical transmission.",\n                marks: 1,\n                markCode: "M",\n              },\n              {\n                reasoning:\n                  "Describing the order top-down: application → transport → network → data link → physical.",\n                marks: 1,\n                markCode: "A",\n              },\n            ],\n            finalAnswer:\n              "(a) Transport layer  (b) Data-link layer",\n          },\n        },\n      ],\n    },\n  ],\n};',
  ],
]);
