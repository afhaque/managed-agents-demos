"use client";

import { Check } from "lucide-react";

interface LessonTrackerProps {
  currentLesson: number;
  onSelect: (lesson: number) => void;
}

const lessons = [
  "Basic Agent",
  "Subagents",
  "Hooks & Safety",
  "Sessions",
];

export default function LessonTracker({ currentLesson, onSelect }: LessonTrackerProps) {
  return (
    <div className="flex items-center justify-center gap-0 my-8">
      {lessons.map((name, i) => {
        const num = i + 1;
        const isActive = num === currentLesson;
        const isComplete = num < currentLesson;

        return (
          <div key={num} className="flex items-center">
            <button
              onClick={() => onSelect(num)}
              className={`flex items-center gap-2 px-3 py-2 rounded-xl transition-all ${
                isActive
                  ? "bg-green-500/10 border border-green-500/30 text-green-400"
                  : isComplete
                  ? "bg-white/5 text-green-400 hover:bg-white/10"
                  : "bg-white/[0.02] text-slate-500 hover:bg-white/5 hover:text-slate-300"
              }`}
            >
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                isComplete
                  ? "bg-green-500 text-white"
                  : isActive
                  ? "bg-green-500/20 text-green-400 border border-green-500/50"
                  : "bg-slate-700 text-slate-400"
              }`}>
                {isComplete ? <Check className="w-3 h-3" /> : num}
              </div>
              <span className="text-xs font-medium hidden sm:block">{name}</span>
            </button>
            {i < lessons.length - 1 && (
              <div className={`w-6 h-px mx-1 ${isComplete ? "bg-green-500/50" : "bg-slate-700"}`} />
            )}
          </div>
        );
      })}
    </div>
  );
}
