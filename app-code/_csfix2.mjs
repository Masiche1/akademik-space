import fs from "node:fs";

const base = "src/content/courses/cie-o-level-computer-science";

// Each entry: file -> { imp, heads: [figureExpr per heading in order], wes: [figureExpr per workedExample in order], q: newQuestionText }
const jobs = {};

const T = (cols, rows, caption, title) =>
  `oLevelCsTable(${JSON.stringify(cols)}, ${JSON.stringify(rows)}, {${title ? ` title: ${JSON.stringify(title)},` : ""} caption: ${JSON.stringify(caption)} })`;
const A = (cols, rows, caption, title) =>
  `acctTable(${JSON.stringify(cols)}, ${JSON.stringify(rows)}, {${title ? ` title: ${JSON.stringify(title)},` : ""} caption: ${JSON.stringify(caption)} })`;
const P = (stages, caption, layout, loop) =>
  `oLevelCsProcess(${JSON.stringify(stages)}, {${layout ? ` layout: ${JSON.stringify(layout)},` : ""}${loop ? " loop: true," : ""} caption: ${JSON.stringify(caption)} })`;
const TT = (opts) => `oLevelCsTruthTable(${JSON.stringify(opts)})`;
const BG = (opts) => `oLevelCsBitGrid(${JSON.stringify(opts)})`;
const C = (left, right, caption) =>
  `oLevelCsCompare(${JSON.stringify(left)}, ${JSON.stringify(right)}, { caption: ${JSON.stringify(caption)} })`;
const L = (width, height, shapes, labels, caption) =>
  `oLevelCsLabeled({ view: { width: ${width}, height: ${height} }, shapes: [${shapes.join(", ")}], labels: [${labels.join(", ")}], caption: ${JSON.stringify(caption)} })`;
const rect = (x, y, w, h, fill, extra = "") =>
  `{ t: "rect", x: ${x}, y: ${y}, w: ${w}, h: ${h}, rx: 8, fill: ${JSON.stringify(fill)}, stroke: "#334155", strokeWidth: 2${extra} }`;
const circ = (cx, cy, r, fill, extra = "") =>
  `{ t: "circle", cx: ${cx}, cy: ${cy}, r: ${r}, fill: ${JSON.stringify(fill)}, stroke: "#334155", strokeWidth: 2${extra} }`;
const ell = (cx, cy, rx, ry, fill, extra = "") =>
  `{ t: "ellipse", cx: ${cx}, cy: ${cy}, rx: ${rx}, ry: ${ry}, fill: ${JSON.stringify(fill)}, stroke: "#334155", strokeWidth: 1.6${extra} }`;
const lin = (x1, y1, x2, y2, extra = "") =>
  `{ t: "line", x1: ${x1}, y1: ${y1}, x2: ${x2}, y2: ${y2}, stroke: "#334155", strokeWidth: 2${extra} }`;
const lab = (text, x, y, anchor = "middle") =>
  `{ text: ${JSON.stringify(text)}, at: [${x}, ${y}], anchor: ${JSON.stringify(anchor)} }`;

// ---------------------------------------------------------------- unit-4/4-1
jobs["unit-4/lesson-4-1.ts"] = {
  imp: 'import {\n  oLevelCsCompare,\n  oLevelCsLabeled,\n  oLevelCsProcess,\n  oLevelCsTable,\n} from "../figures.ts";',
  heads: [
    T(["Type", "Role", "Examples"], [["System software", "Runs and maintains the machine", "OS, device drivers, firmware tools"], ["Application software", "User-facing programs", "Browsers, office suites, games"]], "System software runs the machine; application software serves the user."),
    P([{ title: "Manage memory", subtitle: "Allocate RAM to programs", icon: "cpu" }, { title: "Schedule CPU", subtitle: "Share processor time between processes", icon: "clock" }, { title: "Provide interface", subtitle: "GUI or CLI for the user", icon: "book-open" }, { title: "Manage files & devices", subtitle: "Storage and peripherals", icon: "database" }], "Core operating-system functions.", "row", false),
    L(640, 320, [rect(210, 40, 220, 64, "url(#g-cyan)"), rect(210, 128, 220, 64, "url(#g-slate)"), rect(210, 216, 220, 64, "url(#g-amber)"), lin(320, 104, 320, 128), lin(320, 192, 320, 216)], [lab("Operating system — main system software", 320, 72), lab("Firmware — permanent chip software", 320, 160), lab("Hardware — physical parts", 320, 248), lab("loaded at boot", 440, 72, "start")], "Hardware at the bottom, firmware on the chips, OS loaded at boot on top."),
    C({ title: "Polling", columns: ["Aspect"], rows: [["CPU constantly checks every device"], ["Wastes processor time"], ["Simple but inefficient"]] }, { title: "Interrupts", columns: ["Aspect"], rows: [["Device signals when it needs attention"], ["CPU responds only on demand"], ["Efficient use of CPU time"]] }, "Polling wastes CPU checking; interrupts let devices signal on demand."),
    P([{ title: "Device signals", subtitle: "Raises an interrupt", icon: "zap" }, { title: "CPU saves state", subtitle: "Finishes current instruction", icon: "cpu" }, { title: "Run ISR", subtitle: "Interrupt service routine handles device", icon: "code" }, { title: "Resume", subtitle: "Return to interrupted task", icon: "repeat" }], "Interrupt handling cycle.", "cycle", true),
    T(["Interrupt example", "Priority", "Maskable?"], [["Power-failure warning", "High", "No — cannot be disabled"], ["Disk controller", "Medium", "Yes"], ["Keyboard input", "Low", "Yes"]], "High-priority interrupts can preempt low-priority ones; maskable ones can be disabled."),
  ],
  wes: [
    T(["Layer", "What it is", "When it runs"], [["Hardware", "Physical components", "Always"], ["Firmware", "Low-level chip software", "Boot / hardware control"], ["Operating system", "Main system software", "From boot until shutdown"]], "Hardware, firmware and OS stack — each layer builds on the one below."),
    T(["", "Polling", "Interrupts"], [["CPU behaviour", "Checks devices constantly", "Acts only when signalled"], ["CPU time used", "Wasted on checks", "Freed for real work"], ["Response", "Depends on check frequency", "Near-instant on signal"]], "Why interrupts beat polling: the CPU only responds when a device actually needs it."),
  ],
  q: `{
          id: "olcs-u4-int-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table shows four devices raising interrupts. Each interrupt service routine takes 2 microseconds. State (a) the total number of interrupts per second and (b) the total CPU time spent in ISRs per second, in microseconds.",
          figure: ${T(["Device", "Interrupts per second", "ISR time (µs)"], [["Keyboard", "200", "2"], ["Mouse", "300", "2"], ["Disk controller", "100", "2"], ["Network card", "50", "2"]], "Interrupt load from four devices.")},
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 650 },
              { label: "b", answer: 1300 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Interrupt load",
                statement: "Total interrupts = sum of rates; CPU time = interrupts × ISR duration.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "200 + 300 + 100 + 50 = 650 interrupts per second.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "650 × 2 µs = 1300 µs of CPU time per second in ISRs.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Recognising that every interrupt costs ISR time — frequent interrupts reduce time for real work.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 650 interrupts/s   (b) 1300 µs",
          },
        }`,
};

