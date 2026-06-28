"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ScanEye,
  GitCompare,
  Calculator,
  Trophy,
  BarChart3,
  Lightbulb,
  CheckCircle,
  Cpu,
} from "lucide-react";
import { institution, currentResult } from "@/data/dummyData";

const pipeline = [
  { id: 1, icon: ScanEye, label: "Detect Answers", sub: "Identifying marked bubbles", color: "#3b82f6", duration: 900 },
  { id: 2, icon: GitCompare, label: "Compare Answer Key", sub: "Cross-matching with master key", color: "#8b5cf6", duration: 800 },
  { id: 3, icon: Calculator, label: "Calculate Marks", sub: "Applying marking scheme ±4/-1", color: "#06b6d4", duration: 700 },
  { id: 4, icon: Trophy, label: "Generate Rank", sub: "Comparing with 284 students", color: "#f59e0b", duration: 600 },
  { id: 5, icon: BarChart3, label: "Analyze Subjects", sub: "Physics · Chemistry · Maths", color: "#10b981", duration: 700 },
  { id: 6, icon: Lightbulb, label: "AI Recommendation Engine", sub: "Generating personalized insights", color: "#f97316", duration: 1000 },
];

const totalDuration = pipeline.reduce((s, p) => s + p.duration, 0);

export default function ProcessingPage() {
  const router = useRouter();
  const [activeStep, setActiveStep] = useState(-1);
  const [done, setDone] = useState<number[]>([]);
  const [progress, setProgress] = useState(0);
  const [finished, setFinished] = useState(false);

  useEffect(() => {
    let idx = 0;
    let elapsed = 0;

    const next = () => {
      if (idx >= pipeline.length) {
        setProgress(100);
        setFinished(true);
        setTimeout(() => router.push("/results"), 1200);
        return;
      }
      setActiveStep(idx);
      const step = pipeline[idx];
      const pct = Math.round((elapsed / totalDuration) * 100);
      setProgress(pct);

      setTimeout(() => {
        setDone((prev) => [...prev, idx]);
        elapsed += step.duration;
        idx++;
        next();
      }, step.duration);
    };

    const t = setTimeout(next, 400);
    return () => clearTimeout(t);
  }, [router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 px-6">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute top-6 text-center"
      >
        <div className="flex items-center gap-2 text-slate-400 text-sm">
          <Cpu size={14} className="text-blue-400" />
          <span>{institution.shortName} AI Processing Engine · v{institution.softwareVersion?.replace("v", "")}</span>
        </div>
      </motion.div>

      <div className="max-w-2xl w-full">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-500/20 rounded-full px-4 py-1.5 mb-4">
            <motion.div
              className="w-2 h-2 rounded-full bg-blue-400"
              animate={{ opacity: [0.4, 1, 0.4] }}
              transition={{ duration: 1, repeat: Infinity }}
            />
            <span className="text-blue-300 text-sm font-medium">AI Analysis in Progress</span>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">Processing Your Results</h1>
          <p className="text-slate-400">Student: <span className="text-slate-200 font-medium">{currentResult.student.name}</span> &nbsp;·&nbsp; {currentResult.exam.name}</p>
        </motion.div>

        {/* Central AI visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="flex justify-center mb-10"
        >
          <div className="relative w-32 h-32">
            {/* Outer rings */}
            {[1, 2, 3].map((ring) => (
              <motion.div
                key={ring}
                className="absolute inset-0 rounded-full border border-blue-500/30"
                animate={{ scale: [1, 1 + ring * 0.15, 1], opacity: [0.6, 0.2, 0.6] }}
                transition={{ duration: 2, repeat: Infinity, delay: ring * 0.3 }}
              />
            ))}
            {/* Core */}
            <div className="absolute inset-0 m-6 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-blue-500/40">
              <AnimatePresence mode="wait">
                {activeStep >= 0 && !finished && (
                  <motion.div
                    key={activeStep}
                    initial={{ opacity: 0, scale: 0.5, rotate: -20 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 1.5 }}
                    transition={{ duration: 0.3 }}
                  >
                    {(() => {
                      const Icon = pipeline[activeStep]?.icon;
                      return Icon ? <Icon size={28} className="text-white" /> : null;
                    })()}
                  </motion.div>
                )}
                {finished && (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                  >
                    <CheckCircle size={28} className="text-emerald-300" />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </motion.div>

        {/* Pipeline steps */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          {pipeline.map((step, i) => {
            const isDone = done.includes(i);
            const isActive = activeStep === i && !isDone;
            const isPending = !isDone && !isActive;
            const Icon = step.icon;

            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`relative rounded-2xl p-4 border transition-all duration-300 ${
                  isDone
                    ? "bg-emerald-500/10 border-emerald-500/30"
                    : isActive
                    ? "bg-white/5 border-blue-500/40 shadow-lg shadow-blue-500/10"
                    : "bg-slate-800/40 border-slate-700/50 opacity-50"
                }`}
              >
                {isActive && (
                  <motion.div
                    className="absolute inset-0 rounded-2xl"
                    style={{ background: `${step.color}10` }}
                    animate={{ opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 1, repeat: Infinity }}
                  />
                )}
                <div className="relative flex items-start gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${
                      isDone ? "bg-emerald-500" : isActive ? "bg-blue-500" : "bg-slate-700"
                    }`}
                  >
                    {isDone ? (
                      <CheckCircle size={16} className="text-white" />
                    ) : (
                      <Icon size={16} className={isPending ? "text-slate-400" : "text-white"} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold ${isDone ? "text-emerald-300" : isActive ? "text-white" : "text-slate-400"}`}>
                      {step.label}
                    </p>
                    <p className="text-xs text-slate-500 mt-0.5 truncate">{step.sub}</p>
                  </div>
                  {isActive && (
                    <div className="flex gap-1 mt-1">
                      {[0, 1, 2].map((d) => (
                        <motion.div
                          key={d}
                          className="w-1.5 h-1.5 rounded-full bg-blue-400"
                          animate={{ opacity: [0.2, 1, 0.2] }}
                          transition={{ duration: 0.7, repeat: Infinity, delay: d * 0.2 }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Progress bar */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
          <div className="flex justify-between text-xs text-slate-400 mb-2">
            <span>Processing...</span>
            <span>{progress}%</span>
          </div>
          <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full bg-gradient-to-r from-blue-600 via-indigo-500 to-blue-400"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            />
          </div>
        </motion.div>

        {/* Completion */}
        <AnimatePresence>
          {finished && (
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-6 text-center"
            >
              <p className="text-emerald-400 font-semibold text-lg">Analysis Complete! Redirecting...</p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
