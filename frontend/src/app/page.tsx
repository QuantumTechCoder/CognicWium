import { GitBranch, FlaskConical, Lightbulb, Layers, Network, ShieldCheck } from "lucide-react";
import { ApiStatusBadge } from "@/components/ApiStatusBadge";
import { KnowledgeGraphSection } from "@/components/KnowledgeGraphSection";

const CORE_CONCEPTS = [
  {
    title: "Problems & Subproblems",
    description: "Decompose complex unresolved challenges into tractable, linked research questions.",
    icon: Layers,
  },
  {
    title: "Hypotheses & Evidence",
    description: "Attach testable propositions to verifiable datasets, observations, and citations.",
    icon: Lightbulb,
  },
  {
    title: "Experiments & Discoveries",
    description: "Document reproducible protocols and surface peer-validated findings.",
    icon: FlaskConical,
  },
  {
    title: "Research Rooms",
    description: "Coordinate synchronous and asynchronous investigations with global contributors.",
    icon: Network,
  },
  {
    title: "Traceable Contributions",
    description: "GitHub-style attribution across hypotheses, reviews, experiments, and synthesis.",
    icon: GitBranch,
  },
  {
    title: "Reusable Solutions",
    description: "Publish verified, peer-reviewed blueprints derived from collective evidence.",
    icon: ShieldCheck,
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50">
      <header className="border-b border-zinc-800/80 bg-zinc-950/80 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-7 w-7 items-center justify-center rounded-md border border-zinc-700 bg-zinc-900 font-mono text-xs font-semibold">
              CW
            </div>
            <span className="text-sm font-semibold tracking-tight">CognicWium</span>
          </div>
          <ApiStatusBadge />
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <section className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="space-y-5 lg:col-span-5">
            <div className="inline-flex items-center rounded-full border border-zinc-800 bg-zinc-900/60 px-3 py-1 font-mono text-[11px] text-zinc-300">
              Phase 1 · Foundation &amp; Knowledge Graph
            </div>
            <h1 className="text-3xl font-semibold tracking-tight text-zinc-50 sm:text-4xl">
              Collaborative problem-solving built as interconnected knowledge.
            </h1>
            <p className="text-sm leading-relaxed text-zinc-400">
              CognicWium connects researchers, engineers, and scientists to decompose open
              problems, test hypotheses with structured evidence, and publish reusable solutions.
            </p>
          </div>

          <div className="lg:col-span-7">
            <KnowledgeGraphSection />
          </div>
        </section>

        <section className="mt-14 border-t border-zinc-800/80 pt-10">
          <h2 className="text-sm font-medium uppercase tracking-wider text-zinc-400">
            Interconnected Knowledge Architecture
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {CORE_CONCEPTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-xl border border-zinc-800/90 bg-zinc-900/40 p-5 transition-colors hover:border-zinc-700"
                >
                  <Icon className="h-4 w-4 text-zinc-300" />
                  <h3 className="mt-3 text-sm font-semibold text-zinc-100">{item.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