// ---------------------------------------------------------------- unit-4/4-2
jobs["unit-4/lesson-4-2.ts"] = {
  imp: 'import {\n  oLevelCsCompare,\n  oLevelCsLabeled,\n  oLevelCsProcess,\n  oLevelCsTable,\n} from "../figures.ts";',
  heads: [
    T(["Language level", "Form", "CPU runs it directly?"], [["Machine code", "Binary 0s and 1s", "Yes"], ["Assembly", "Mnemonics e.g. MOV, ADD", "No — assembled first"], ["High-level", "Python, Java-style syntax", "No — translated first"]], "Three levels of programming language."),
    L(640, 240, [rect(30, 80, 130, 70, "url(#g-cyan)"), rect(210, 80, 130, 70, "url(#g-slate)"), rect(390, 80, 120, 70, "url(#g-amber)"), rect(560, 80, 60, 70, "url(#g-rose)"), lin(160, 115, 210, 115), lin(340, 115, 390, 115), lin(510, 115, 560, 115)], [lab("Source code", 95, 118), lab("Compiler /", 275, 100), lab("interpreter", 275, 132), lab("Machine code", 450, 118), lab("CPU", 590, 118), lab("Translation chain: source → translator → machine code → CPU", 320, 200)]),
    C({ title: "Compiled", columns: ["Aspect"], rows: [["Whole program translated once"], ["Fast execution"], ["Good for games / large apps"], ["Recompile after edits"]] }, { title: "Interpreted", columns: ["Aspect"], rows: [["Translated line by line each run"], ["Slower but flexible"], ["Good for scripts / learning"], ["Changes take effect immediately"]] }, "Choose compiled for speed, interpreted for flexibility."),
    C({ title: "Compiler", columns: ["Aspect"], rows: [["Translates entire source once"], ["Produces standalone executable"], ["Errors reported together"], ["Runs fast afterwards"]] }, { title: "Interpreter", columns: ["Aspect"], rows: [["Translates each line as it runs"], ["No separate executable needed"], ["Errors found at runtime"], ["Easier to experiment with"]] }, "Compiler = translate once, run many times; interpreter = translate every run."),
    T(["Mnemonic", "Typical meaning"], [["MOV", "Move / copy a value"], ["ADD", "Add values"], ["SUB", "Subtract values"], ["JMP", "Jump to an address"]], "Assembly uses mnemonics an assembler converts to machine code."),
    T(["Component", "Purpose"], [["Code editor", "Write code with syntax highlighting"], ["Compiler / interpreter", "Translate and run the program"], ["Debugger", "Step through code, inspect variables"], ["Build tools", "Package the finished program"]], "An IDE bundles the tools needed to write and test programs."),
  ],
  wes: [
    P([{ title: "Write source", subtitle: "Program in a high-level language", icon: "code" }, { title: "Translate", subtitle: "Compiler or interpreter", icon: "cpu" }, { title: "Machine code", subtitle: "Binary the CPU understands", icon: "check-circle" }, { title: "Execute", subtitle: "CPU runs the instructions", icon: "zap" }], "From source code to execution."),
    P([{ title: "Write code", subtitle: "In the editor", icon: "code" }, { title: "Run program", subtitle: "Interpreter translates line by line", icon: "zap" }, { title: "See error", subtitle: "Runtime error message", icon: "x-circle" }, { title: "Fix & repeat", subtitle: "Edit and run again", icon: "repeat" }], "Interpreted languages encourage a write-run-fix cycle.", "cycle", true),
  ],
  q: `{
          id: "olcs-u4-ide-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "A program is run 50 times during testing. A compiler translates the whole source once per compilation; an interpreter translates the source on every run. State (a) how many times the source is translated under each approach and (b) which approach a student prototyping should choose and why.",
          figure: ${T(["Approach", "When translation happens", "Translations for 50 runs"], [["Compiler", "Once, before running", "1 (plus recompiles after edits)"], ["Interpreter", "Every run, line by line", "50"]], "Compilation vs interpretation effort across repeated runs.")},
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "definition",
                name: "Compiler vs interpreter",
                statement: "Whole program once vs line by line each run.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Compiler: 1 translation (assuming no edits); interpreter: 50 translations, one per run.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Interpreter — changes take effect immediately with no recompile step, suiting rapid prototyping.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Linking the choice back to the translate-once vs translate-every-run difference in the figure.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Compiler 1, interpreter 50   (b) Interpreter for rapid prototyping",
          },
        }`,
};

// ---------------------------------------------------------------- unit-5/5-1
jobs["unit-5/lesson-5-1.ts"] = {
  imp: 'import {\n  oLevelCsCompare,\n  oLevelCsLabeled,\n  oLevelCsProcess,\n  oLevelCsTable,\n} from "../figures.ts";',
  heads: [
    T(["Term", "What it is", "Examples"], [["Internet", "Global network infrastructure — cables, routers, servers", "The physical network itself"], ["World Wide Web", "Service of interlinked pages running on the internet", "Websites viewed in browsers"], ["Other services", "Email, file transfer, streaming also run on it", "SMTP, FTP, video calls"]], "The internet is the infrastructure; the WWW is one service on it."),
    L(640, 200, [rect(40, 60, 170, 80, "url(#g-cyan)"), rect(235, 60, 170, 80, "url(#g-slate)"), rect(430, 60, 170, 80, "url(#g-amber)"), lin(210, 100, 235, 100), lin(405, 100, 430, 100)], [lab("https://", 125, 104), lab("www.example.com", 320, 104), lab("/path/page.html", 515, 104), lab("protocol", 125, 160), lab("domain (DNS → IP)", 320, 160), lab("resource path", 515, 160), lab("URL anatomy", 320, 30)]),
    C({ title: "HTTP", columns: ["Aspect"], rows: [["Transfers web pages unencrypted"], ["Anyone can read traffic"], ["Fine for public pages"]] }, { title: "HTTPS", columns: ["Aspect"], rows: [["HTTP wrapped in TLS/SSL encryption"], ["Protects data in transit"], ["Padlock = server authenticated"]] }, "HTTPS adds encryption and server authentication to HTTP."),
    P([{ title: "Enter URL", subtitle: "Address bar or link", icon: "globe" }, { title: "DNS lookup", subtitle: "Domain resolved to an IP", icon: "network" }, { title: "Send request", subtitle: "HTTP/HTTPS request to server", icon: "arrow-right" }, { title: "Receive & render", subtitle: "HTML/CSS/images displayed", icon: "check-circle" }], "What a browser does when you visit a page."),
    T(["Cookie type", "Lifetime", "Purpose"], [["Session", "Until browser closes", "Keep you logged in, hold cart"], ["Persistent", "Until deleted or expires", "Remember preferences/logins"], ["Third-party", "Set by other sites", "Tracking and ads"]], "Cookies are small files a site stores on your device."),
    T(["Tool", "What it protects", "Limitation"], [["HTTPS", "Encrypts content in transit", "Site still sees your cookies"], ["Clearing cookies", "Removes stored identifiers", "Logs you out of sites"], ["Private browsing", "No local history saved", "Still visible to network/site"]], "Privacy tools each cover only part of the picture."),
  ],
  wes: [
    P([{ title: "Type URL", subtitle: "User enters address", icon: "globe" }, { title: "DNS resolves", subtitle: "Domain name → IP address", icon: "database" }, { title: "HTTP request", subtitle: "Browser asks the server", icon: "arrow-right" }, { title: "Display page", subtitle: "Response rendered", icon: "check-circle" }], "Loading a web page end to end."),
    T(["Stage", "Time (ms)", "What happens"], [["DNS lookup", "20", "Domain resolved to IP"], ["4 HTTP requests", "4 × 250", "HTML, CSS, images fetched"], ["Rendering", "150", "Browser builds the page"]], "A page load breaks into DNS, requests and rendering."),
  ],
  q: `{
          id: "olcs-u5-br-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "Using the load-time table, state (a) the total time spent on the four HTTP requests and (b) the total page load time from DNS lookup to finished rendering.",
          figure: ${T(["Stage", "Time", "Detail"], [["DNS lookup", "20 ms", "Domain → IP"], ["HTTP requests", "4 × 250 ms", "HTML, CSS, images"], ["Rendering", "150 ms", "Build the page"]], "Page-load timeline for a simple site.")},
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 1000 },
              { label: "b", answer: 1170 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Load-time calculation",
                statement: "Sum all stages: DNS + requests + rendering.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "4 × 250 ms = 1000 ms for the HTTP requests.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "20 + 1000 + 150 = 1170 ms total.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Including the DNS stage — forgetting it is the common error.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 1000 ms   (b) 1170 ms",
          },
        }`,
};

