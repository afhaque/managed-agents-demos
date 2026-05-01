import ArchitectureDiagram from "./components/ArchitectureDiagram";
import ComparisonTable from "./components/ComparisonTable";
import Glossary from "./components/Glossary";

export default function Home() {
  return (
    <div>
      {/* Hero */}
      <section className="py-20 px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-medium mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-pulse" />
            Anthropic&apos;s Agent Architecture
          </div>
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
            Understanding{" "}
            <span className="bg-gradient-to-r from-purple-400 via-blue-400 to-green-400 bg-clip-text text-transparent">
              Managed Agents
            </span>
          </h1>
          <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
            Anthropic&apos;s managed agents separate the brain (Claude + harness), the hands
            (sandboxed tools), and the session (persistent memory) into independent,
            resilient layers. Learn how this architecture enables crash recovery,
            scalability, and secure execution.
          </p>
        </div>
      </section>

      <ArchitectureDiagram />
      <ComparisonTable />
      <Glossary />
    </div>
  );
}
