"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import LessonTracker from "./LessonTracker";
import Lesson1 from "./lessons/Lesson1";
import Lesson2 from "./lessons/Lesson2";
import Lesson3 from "./lessons/Lesson3";
import Lesson4 from "./lessons/Lesson4";

const lessons: Record<number, React.ComponentType> = {
  1: Lesson1,
  2: Lesson2,
  3: Lesson3,
  4: Lesson4,
};

export default function CodeLabApp() {
  const [currentLesson, setCurrentLesson] = useState(1);
  const LessonComponent = lessons[currentLesson];

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Hero */}
      <div className="text-center mb-4">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-400 text-xs font-medium mb-4">
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
          Interactive Tutorial
        </div>
        <h2 className="text-4xl font-bold text-white mb-3">
          Build Your First{" "}
          <span className="bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">
            Managed Agent
          </span>
        </h2>
        <p className="text-slate-400 max-w-xl mx-auto">
          Four lessons taking you from a basic agent to a production-ready multi-agent system with safety hooks and session management.
        </p>
      </div>

      <LessonTracker currentLesson={currentLesson} onSelect={setCurrentLesson} />

      <AnimatePresence mode="wait">
        <div key={currentLesson}>
          <LessonComponent />
        </div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex justify-between mt-12 max-w-3xl mx-auto">
        <button
          onClick={() => setCurrentLesson((p) => Math.max(1, p - 1))}
          disabled={currentLesson === 1}
          className="px-5 py-2 rounded-xl border border-white/10 text-slate-300 text-sm hover:bg-white/5 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Previous
        </button>
        <button
          onClick={() => setCurrentLesson((p) => Math.min(4, p + 1))}
          disabled={currentLesson === 4}
          className="px-5 py-2 rounded-xl bg-gradient-to-r from-green-600 to-emerald-600 text-white text-sm font-medium hover:from-green-500 hover:to-emerald-500 transition-all disabled:opacity-30 disabled:cursor-not-allowed"
        >
          Next Lesson
        </button>
      </div>
    </div>
  );
}
