"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronRight } from "lucide-react";

const terms = [
  {
    term: "Managed Agent",
    definition: "A hosted AI agent running on Anthropic's infrastructure with sandboxed execution, session persistence, and credential management built in. You define the workflow; Anthropic handles the runtime.",
  },
  {
    term: "Brain",
    definition: "Claude LLM plus the harness (orchestration loop). Stateless — if it crashes, a new instance recovers from the session log. Multiple brains can share the same hands.",
  },
  {
    term: "Hands",
    definition: "Sandboxed execution environments where tools run. Accessed via execute(name, input) → string. Ephemeral, with no long-lived credentials stored in the sandbox itself.",
  },
  {
    term: "Session",
    definition: "An append-only event log that persists everything the agent did. Lives outside the context window. Enables crash recovery, replay, and selective history slicing.",
  },
  {
    term: "Harness",
    definition: "The orchestration loop that calls Claude and routes tool calls to the relevant infrastructure. The 'dumb loop' — all intelligence lives in the model, not the harness.",
  },
  {
    term: "Sandbox",
    definition: "An isolated container where agent code executes. Zero access to long-lived credentials. Provisioned on demand and destroyed after use.",
  },
  {
    term: "MCP (Model Context Protocol)",
    definition: "An open protocol for connecting AI agents to external tools and data sources. Agents use MCP servers to access custom tools, databases, and APIs.",
  },
  {
    term: "Subagent",
    definition: "A specialized child agent spawned by a parent agent. Gets its own isolated context window, reports results back. Cannot spawn its own subagents (single-level nesting).",
  },
  {
    term: "Hooks",
    definition: "Lifecycle callbacks (PreToolUse, PostToolUse, etc.) that let you control, audit, and modify agent behavior. PreToolUse hooks can allow, deny, or modify tool calls before execution.",
  },
  {
    term: "Session Fork",
    definition: "Creating a branch from an existing session to explore an alternative approach without losing the original conversation state.",
  },
  {
    term: "Agent SDK",
    definition: "Anthropic's library for building agents locally. Wraps the Claude Code engine. Same underlying system as Managed Agents, but self-hosted. Prototype with SDK, deploy with Managed Agents.",
  },
  {
    term: "Orchestrator-Worker Pattern",
    definition: "The primary multi-agent pattern. A lead agent analyzes the task, develops strategy, and spawns specialized subagents to execute different aspects in parallel.",
  },
];

export default function Glossary() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-white text-center mb-2">
          Key Concepts Glossary
        </h2>
        <p className="text-slate-400 text-center mb-12">
          Essential terminology for understanding managed agents
        </p>

        <div className="space-y-2">
          {terms.map((item, i) => {
            const isOpen = open === i;
            return (
              <motion.div
                key={item.term}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: i * 0.03 }}
              >
                <button
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="w-full glass p-4 text-left flex items-center gap-3 hover:bg-white/[0.03] transition-all focus:outline-none focus:ring-2 focus:ring-purple-500/50"
                >
                  <motion.div
                    animate={{ rotate: isOpen ? 90 : 0 }}
                    transition={{ duration: 0.15 }}
                  >
                    <ChevronRight className="w-4 h-4 text-slate-500" />
                  </motion.div>
                  <span className="font-semibold text-white">{item.term}</span>
                </button>
                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 pb-4 pt-2 pl-11 text-sm text-slate-400 leading-relaxed">
                        {item.definition}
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
