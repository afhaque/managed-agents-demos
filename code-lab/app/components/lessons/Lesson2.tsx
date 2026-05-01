"use client";

import { motion } from "framer-motion";
import { Users } from "lucide-react";
import CodeBlock from "../CodeBlock";

const code = `import { query, AgentDefinition } from "@anthropic-ai/claude-agent-sdk";

// Define specialized sub-agents
const agents: Record<string, AgentDefinition> = {
  "security-reviewer": {
    description: "Reviews code for security vulnerabilities",
    prompt: "You are a security expert. Find OWASP Top 10 issues.",
    tools: ["Read", "Grep", "Glob"],
    model: "opus",       // Best model for critical analysis
  },
  "test-writer": {
    description: "Writes comprehensive unit tests",
    prompt: "You write thorough tests with edge cases.",
    tools: ["Read", "Write", "Bash"],
    model: "sonnet",     // Balanced model for code generation
  },
  "style-checker": {
    description: "Checks code style and naming conventions",
    prompt: "Verify code follows project style guidelines.",
    tools: ["Read", "Glob"],
    model: "haiku",      // Fast model for simple checks
  },
};

// The manager agent will delegate to sub-agents automatically
for await (const message of query({
  prompt: "Review auth.ts: check security, write tests, verify style",
  options: {
    allowedTools: ["Read", "Grep", "Glob", "Agent"],
    agents,              // Register sub-agents
    model: "opus",       // Manager uses best model
  }
})) {
  // Check for sub-agent invocations
  const msg = message as any;
  for (const block of msg.message?.content ?? []) {
    if (block.name === "Agent") {
      console.log("Delegating to:", block.input.subagent_type);
    }
  }
}`;

export default function Lesson2() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-purple-500/10 border border-purple-500/20 flex items-center justify-center">
          <Users className="w-5 h-5 text-purple-400" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Lesson 2: Adding Subagents</h3>
          <p className="text-sm text-slate-400">Delegate specialized tasks to child agents</p>
        </div>
      </div>

      <div className="space-y-6">
        <p className="text-slate-300 leading-relaxed">
          Subagents let you create specialized workers. The parent agent reads each subagent&apos;s{" "}
          <code className="px-1.5 py-0.5 rounded bg-white/5 text-purple-400 text-sm font-mono">description</code>{" "}
          and decides when to delegate. Each subagent gets its own isolated context window.
        </p>

        <CodeBlock code={code} filename="multi-agent.ts" />

        {/* Delegation diagram */}
        <div className="glass p-6">
          <h4 className="text-sm font-semibold text-slate-300 mb-4 text-center">Delegation Flow</h4>
          <div className="flex flex-col items-center gap-3">
            <div className="w-32 py-2 rounded-xl bg-gradient-to-r from-purple-500 to-violet-600 text-center text-sm font-medium text-white">
              Manager (opus)
            </div>
            <div className="w-px h-4 bg-purple-500/50" />
            <div className="flex gap-4 flex-wrap justify-center">
              {[
                { name: "Security", color: "from-red-500 to-red-600", model: "opus" },
                { name: "Test Writer", color: "from-blue-500 to-blue-600", model: "sonnet" },
                { name: "Style", color: "from-amber-500 to-amber-600", model: "haiku" },
              ].map((a) => (
                <div key={a.name} className="flex flex-col items-center gap-1">
                  <div className="w-px h-3 bg-slate-600" />
                  <div className={`px-3 py-1.5 rounded-lg bg-gradient-to-r ${a.color} text-xs font-medium text-white`}>
                    {a.name}
                  </div>
                  <span className="text-[10px] text-slate-500">{a.model}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="glass p-5 border-l-2 border-purple-500">
          <h4 className="text-sm font-semibold text-purple-400 mb-2">Key Concepts</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><strong className="text-slate-300">AgentDefinition</strong> — Defines a subagent&apos;s role, tools, and model.</li>
            <li><strong className="text-slate-300">Context isolation</strong> — Subagents get clean context windows, preventing pollution.</li>
            <li><strong className="text-slate-300">Model-per-agent</strong> — Use opus for critical tasks, haiku for simple ones. Save cost.</li>
            <li><strong className="text-slate-300">Single-level nesting</strong> — Subagents cannot spawn their own subagents.</li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
