import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { BookOpen, FileQuestion, GraduationCap, Layers, Search, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge.tsx";
import { Input } from "@/components/ui/input.tsx";
import MathText from "@/components/math-text.tsx";
import { searchCatalog, type SearchResult, type SearchResultKind } from "@/content/search.ts";
import { useDebounce } from "@/hooks/use-debounce.ts";
import { usePageMeta } from "@/lib/seo.ts";
import { cn } from "@/lib/utils.ts";

const KIND_META: Record<SearchResultKind, { label: string; icon: typeof Search }> = {
  question: { label: "Questions", icon: FileQuestion },
  concept: { label: "Concepts", icon: Target },
  lesson: { label: "Lessons", icon: BookOpen },
  unit: { label: "Units", icon: Layers },
  course: { label: "Courses", icon: GraduationCap },
};

const KIND_ORDER: SearchResultKind[] = ["question", "concept", "lesson", "unit", "course"];
const PER_KIND_LIMIT = 8;
const SUGGESTIONS = ["difference of squares", "factorise completely", "quadratic", "linear equations"];

function ResultCard({ result }: { result: SearchResult }) {
  const Icon = KIND_META[result.kind].icon;
  return (
    <Link to={result.href}
      className="group flex min-w-0 items-start gap-3 rounded-xl border bg-card p-4 transition-colors hover:border-primary/50 cursor-pointer">
      <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
        <Icon className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-center gap-2">
          <span className="font-medium group-hover:text-primary">{result.title}</span>
          {result.detail && <Badge variant="secondary" className="font-mono text-[10px]">{result.detail}</Badge>}
        </span>
        <span className="block truncate text-xs text-muted-foreground">{result.context}</span>
        {result.snippet && <MathText className="pt-1 text-sm text-muted-foreground" text={result.snippet} />}
      </span>
    </Link>
  );
}

export default function SearchPage() {
  const [params, setParams] = useSearchParams();
  const urlQuery = params.get("q") ?? "";
  const [input, setInput] = useState(urlQuery);
  const [lastUrlQuery, setLastUrlQuery] = useState(urlQuery);
  const [debounced] = useDebounce(input, 180);

  if (urlQuery !== lastUrlQuery) {
    setLastUrlQuery(urlQuery);
    setInput(urlQuery);
  }
  useEffect(() => {
    if (debounced === urlQuery) return;
    setParams(debounced ? { q: debounced } : {}, { replace: true });
  }, [debounced, urlQuery, setParams]);

  const results = useMemo(() => searchCatalog(debounced), [debounced]);
  const groups = useMemo(() => {
    const byKind = new Map<SearchResultKind, SearchResult[]>();
    for (const result of results) {
      const list = byKind.get(result.kind) ?? [];
      list.push(result);
      byKind.set(result.kind, list);
    }
    return KIND_ORDER.map((kind) => ({ kind, items: byKind.get(kind) ?? [] })).filter((g) => g.items.length > 0);
  }, [results]);

  usePageMeta({
    title: "Search",
    description: "Search lessons, concepts, topics and practice questions across every Akademik Space pathway.",
    path: "/search",
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <p className="font-mono text-xs text-chart-1">Global search</p>
      <h1 className="pt-2 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">Find any concept, lesson or question</h1>
      <p className="max-w-2xl pt-3 text-muted-foreground">
        Search across US, IB, Cambridge, Edexcel, AP/SAT pathways and the shared practice bank.
      </p>

      <div className="relative pt-8">
        <Search className="pointer-events-none absolute left-3 top-1/2 mt-4 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Try “difference of squares”, “quadratic”, or a question phrase"
          className="h-12 pl-9 text-base"
          aria-label="Search lessons, concepts and questions"
          autoFocus
        />
      </div>

      {debounced && (
        <p className="pt-4 text-sm text-muted-foreground">
          {results.length === 0 ? "No matches" : `${results.length.toLocaleString()} ${results.length === 1 ? "result" : "results"}`} for “{debounced}”
        </p>
      )}

      {debounced === "" ? (
        <div className="pt-8">
          <p className="text-sm font-medium text-muted-foreground">Popular searches</p>
          <div className="flex flex-wrap gap-2 pt-3">
            {SUGGESTIONS.map((s) => (
              <button key={s} type="button" onClick={() => setInput(s)}
                className={cn("rounded-full border bg-card px-3 py-1.5 text-sm transition-colors hover:border-primary/50 cursor-pointer")}>
                {s}
              </button>
            ))}
          </div>
        </div>
      ) : groups.length === 0 ? (
        <div className="rounded-2xl border bg-card p-8 text-center">
          <p className="font-serif text-xl font-semibold">Nothing found for “{debounced}”</p>
          <p className="pt-2 text-sm text-muted-foreground">Try a topic name, a concept title, or fewer words.</p>
        </div>
      ) : (
        <div className="space-y-10 pt-8">
          {groups.map((group) => {
            const meta = KIND_META[group.kind];
            const visible = group.items.slice(0, PER_KIND_LIMIT);
            return (
              <section key={group.kind}>
                <div className="flex items-center gap-2 pb-3">
                  <meta.icon className="size-4 text-chart-1" />
                  <h2 className="font-serif text-xl font-semibold">{meta.label}</h2>
                  <span className="font-mono text-xs text-muted-foreground">{group.items.length}</span>
                </div>
                <div className="grid gap-3">
                  {visible.map((result) => <ResultCard key={`${result.kind}-${result.id}`} result={result} />)}
                </div>
                {group.items.length > visible.length && (
                  <p className="pt-3 text-xs text-muted-foreground">Showing the top {visible.length} of {group.items.length.toLocaleString()}.</p>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
}
