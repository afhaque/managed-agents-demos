"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Brain, Wrench, Database, ChevronDown } from "lucide-react";

const layers = [
  {
    id: "brain",
    title: "The Brain",
    subtitle: "Claude LLM + Harness",
    icon: Brain,
    color: "from-purple-500 to-violet-600",
    border: "border-purple-500/30",
    bg: "bg-purple-500/10",
    description:
      "The cognitive core. Claude reasons about what to do. The harness is the orchestration loop that calls Claude and routes tool calls to infrastructure.",
    details: [
      "Stateless — can crash and restart from session log",
      "Multiple brains can connect to shared hands",
      "The harness decides when to invoke subagents",
      "Uses wake(sessionId) to recover after failures",
    ],
    api: "wake(sessionId) • getSession(id)",
  },
  {
    id: "hands",
    title: "The Hands",
    subtitle: "Sandboxes & Tools",
    icon: Wrench,
    color: "from-blue-500 to-cyan-500",
    border: "border-blue-500/30",
    bg: "bg-blue-500/10",
    description:
      "Where code actually runs. Sandboxed, ephemeral execution environments with zero access to long-lived credentials.",
    details: [
      'Uniform interface: execute(name, input) → string',
      "Could be a container, a phone, or any environment",
      "Credentials wired in during initialization, not stored",
      "One brain can coordinate multiple hands",
    ],
    api: "execute(name, input) → string",
  },
  {
    id: "session",
    title: "The Session",
    subtitle: "Append-Only Event Log",
    icon: Database,
    color: "from-green-500 to-emerald-500",
    border: "border-green-500/30",
    bg: "bg-green-500/10",
    description:
      "The persistent, append-only log of everything that happened. Lives outside Claude's context window, enabling crash recovery and selective history queries.",
    details: [
      "Durable storage — survives brain and hands failures",
      "Enables selective slicing of history",
      "Context engineering for high prompt cache hit rates",
      "Session fork for exploring alternatives safely",
    ],
    api: "emitEvent(id, event) • getEvents()",
  },
];

export default function ArchitectureDiagram() {
  const [expanded, setExpanded] = useState<string | null>(null);

  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-white text-center mb-2">
          Three-Layer Architecture
        </h2>
        <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">
          Managed Agents decouple three components that were previously tightly
          coupled, transforming fragile &quot;pets&quot; into resilient &quot;cattle.&quot;
        </p>

        <div className="space-y-4 relative">
          {/* Connection lines */}
          <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/40 via-blue-500/40 to-green-500/40 -translate-x-1/2 z-0" />

          {layers.map((layer, i) => {
            const Icon = layer.icon;
            const isOpen = expanded === layer.id;

            return (
              <motion.div
                key={layer.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15 }}
                className="relative z-10"
              >
                <button
                  onClick={() => setExpanded(isOpen ? null : layer.id)}
                  className={`w-full glass p-6 text-left transition-all duration-300 hover:scale-[1.01] focus:outline-none focus:ring-2 focus:ring-purple-500/50 ${layer.border} ${isOpen ? "ring-1 ring-white/10" : ""}`}
                >
                  <div className="flex items-center gap-4">
                    <div
                      className={`w-12 h-12 rounded-xl bg-gradient-to-br ${layer.color} flex items-center justify-center shrink-0`}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-white">
                        {layer.title}
                      </h3>
                      <p className="text-sm text-slate-400">{layer.subtitle}</p>
                    </div>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <ChevronDown className="w-5 h-5 text-slate-400" />
                    </motion.div>
                  </div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className={`${layer.bg} rounded-b-2xl p-6 mt-1 border ${layer.border}`}>
                        <p className="text-slate-300 mb-4">{layer.description}</p>
                        <ul className="space-y-2 mb-4">
                          {layer.details.map((d, j) => (
                            <li
                              key={j}
                              className="flex items-start gap-2 text-sm text-slate-400"
                            >
                              <span className="text-slate-500 mt-1">&#8226;</span>
                              {d}
                            </li>
                          ))}
                        </ul>
                        <div className="inline-block px-3 py-1.5 rounded-lg bg-black/30 font-mono text-xs text-slate-300">
                          {layer.api}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
