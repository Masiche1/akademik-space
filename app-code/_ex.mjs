import { readFileSync, writeFileSync } from "fs";
const j = JSON.parse(readFileSync("_shares/s2.json", "utf8"));
const msgs = [];
for (const node of Object.values(j.mapping ?? {})) {
  const m = node.message;
  if (!m || !m.content) continue;
  const role = m.author?.role;
  if (role !== "user" && role !== "assistant") continue;
  const text = (m.content.parts ?? []).filter((p) => typeof p === "string").join("\n");
  if (!text.trim()) continue;
  msgs.push({ t: m.create_time ?? 0, role, text });
}
msgs.sort((a, b) => a.t - b.t);
writeFileSync("_shares/s2.txt", msgs.map((m) => `\n===== [${m.role}] =====\n${m.text}`).join("\n"));
console.log(msgs.length, "msgs");
