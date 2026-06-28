"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Lightbulb,
  Star,
  AlertTriangle,
  BookOpen,
  Clock,
  Brain,
  TrendingUp,
  ChevronRight,
  Target,
  Printer,
  Sparkles,
} from "lucide-react";
import { currentResult } from "@/data/dummyData";

const { student, aiInsights } = currentResult;

const priorityColor: Record<string, string> = {
  High: "#ef4444",
  Medium: "#f59e0b",
  Low: "#10b981",
};

const subjectColor: Record<string, string> = {
  Physics: "#3b82f6",
  Chemistry: "#10b981",
  Mathematics: "#8b5cf6",
  Biology: "#f97316",
};

export default function InsightsPage() {
  const router = useRouter();
  const maxHours = Math.max(...Object.values(aiInsights.practiceHours));

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors text-sm"
        >
          <ArrowLeft size={16} /> Back
        </button>
        <h1 className="font-bold text-slate-900 text-lg flex items-center gap-2">
          <Lightbulb size={18} className="text-yellow-500" />
          AI Insights
        </h1>
        <button
          onClick={() => router.push("/results/report")}
          className="flex items-center gap-1.5 text-sm text-slate-600 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-all"
        >
          <Printer size={14} /> Print Report
        </button>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">

        {/* AI Summary hero */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-indigo-600 to-blue-700 rounded-2xl p-6 text-white mb-8 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-64 h-64 rounded-full bg-white/5 -translate-y-1/2 translate-x-1/2" />
          <div className="relative">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-white/20 rounded-xl flex items-center justify-center">
                <Brain size={16} className="text-white" />
              </div>
              <span className="text-blue-100 text-sm font-medium">AI Performance Summary · {student.name}</span>
            </div>
            <p className="text-white/90 text-base leading-relaxed mb-4 max-w-3xl">
              {aiInsights.overallSummary}
            </p>
            <div className="flex items-center gap-6">
              <div className="bg-white/15 rounded-xl px-4 py-2 text-center">
                <p className="text-2xl font-black text-white">{aiInsights.confidenceScore}%</p>
                <p className="text-blue-100 text-xs">AI Confidence Score</p>
              </div>
              <div className="bg-white/15 rounded-xl px-4 py-2 text-center">
                <p className="text-2xl font-black text-white">{aiInsights.predictedScore.likely}</p>
                <p className="text-blue-100 text-xs">Predicted Next Score</p>
              </div>
              <div className="bg-white/15 rounded-xl px-4 py-2 text-center">
                <p className="text-2xl font-black text-white">{aiInsights.nextTestDate}</p>
                <p className="text-blue-100 text-xs">Next Test Date</p>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-2 gap-6 mb-6">

          {/* Strengths */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-emerald-50 rounded-xl flex items-center justify-center">
                <Star size={16} className="text-emerald-600" />
              </div>
              <h3 className="font-semibold text-slate-900">Your Strengths</h3>
            </div>
            <div className="space-y-2.5">
              {aiInsights.strengths.map((s, i) => (
                <motion.div
                  key={s}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.07 }}
                  className="flex items-center gap-3 p-3 bg-emerald-50/70 rounded-xl"
                >
                  <div className="w-5 h-5 bg-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-white text-xs font-bold">{i + 1}</span>
                  </div>
                  <p className="text-sm text-slate-700 font-medium">{s}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Weak areas */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-amber-50 rounded-xl flex items-center justify-center">
                <AlertTriangle size={16} className="text-amber-600" />
              </div>
              <h3 className="font-semibold text-slate-900">Weak Areas to Focus</h3>
            </div>
            <div className="space-y-2.5">
              {aiInsights.weakAreas.map((w, i) => (
                <motion.div
                  key={w}
                  initial={{ opacity: 0, x: 8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + i * 0.07 }}
                  className="flex items-center gap-3 p-3 bg-amber-50/70 rounded-xl"
                >
                  <div className="w-5 h-5 bg-amber-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <AlertTriangle size={10} className="text-white" />
                  </div>
                  <p className="text-sm text-slate-700 font-medium">{w}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Recommended chapters */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm mb-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 bg-blue-50 rounded-xl flex items-center justify-center">
              <BookOpen size={16} className="text-blue-600" />
            </div>
            <h3 className="font-semibold text-slate-900">Recommended Chapters</h3>
          </div>
          <div className="grid grid-cols-5 gap-3">
            {aiInsights.recommendedChapters.map((ch, i) => (
              <motion.div
                key={ch.chapter}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.35 + i * 0.07 }}
                className="rounded-xl border border-slate-100 p-3 hover:border-blue-200 hover:bg-blue-50/30 transition-all"
              >
                <div className="flex items-center justify-between mb-2">
                  <span
                    className="text-xs font-semibold px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: `${priorityColor[ch.priority]}15`,
                      color: priorityColor[ch.priority],
                    }}
                  >
                    {ch.priority}
                  </span>
                  <span
                    className="text-xs font-medium px-2 py-0.5 rounded-full"
                    style={{
                      backgroundColor: `${subjectColor[ch.subject] || "#64748b"}15`,
                      color: subjectColor[ch.subject] || "#64748b",
                    }}
                  >
                    {ch.subject}
                  </span>
                </div>
                <p className="text-sm font-semibold text-slate-800 mb-1 leading-tight">{ch.chapter}</p>
                <div className="flex items-center gap-1 text-xs text-slate-500">
                  <Clock size={10} />
                  <span>{ch.hours}h suggested</span>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Practice hours + predicted score */}
        <div className="grid grid-cols-2 gap-6">

          {/* Practice hours */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-purple-50 rounded-xl flex items-center justify-center">
                <Clock size={16} className="text-purple-600" />
              </div>
              <h3 className="font-semibold text-slate-900">Suggested Practice Hours</h3>
            </div>
            <div className="space-y-4">
              {Object.entries(aiInsights.practiceHours).map(([subj, hours]) => (
                <div key={subj}>
                  <div className="flex justify-between text-sm mb-1.5">
                    <span className="font-medium text-slate-700">{subj}</span>
                    <span className="text-slate-500">{hours}h/week</span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{ backgroundColor: subjectColor[subj] || "#64748b" }}
                      initial={{ width: 0 }}
                      animate={{ width: `${(hours / maxHours) * 100}%` }}
                      transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Predicted score */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-blue-50 rounded-xl flex items-center justify-center">
                <Target size={16} className="text-blue-600" />
              </div>
              <h3 className="font-semibold text-slate-900">Score Prediction</h3>
              <span className="badge badge-blue text-xs ml-auto">Next Test</span>
            </div>

            <div className="flex items-end justify-between gap-4 mb-6">
              {[
                { label: "Minimum", val: aiInsights.predictedScore.min, color: "#ef4444" },
                { label: "Likely", val: aiInsights.predictedScore.likely, color: "#3b82f6" },
                { label: "Maximum", val: aiInsights.predictedScore.max, color: "#10b981" },
              ].map((item) => (
                <div key={item.label} className="flex-1 text-center">
                  <motion.div
                    className="rounded-xl py-3 mb-2"
                    style={{ backgroundColor: `${item.color}10` }}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                  >
                    <p className="text-2xl font-black" style={{ color: item.color }}>{item.val}</p>
                  </motion.div>
                  <p className="text-xs text-slate-500">{item.label}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-xl">
              <Sparkles size={14} className="text-blue-600" />
              <p className="text-sm text-blue-700">
                With consistent practice, a score of <span className="font-bold">{aiInsights.predictedScore.likely}</span> is achievable in the next test.
              </p>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-100 flex items-center gap-2">
              <TrendingUp size={14} className="text-emerald-500" />
              <p className="text-xs text-slate-500">AI Confidence: <span className="font-semibold text-slate-700">{aiInsights.confidenceScore}%</span></p>
            </div>
          </motion.div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-6 flex justify-center"
        >
          <button
            onClick={() => router.push("/results/report")}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all"
          >
            <Printer size={16} />
            Generate Printable Report
            <ChevronRight size={16} />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