// ---------------------------------------------------------------- unit-5/5-2
jobs["unit-5/lesson-5-2.ts"] = {
  imp: 'import {\n  oLevelCsCompare,\n  oLevelCsLabeled,\n  oLevelCsProcess,\n  oLevelCsTable,\n} from "../figures.ts";',
  heads: [
    C({ title: "Fiat currency", columns: ["Aspect"], rows: [["Physical notes and coins"], ["Issued by central bank"], ["Value backed by government"]] }, { title: "Digital currency", columns: ["Aspect"], rows: [["Exists only electronically"], ["Crypto (Bitcoin) or CBDC"], ["Value from network / central bank"]] }, "Digital currency is money that exists only electronically."),
    T(["Advantage", "Why it matters"], [["Fast cheap transfers", "Cross-border payments in minutes"], ["No cash handling", "Nothing to mint, store, transport"], ["Inclusive", "Only an internet connection needed"], ["Programmable", "Smart contracts automate rules"]], "Advantages of digital currency."),
    T(["Risk", "Consequence"], [["Volatility", "Value can swing wildly"], ["Security", "Hacked wallets / lost keys = lost money"], ["Illegal use", "Anonymity can aid crime"], ["No central protection", "No bank to reverse fraud or errors"]], "Risks that come with digital currency."),
    L(640, 180, [rect(50, 60, 150, 70, "url(#g-slate)"), rect(245, 60, 150, 70, "url(#g-slate)"), rect(440, 60, 150, 70, "url(#g-slate)"), lin(200, 95, 245, 95), lin(395, 95, 440, 95)], [lab("Block 1", 125, 99), lab("hash of block 0", 125, 150), lab("Block 2", 320, 99), lab("Block 3", 515, 99), lab("each block stores the hash of the previous block — editing one breaks the chain", 320, 30)]),
    T(["Attack attempt", "Why it fails"], [["Edit an old transaction", "Changes the block's hash — chain breaks, detectable"], ["Forge a block", "Needs control of >50% of the network's computing power"], ["Spend the same coin twice", "The network rejects the second version"]], "The hash chain makes tampering detectable."),
    T(["Use case", "Benefit"], [["Supply-chain tracking", "Verifiable provenance of goods"], ["Digital identity", "Tamper-proof credentials"], ["Smart contracts", "Self-executing agreements"], ["Voting systems", "Transparent auditable record"]], "Blockchain uses beyond cryptocurrency."),
  ],
  wes: [
    T(["Currency type", "Examples", "Backed by"], [["Fiat", "USD, EUR, MYR", "Government / central bank"], ["Cryptocurrency", "Bitcoin, Ethereum", "Decentralised network consensus"], ["CBDC", "Digital yuan, e-ringgit", "Central bank directly"]], "The three main types of digital/fiat money."),
    P([{ title: "Broadcast", subtitle: "New transaction sent to network", icon: "arrow-right" }, { title: "Verify", subtitle: "Nodes check signatures & balance", icon: "check-circle" }, { title: "Add to block", subtitle: "Transaction grouped with others", icon: "database" }, { title: "Chain & share", subtitle: "Block linked and distributed", icon: "network" }], "How a cryptocurrency transaction is confirmed."),
  ],
  q: `{
          id: "olcs-u5-bc-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table shows four blocks in a blockchain, each holding the stated number of transactions. State (a) the total number of transactions stored and (b) how long it takes to add all four blocks if each block takes 10 minutes to mine.",
          figure: ${T(["Block", "Transactions", "Mining time"], [["Block 1", "500", "10 min"], ["Block 2", "500", "10 min"], ["Block 3", "500", "10 min"], ["Block 4", "500", "10 min"]], "Blockchain of four blocks.")},
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 2000 },
              { label: "b", answer: 40 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Blockchain arithmetic",
                statement: "Totals = blocks × per-block values; time = blocks × per-block time.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "4 blocks × 500 transactions = 2000 transactions.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "4 × 10 minutes = 40 minutes.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Reading both the count and the time columns from the table rather than guessing.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2000 transactions   (b) 40 minutes",
          },
        }`,
};

// ---------------------------------------------------------------- unit-5/5-3
jobs["unit-5/lesson-5-3.ts"] = {
  imp: 'import {\n  oLevelCsLabeled,\n  oLevelCsProcess,\n  oLevelCsTable,\n} from "../figures.ts";',
  heads: [
    T(["Malware", "How it spreads", "Disguise / goal"], [["Virus", "Attached to files or programs", "Spreads when host runs"], ["Worm", "Self-replicates across networks", "No host file needed"], ["Trojan", "Looks like legitimate software", "Opens backdoor / steals data"], ["Spyware", "Hidden inside normal software", "Records activity silently"], ["Ransomware", "Delivered by any means", "Encrypts files for ransom"]], "Common types of malware and how they operate."),
    P([{ title: "Fake message", subtitle: "Email or message impersonating a bank/boss", icon: "globe" }, { title: "Victim clicks", subtitle: "Opens link or attachment", icon: "arrow-right" }, { title: "Fake login page", subtitle: "Looks genuine, harvests input", icon: "book-open" }, { title: "Credentials stolen", subtitle: "Attacker gains access", icon: "x-circle" }], "A typical phishing attack chain."),
    T(["Threat", "How it works"], [["Brute force", "Tries every password combination"], ["Man-in-the-middle", "Intercepts or alters traffic"], ["DDoS", "Floods a service with traffic to knock it offline"], ["SQL injection", "Malicious input corrupts a database query"]], "Other common security threats."),
    T(["Layer", "Tool", "Protects against"], [["Network edge", "Firewall", "Unauthorised access"], ["Endpoint", "Antivirus / anti-malware", "Malicious software"], ["Updates", "Patches", "Known vulnerabilities"], ["User", "Strong passwords + 2FA", "Account takeover"], ["Recovery", "Backups", "Data loss / ransomware"]], "Defence layers — each covers different threats."),
    L(640, 380, [circ(320, 190, 160, "url(#g-slate)", ", opacity: 0.5"), circ(320, 190, 115, "url(#g-cyan)", ", opacity: 0.6"), circ(320, 190, 70, "url(#g-amber)", ", opacity: 0.8")], [lab("Firewall — network edge", 320, 60), lab("Antivirus — endpoints", 320, 190), lab("Updates + passwords — last line", 320, 320)]),
    T(["Principle", "Meaning"], [["Minimise collection", "Keep only the data you need"], ["Encrypt", "Scramble sensitive data at rest and in transit"], ["Least privilege", "Limit access to need-to-know"], ["Backups", "Regular copies protect against loss"]], "Data protection principles."),
  ],
  wes: [
    T(["Term", "Meaning"], [["Malware", "Malicious software"], ["Phishing", "Fake messages to steal credentials"], ["DDoS", "Traffic-flood attack"], ["Social engineering", "Manipulating people, not systems"]], "Key security vocabulary."),
    P([{ title: "Patch & update", subtitle: "Close known vulnerabilities", icon: "repeat" }, { title: "Firewall filters", subtitle: "Block unauthorised traffic", icon: "network" }, { title: "Antivirus scans", subtitle: "Detect and remove malware", icon: "zap" }, { title: "Passwords + 2FA", subtitle: "Verify user identity", icon: "check-circle" }, { title: "Regular backups", subtitle: "Recover from data loss", icon: "database" }], "Defence in depth — layered protection.", "row", false),
  ],
  q: `{
          id: "olcs-u5-pr-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The table lists defence layers. A phishing email reaches an employee's inbox. Explain (a) which single layer in the table would NOT stop it and (b) why defence in depth is still needed even with all layers in place.",
          figure: ${T(["Layer", "Tool", "What it stops"], [["Network edge", "Firewall", "Unauthorised network access"], ["Endpoint", "Antivirus", "Malicious software on the device"], ["User", "Training + 2FA", "Being tricked / account takeover"], ["Recovery", "Backups", "Permanent data loss"]], "Defence layers and what each one covers.")},
          response: { type: "open" },
          markscheme: {
            principles: [
              {
                kind: "principle",
                name: "Defence in depth",
                statement: "No single layer stops every threat.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Firewall/antivirus may not catch a convincing phishing email — it carries no malware and uses allowed channels; only user awareness/2FA addresses it.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Each layer has gaps the others cover — e.g. phishing bypasses technical controls but fails against trained users and 2FA.",
                marks: 1,
                markCode: "M",
              },
              {
                reasoning:
                  "Concluding that layered defence compensates for individual weaknesses shown in the table.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer:
              "(a) Technical layers alone won't stop phishing — user layer needed   (b) layers cover each other's gaps",
          },
        }`,
};

