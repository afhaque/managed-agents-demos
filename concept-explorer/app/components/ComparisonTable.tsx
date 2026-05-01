"use client";

import { motion } from "framer-motion";
import { X, Check } from "lucide-react";

const rows = [
  {
    feature: "Architecture",
    traditional: "Monolithic — brain, tools, and state in one container",
    managed: "Decoupled — brain, hands, and session are independent",
  },
  {
    feature: "State Management",
    traditional: "In-memory, lost on crash",
    managed: "Append-only session log, externally persisted",
  },
  {
    feature: "Crash Recovery",
    traditional: "Full restart from scratch",
    managed: "Instant recovery via wake(sessionId)",
  },
  {
    feature: "Scalability",
    traditional: "One container per agent",
    managed: "Many stateless brains, shared hands, durable sessions",
  },
  {
    feature: "Security",
    traditional: "Credentials in runtime environment",
    managed: "Credentials in secure vault, accessed via proxy",
  },
  {
    feature: "Context Window",
    traditional: "Everything in one context",
    managed: "Session enables selective history slicing",
  },
  {
    feature: "Cost Model",
    traditional: "Always-on container",
    managed: "$0.08/hr session + token costs",
  },
];

export default function ComparisonTable() {
  return (
    <section className="py-16 px-4 bg-slate-900/50">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-white text-center mb-2">
          Traditional vs Managed Agents
        </h2>
        <p className="text-slate-400 text-center mb-12">
          How managed agents improve on traditional agent architectures
        </p>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr>
                <th className="text-left py-3 px-4 text-sm font-medium text-slate-500 w-1/4">
                  Feature
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-red-400/70 w-[37.5%]">
                  <div className="flex items-center gap-2">
                    <X className="w-4 h-4" />
                    Traditional Agent
                  </div>
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-green-400/70 w-[37.5%]">
                  <div className="flex items-center gap-2">
                    <Check className="w-4 h-4" />
                    Managed Agent
                  </div>
                </th>
              </tr>
            </thead>
            <tbody>
              {rows.map((row, i) => (
                <motion.tr
                  key={row.feature}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  className="group border-t border-white/5 hover:bg-white/[0.02] transition-colors"
                >
                  <td className="py-4 px-4 text-sm font-semibold text-white">
                    {row.feature}
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-400">
                    {row.traditional}
                  </td>
                  <td className="py-4 px-4 text-sm text-slate-300">
                    {row.managed}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
