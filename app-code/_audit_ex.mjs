import { readFileSync, writeFileSync, readdirSync } from "fs";

for (const f of readdirSync("_audit").filter(x => x.endsWith(".json"))) {
  const data = JSON.parse(readFileSync("_audit/" + f, "utf8"));
  const msgs = Object.values(data.mapping ?? {})
    .filter(n => n.message?.content?.parts?.some(p => typeof p === "string" && p.trim()))
    .map(n => ({ t: n.message.create_time ?? 0, role: n.message.author?.role ?? "?", text: n.message.content.parts.filter(p => typeof p === "string").join("\n") }))
    .sort((a, b) => a.t - b.t);
  const out = f.replace(".json", ".txt");
  writeFileSync("_audit/" + out, msgs.map(m => `\n===== [${m.role}] =====\n${m.text}`).join("\n"));
  console.log(out, msgs.length, "messages |", data.title);
}