// ---------------------------------------------------------------- unit-8/8-1
jobs["unit-8/lesson-8-1.ts"] = {
  imp: 'import {\n  oLevelCsCompare,\n  oLevelCsLabeled,\n  oLevelCsProcess,\n  oLevelCsTable,\n} from "../figures.ts";',
  heads: [
    T(["Type", "Can it change?", "Example"], [["Variable", "Yes — can be reassigned", "score = 0 then score = score + 10"], ["Constant", "No — fixed value", "TAX_RATE = 0.2"]], "Variables change; constants stay fixed."),
    T(["Type", "Example", "Holds"], [["Integer", "42, -7", "Whole numbers"], ["Real", "3.14", "Decimals"], ["Char", "'A'", "Single character"], ["String", "'hello'", "Text"], ["Boolean", "TRUE / FALSE", "Logical value"]], "Common data types in programming."),
    P([{ title: "Sequence", subtitle: "Instructions run in order", icon: "arrow-right" }, { title: "Selection", subtitle: "IF/ELSE picks one branch", icon: "git-branch" }, { title: "Iteration", subtitle: "FOR/WHILE repeats a block", icon: "repeat" }], "The three control structures: sequence, selection, iteration."),
    C({ title: "Procedure", columns: ["Aspect"], rows: [["Named block performing a task"], ["Called by name"], ["No return value"]] }, { title: "Function", columns: ["Aspect"], rows: [["Like a procedure but returns a value"], ["Used inside expressions"], ["Result can be stored/tested"]] }, "Functions are procedures that return a value."),
    T(["Term", "Meaning", "Example"], [["Actual parameter", "Value supplied in the call", "greet('Ali')"], ["Formal parameter", "Name declared in the definition", "PROCEDURE greet(name)"]], "Actual vs formal parameters."),
    L(640, 320, [rect(140, 50, 360, 240, "url(#g-slate)", ", opacity: 0.4"), rect(190, 110, 260, 140, "url(#g-cyan)")], [lab("Global scope — accessible everywhere", 320, 80), lab("Procedure scope — locals exist only while it runs", 320, 185), lab("variables declared here are local", 320, 285)]),
  ],
  wes: [
    T(["Step", "score", "total"], [["Start", "0", "0"], ["score = score + 10", "10", "0"], ["total = total + score", "10", "10"]], "Tracing variable assignments step by step."),
    P([{ title: "Call", subtitle: "Procedure invoked with arguments", icon: "arrow-right" }, { title: "Bind params", subtitle: "Actual values → formal names", icon: "git-branch" }, { title: "Execute", subtitle: "Body runs; locals created", icon: "cpu" }, { title: "Finish", subtitle: "Return to caller; locals discarded", icon: "check-circle" }], "What happens when a procedure is called."),
  ],
  q: `{
          id: "olcs-u8-fn-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table lists calls to PROCEDURE add(a, b) which outputs a + b. State (a) the output of the second call and (b) the sum of the outputs of both calls.",
          figure: ${T(["Call", "a", "b", "Output"], [["add(3, 4)", "3", "4", "7"], ["add(10, 20)", "10", "20", "30"]], "Tracing procedure calls — actual parameters become a and b.")},
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 30 },
              { label: "b", answer: 37 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Procedure trace",
                statement: "Actual parameters bind to formal parameters each call.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Second call: 10 + 20 = 30.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "7 + 30 = 37.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Each call re-binds parameters independently — values don't carry over.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 30   (b) 37",
          },
        }`,
};

// ---------------------------------------------------------------- unit-8/8-2
jobs["unit-8/lesson-8-2.ts"] = {
  imp: 'import {\n  acctTable,\n  oLevelCsProcess,\n  oLevelCsTable,\n} from "../figures.ts";',
  heads: [
    A(["Index", "0", "1", "2", "3", "4"], [["scores[i]", "85", "72", "90", "68", "77"]], "1D array scores — one name, many indexed values."),
    A(["", "Col 0", "Col 1", "Col 2"], [["Row 0", "1", "2", "3"], ["Row 1", "4", "5", "6"], ["Row 2", "7", "8", "9"]], "2D array grid[3][3] — first index = row, second = column."),
    T(["You need…", "Structure"], [["Many related values handled together", "1D array"], ["Rows and columns of data", "2D array"], ["One value at a time", "Single variable"], ["Fast access by position", "Array"]], "When to reach for an array."),
    P([{ title: "i = 0", subtitle: "Counter initialised", icon: "repeat" }, { title: "INPUT scores[i]", subtitle: "Read one value per index", icon: "database" }, { title: "i = i + 1", subtitle: "Advance counter", icon: "arrow-right" }, { title: "i <= 9?", subtitle: "Loop until all filled", icon: "check-circle" }], "Filling an array with a counted loop.", "cycle", true),
    A(["i", "scores[i]", "Running total"], [["0", "85", "85"], ["1", "72", "157"], ["2", "90", "247"]], "Accumulating a total by looping through indices."),
    P([{ title: "i = 0", subtitle: "Start at first index", icon: "repeat" }, { title: "Check scores[i]", subtitle: "Compare with target", icon: "check-circle" }, { title: "Match? → stop", subtitle: "Found the value", icon: "zap" }, { title: "i = i + 1", subtitle: "Otherwise continue", icon: "arrow-right" }], "Linear search through an array — check each index in turn.", "cycle", true),
  ],
  wes: [
    A(["Index", "0", "1", "2", "3", "4"], [["scores[i]", "85", "72", "90", "68", "77"]], "scores[2] is the third element — the value 90."),
    A(["i", "scores[i]", "Match target 68?"], [["0", "85", "no"], ["1", "72", "no"], ["2", "90", "no"], ["3", "68", "yes — found"], ["4", "77", "—"]], "Linear search stops at index 3 where scores[3] = 68."),
  ],
  q: `{
          id: "olcs-u8-al-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The array shows values at each index. State (a) the value stored at index 3 and (b) the sum of the values at indices 1 and 3.",
          figure: ${A(["Index", "0", "1", "2", "3", "4"], [["values[i]", "10", "20", "30", "40", "50"]], "Indexed array — index 3 holds the fourth value.")},
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 40 },
              { label: "b", answer: 60 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Array indexing",
                statement: "Index counts positions starting from 0.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Index 3 → the fourth cell → 40.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Index 1 = 20, index 3 = 40 → 20 + 40 = 60.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Index 3 is the fourth element, not the third — 0-based indexing is the trap.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 40   (b) 60",
          },
        }`,
};

