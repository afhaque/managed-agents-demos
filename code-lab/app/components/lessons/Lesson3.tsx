"use client";

import { motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import CodeBlock from "../CodeBlock";

const code = `import { query, HookCallback } from "@anthropic-ai/claude-agent-sdk";

// Hook 1: Audit every tool call
const auditLogger: HookCallback = async (input, toolUseID) => {
  console.log(\`[AUDIT] Tool: \${input.tool_name}\`);
  console.log(\`[AUDIT] Input: \${JSON.stringify(input.tool_input)}\`);
  return {};  // Allow the operation to proceed
};

// Hook 2: Block dangerous commands
const blockDangerous: HookCallback = async (input) => {
  const cmd = input.tool_input?.command || "";
  const dangerous = ["rm -rf", "DROP TABLE", "format c:"];

  if (dangerous.some(d => cmd.includes(d))) {
    return {
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        permissionDecision: "deny",
        permissionDecisionReason: \`Blocked: "\${cmd}" is dangerous\`
      }
    };
  }
  return {};  // Allow safe commands
};

// Hook 3: Inject context before tool calls
const addContext: HookCallback = async (input) => {
  return {
    systemMessage: "Remember: this is a production database.",
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "allow"
    }
  };
};

for await (const message of query({
  prompt: "Clean up old log files in the project",
  options: {
    allowedTools: ["Bash", "Read", "Glob"],
    hooks: {
      PreToolUse: [
        { matcher: "Bash", hooks: [blockDangerous] },
        { hooks: [auditLogger] },  // No matcher = all tools
      ],
      PostToolUse: [
        { hooks: [addContext] },
      ]
    }
  }
})) {
  console.log(message);
}`;

export default function Lesson3() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-3xl mx-auto"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
          <ShieldCheck className="w-5 h-5 text-amber-400" />
        </div>
        <div>
          <h3 className="text-xl font-bold text-white">Lesson 3: Hooks & Safety</h3>
          <p className="text-sm text-slate-400">Control and audit agent behavior</p>
        </div>
      </div>

      <div className="space-y-6">
        <p className="text-slate-300 leading-relaxed">
          Hooks are lifecycle callbacks that fire at key moments during agent execution.{" "}
          <code className="px-1.5 py-0.5 rounded bg-white/5 text-amber-400 text-sm font-mono">PreToolUse</code>{" "}
          hooks fire before every tool call — you can allow, deny, or modify the call.
        </p>

        <CodeBlock code={code} filename="hooks-safety.ts" />

        {/* Hook flow diagram */}
        <div className="glass p-6">
          <h4 className="text-sm font-semibold text-slate-300 mb-4 text-center">Hook Execution Flow</h4>
          <div className="flex items-center justify-center gap-2 flex-wrap">
            {[
              { label: "Agent wants\nto use tool", bg: "bg-purple-500/20", text: "text-purple-400" },
              { label: "PreToolUse\nhook fires", bg: "bg-amber-500/20", text: "text-amber-400" },
              { label: "Allow /\nDeny / Modify", bg: "bg-red-500/20", text: "text-red-400" },
              { label: "Tool\nexecutes", bg: "bg-blue-500/20", text: "text-blue-400" },
              { label: "PostToolUse\nhook fires", bg: "bg-green-500/20", text: "text-green-400" },
            ].map((step, i) => (
              <div key={i} className="flex items-center gap-2">
                <div className={`${step.bg} ${step.text} px-3 py-2 rounded-lg text-[11px] font-medium text-center whitespace-pre-line`}>
                  {step.label}
                </div>
                {i < 4 && <span className="text-slate-600">→</span>}
              </div>
            ))}
          </div>
        </div>

        <div className="glass p-5 border-l-2 border-amber-500">
          <h4 className="text-sm font-semibold text-amber-400 mb-2">Key Concepts</h4>
          <ul className="space-y-2 text-sm text-slate-400">
            <li><strong className="text-slate-300">PreToolUse</strong> — Fires before tool execution. Return deny to block, allow to proceed.</li>
            <li><strong className="text-slate-300">matcher</strong> — Filter which tools trigger the hook (e.g., &quot;Bash&quot;, &quot;Write|Edit&quot;).</li>
            <li><strong className="text-slate-300">systemMessage</strong> — Inject additional context into the agent&apos;s conversation.</li>
            <li><strong className="text-slate-300">17 hook types</strong> — PreToolUse, PostToolUse, SubagentStart, Stop, and more.</li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
}
