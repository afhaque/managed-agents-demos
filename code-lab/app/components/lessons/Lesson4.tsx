"use client";

import { motion } from "framer-motion";
import { History } from "lucide-react";
import CodeBlock from "../CodeBlock";

const code = `import { query } from "@anthropic-ai/claude-agent-sdk";

let sessionId: string | undefined;

// === Turn 1: Analyze the code ===
for await (const message of query({
  prompt: "Analyze the authentication module",
  options: {
    allowedTools: ["Read", "Glob", "Grep"],
    model: "sonnet"
  }
})) {
  if (message.type === "result") {
    sessionId = message.session_id;
    console.log("Session saved:", sessionId);
  }
}

// === Turn 2: Resume and continue ===
// The agent remembers everything from Turn 1!
for await (const message of query({
  prompt: "Now refactor it to use JWT tokens",
  options: {
    resume: sessionId,  // Resume previous session
    allowedTools: ["Read", "Edit", "Write"]
  }
})) {
  if (message.type === "result") {
    console.log("Refactored successfully");
  }
}

// === Turn 3: Fork to explore alternative ===
// Original session stays unchanged!
for await (const message of query({
  prompt: "Actually, try OAuth2 instead of JWT",
  options: {
    resume: sessionId,
    forkSession: true,  // Branch without affecting original
  }
})) {
  console.log("Exploring alternative...");
}

// Original JWT session is still intact at sessionId
// Fork created a new session for the OAuth2 experiment`;

export default function Lesson4() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
          <History className="w-5 h-5 text-blue-400" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Lesson 4: Session Management</h3>
          <p className="text-sm text-slate-400">Persist, resume, and fork agent conversations</p>
        </div>
      </div>

      <div className="space-y-6">
        <p className="text-slate-300 leading-relaxed">
          Sessions persist the agent&apos;s full conversation history. You can resume where you left
          off, or fork to explore alternatives without losing your original work.
        </p>

        <CodeBlock code={code} filename="sessions.ts" />

        {/* Session timeline */}
        <div className="glass p-6">
          <h4 className="text-sm font-semibold text-slate-300 mb-4 text-center">Session Timeline</h4>
          <div className="flex flex-col gap-3 max-w-md mx-auto">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <div className="flex-1 h-px bg-green-500/30" />
              <span className="text-xs text-slate-400">Turn 1: Analyze</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 rounded-full bg-blue-500" />
              <div className="flex-1 h-px bg-blue-500/30" />
              <span className="text-xs text-slate-400">Turn 2: Resume → JWT</span>
            </div>
            <div className="flex items-center gap-3 pl-6">
              <div className="w-2 h-2 rounded-full bg-amber-500 ring-2 ring-amber-500/20" />
              <div className="flex-1 h-px bg-amber-500/30 border-dashed" />
              <span className="text-xs text-amber-400">Fork → OAuth2 (separate branch)</span>
            </div>
          </div>
        </div>

        <div className="glass p-5 border-l-2 border-blue-500">
          <h4 className="text-sm font-semibold text-blue-400 mb-2">Key Concepts</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><strong className="text-slate-300">resume</strong> — Pass a session ID to continue where you left off with full context.</li>
            <li><strong className="text-slate-300">forkSession</strong> — Branch into a new session. Original stays unchanged.</li>
            <li><strong className="text-slate-300">session_id</strong> — Returned in the result message. Save it for later resumption.</li>
            <li><strong className="text-slate-300">Append-only log</strong> — Sessions store every event durably. Survive crashes.</li>
          </ul>
        </div>

        <div className="glass p-5 bg-green-500/5 border-l-2 border-green-500">
          <h4 className="text-sm font-semibold text-green-400 mb-2">Congratulations!</h4>
          <p className="text-sm text-slate-400">
            You&apos;ve learned the four pillars of the Claude Agent SDK: basic agents, subagent delegation,
            hooks for safety and control, and session management. You&apos;re ready to build managed agents!
          </p>
        </div>
      </div>
    </motion.div>
  );
}
