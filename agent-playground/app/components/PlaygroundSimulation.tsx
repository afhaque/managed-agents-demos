"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, RotateCcw, Shield, Zap, Palette, Bot, ChevronRight } from "lucide-react";

interface SubAgent {
  id: string;
  name: string;
  description: string;
  tools: string[];
  model: string;
  color: string;
  icon: typeof Shield;
  enabled: boolean;
}

interface Message {
  id: number;
  time: string;
  from: string;
  to: string;
  content: string;
  color: string;
}

const initialAgents: SubAgent[] = [
  {
    id: "security",
    name: "Security Reviewer",
    description: "Reviews code for vulnerabilities",
    tools: ["Read", "Grep"],
    model: "opus",
    color: "#ef4444",
    icon: Shield,
    enabled: true,
  },
  {
    id: "performance",
    name: "Performance Analyzer",
    description: "Analyzes performance bottlenecks",
    tools: ["Read", "Bash"],
    model: "sonnet",
    color: "#3b82f6",
    icon: Zap,
    enabled: true,
  },
  {
    id: "style",
    name: "Style Checker",
    description: "Checks code style and consistency",
    tools: ["Read", "Glob"],
    model: "haiku",
    color: "#f59e0b",
    icon: Palette,
    enabled: true,
  },
];

const simulationScript = [
  { delay: 500, from: "User", to: "Manager", content: "Review auth.ts for issues", color: "#94a3b8" },
  { delay: 1200, from: "Manager", to: "Manager", content: "Analyzing task... identifying relevant sub-agents", color: "#8b5cf6" },
  { delay: 800, from: "Manager", to: "Security Reviewer", content: "Check auth.ts for OWASP Top 10 vulnerabilities", color: "#8b5cf6" },
  { delay: 200, from: "Manager", to: "Performance Analyzer", content: "Profile auth.ts for bottlenecks and N+1 queries", color: "#8b5cf6" },
  { delay: 200, from: "Manager", to: "Style Checker", content: "Verify auth.ts follows project style guidelines", color: "#8b5cf6" },
  { delay: 2000, from: "Security Reviewer", to: "Manager", content: "Found: SQL injection on line 45, missing CSRF token on line 78", color: "#ef4444" },
  { delay: 800, from: "Performance Analyzer", to: "Manager", content: "Found: N+1 query in getUserRoles(), suggest batch loading", color: "#3b82f6" },
  { delay: 600, from: "Style Checker", to: "Manager", content: "3 naming violations, 1 missing type annotation on line 23", color: "#f59e0b" },
  { delay: 1500, from: "Manager", to: "User", content: "Review complete: 2 critical security issues, 1 performance issue, 4 style issues found. Prioritized fixes attached.", color: "#8b5cf6" },
];

type Phase = "idle" | "receiving" | "thinking" | "delegating" | "working" | "collecting" | "synthesizing" | "complete";

