import type { Lesson } from "../../../types.ts";

export const lesson71: Lesson = {
  id: "edial-maths-u7-lesson-7-1",
  code: "7-1",
  title: "Algorithms and Networks",
  goal: "I CAN apply Dijkstra's algorithm, construct minimum spanning trees and find maximum flows in networks.",
  standards: ["WDM11 D1", "Algorithms", "Networks"],
  vocabulary: [
    {
      term: "Dijkstra's algorithm",
      definition:
        "A labelling algorithm that finds the shortest path from a start node to every other node in a weighted network.",
    },
    {
      term: "Minimum spanning tree",
      definition:
        "A connected subgraph containing every vertex exactly once with minimum total weight; found by Prim's or Kruskal's algorithm.",
    },
    {
      term: "Maximum flow",
      definition:
        "The greatest total flow that can pass through a network respecting arc capacities; equals the capacity of the minimum cut.",
    },
    {
      term: "Minimum cut",
      definition:
        "The smallest total capacity of arcs whose removal disconnects the source from the sink.",
    },
    {
      term: "Critical path",
      definition:
        "The longest path through an activity network; any delay on it delays the whole project.",
    },
  ],
  concepts: [
    {
      id: "edial-maths-u7-shortest-path",
      title: "Shortest paths and spanning trees",
      skill:
        "Use Dijkstra's algorithm to find shortest paths and apply Prim's or Kruskal's algorithm to build minimum spanning trees.",
      lesson: {
        sections: [
          {
            heading: "Dijkstra's algorithm",
            body: "Label the start node $0$ and all others $\\infty$. Repeatedly: make the smallest-labelled unvisited node permanent, then update its neighbours' labels by adding the edge weight if that gives a smaller label. Stop when the destination is permanent. The permanent label is the shortest distance.",
          },
          {
            heading: "Minimum spanning trees",
            body: "**Prim's algorithm**: start at any vertex, repeatedly add the cheapest arc connecting the tree to a new vertex until all vertices are included. **Kruskal's algorithm**: sort all arcs by weight, add the cheapest arc that does not form a cycle, until $n-1$ arcs are chosen. Both give a minimum spanning tree.",
            figure: {
              kind: "geometry",
              view: { x: [-1.5, 4.5], y: [-1.5, 4.5] },
              grid: false,
              axes: false,
              elements: [
                { t: "point", at: [0, 3], label: "1", labelOffset: [-0.4, 0] },
                { t: "point", at: [0, 0], label: "2", labelOffset: [-0.4, 0] },
                { t: "point", at: [3, 3], label: "3", labelOffset: [0.4, 0] },
                { t: "point", at: [3, 0], label: "4", labelOffset: [0.4, 0] },
                {
                  t: "segment",
                  from: [0, 3],
                  to: [3, 3],
                  label: "4",
                  labelOffset: [0, 0.4],
                },
                {
                  t: "segment",
                  from: [0, 3],
                  to: [0, 0],
                  label: "5",
                  labelOffset: [-0.4, 1.5],
                },
                {
                  t: "segment",
                  from: [0, 3],
                  to: [3, 0],
                  dashed: true,
                  label: "6",
                  labelOffset: [1.5, 1.8],
                },
                {
                  t: "segment",
                  from: [0, 0],
                  to: [3, 3],
                  dashed: true,
                  label: "7",
                  labelOffset: [1.5, 1.2],
                },
                {
                  t: "segment",
                  from: [0, 0],
                  to: [3, 0],
                  label: "3",
                  labelOffset: [1.5, -0.4],
                },
                {
                  t: "segment",
                  from: [3, 3],
                  to: [3, 0],
                  dashed: true,
                  label: "8",
                  labelOffset: [0.4, 1.5],
                },
              ],
              caption:
                "Kruskal's method: solid arcs are the spanning-tree arcs chosen in weight order ($24$, $13$, $12$); dashed arcs were rejected or never needed.",
            },
          },
          {
            heading: "Reading the result",
            body: "For a spanning tree the total weight is the sum of its $n-1$ arcs. For shortest paths, trace permanent labels backwards from the destination to recover the route.",
          },
        ],
        keyFormulas: [
          {
            name: "Dijkstra update",
            statement:
              "$\\text{new label}=\\min(\\text{old label},\\ \\text{node label}+w)$",
          },
          {
            name: "Spanning tree size",
            statement: "$n$ vertices require exactly $n-1$ arcs",
          },
        ],
        workedExample: {
          problem:
            "A network has vertices $A,B,C,D$ with arcs $AB=3$, $AC=6$, $BC=2$, $BD=5$, $CD=1$. Use Dijkstra from $A$ to find shortest distances.",
          solution:
            "$A=0$ permanent; update $B=3$, $C=6$. Next permanent $B=3$; update $C=\\min(6,3+2)=5$, $D=3+5=8$. Next permanent $C=5$; update $D=\\min(8,5+1)=6$. Distances: $B=3$, $C=5$, $D=6$.",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 6.5], y: [-1.5, 4.5] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "point",
                at: [0, 2.5],
                label: "$A$",
                labelOffset: [-0.4, 0.3],
              },
              {
                t: "point",
                at: [2, 0.5],
                label: "$B$",
                labelOffset: [0, -0.5],
              },
              {
                t: "point",
                at: [3.5, 3.5],
                label: "$C$",
                labelOffset: [0.4, 0.3],
              },
              {
                t: "point",
                at: [5.5, 1.5],
                label: "$D$",
                labelOffset: [0.4, 0.3],
              },
              {
                t: "segment",
                from: [0, 2.5],
                to: [2, 0.5],
                label: "3",
                labelOffset: [0.9, -0.3],
              },
              {
                t: "segment",
                from: [0, 2.5],
                to: [3.5, 3.5],
                label: "6",
                labelOffset: [1.3, 0.5],
              },
              {
                t: "segment",
                from: [2, 0.5],
                to: [3.5, 3.5],
                label: "2",
                labelOffset: [2.5, 1.6],
              },
              {
                t: "segment",
                from: [2, 0.5],
                to: [5.5, 1.5],
                label: "5",
                labelOffset: [3.8, 0.9],
              },
              {
                t: "segment",
                from: [3.5, 3.5],
                to: [5.5, 1.5],
                label: "1",
                labelOffset: [4.6, 2.4],
              },
            ],
            caption:
              "The network: arcs $AB=3$, $AC=6$, $BC=2$, $BD=5$, $CD=1$. Shortest distances from $A$: $B=3$, $C=5$, $D=6$.",
          },
        },
      },
      questions: [
        {
          id: "edial-maths-u7-net-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "A spanning tree on $n$ vertices contains how many arcs?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$2n$" },
              { id: "b", text: "$n$" },
              { id: "c", text: "$\\frac{n(n-1)}{2}$" },
              { id: "d", text: "$n-1$" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Spanning tree",
                statement:
                  "A tree connecting $n$ vertices has exactly $n-1$ edges.",
              },
            ],
            steps: [
              {
                reasoning: "A spanning tree on $n$ vertices has $n-1$ arcs.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** $n-1$",
            commonErrors: ["Confusing a tree with a complete graph."],
          },
        },
        {
          id: "edial-maths-u7-net-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A network has vertices $S,A,B,T$ with arcs $SA=4$, $SB=6$, $AB=2$, $AT=3$, $BT=5$. Use Dijkstra's algorithm from $S$ to find the shortest distance to $T$.",
          response: {
            type: "numeric",
            parts: [{ label: "distance", answer: 7 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Dijkstra",
                statement: "Make smallest label permanent; update neighbours.",
              },
            ],
            steps: [
              {
                reasoning: "$S=0$ permanent; $A=4$, $B=6$.",
                working: "A=4,\\ B=6",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$A=4$ permanent; update $B=\\min(6,4+2)=6$, $T=4+3=7$.",
                working: "T=7",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$T=7$ permanent before $B$ is processed, so shortest distance to $T$ is $7$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$7$",
            commonErrors: [
              "Processing $B$ before $T$ and getting a longer route.",
            ],
          },
        },
        {
          id: "edial-maths-u7-net-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "A minimum spanning tree is being built on vertices $\\{1,2,3,4\\}$ with candidate arcs $12=5$, $13=2$, $14=6$, $23=3$, $24=4$, $34=1$. Apply Kruskal's algorithm.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Kruskal",
                statement:
                  "Add arcs in increasing weight order, skipping any that form a cycle, until $n-1$ arcs are chosen.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sorted arcs: $34=1$, $13=2$, $23=3$, $24=4$, $12=5$, $14=6$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Take $34=1$ and $13=2$; $23=3$ connects vertex $2$ without forming a cycle, so take it — the tree now spans all four vertices.",
                working: "34,13,23",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Tree connects vertices 1, 3, 4, 2 via $34,13,23$ — that is $3$ arcs = $n-1$; stop.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning: "Total weight $=1+2+3=6$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Arcs $34$, $13$, $23$; total weight $6$",
            commonErrors: [
              "Taking an arc that closes a cycle.",
              "Not checking connectivity.",
            ],
            examinerNote:
              "Verify no cycle: $34,13,23$ connects all four vertices with three arcs — valid.",
          },
        },
        {
          id: "edial-maths-u7-net-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A road network connects depot $S$ to site $T$ through junctions $A$ and $B$. Arcs: $SA=6$, $SB=8$, $AB=2$, $AT=5$, $BT=4$, with capacities equal to the numbers shown.",
          parts: [
            {
              label: "a",
              prompt:
                "Use Dijkstra's algorithm to find the shortest path from $S$ to $T$.",
              marks: 4,
            },
            {
              label: "b",
              prompt: "List all paths from $S$ to $T$ and their total weights.",
              marks: 2,
            },
            {
              label: "c",
              prompt:
                "If arc $AB$ is removed, find the new shortest path and distance.",
              marks: 4,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Dijkstra",
                statement: "Permanent labels give shortest distances.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$S=0$; update $A=6$, $B=8$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "$A=6$ permanent; update $B=\\min(8,6+2)=8$ (unchanged), $T=6+5=11$.",
                working: "T=11",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "$B=8$ permanent; update $T=\\min(11,8+4)=11$ (unchanged).",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Shortest path $S\\to A\\to T$ with distance $11$.",
                working: "S-A-T,\\ d=11",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Paths: $SAT=6+5=11$, $SBT=8+4=12$, $SABT=6+2+4=12$.",
                working: "11,\\ 12,\\ 12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State all three path lengths.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "With $AB$ removed, routes $SAT$ and $SBT$ remain with lengths $11$ and $12$.",
                working: "11\\text{ vs }12",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "$S\\to A\\to T$ uses only $SA$ and $AT$, so it survives; the shortest path is unchanged at $11$.",
                working: "S-A-T=11",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "State the path and distance.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Conclude that removing $AB$ does not change the shortest path.",
                marks: 1,
                markCode: "R",
              },
            ],
            finalAnswer:
              "(a) $S\\to A\\to T$, $d=11$ (b) $SAT=11$, $SBT=12$, $SABT=12$ (c) unchanged: $S\\to A\\to T$, $d=11$",
            commonErrors: [
              "Forgetting $AB$ creates a third route.",
              "Recomputing labels incorrectly after removal.",
            ],
            examinerNote:
              "The network is undirected? Assume directed as stated; accept either interpretation if consistent.",
          },
        },
        {
          id: "edial-maths-u7-net-q5",
          difficulty: "core",
          totalMarks: 3,
          stem: "The diagram shows a weighted network. Use Dijkstra's algorithm starting from $S$ to find the shortest distance from $S$ to $T$.",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 5.5], y: [-2, 4] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "point",
                at: [0, 1.5],
                label: "$S$",
                labelOffset: [-0.5, 0.3],
              },
              { t: "point", at: [2, 3], label: "$A$", labelOffset: [0, 0.4] },
              { t: "point", at: [2, 0], label: "$B$", labelOffset: [0, -0.5] },
              {
                t: "point",
                at: [4, 1.5],
                label: "$T$",
                labelOffset: [0.5, 0.3],
              },
              {
                t: "segment",
                from: [0, 1.5],
                to: [2, 3],
                label: "5",
                labelOffset: [0.6, 0.4],
              },
              {
                t: "segment",
                from: [0, 1.5],
                to: [2, 0],
                label: "7",
                labelOffset: [0.6, -0.4],
              },
              {
                t: "segment",
                from: [2, 3],
                to: [2, 0],
                label: "1",
                labelOffset: [0.5, 1.5],
              },
              {
                t: "segment",
                from: [2, 3],
                to: [4, 1.5],
                label: "4",
                labelOffset: [3.2, 2.3],
              },
              {
                t: "segment",
                from: [2, 0],
                to: [4, 1.5],
                label: "3",
                labelOffset: [3.2, 0.6],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "shortest distance", answer: 9 }],
          },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Dijkstra",
                statement:
                  "Make the smallest label permanent, then update neighbours' labels.",
              },
            ],
            steps: [
              {
                reasoning: "$S=0$ permanent; update $A=5$, $B=7$.",
                working: "A=5,\\ B=7",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$A=5$ permanent; update $B=\\min(7,5+1)=6$ and $T=5+4=9$.",
                working: "B=6,\\ T=9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "$B=6$ permanent; update $T=\\min(9,6+3)=9$ — unchanged. Shortest distance is $9$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$9$",
            commonErrors: [
              "Stopping when $B$ becomes permanent without checking whether $T$ already has a smaller label.",
              "Using path $S\\to B\\to T=10$ and missing the shorter route through $A$ and $B$.",
            ],
          },
        },
        {
          id: "edial-maths-u7-net-q6",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "The diagram shows a complete network on four vertices. Use Kruskal's algorithm to find a minimum spanning tree. State the arcs chosen and the total weight.",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 4.5], y: [-1.5, 4.5] },
            grid: false,
            axes: false,
            elements: [
              { t: "point", at: [0, 3], label: "1", labelOffset: [-0.4, 0] },
              { t: "point", at: [0, 0], label: "2", labelOffset: [-0.4, 0] },
              { t: "point", at: [3, 3], label: "3", labelOffset: [0.4, 0] },
              { t: "point", at: [3, 0], label: "4", labelOffset: [0.4, 0] },
              {
                t: "segment",
                from: [0, 3],
                to: [3, 3],
                label: "4",
                labelOffset: [0, 0.4],
              },
              {
                t: "segment",
                from: [0, 3],
                to: [0, 0],
                label: "5",
                labelOffset: [-0.4, 1.5],
              },
              {
                t: "segment",
                from: [0, 3],
                to: [3, 0],
                label: "6",
                labelOffset: [1.5, 1.8],
              },
              {
                t: "segment",
                from: [0, 0],
                to: [3, 3],
                label: "7",
                labelOffset: [1.5, 1.2],
              },
              {
                t: "segment",
                from: [0, 0],
                to: [3, 0],
                label: "3",
                labelOffset: [1.5, -0.4],
              },
              {
                t: "segment",
                from: [3, 3],
                to: [3, 0],
                label: "8",
                labelOffset: [0.4, 1.5],
              },
            ],
          },
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "technique",
                name: "Kruskal",
                statement:
                  "Add arcs in increasing weight order, skipping any that form a cycle, until $n-1$ arcs are chosen.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Sort the arcs: $24=3$, $13=4$, $12=5$, $14=6$, $23=7$, $34=8$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Take $24=3$ (components $\\{2,4\\}$) and $13=4$ (components $\\{1,3\\}$); $12=5$ merges the two components into one spanning tree — stop at $n-1=3$ arcs.",
                working: "24,\\ 13,\\ 12",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Check no arc forms a cycle: the three chosen arcs connect all four vertices with no loop.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Total weight $=3+4+5=12$.",
                working: "3+4+5=12",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Arcs $24$, $13$, $12$; total weight $12$",
            commonErrors: [
              "Taking $14=6$ instead of $12=5$ — Kruskal always takes arcs in weight order.",
              "Continuing past $n-1$ arcs and creating a cycle.",
            ],
          },
        },
      ],
    },
    {
      id: "edial-maths-u7-flows-cuts",
      title: "Maximum flow and minimum cut",
      skill:
        "Apply the max-flow min-cut theorem to find maximum flows and identify bottleneck cuts in networks.",
      lesson: {
        sections: [
          {
            heading: "Flows and capacities",
            body: "A **flow** assigns a value $f$ to each arc with $0\\le f\\le c$ (capacity), and flow is conserved at every intermediate vertex: inflow = outflow. The **value** of the flow is the net flow out of the source.",
          },
          {
            heading: "Max-flow min-cut theorem",
            body: "The maximum flow value equals the capacity of the minimum cut — the smallest total capacity of arcs whose removal disconnects source from sink. To find it, either augment flows along paths or evaluate all $s$-$t$ cuts.",
          },
          {
            heading: "Finding cuts",
            body: "A cut partitions vertices into two sets $S\\ni s$ and $T\\ni t$; its capacity is the sum of capacities of arcs from $S$ to $T$. Check candidate cuts systematically.",
            figure: {
              kind: "geometry",
              view: { x: [-1.5, 5.5], y: [-1, 4] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "point",
                  at: [0, 1.5],
                  label: "$s$",
                  labelOffset: [-0.4, 0.3],
                },
                { t: "point", at: [2, 3], label: "$A$", labelOffset: [0, 0.4] },
                {
                  t: "point",
                  at: [2, 0],
                  label: "$B$",
                  labelOffset: [0, -0.5],
                },
                {
                  t: "point",
                  at: [4, 1.5],
                  label: "$t$",
                  labelOffset: [0.5, 0.3],
                },
                {
                  t: "segment",
                  from: [0, 1.5],
                  to: [2, 3],
                  arrow: true,
                  label: "5",
                  labelOffset: [0.6, 0.4],
                },
                {
                  t: "segment",
                  from: [0, 1.5],
                  to: [2, 0],
                  arrow: true,
                  label: "3",
                  labelOffset: [0.6, -0.4],
                },
                {
                  t: "segment",
                  from: [2, 3],
                  to: [2, 0],
                  arrow: true,
                  label: "2",
                  labelOffset: [0.5, 1.5],
                },
                {
                  t: "segment",
                  from: [2, 3],
                  to: [4, 1.5],
                  arrow: true,
                  label: "4",
                  labelOffset: [3.2, 2.3],
                },
                {
                  t: "segment",
                  from: [2, 0],
                  to: [4, 1.5],
                  arrow: true,
                  label: "4",
                  labelOffset: [3.2, 0.6],
                },
                { t: "segment", from: [1, -0.8], to: [1, 3.8], dashed: true },
                { t: "label", at: [1, 4.0], text: "cut", anchor: "middle" },
              ],
              caption:
                "The dashed line is a cut separating $s$ from $t$; its capacity is the sum of capacities of arcs crossing it.",
            },
          },
        ],
        keyFormulas: [
          {
            name: "Flow conservation",
            statement:
              "Inflow = outflow at every vertex except source and sink",
          },
          {
            name: "Max-flow min-cut",
            statement: "Max flow value = capacity of minimum cut",
          },
        ],
        workedExample: {
          problem:
            "Network: $S\\to A$ cap $5$, $S\\to B$ cap $3$, $A\\to T$ cap $4$, $B\\to T$ cap $4$, $A\\to B$ cap $2$. Find the maximum flow.",
          solution:
            "Send $4$ along $S\\to A\\to T$ (limited by $A\\to T=4$). $A$ still has $1$ unit of unused supply but no spare outlet capacity. Send $3$ along $S\\to B\\to T$ (limited by $S\\to B=3$; $B\\to T$ has spare capacity). Total flow $=4+3=7$. The cut $\\{S,A\\}|\\{B,T\\}$ has capacity $S\\to B+ A\\to T=3+4=7$, confirming by max-flow min-cut that $7$ is maximal.",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 5.5], y: [-1, 4] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "point",
                at: [0, 1.5],
                label: "$S$",
                labelOffset: [-0.4, 0.3],
              },
              { t: "point", at: [2, 3], label: "$A$", labelOffset: [0, 0.4] },
              { t: "point", at: [2, 0], label: "$B$", labelOffset: [0, -0.5] },
              {
                t: "point",
                at: [4, 1.5],
                label: "$T$",
                labelOffset: [0.5, 0.3],
              },
              {
                t: "segment",
                from: [0, 1.5],
                to: [2, 3],
                arrow: true,
                label: "5",
                labelOffset: [0.6, 0.4],
              },
              {
                t: "segment",
                from: [0, 1.5],
                to: [2, 0],
                arrow: true,
                label: "3",
                labelOffset: [0.6, -0.4],
              },
              {
                t: "segment",
                from: [2, 3],
                to: [2, 0],
                arrow: true,
                label: "2",
                labelOffset: [0.5, 1.5],
              },
              {
                t: "segment",
                from: [2, 3],
                to: [4, 1.5],
                arrow: true,
                label: "4",
                labelOffset: [3.2, 2.3],
              },
              {
                t: "segment",
                from: [2, 0],
                to: [4, 1.5],
                arrow: true,
                label: "4",
                labelOffset: [3.2, 0.6],
              },
            ],
            caption:
              "Arc labels are capacities. Flow of $4$ uses $S\\to A\\to T$ and flow of $3$ uses $S\\to B\\to T$.",
          },
        },
      },
      questions: [
        {
          id: "edial-maths-u7-flow-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "In a flow network, what must be true at every intermediate vertex?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "Outflow equals capacity" },
              { id: "b", text: "Flow equals zero" },
              { id: "c", text: "Inflow exceeds outflow" },
              { id: "d", text: "Inflow equals outflow" },
            ],
            correctChoiceId: "d",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Flow conservation",
                statement: "Inflow = outflow at intermediate vertices.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Flow conservation requires inflow = outflow at each intermediate vertex.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(d)** Inflow equals outflow",
            commonErrors: ["Thinking flow accumulates at vertices."],
          },
        },
        {
          id: "edial-maths-u7-flow-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "A network has $S\\to A$ (cap $6$), $A\\to T$ (cap $4$), $S\\to B$ (cap $3$), $B\\to T$ (cap $5$). What is the maximum flow from $S$ to $T$?",
          response: {
            type: "numeric",
            parts: [{ label: "max flow", answer: 7 }],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Max-flow min-cut",
                statement: "Max flow = capacity of minimum cut.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Path $S\\to A\\to T$ limited by $A\\to T=4$; path $S\\to B\\to T$ limited by $S\\to B=3$.",
                working: "4+3",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Total flow $=4+3=7$; check cut $\\{S,A,B\\}|\\{T\\}$ capacity $=4+5=9$, cut $\\{S\\}|rest=6+3=9$ — but bottleneck is into $T$? Recheck: max flow limited by $A\\to T$ and $B\\to T$ total $4+5=9$; limited by source arcs $6+3=9$; but $A$ only receives $6$ and can send at most $4$ to $T$. Push $4$ via $A$, remaining $2$ at $A$ has no outlet. So flow $=4+3=7$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "State maximum flow $=7$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$7$",
            commonErrors: ["Ignoring the $A\\to T$ bottleneck."],
            examinerNote:
              "The minimum cut is $\\{S,A\\}|\\{B,T\\}$? Capacity $=S\\to B(3)+A\\to T(4)=7$ — yes, min cut $=7$ confirms max flow.",
          },
        },
        {
          id: "edial-maths-u7-flow-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "For the network in Question 2, identify the minimum cut and its capacity.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Max-flow min-cut",
                statement: "Minimum cut capacity equals maximum flow.",
              },
            ],
            steps: [
              {
                reasoning: "Candidate cuts separating $S$ from $T$.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Cut $\\{S,A\\}|\\{B,T\\}$: arcs $S\\to B$ ($3$) and $A\\to T$ ($4$), capacity $7$.",
                working: "3+4=7",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "No smaller cut exists since max flow is $7$.",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State the minimum cut.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Cut $\\{S,A\\}|\\{B,T\\}$ with capacity $7$",
            commonErrors: [
              "Choosing a cut that includes arcs in both directions.",
            ],
          },
        },
        {
          id: "edial-maths-u7-flow-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A distribution network: warehouse $W$ supplies shops $P$, $Q$, $R$ via depots. Arcs (capacity): $WP=8$, $WQ=6$, $WR=5$, $PQ=3$, $PR=2$, $QR=4$, $PT=10$, $QT=8$, $RT=7$ where $T$ is the terminal.",
          parts: [
            {
              label: "a",
              prompt: "Find the maximum flow from $W$ to $T$.",
              marks: 4,
            },
            {
              label: "b",
              prompt: "Identify a minimum cut and its capacity.",
              marks: 3,
            },
            {
              label: "c",
              prompt: "State which arcs are saturated in a maximum flow.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Max-flow min-cut",
                statement: "Max flow = min cut capacity.",
              },
              {
                kind: "definition",
                name: "Saturated arc",
                statement: "An arc carrying flow equal to its capacity.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Source arcs total $8+6+5=19$; sink arcs total $10+8+7=25$; inter-depot arcs allow redistribution.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "Push $8$ via $P$: $P$ can send $10$ to $T$ but only receives $8$; push $6$ via $Q$, $5$ via $R$ — check $Q$ sends $8$ max to $T$, receives $6$; $R$ sends $7$ max, receives $5$.",
                working: "f(WP)=8,f(WQ)=6,f(WR)=5",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning:
                  "All source arcs saturated; total flow $=19$; verify no augmenting path remains (all $W$ arcs at capacity).",
                working: "19",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Max flow $=19$.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Cut $\\{W\\}|\\{P,Q,R,T\\}$ has capacity $8+6+5=19$ — the minimum cut.",
                working: "19",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Confirm no smaller cut: sink-side cut $\\{W,P,Q,R\\}|\\{T\\}$ has $10+8+7=25>19$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State the minimum cut.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Saturated arcs: $WP$, $WQ$, $WR$ (all at source capacity).",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Check others: $PT=8<10$, $QT=6<8$, $RT=5<7$ — not saturated.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning: "Conclude only the three source arcs are saturated.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) max flow $=19$ (b) min cut $\\{W\\}|\\{P,Q,R,T\\}$, capacity $19$ (c) $WP$, $WQ$, $WR$ saturated",
            commonErrors: [
              "Forgetting flow conservation at $P,Q,R$.",
              "Claiming inter-depot arcs must carry flow.",
            ],
            examinerNote:
              "Inter-depot arcs are unused in this solution; accept alternative max flows using them if conservation holds.",
          },
        },
        {
          id: "edial-maths-u7-flow-q5",
          difficulty: "core",
          totalMarks: 3,
          stem: "The diagram shows a flow network with arc capacities. Find the maximum flow from $S$ to $T$.",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 5.5], y: [-1, 4] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "point",
                at: [0, 1.5],
                label: "$S$",
                labelOffset: [-0.4, 0.3],
              },
              { t: "point", at: [2, 3], label: "$A$", labelOffset: [0, 0.4] },
              { t: "point", at: [2, 0], label: "$B$", labelOffset: [0, -0.5] },
              {
                t: "point",
                at: [4, 1.5],
                label: "$T$",
                labelOffset: [0.5, 0.3],
              },
              {
                t: "segment",
                from: [0, 1.5],
                to: [2, 3],
                arrow: true,
                label: "5",
                labelOffset: [0.6, 0.4],
              },
              {
                t: "segment",
                from: [0, 1.5],
                to: [2, 0],
                arrow: true,
                label: "4",
                labelOffset: [0.6, -0.4],
              },
              {
                t: "segment",
                from: [2, 3],
                to: [2, 0],
                arrow: true,
                label: "1",
                labelOffset: [0.5, 1.5],
              },
              {
                t: "segment",
                from: [2, 3],
                to: [4, 1.5],
                arrow: true,
                label: "4",
                labelOffset: [3.2, 2.3],
              },
              {
                t: "segment",
                from: [2, 0],
                to: [4, 1.5],
                arrow: true,
                label: "6",
                labelOffset: [3.2, 0.6],
              },
            ],
          },
          response: {
            type: "numeric",
            parts: [{ label: "max flow", answer: 9 }],
          },
          markscheme: {
            principles: [
              {
                kind: "theorem",
                name: "Max-flow min-cut",
                statement:
                  "The maximum flow equals the capacity of the minimum cut.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Push $4$ along $S\\to A\\to T$ (limited by $A\\to T=4$); $A$ has $1$ unit of spare supply, push it along $A\\to B\\to T$ (capacity $1$ then $6$).",
                working: "f(SA)=5,\\ f(SB)=4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Check conservation: $A$ receives $5$, sends $4+1=5$; $B$ receives $4+1=5$, sends $5$ to $T$. Total into $T$ is $4+5=9$ — all source arcs saturated.",
                working: "4+5=9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "The cut $\\{S\\}|\\{A,B,T\\}$ has capacity $5+4=9$, confirming by max-flow min-cut that $9$ is maximal.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$9$",
            commonErrors: [
              "Sending only $4+4=8$ and missing the extra unit rerouted through $A\\to B$.",
              "Ignoring arc $A\\to B$ which allows redistribution of supply.",
            ],
          },
        },
        {
          id: "edial-maths-u7-flow-q6",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The diagram shows a flow network. The dashed line marks a cut separating $S$ from the rest of the network. Find the capacity of this cut, and state whether it is a minimum cut.",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 5.5], y: [-1, 4] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "point",
                at: [0, 1.5],
                label: "$S$",
                labelOffset: [-0.4, 0.3],
              },
              { t: "point", at: [2, 3], label: "$A$", labelOffset: [0, 0.4] },
              { t: "point", at: [2, 0], label: "$B$", labelOffset: [0, -0.5] },
              {
                t: "point",
                at: [4, 1.5],
                label: "$T$",
                labelOffset: [0.5, 0.3],
              },
              {
                t: "segment",
                from: [0, 1.5],
                to: [2, 3],
                arrow: true,
                label: "6",
                labelOffset: [0.6, 0.4],
              },
              {
                t: "segment",
                from: [0, 1.5],
                to: [2, 0],
                arrow: true,
                label: "3",
                labelOffset: [0.6, -0.4],
              },
              {
                t: "segment",
                from: [2, 3],
                to: [2, 0],
                arrow: true,
                label: "2",
                labelOffset: [0.5, 1.5],
              },
              {
                t: "segment",
                from: [2, 3],
                to: [4, 1.5],
                arrow: true,
                label: "4",
                labelOffset: [3.2, 2.3],
              },
              {
                t: "segment",
                from: [2, 0],
                to: [4, 1.5],
                arrow: true,
                label: "6",
                labelOffset: [3.2, 0.6],
              },
              { t: "segment", from: [1, -0.8], to: [1, 3.8], dashed: true },
              { t: "label", at: [1, 4.0], text: "cut", anchor: "middle" },
            ],
          },
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Cut capacity",
                statement:
                  "The capacity of a cut is the sum of capacities of arcs directed from the source side to the sink side.",
              },
              {
                kind: "theorem",
                name: "Max-flow min-cut",
                statement:
                  "Maximum flow $=$ minimum cut capacity; the maximum flow here is $9$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Only arcs $S\\to A$ ($6$) and $S\\to B$ ($3$) cross the cut; capacity $=6+3=9$.",
                working: "6+3=9",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Other candidate cuts have capacity at least $9$ (e.g. $\\{S,A\\}|\\{B,T\\}$ gives $3+4+2=9$ and $\\{S,A,B\\}|\\{T\\}$ gives $4+6=10$), so no cut is smaller.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Since the cut capacity equals the maximum flow value $9$, it is a minimum cut.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "Capacity $=9$; it is a minimum cut",
            commonErrors: [
              "Including arcs $A\\to B$, $A\\to T$ or $B\\to T$ — they do not cross this cut.",
              "Counting arcs in both directions — only arcs from the $S$ side to the $T$ side count.",
            ],
          },
        },
      ],
    },
    {
      id: "edial-maths-u7-critpath-sim",
      title: "Critical path and simulation",
      skill:
        "Construct activity networks, find the critical path and float, and apply simple Monte Carlo simulation.",
      lesson: {
        sections: [
          {
            heading: "Activity networks",
            body: "Represent a project as nodes (events) and arcs (activities with durations). The **forward pass** finds earliest start times; the **backward pass** finds latest start times. **Float** = latest start − earliest start; zero float identifies the critical path.",
            figure: {
              kind: "geometry",
              view: { x: [-1.5, 9.5], y: [-1.5, 4.5] },
              grid: false,
              axes: false,
              elements: [
                {
                  t: "point",
                  at: [0, 1.5],
                  label: "start",
                  labelOffset: [-0.9, 0.3],
                },
                {
                  t: "curve",
                  points: [
                    [0, 1.5],
                    [1.5, 3.4],
                    [3, 1.5],
                  ],
                  smooth: true,
                  arrow: true,
                  label: "$A$",
                  labelOffset: [1.5, 3.8],
                },
                {
                  t: "curve",
                  points: [
                    [0, 1.5],
                    [1.5, -0.4],
                    [3, 1.5],
                  ],
                  smooth: true,
                  arrow: true,
                  label: "$B$",
                  labelOffset: [1.5, -0.9],
                },
                { t: "point", at: [3, 1.5], labelOffset: [0, 0.5] },
                {
                  t: "curve",
                  points: [
                    [3, 1.5],
                    [4.5, 3.4],
                    [6, 1.5],
                  ],
                  smooth: true,
                  arrow: true,
                  label: "$C$",
                  labelOffset: [4.5, 3.8],
                },
                {
                  t: "curve",
                  points: [
                    [3, 1.5],
                    [4.5, -0.4],
                    [6, 1.5],
                  ],
                  smooth: true,
                  arrow: true,
                  label: "$D$",
                  labelOffset: [4.5, -0.9],
                },
                { t: "point", at: [6, 1.5], labelOffset: [0, 0.5] },
                {
                  t: "segment",
                  from: [6, 1.5],
                  to: [8.5, 1.5],
                  arrow: true,
                  label: "$E$",
                  labelOffset: [0, 0.5],
                },
                {
                  t: "point",
                  at: [8.5, 1.5],
                  label: "end",
                  labelOffset: [0.7, 0.3],
                },
              ],
              caption:
                "An activity network: arcs are activities labelled with their durations; nodes are events. Activities $A$ and $B$ run in parallel into the first event.",
            },
          },
          {
            heading: "Critical path",
            body: "The critical path is the longest route through the network and determines the minimum project duration. Activities on it have zero float; delaying any delays the project.",
          },
          {
            heading: "Monte Carlo simulation",
            body: "When activity times are random, simulate many runs: assign each activity a sampled duration, compute the project length each run, and estimate the probability of finishing by a deadline or the expected duration.",
          },
        ],
        keyFormulas: [
          {
            name: "Float",
            statement:
              "$\\text{float}=\\text{latest start}-\\text{earliest start}$",
          },
          {
            name: "Project duration",
            statement: "Length of the critical path",
          },
        ],
        workedExample: {
          problem:
            "Activities: $A=3$, $B=2$, $C=4$ (after $A$), $D=1$ (after $B$ and $C$). Find the critical path.",
          solution:
            "Path via $A,C,D$: $3+4+1=8$; via $B,D$: $2+1=3$ but $D$ waits for $C$ so total still $8$. Critical path $A\\to C\\to D$, duration $8$ days.",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 5.5], y: [-1.5, 4] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "point",
                at: [0, 1.5],
                label: "start",
                labelOffset: [-0.9, 0.3],
              },
              {
                t: "curve",
                points: [
                  [0, 1.5],
                  [1.3, 3.2],
                  [2.6, 1.5],
                ],
                smooth: true,
                arrow: true,
                label: "$A=3$",
                labelOffset: [1.3, 3.6],
              },
              {
                t: "curve",
                points: [
                  [0, 1.5],
                  [1.3, -0.2],
                  [2.6, 1.5],
                ],
                smooth: true,
                arrow: true,
                label: "$B=2$",
                labelOffset: [1.3, -0.7],
              },
              { t: "point", at: [2.6, 1.5], labelOffset: [0, 0.5] },
              {
                t: "curve",
                points: [
                  [2.6, 1.5],
                  [3.9, 3.2],
                  [5.2, 1.5],
                ],
                smooth: true,
                arrow: true,
                label: "$C=4$",
                labelOffset: [3.9, 3.6],
              },
              {
                t: "segment",
                from: [5.2, 1.5],
                to: [5.2, 0],
                arrow: true,
                label: "$D=1$",
                labelOffset: [0.6, -0.5],
              },
              {
                t: "point",
                at: [5.2, 0],
                label: "end",
                labelOffset: [0.7, -0.2],
              },
            ],
            caption:
              "The longest route is $A\\to C\\to D$ with total duration $3+4+1=8$ days — the critical path.",
          },
        },
      },
      questions: [
        {
          id: "edial-maths-u7-cp-q1",
          difficulty: "foundation",
          totalMarks: 1,
          stem: "An activity on the critical path has how much float?",
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$1$" },
              { id: "b", text: "Depends on duration" },
              { id: "c", text: "$0$" },
              { id: "d", text: "Half the project length" },
            ],
            correctChoiceId: "c",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Critical path",
                statement:
                  "Activities with zero float lie on the critical path.",
              },
            ],
            steps: [
              {
                reasoning: "Critical activities have zero float.",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(c)** $0$",
            commonErrors: ["Thinking float equals duration."],
          },
        },
        {
          id: "edial-maths-u7-cp-q2",
          difficulty: "core",
          totalMarks: 3,
          stem: "Activities: $A=4$ days, $B=3$ days (starts after $A$), $C=5$ days (starts after $A$), $D=2$ days (after both $B$ and $C$). Find the project duration and critical path.",
          response: {
            type: "numeric",
            parts: [{ label: "duration", answer: 11 }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Critical path",
                statement: "Longest path through the network.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Paths to $D$: via $B$: $4+3+2=9$; via $C$: $4+5+2=11$.",
                working: "9\\text{ vs }11",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Longest is via $C$.",
                working: "A-C-D=11",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Project duration $=11$ days; critical path $A\\to C\\to D$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$11$ days; critical path $A\\to C\\to D$",
            commonErrors: [
              "Adding all activities instead of the longest path.",
            ],
          },
        },
        {
          id: "edial-maths-u7-cp-q3",
          difficulty: "challenge",
          totalMarks: 4,
          stem: "In the network above, activity $B$ has earliest start day $4$ and latest start day $6$. Find its float and state whether it is critical.",
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "formula",
                name: "Float",
                statement:
                  "$\\text{float}=\\text{latest start}-\\text{earliest start}$.",
              },
            ],
            steps: [
              {
                reasoning: "Compute float.",
                working: "6-4=2",
                marks: 1,
                markCode: "M",
              },
              { reasoning: "State float $=2$ days.", marks: 1, markCode: "A" },
              {
                reasoning: "Since float $>0$, $B$ is not critical.",
                marks: 1,
                markCode: "R",
              },
              { reasoning: "Conclude.", marks: 1, markCode: "A" },
            ],
            finalAnswer: "Float $=2$ days; not critical",
            commonErrors: ["Confusing float with duration."],
          },
        },
        {
          id: "edial-maths-u7-cp-q4",
          difficulty: "challenge",
          totalMarks: 10,
          stem: "A project has activities $A,B,C,D,E$ with durations $A=2$, $B=3$, $C=1$, $D=4$, $E=2$. Dependencies: $B$ and $C$ start after $A$; $D$ starts after $B$; $E$ starts after $C$ and $D$.",
          parts: [
            {
              label: "a",
              prompt:
                "Draw the activity network and find the earliest start times.",
              marks: 3,
            },
            {
              label: "b",
              prompt: "Find the project duration and critical path.",
              marks: 4,
            },
            {
              label: "c",
              prompt:
                "In a simulation, activity $D$'s duration is equally likely to be $3$, $4$ or $5$ days. Estimate the probability that the project takes more than $11$ days using 3 sample runs of your choice.",
              marks: 3,
            },
          ],
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Earliest start",
                statement: "ES of an activity = max of EF of its predecessors.",
              },
              {
                kind: "theorem",
                name: "Monte Carlo",
                statement: "Repeated random sampling estimates probabilities.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "$A$: ES $0$, EF $2$; $B$: ES $2$, EF $5$; $C$: ES $2$, EF $3$; $D$: ES $5$, EF $9$; $E$: ES $\\max(3,9)=9$, EF $11$.",
                working: "ES/EF: A0-2,B2-5,C2-3,D5-9,E9-11",
                marks: 1,
                markCode: "M",
              },
              {
                part: "a",
                reasoning: "Draw or describe the network correctly.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "a",
                reasoning: "State all earliest start times.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning:
                  "Paths: via $B,D,E$: $2+3+4+2=11$; via $C,E$ blocked by $D$ — longest is $11$.",
                working: "11",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Project duration $=11$ days.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "b",
                reasoning: "Critical path $A\\to B\\to D\\to E$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "State critical path and duration.",
                marks: 1,
                markCode: "A",
              },
              {
                part: "c",
                reasoning:
                  "Project exceeds $11$ days only if $D>4$, i.e. $D=5$; probability $=\\frac13$ per run.",
                working: "P(D=5)=\\tfrac13",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "Three sample runs might give e.g. $D=3,5,4$ → one exceedance → estimate $\\frac13$.",
                working: "e.g.\\ 1/3",
                marks: 1,
                markCode: "M",
              },
              {
                part: "c",
                reasoning:
                  "State estimate near $\\frac13$ (accept reasonable simulation results).",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) ES/EF as computed (b) duration $11$, critical path $A\\to B\\to D\\to E$ (c) estimate $\\approx\\frac13$",
            commonErrors: [
              "Ignoring dependencies when computing EF.",
              "Treating simulation as exact calculation.",
            ],
            examinerNote:
              "Accept any reasonable simulation; the theoretical probability is $\\frac13$.",
          },
        },
        {
          id: "edial-maths-u7-cp-q5",
          difficulty: "core",
          totalMarks: 2,
          stem: "The diagram shows an activity network. The numbers on the arcs are the activity durations in days. Find the minimum time needed to complete the project.",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 5.5], y: [-1.5, 4] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "point",
                at: [0, 1.5],
                label: "start",
                labelOffset: [-0.9, 0.3],
              },
              {
                t: "curve",
                points: [
                  [0, 1.5],
                  [1.3, 3.2],
                  [2.6, 1.5],
                ],
                smooth: true,
                arrow: true,
                label: "$A=3$",
                labelOffset: [1.3, 3.6],
              },
              {
                t: "curve",
                points: [
                  [0, 1.5],
                  [1.3, -0.2],
                  [2.6, 1.5],
                ],
                smooth: true,
                arrow: true,
                label: "$B=6$",
                labelOffset: [1.3, -0.7],
              },
              { t: "point", at: [2.6, 1.5], labelOffset: [0, 0.5] },
              {
                t: "curve",
                points: [
                  [2.6, 1.5],
                  [3.9, 3.2],
                  [5.2, 1.5],
                ],
                smooth: true,
                arrow: true,
                label: "$C=4$",
                labelOffset: [3.9, 3.6],
              },
              {
                t: "curve",
                points: [
                  [2.6, 1.5],
                  [3.9, -0.2],
                  [5.2, 1.5],
                ],
                smooth: true,
                arrow: true,
                label: "$D=2$",
                labelOffset: [3.9, -0.7],
              },
              {
                t: "point",
                at: [5.2, 1.5],
                label: "end",
                labelOffset: [0.7, 0.3],
              },
            ],
            caption:
              "Activities $A$ and $B$ must both finish before $C$ and $D$ can begin; the project ends when the longest route finishes.",
          },
          response: {
            type: "numeric",
            parts: [{ label: "duration", answer: 10, unit: "days" }],
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Project duration",
                statement:
                  "The project duration is the length of the longest path through the network (the critical path).",
              },
            ],
            steps: [
              {
                reasoning:
                  "The first stage takes $\\max(3,6)=6$ days (activity $B$); the second stage takes $\\max(4,2)=4$ days (activity $C$).",
                working: "6+4",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning: "Project duration $=6+4=10$ days via $B$ then $C$.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "$10$ days",
            commonErrors: [
              "Adding all durations $3+6+4+2=15$ — only the longest route counts.",
              "Adding $3+4=7$, using the shorter first-stage activity instead of the maximum.",
            ],
          },
        },
        {
          id: "edial-maths-u7-cp-q6",
          difficulty: "challenge",
          totalMarks: 1,
          stem: "The diagram shows an activity network with durations in days. Which route is the critical path?",
          figure: {
            kind: "geometry",
            view: { x: [-1.5, 5.5], y: [-1.5, 4] },
            grid: false,
            axes: false,
            elements: [
              {
                t: "point",
                at: [0, 1.5],
                label: "start",
                labelOffset: [-0.9, 0.3],
              },
              {
                t: "curve",
                points: [
                  [0, 1.5],
                  [1.3, 3.2],
                  [2.6, 1.5],
                ],
                smooth: true,
                arrow: true,
                label: "$A=2$",
                labelOffset: [1.3, 3.6],
              },
              {
                t: "curve",
                points: [
                  [0, 1.5],
                  [1.3, -0.2],
                  [2.6, 1.5],
                ],
                smooth: true,
                arrow: true,
                label: "$B=6$",
                labelOffset: [1.3, -0.7],
              },
              { t: "point", at: [2.6, 1.5], labelOffset: [0, 0.5] },
              {
                t: "curve",
                points: [
                  [2.6, 1.5],
                  [3.9, 3.2],
                  [5.2, 1.5],
                ],
                smooth: true,
                arrow: true,
                label: "$C=3$",
                labelOffset: [3.9, 3.6],
              },
              {
                t: "curve",
                points: [
                  [2.6, 1.5],
                  [3.9, -0.2],
                  [5.2, 1.5],
                ],
                smooth: true,
                arrow: true,
                label: "$D=1$",
                labelOffset: [3.9, -0.7],
              },
              {
                t: "point",
                at: [5.2, 1.5],
                label: "end",
                labelOffset: [0.7, 0.3],
              },
            ],
          },
          response: {
            type: "mcq",
            choices: [
              { id: "a", text: "$A$ then $C$" },
              { id: "b", text: "$B$ then $C$" },
              { id: "c", text: "$B$ then $D$" },
              { id: "d", text: "$A$ then $D$" },
            ],
            correctChoiceId: "b",
          },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Critical path",
                statement:
                  "The critical path is the longest route through the network: $\\max(2,6)+\\max(3,1)=6+3=9$ days via $B$ then $C$.",
              },
            ],
            steps: [
              {
                reasoning:
                  "Compare the four routes: $A+C=5$, $B+C=9$, $B+D=7$, $A+D=3$ days.",
                working: "5,\\ 9,\\ 7,\\ 3",
                marks: 1,
                markCode: "B",
              },
            ],
            finalAnswer: "**(b)** $B$ then $C$ ($9$ days)",
            commonErrors: [
              "Choosing $B$ then $D$ — $D$ is shorter than $C$.",
              "Choosing $A$ because it comes first — its duration is shorter than $B$'s.",
            ],
          },
        },
      ],
    },
  ],
};