// ---------------------------------------------------------------- unit-8/8-3
jobs["unit-8/lesson-8-3.ts"] = {
  imp: 'import {\n  acctTable,\n  oLevelCsCompare,\n  oLevelCsLabeled,\n  oLevelCsProcess,\n  oLevelCsTable,\n} from "../figures.ts";',
  heads: [
    C({ title: "Text file", columns: ["Aspect"], rows: [["Human-readable characters"], ["Opens in a text editor"], ["Examples: .txt, .csv, code files"]] }, { title: "Binary file", columns: ["Aspect"], rows: [["Raw bytes only machines read"], ["Not editable as text"], ["Examples: images, executables, databases"]] }, "Text files are human-readable; binary files store raw bytes."),
    L(640, 200, [rect(40, 70, 120, 60, "url(#g-cyan)"), rect(180, 70, 120, 60, "url(#g-cyan)"), rect(320, 70, 120, 60, "url(#g-cyan)"), rect(460, 70, 120, 60, "url(#g-slate)"), lin(160, 100, 180, 100), lin(300, 100, 320, 100), lin(440, 100, 460, 100)], [lab("Rec 1", 100, 104), lab("Rec 2", 240, 104), lab("Rec 3", 380, 104), lab("Rec 4", 520, 104), lab("Sequential access — must read in order, like a queue", 320, 170), lab("read pointer", 60, 170, "start")]),
    A(["Field", "Record 1 (Ali)", "Record 2 (Sara)"], [["Name", "Ali", "Sara"], ["ID", "1001", "1002"], ["Class", "10A", "10B"]], "A file holds records (rows); each record has fields (columns of data)."),
    T(["Benefit", "Meaning"], [["Reusable", "Call the same procedure many times"], ["Readable", "Each block does one named job"], ["Maintainable", "Fix once — works everywhere it's called"]], "Why break programs into procedures."),
    L(640, 240, [rect(60, 50, 280, 140, "url(#g-slate)"), rect(380, 50, 200, 140, "url(#g-cyan)"), lin(340, 120, 380, 120)], [lab("PROCEDURE greet(name)", 200, 90), lab("OUTPUT 'Hello ' + name", 200, 130), lab("ENDPROCEDURE", 200, 165), lab("greet('Ali') — call with actual parameter", 480, 120)]),
    T(["Situation", "Use a procedure?"], [["Code is repeated", "Yes"], ["Task is complex enough to name", "Yes"], ["Want to test parts separately", "Yes"], ["One-off simple step", "No — inline is fine"]], "When procedures earn their keep."),
  ],
  wes: [
    P([{ title: "Open file", subtitle: "names.txt in append mode", icon: "book-open" }, { title: "Read names", subtitle: "Existing records loaded", icon: "database" }, { title: "Add name", subtitle: "New name appended", icon: "arrow-right" }, { title: "Write & close", subtitle: "File saved and closed", icon: "check-circle" }], "Appending a name to a text file."),
    P([{ title: "Define", subtitle: "PROCEDURE … ENDPROCEDURE", icon: "code" }, { title: "Call", subtitle: "Name + actual parameters", icon: "arrow-right" }, { title: "Execute", subtitle: "Body runs with bound params", icon: "cpu" }, { title: "Return", subtitle: "Back to caller", icon: "check-circle" }], "Defining and calling a procedure."),
  ],
  q: `{
          id: "olcs-u8-pu-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "A file stores records sequentially — you must read through earlier records to reach later ones. The file has 12 records. State (a) how many records must be read before record 9 is reached and (b) how many records are read in total to reach and read record 9.",
          figure: ${L(640, 200, [rect(40, 70, 105, 60, "url(#g-cyan)"), rect(160, 70, 105, 60, "url(#g-cyan)"), rect(280, 70, 105, 60, "url(#g-cyan)"), rect(400, 70, 105, 60, "url(#g-slate)"), rect(520, 70, 60, 60, "url(#g-slate)"), lin(145, 100, 160, 100), lin(265, 100, 280, 100), lin(385, 100, 400, 100), lin(505, 100, 520, 100)], [lab("Rec 1", 92, 104), lab("Rec 2", 212, 104), lab("Rec 3", 332, 104), lab("Rec 9 …", 452, 104), lab("Rec 12", 550, 104), lab("read strictly in order — 12 records total in this file", 320, 170)])},
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 8 },
              { label: "b", answer: 9 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Sequential access",
                statement: "Records must be read in order; no jumping ahead.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning:
                  "Records 1–8 are read before record 9 can be reached → 8 records.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Including record 9 itself → 9 reads in total.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Sequential access means position 9 costs 9 reads — unlike indexed access.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 8 records   (b) 9 reads",
          },
        }`,
};