export default function PlaygroundSimulation() {
  const [agents, setAgents] = useState(initialAgents);
  const [phase, setPhase] = useState<Phase>("idle");
  const [messages, setMessages] = useState<Message[]>([]);
  const [activeAgents, setActiveAgents] = useState<Set<string>>(new Set());
  const [completedAgents, setCompletedAgents] = useState<Set<string>>(new Set());
  const msgEndRef = useRef<HTMLDivElement>(null);
  const runningRef = useRef(false);

  useEffect(() => {
    msgEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const toggleAgent = (id: string) => {
    if (phase !== "idle") return;
    setAgents((prev) => prev.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a)));
  };

  const addMessage = useCallback((msg: Omit<Message, "id" | "time">) => {
    const time = new Date().toLocaleTimeString("en-US", { hour12: false, hour: "2-digit", minute: "2-digit", second: "2-digit" });
    setMessages((prev) => [...prev, { ...msg, id: Date.now() + Math.random(), time }]);
  }, []);

  const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));

  const runSimulation = useCallback(async () => {
    if (runningRef.current) return;
    runningRef.current = true;
    setMessages([]);
    setActiveAgents(new Set());
    setCompletedAgents(new Set());

    const enabledAgents = agents.filter((a) => a.enabled);
    const script = simulationScript.filter((s) => {
      const agent = agents.find((a) => a.name === s.from || a.name === s.to);
      if (agent && !agent.enabled) return false;
      return true;
    });

    // Phase: receiving
    setPhase("receiving");
    await sleep(script[0]?.delay || 500);
    addMessage({ from: script[0].from, to: script[0].to, content: script[0].content, color: script[0].color });

    // Phase: thinking
    setPhase("thinking");
    await sleep(script[1]?.delay || 1200);
    addMessage({ from: script[1].from, to: script[1].to, content: script[1].content, color: script[1].color });

    // Phase: delegating
    setPhase("delegating");
    for (const s of script.slice(2, 2 + enabledAgents.length)) {
      await sleep(s.delay);
      const agentMatch = agents.find((a) => a.name === s.to);
      if (agentMatch) setActiveAgents((prev) => new Set([...prev, agentMatch.id]));
      addMessage({ from: s.from, to: s.to, content: s.content, color: s.color });
    }

    // Phase: working
    setPhase("working");
    const resultMessages = script.filter((s) => enabledAgents.some((a) => a.name === s.from));
    for (const s of resultMessages) {
      await sleep(s.delay);
      const agentMatch = agents.find((a) => a.name === s.from);
      if (agentMatch) {
        setActiveAgents((prev) => { const n = new Set(prev); n.delete(agentMatch.id); return n; });
        setCompletedAgents((prev) => new Set([...prev, agentMatch.id]));
      }
      addMessage({ from: s.from, to: s.to, content: s.content, color: s.color });
    }

    // Phase: synthesizing
    setPhase("synthesizing");
    const finalMsg = script[script.length - 1];
    await sleep(finalMsg.delay);
    addMessage({ from: finalMsg.from, to: finalMsg.to, content: finalMsg.content, color: finalMsg.color });

    setPhase("complete");
    runningRef.current = false;
  }, [agents, addMessage]);

  const reset = () => {
    runningRef.current = false;
    setPhase("idle");
    setMessages([]);
    setActiveAgents(new Set());
    setCompletedAgents(new Set());
  };

  const enabledAgents = agents.filter((a) => a.enabled);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Hero */}
      <div className="text-center mb-10">
        <h2 className="text-4xl font-bold text-white mb-3">Agent Playground</h2>
        <p className="text-slate-400 max-w-xl mx-auto">
          Configure sub-agents, run a simulation, and watch the manager delegate tasks in real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* LEFT: Config Panel */}
        <div className="lg:col-span-3 space-y-4">
          <div className="glass p-5">
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4">Manager Agent</h3>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-violet-600 flex items-center justify-center">
                <Bot className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-white font-medium">Code Review Manager</p>
                <p className="text-xs text-slate-500">model: opus</p>
              </div>
            </div>
            <p className="text-xs text-slate-500 mb-1">System Prompt:</p>
            <p className="text-xs text-slate-400 bg-black/20 rounded-lg p-2 font-mono">
              You are a senior code review coordinator. Delegate to specialists.
            </p>
          </div>

          <div className="glass p-5">
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4">Sub-Agents</h3>
            <div className="space-y-3">
              {agents.map((agent) => {
                const Icon = agent.icon;
                return (
                  <button
                    key={agent.id}
                    onClick={() => toggleAgent(agent.id)}
                    disabled={phase !== "idle"}
                    className={`w-full text-left p-3 rounded-xl border transition-all ${
                      agent.enabled
                        ? "border-white/10 bg-white/[0.03] hover:bg-white/[0.06]"
                        : "border-white/5 bg-white/[0.01] opacity-40"
                    } ${phase !== "idle" ? "cursor-default" : "cursor-pointer"}`}
                  >
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: agent.color + "20" }}>
                        <Icon className="w-3.5 h-3.5" style={{ color: agent.color }} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">{agent.name}</p>
                        <p className="text-[10px] text-slate-500">{agent.model} &middot; {agent.tools.join(", ")}</p>
                      </div>
                      <div className={`w-3 h-3 rounded-full ${agent.enabled ? "bg-green-500" : "bg-slate-600"}`} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={runSimulation}
              disabled={phase !== "idle" || enabledAgents.length === 0}
              className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 text-white font-medium text-sm hover:from-purple-500 hover:to-blue-500 transition-all disabled:opacity-40 disabled:cursor-not-allowed"
            >
              <Play className="w-4 h-4" /> Run
            </button>
            <button
              onClick={reset}
              className="px-4 py-2.5 rounded-xl border border-white/10 text-slate-300 text-sm hover:bg-white/5 transition-all"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* CENTER: Delegation Flow */}
        <div className="lg:col-span-5">
          <div className="glass p-6 h-full flex flex-col">
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-6">Delegation Flow</h3>

            <div className="flex-1 flex flex-col items-center justify-center gap-6 min-h-[400px]">
              {/* Manager Node */}
              <motion.div
                animate={{
                  scale: phase === "thinking" || phase === "synthesizing" ? [1, 1.05, 1] : 1,
                  boxShadow: phase === "thinking" || phase === "synthesizing"
                    ? "0 0 30px rgba(139,92,246,0.3)"
                    : "0 0 0 rgba(0,0,0,0)",
                }}
                transition={{ duration: 1, repeat: phase === "thinking" || phase === "synthesizing" ? Infinity : 0 }}
                className="w-24 h-24 rounded-2xl bg-gradient-to-br from-purple-500 to-violet-600 flex flex-col items-center justify-center shadow-lg"
              >
                <Bot className="w-8 h-8 text-white mb-1" />
                <span className="text-[10px] text-white/80 font-medium">Manager</span>
              </motion.div>

              {/* Arrows */}
              <div className="flex items-center gap-2 text-slate-500">
                <AnimatePresence>
                  {(phase === "delegating" || phase === "working") && (
                    <motion.div
                      initial={{ opacity: 0, scaleY: 0 }}
                      animate={{ opacity: 1, scaleY: 1 }}
                      exit={{ opacity: 0 }}
                      className="flex flex-col items-center"
                    >
                      <ChevronRight className="w-4 h-4 rotate-90 text-purple-400" />
                      <div className="w-px h-8 bg-gradient-to-b from-purple-500/50 to-transparent" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Sub-Agent Nodes */}
              <div className="flex gap-4 flex-wrap justify-center">
                {enabledAgents.map((agent) => {
                  const Icon = agent.icon;
                  const isActive = activeAgents.has(agent.id);
                  const isDone = completedAgents.has(agent.id);

                  return (
                    <motion.div
                      key={agent.id}
                      initial={{ opacity: 0.3, scale: 0.9 }}
                      animate={{
                        opacity: phase === "idle" ? 0.5 : 1,
                        scale: isActive ? 1.05 : 1,
                        boxShadow: isActive ? `0 0 20px ${agent.color}40` : "0 0 0 transparent",
                      }}
                      className="relative flex flex-col items-center"
                    >
                      <div
                        className="w-16 h-16 rounded-xl flex flex-col items-center justify-center"
                        style={{ backgroundColor: agent.color + "20", border: `1px solid ${agent.color}30` }}
                      >
                        <Icon className="w-5 h-5 mb-0.5" style={{ color: agent.color }} />
                        <span className="text-[8px] text-slate-300 font-medium text-center leading-tight px-1">
                          {agent.name.split(" ")[0]}
                        </span>
                      </div>
                      {isActive && (
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="absolute -top-1 -right-1 w-4 h-4 border-2 border-t-transparent rounded-full"
                          style={{ borderColor: agent.color, borderTopColor: "transparent" }}
                        />
                      )}
                      {isDone && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-green-500 flex items-center justify-center text-[8px] text-white font-bold"
                        >
                          ✓
                        </motion.div>
                      )}
                    </motion.div>
                  );
                })}
              </div>

              {/* Phase indicator */}
              <div className="mt-4 text-center">
                <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-medium ${
                  phase === "idle" ? "bg-slate-800 text-slate-400" :
                  phase === "complete" ? "bg-green-500/10 text-green-400 border border-green-500/20" :
                  "bg-purple-500/10 text-purple-400 border border-purple-500/20"
                }`}>
                  {phase === "idle" && "Ready to run"}
                  {phase === "receiving" && "Receiving task..."}
                  {phase === "thinking" && "Manager analyzing..."}
                  {phase === "delegating" && "Delegating to sub-agents..."}
                  {phase === "working" && "Sub-agents working..."}
                  {phase === "collecting" && "Collecting results..."}
                  {phase === "synthesizing" && "Synthesizing report..."}
                  {phase === "complete" && "Review complete!"}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* RIGHT: Message Trace */}
        <div className="lg:col-span-4">
          <div className="glass p-5 h-full flex flex-col max-h-[700px]">
            <h3 className="text-sm font-semibold text-slate-300 uppercase tracking-wider mb-4">Message Trace</h3>
            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
              <AnimatePresence>
                {messages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, x: 10 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="p-3 rounded-xl bg-black/20 border border-white/5"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] text-slate-500 font-mono">{msg.time}</span>
                      <span className="text-xs font-semibold" style={{ color: msg.color }}>{msg.from}</span>
                      <ChevronRight className="w-3 h-3 text-slate-600" />
                      <span className="text-xs text-slate-400">{msg.to}</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">{msg.content}</p>
                  </motion.div>
                ))}
              </AnimatePresence>
              <div ref={msgEndRef} />
              {messages.length === 0 && (
                <div className="flex items-center justify-center h-full text-slate-600 text-sm">
                  Run a simulation to see messages
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
