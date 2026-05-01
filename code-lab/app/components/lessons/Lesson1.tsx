"use client";

import { motion } from "framer-motion";
import { Terminal } from "lucide-react";
import CodeBlock from "../CodeBlock";

const code = `import { query } from "@anthropic-ai/claude-agent-sdk";

// Create a simple agent that can read and analyze files
for await (const message of query({
  prompt: "Analyze the auth module and suggest improvements",
  options: {
    allowedTools: ["Read", "Grep", "Glob"],
    permissionMode: "acceptEdits",
    systemPrompt: "You are a senior code reviewer.",
    model: "sonnet",
    maxTurns: 20
  }
})) {
  if (message.type === "assistant") {
    // Claude's response text and tool calls
    for (const block of message.message.content) {
      if ("text" in block) console.log(block.text);
    }
  }
  if (message.type === "result") {
    console.log("Done! Cost:", message.total_cost_usd);
  }
}`;

export default function Lesson1() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-green-500/10 border border-green-500/20 flex items-center justify-center">
          <Terminal className="w-5 h-5 text-green-400" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Lesson 1: Basic Agent Setup</h3>
          <p className="text-sm text-slate-400">Your first agent in 20 lines of code</p>
        </div>
      </div>

      <div className="space-y-6">
        <p className="text-slate-300 leading-relaxed">
          The Claude Agent SDK gives you Claude Code&apos;s power as a library. The main entry point
          is the <code className="px-1.5 py-0.5 rounded bg-white/5 text-green-400 text-sm font-mono">query()</code> function,
          which creates an agentic loop and streams messages back to you.
        </p>

        <CodeBlock code={code} filename="basic-agent.ts" />

        <div className="glass p-5 border-l-2 border-green-500">
          <h4 className="text-sm font-semibold text-green-400 mb-2">Key Concepts</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><strong className="text-slate-300">query()</strong> — Main entry point. Returns an async iterator of messages.</li>
            <li><strong className="text-slate-300">allowedTools</strong> — Which tools the agent can use without asking permission.</li>
            <li><strong className="text-slate-300">permissionMode</strong> — Controls what&apos;s auto-approved vs needs confirmation.</li>
            <li><strong className="text-slate-300">model</strong> — Which Claude model to use (opus, sonnet, haiku).</li>
            <li><strong className="text-slate-300">maxTurns</strong> — Safety limit on how many tool loops the agent can run.</li>
          </ul>
        </div>

        <div className="glass p-5 bg-blue-500/5 border-l-2 border-blue-500">
          <h4 className="text-sm font-semibold text-blue-400 mb-2">How It Works</h4>
          <p className="text-sm text-slate-400">
            Unlike the Client SDK where YOU implement the tool loop, the Agent SDK handles everything
            autonomously. Claude decides which tools to call, executes them, checks the results, and
            iterates until the task is complete. You just consume the stream.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
