import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ExplainerPlayer from "./explainer/player.tsx";
import { parseExplainer } from "./explainer/validate.ts";
import { unit4 } from "./content/courses/cie-igcse-maths/unit-4/index.ts";
import "./index.css";

const params = new URLSearchParams(window.location.search);
const wanted = params.get("lesson") ?? unit4.lessons[0].code;
const lesson = unit4.lessons.find((l) => l.code === wanted) ?? unit4.lessons[0];

const parsed = lesson.explainer ? parseExplainer(lesson.explainer) : { ok: false as const, error: "No explainer" };
if (!parsed.ok) {
  document.getElementById("root")!.innerHTML = `<pre style="color:red;padding:2rem;white-space:pre-wrap">${parsed.error}</pre>`;
} else {
  createRoot(document.getElementById("root")!).render(
    <StrictMode>
      <div className="flex h-screen flex-col bg-background text-foreground">
        <header className="flex items-center gap-3 border-b px-4 py-2 text-sm text-muted-foreground">
          <span className="font-medium text-foreground">Explainer preview</span>
          <span>
            — Lesson {lesson.code}: {lesson.title}
          </span>
          <nav className="ml-auto flex flex-wrap gap-1">
            {unit4.lessons.map((l) => (
              <a
                key={l.id}
                href={`?lesson=${l.code}`}
                className={`rounded px-2 py-0.5 text-xs ${l.id === lesson.id ? "bg-primary/15 font-semibold text-primary" : "hover:bg-muted"}`}
              >
                {l.code}
              </a>
            ))}
          </nav>
        </header>
        <div className="min-h-0 flex-1">
          <ExplainerPlayer spec={parsed.spec} fallbackTitle={lesson.title} storageKey={lesson.id} className="h-full" />
        </div>
      </div>
    </StrictMode>,
  );
}