// ---------------------------------------------------------------- unit-9/9-1
jobs["unit-9/lesson-9-1.ts"] = {
  imp: 'import {\n  acctTable,\n  oLevelCsBitGrid,\n  oLevelCsTable,\n  oLevelCsTruthTable,\n} from "../figures.ts";',
  heads: [
    A(["Denary", "Binary", "Hexadecimal"], [["$10^0 = 1$", "$2^0 = 1$", "$16^0 = 1$"], ["$10^1 = 10$", "$2^1 = 2$", "$16^1 = 16$"], ["$10^2 = 100$", "$2^2 = 4$", "$16^2 = 256$"], ["", "$2^3 = 8$", ""], ["", "$2^4 = 16$", "$16^3 = 4096$"]], "Each column is a power of its base — binary $2^n$, hex $16^n$."),
    T(["Direction", "Method", "Example"], [["Binary → denary", "Sum place values of the 1-bits", "$1011_2 = 8+2+1 = 11$"], ["Denary → binary", "Divide by 2, remainders bottom-up", "$13 \\to 1101_2$"]], "The two conversion directions between binary and denary."),
    A(["Hex digit", "Denary value", "4-bit binary"], [["0", "0", "0000"], ["9", "9", "1001"], ["A", "10", "1010"], ["F", "15", "1111"]], "Each hex digit is exactly 4 bits — a nibble."),
    TT({ inputs: ["A", "B"], output: "Sum, carry", rows: [["0", "0", "0, 0"], ["0", "1", "1, 0"], ["1", "0", "1, 0"], ["1", "1", "0, 1"]], caption: "Binary addition rules: 1 + 1 = 10 — write 0, carry 1." }),
    A(["", "$2^4$", "$2^3$", "$2^2$", "$2^1$", "$2^0$"], [["A (1011)", "0", "1", "0", "1", "1"], ["+ B (0110)", "0", "0", "1", "1", "0"], ["Carry", "", "1", "1", "1", ""], ["Sum", "1", "0", "0", "0", "1"]], "Column method: add right to left, carry when a column reaches 2. $1011_2 + 0110_2 = 10001_2$."),
    `oLevelCsBitGrid({ bits: "10001", bitLabels: ["16", "8", "4", "2", "1"], rowLabel: "1011 + 0110", caption: "Result $10001_2$ = 17 — one more bit than the inputs needed." })`,
  ],
  wes: [
    A(["Step", "Calculation", "Result"], [["Denary", "8 + 4 + 0 + 1", "13"], ["Hex", "1101 = one nibble", "D (13)"]], "Converting $1101_2$: denary by place values, hex by nibbles."),
    A(["", "$2^2$", "$2^1$", "$2^0$"], [["A (110)", "1", "1", "0"], ["+ B (101)", "1", "0", "1"], ["Sum", "1", "0", "1", "1"]], "$110_2 + 101_2 = 1011_2$ — carries written above each column."),
  ],
  q: `{
          id: "olcs-u9-ba-q17",
          difficulty: "challenge",
          totalMarks: 3,
          stem: "The table shows 4-bit binary addition. State (a) the true mathematical sum of the two numbers and (b) the result stored if the computer only has 4 bits — this is overflow.",
          figure: ${A(["", "$2^3$", "$2^2$", "$2^1$", "$2^0$"], [["A (1011)", "1", "0", "1", "1"], ["+ B (0101)", "0", "1", "0", "1"], ["True sum", "1", "0", "0", "0", "0"]], "$1011_2 + 0101_2$: the sum needs 5 bits — bit $2^4$ cannot be stored in 4 bits.")},
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 16 },
              { label: "b", answer: 0 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Binary overflow",
                statement: "Fixed bits discard carries beyond the most significant bit.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$1011_2 = 11$, $0101_2 = 5$ → 11 + 5 = 16.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "16 = $10000_2$ needs 5 bits; in 4 bits the top bit is lost → $0000_2$ = 0.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Recognising the carry out of $2^3$ as overflow, not an error in the addition.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 16   (b) 0 (overflow)",
          },
        }`,
};

// ---------------------------------------------------------------- unit-9/9-2
jobs["unit-9/lesson-9-2.ts"] = {
  imp: 'import {\n  acctTable,\n  oLevelCsBitGrid,\n  oLevelCsCompare,\n  oLevelCsLabeled,\n  oLevelCsTable,\n} from "../figures.ts";',
  heads: [
    A(["Character", "ASCII code", "7-bit binary"], [["A", "65", "1000001"], ["a", "97", "1100001"], ["0", "48", "0110000"]], "Characters map to numbers via a character set."),
    `oLevelCsBitGrid({ bits: "1000001", bitLabels: ["64", "32", "16", "8", "4", "2", "1"], rowLabel: "'A'", caption: "ASCII 'A' = 65 = $1000001_2$ — 7 bits, 128 possible characters." })`,
    A(["Encoding", "Coverage", "Bytes per character"], [["ASCII", "128 characters — English/Latin only", "1"], ["UTF-8 (Unicode)", "100,000+ characters — all world scripts", "1–4"]], "Unicode/UTF-8 solves ASCII's limited coverage."),
    A(["Char", "ASCII", "Stored byte"], [["H", "72", "01001000"], ["i", "105", "01101001"]], "A text file stores each character's code as a binary byte."),
    A(["Pixel", "Col 1", "Col 2", "Col 3", "Col 4"], [["Row 1", "#000000", "#FFFFFF", "#000000", "#FFFFFF"], ["Row 2", "#FFFFFF", "#000000", "#FFFFFF", "#000000"], ["Row 3", "#000000", "#FFFFFF", "#000000", "#FFFFFF"], ["Row 4", "#FFFFFF", "#000000", "#FFFFFF", "#000000"]], "Bitmap image = grid of pixels; each pixel stores a colour code. Size = width × height × colour depth / 8."),
    L(640, 240, [circ(200, 120, 75, "none"), lin(280, 120, 445, 120), rect(450, 60, 130, 120, "none")], [lab("stored as mathematical shapes — lines, curves", 320, 215), lab("circle + line + rectangle", 200, 220), lab("scales perfectly, tiny file", 515, 220)]),
    A(["Parameter", "Higher value gives", "File size"], [["Sample rate", "Smoother, more accurate sound", "Larger"], ["Bit depth", "More accurate amplitude", "Larger"], ["Channels", "Stereo vs mono", "Larger"]], "Sound is sampled; rate and depth trade quality against size."),
    C({ title: "Lossless", columns: ["Aspect"], rows: [["Exact copy — no quality loss"], ["Examples: PNG, ZIP, FLAC"], ["Larger files than lossy"]] }, { title: "Lossy", columns: ["Aspect"], rows: [["Discards some data"], ["Examples: JPEG, MP3"], ["Much smaller, slight quality loss"]] }, "Lossless keeps everything; lossy trades quality for size."),
  ],
  wes: [
    A(["Character type", "ASCII?", "Unicode / UTF-8?"], [["'A' (English letter)", "Yes — code 65", "Yes"], ["'中' (Chinese)", "No — not in 128 chars", "Yes"], ["'😀' (emoji)", "No", "Yes"]], "ASCII covers only 128 characters; Unicode covers world scripts and emoji."),
    A(["File", "Type", "Compression"], [["logo.png", "Bitmap", "Lossless (PNG)"], ["photo.jpg", "Bitmap", "Lossy (JPEG)"], ["song.mp3", "Sound", "Lossy (MP3)"], ["document.zip", "Any", "Lossless (ZIP)"]], "Matching compression type to the data."),
  ],
  q: `{
          id: "olcs-u9-im-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The table shows a bitmap image's parameters. State (a) its size in bytes and (b) its size in kilobytes (1 KB = 1000 bytes).",
          figure: ${T(["Parameter", "Value"], [["Width", "200 pixels"], ["Height", "150 pixels"], ["Colour depth", "8 bits per pixel"], ["Formula", "size = width × height × depth / 8"]], "Bitmap size calculation.")},
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 30000 },
              { label: "b", answer: 30 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Bitmap size",
                statement: "Size in bytes = width × height × colour depth / 8.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "200 × 150 × 8 / 8 = 30000 bytes.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "30000 / 1000 = 30 KB.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Dividing by 8 converts bits to bytes — forgetting it gives 240000.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 30 000 bytes   (b) 30 KB",
          },
        }`,
};

// ---------------------------------------------------------------- unit-9/9-3
jobs["unit-9/lesson-9-3.ts"] = {
  imp: 'import { acctTable, oLevelCsTable } from "../figures.ts";',
  heads: [
    A(["Convert", "Method", "Example"], [["Binary → denary", "Sum place values of 1-bits", "$1011_2 = 11$"], ["Denary → binary", "Divide by 2, remainders bottom-up", "$13 \\to 1101_2$"], ["Binary → hex", "Group bits in 4s from the right", "$1101_2 = D_{16}$"], ["Hex → binary", "Expand each digit to 4 bits", "$D_{16} = 1101_2$"]], "The four conversion routes — practise each."),
    A(["Fact", "Value"], [["ASCII", "128 characters, 7 bits"], ["Unicode / UTF-8", "Universal world-script coverage"], ["Bitmap size", "$w \\times h \\times \\text{depth} / 8$ bytes"], ["Vector image", "Stores shapes — scales perfectly"]], "Key facts to memorise for data representation."),
  ],
  wes: [
    A(["Parameter", "Value"], [["Width", "100 pixels"], ["Height", "100 pixels"], ["Colour depth", "8 bits"], ["Size", "$100 \\times 100 \\times 8 / 8 = 10\\,000$ bytes ≈ 10 KB"]], "Bitmap size worked example."),
  ],
  q: `{
          id: "olcs-u9-rv-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "Convert $10110_2$ to denary and hexadecimal. State (a) the denary value and (b) the hexadecimal value.",
          figure: ${A(["Bit", "$2^4$", "$2^3$", "$2^2$", "$2^1$", "$2^0$"], [["$10110$", "1", "0", "1", "1", "0"]], "Place values of $10110_2$ — sum the columns with a 1.")},
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 22 },
              { label: "b", answer: 22 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Base conversion",
                statement: "Denary = sum of place values; hex via 4-bit nibbles.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "$16 + 0 + 4 + 2 + 0 = 22$.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning:
                  "Group bits in 4s from the right: 1 0110 → hex digits 1 and 6 → $16_{16}$, which equals denary 22.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Hex value $16_{16}$ equals denary 22 — the numeric answer is the same.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 22   (b) $16_{16}$ (= 22)",
          },
        }`,
};

// ---------------------------------------------------------------- unit-10/10-1
jobs["unit-10/lesson-10-1.ts"] = {
  imp: 'import {\n  acctTable,\n  oLevelCsCompare,\n  oLevelCsLabeled,\n  oLevelCsTable,\n} from "../figures.ts";',
  heads: [
    A(["StudentID", "Name", "Class"], [["1001", "Ali", "10A"], ["1002", "Sara", "10B"], ["1003", "Kim", "10A"]], "A database table: fields = columns, records = rows.", "Students table"),
    A(["Key type", "Rule", "Example"], [["Primary key", "Unique per record, never duplicated", "StudentID"], ["Foreign key", "References another table's primary key", "CourseID in Enrolments"]], "Primary keys identify records; foreign keys link tables."),
    C({ title: "Spreadsheet / files", columns: ["Aspect"], rows: [["Manual searching is slow"], ["Data duplicated across sheets"], ["Weak security and sharing"], ["Struggles with large data / many users"]] }, { title: "Database", columns: ["Aspect"], rows: [["Fast structured queries"], ["Less duplication via normalisation"], ["Passwords & permissions per user"], ["Built for large data and many users"]] }, "Databases beat spreadsheets for structured, shared data."),
    L(640, 260, [rect(30, 80, 160, 100, "url(#g-cyan)"), rect(240, 80, 160, 100, "url(#g-amber)"), rect(450, 80, 160, 100, "url(#g-slate)"), lin(190, 130, 240, 130), lin(400, 130, 450, 130)], [lab("Students", 110, 115), lab("ID, Name", 110, 150), lab("Enrolments", 320, 115), lab("StudentID (FK)", 320, 150), lab("CourseID (FK)", 320, 178), lab("Courses", 530, 115), lab("ID, Title", 530, 150), lab("foreign keys link the tables", 320, 230)]),
    T(["Benefit", "Explanation"], [["Less duplication", "Student details stored once, not per enrolment"], ["Consistency", "Update once — every table reflects it"], ["Flexibility", "Add new tables and fields easily"], ["Security", "Passwords and permissions per user"]], "Benefits of the relational model."),
    A(["Table", "Fields", "Role"], [["Students", "ID, Name", "Entity — one type of thing"], ["Courses", "ID, Title", "Entity"], ["Enrolments", "StudentID, CourseID", "Link — foreign keys join entities"]], "Relational model: entity tables linked by a junction table."),
  ],
  wes: [
    A(["EnrolmentID", "StudentID (FK)", "CourseID (FK)"], [["E1", "1001", "CS01"], ["E2", "1001", "MA02"], ["E3", "1002", "CS01"]], "Enrolments links Students and Courses through foreign keys."),
    A(["StudentID (FK)", "CourseID (FK)"], [["1001", "CS01"], ["1002", "CS01"], ["1003", "MA02"], ["1001", "MA02"]], "Each row is one enrolment — the pair of foreign keys is the link."),
  ],
  q: `{
          id: "olcs-u10-rd-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The database has a Students table (primary key StudentID) and an Enrolments table where each record links one student to one course. If there are 30 students and every student enrols in exactly 2 courses, state (a) how many Enrolment records are needed and (b) how many primary-key values exist in the Students table.",
          figure: ${L(640, 240, [rect(40, 60, 250, 150, "url(#g-cyan)"), rect(350, 60, 250, 150, "url(#g-amber)"), lin(290, 135, 350, 135)], [lab("Students", 165, 90), lab("StudentID = primary key", 165, 130), lab("30 records", 165, 165), lab("Enrolments", 475, 90), lab("StudentID + CourseID (foreign keys)", 475, 130), lab("? records needed", 475, 165), lab("each enrolment = student × course pair", 320, 235)])},
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 60 },
              { label: "b", answer: 30 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "Relational modelling",
                statement: "Each enrolment is one record linking two keys.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "30 students × 2 courses each = 60 enrolment records.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Primary key exists once per record → 30 StudentID values.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Enrolments store foreign keys, not copies of student details — that is the point of normalisation.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 60 enrolments   (b) 30 primary keys",
          },
        }`,
};

// ---------------------------------------------------------------- unit-10/10-2
jobs["unit-10/lesson-10-2.ts"] = {
  imp: 'import { acctTable, oLevelCsCompare, oLevelCsTable } from "../figures.ts";',
  heads: [
    A(["Name", "Class"], [["Ali", "10A"], ["Sara", "10B"], ["Kim", "10A"]], "SELECT Name, Class FROM Students — returns those fields for every record."),
    A(["Name", "Class", "Age"], [["Ali", "10A", "15"], ["Sara", "10B", "16"], ["Kim", "10A", "14"], ["Zoe", "10B", "15"]], "Students table — WHERE Class = '10A' keeps only the 10A rows."),
    A(["Name"], [["Ali"], ["Kim"], ["Sara"], ["Zoe"]], "ORDER BY Name ASC sorts rows; COUNT(*) WHERE Class = '10B' returns 2."),
    A(["Class", "Students"], [["10A", "2"], ["10B", "2"]], "A report formats query results — grouped, sorted, with totals."),
    T(["Report element", "Purpose"], [["Headings", "Label each section"], ["Grouping", "Records collected by class"], ["Subtotals", "Counts/sums per group"], ["Sorting", "Ordered, readable layout"]], "Reports turn raw query output into a readable document."),
    T(["Organisation", "Data stored"], [["Library", "Catalogue / books"], ["Hospital", "Patient records"], ["School", "Student data"], ["Shop", "Stock / inventory"], ["Bank", "Accounts"]], "Databases replace paper filing with searchable records."),
    T(["Measure", "Protects against"], [["Validation rules", "Invalid data entry (type, range, required)"], ["Primary keys", "Duplicate records"], ["Backups", "Data loss"], ["Passwords / permissions", "Unauthorised access"]], "Keeping database data accurate and safe."),
  ],
  wes: [
    A(["Name", "Class"], [["Ali", "10A"], ["Kim", "10A"]], "SELECT Name FROM Students WHERE Class = '10A' returns only 10A students."),
    C({ title: "Card files", columns: ["Aspect"], rows: [["Manual searching is slow"], ["Cards can be lost or misfiled"], ["Hard to share between branches"], ["No easy totals or filtering"]] }, { title: "Database", columns: ["Aspect"], rows: [["Instant structured queries"], ["Backed up and secured"], ["Shared by many users at once"], ["Reports and totals built in"]] }, "Why a library chooses a database over card files."),
  ],
  q: `{
          id: "olcs-u10-rp-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The Students table is shown. For the queries SELECT COUNT(*) WHERE Class = '10B' and SELECT Name ORDER BY Name ASC, state (a) the count returned and (b) the position of 'Zoe' in the sorted output (1st = first).",
          figure: ${A(["Name", "Class", "Age"], [["Ali", "10A", "15"], ["Sara", "10B", "16"], ["Kim", "10A", "14"], ["Zoe", "10B", "15"]], "Students table — COUNT filters by Class; ORDER BY sorts by Name.")},
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 2 },
              { label: "b", answer: 4 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "SQL reading",
                statement: "WHERE filters rows; ORDER BY sorts the result.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "Class '10B' rows: Sara and Zoe → COUNT = 2.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "Sorted names: Ali, Kim, Sara, Zoe → Zoe is 4th.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Sorting happens after filtering conceptually — ORDER BY applies to the query result.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 2   (b) 4th",
          },
        }`,
};

// ---------------------------------------------------------------- unit-10/10-3
jobs["unit-10/lesson-10-3.ts"] = {
  imp: 'import { acctTable } from "../figures.ts";',
  heads: [
    A(["Term", "Meaning"], [["Table", "Fields (columns) + records (rows)"], ["Primary key", "Unique identifier for each record"], ["Foreign key", "Field linking to another table's key"], ["Query", "Request that retrieves data"], ["Report", "Formatted presentation of results"]], "Key database vocabulary."),
    A(["Clause", "Purpose", "Example"], [["SELECT", "Choose fields", "SELECT Name, Class"], ["FROM", "Choose table", "FROM Students"], ["WHERE", "Filter rows", "WHERE Class = '10A'"], ["ORDER BY", "Sort results", "ORDER BY Name ASC"], ["COUNT(*)", "Count rows", "COUNT(*)"]], "SQL quick reference."),
    A(["Question type", "Typical answer"], [["'What is a primary key?'", "Unique identifier for each record"], ["'Why relational?'", "Less duplication, consistency"], ["'Write a query…'", "SELECT fields FROM table WHERE condition"], ["'Advantage of a database?'", "Fast search, security, many users"]], "Common exam question types and the idea each is testing."),
  ],
  wes: [
    A(["Name", "Class"], [["Ali", "10A"], ["Kim", "10A"]], "SELECT Name FROM Students WHERE Class = '10A' returns the 10A students' names."),
  ],
  q: `{
          id: "olcs-u10-rv-q17",
          difficulty: "core",
          totalMarks: 3,
          stem: "The Enrolments table is shown. For the query SELECT COUNT(*) FROM Enrolments WHERE CourseID = 'CS01', state (a) how many records match and (b) how many foreign-key fields each Enrolments record contains.",
          figure: ${A(["EnrolID", "StudentID (FK)", "CourseID (FK)"], [["E1", "1001", "CS01"], ["E2", "1002", "CS01"], ["E3", "1003", "MA02"], ["E4", "1001", "MA02"], ["E5", "1002", "CS01"]], "Enrolments table — two foreign keys per record.")},
          response: {
            type: "numeric",
            parts: [
              { label: "a", answer: 3 },
              { label: "b", answer: 2 },
            ],
          },
          markscheme: {
            principles: [
              {
                kind: "skill",
                name: "SQL + keys",
                statement: "WHERE counts matching rows; foreign keys link tables.",
              },
            ],
            steps: [
              {
                part: "a",
                reasoning: "CourseID 'CS01' appears in E1, E2, E5 → 3 records.",
                marks: 1,
                markCode: "M",
              },
              {
                part: "b",
                reasoning: "StudentID and CourseID are both foreign keys → 2 per record.",
                marks: 1,
                markCode: "A",
              },
              {
                reasoning:
                  "Counting only matching rows — E3 and E4 are MA02 and excluded.",
                marks: 1,
                markCode: "A",
              },
            ],
            finalAnswer: "(a) 3   (b) 2",
          },
        }`,
};

// ---------------------------------------------------------------- runner
function patch(file, job) {
  const p = `${base}/${file}`;
  let s = fs.readFileSync(p, "utf8");
  if (s.includes('from "../figures.ts"')) {
    console.log(`${file}: skipped (already patched)`);
    return;
  }
  const ci = s.indexOf("concepts:");
  const ni = s.indexOf("notes:");
  if (ci === -1) { console.error(`${file}: no concepts:`); process.exitCode = 1; return; }
  const regionEnd = ni === -1 ? s.length : ni;
  let region = s.slice(ci, regionEnd);

  // headings: replace sequentially within region
  const headRe = /heading: "[^"]*",/g;
  const headMatches = [...region.matchAll(headRe)];
  if (headMatches.length !== job.heads.length) {
    console.error(`${file}: headings ${headMatches.length} != figures ${job.heads.length}`);
    process.exitCode = 1;
    return;
  }
  let out = "";
  let last = 0;
  headMatches.forEach((m, i) => {
    const lineStart = region.lastIndexOf("\n", m.index) + 1;
    const indent = region.slice(lineStart, m.index).match(/^\s*/)[0];
    out += region.slice(last, m.index + m[0].length);
    out += `\n${indent}figure: ${job.heads[i]},`;
    last = m.index + m[0].length;
  });
  out += region.slice(last);
  region = out;

  // workedExamples
  const weRe = /workedExample: \{/g;
  const weMatches = [...region.matchAll(weRe)];
  if (weMatches.length !== job.wes.length) {
    console.error(`${file}: workedExamples ${weMatches.length} != figures ${job.wes.length}`);
    process.exitCode = 1;
    return;
  }
  out = "";
  last = 0;
  weMatches.forEach((m, i) => {
    out += region.slice(last, m.index + m[0].length);
    out += `\n          figure: ${job.wes[i]},`;
    last = m.index + m[0].length;
  });
  out += region.slice(last);
  region = out;

  // new question: insert before the questions-close that precedes concepts-close
  const tailAnchor = "      ],\n    },\n  ],";
  const tailIdx = region.lastIndexOf(tailAnchor);
  if (tailIdx === -1) { console.error(`${file}: no questions tail`); process.exitCode = 1; return; }
  region = region.slice(0, tailIdx) + "        " + job.q + ",\n" + region.slice(tailIdx);

  s = s.slice(0, ci) + region + s.slice(regionEnd);
  // import (insert after reassembly so offsets stay valid)
  const impAnchor = 'import type { Lesson } from "../../../types.ts";';
  if (!s.includes('from "../figures.ts"')) {
    const idx = s.indexOf(impAnchor);
    if (idx === -1) { console.error(`${file}: no types import`); process.exitCode = 1; return; }
    s = s.slice(0, idx + impAnchor.length) + "\n" + job.imp + s.slice(idx + impAnchor.length);
  }
  fs.writeFileSync(p, s);
  console.log(`${file}: patched (${headMatches.length} sections, ${weMatches.length} workedExamples, +1 question)`);
}

for (const [f, j] of Object.entries(jobs)) patch(f, j);
