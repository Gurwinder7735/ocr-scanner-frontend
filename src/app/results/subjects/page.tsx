"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  CheckCircle,
  XCircle,
  MinusCircle,
  TrendingUp,
  Target,
  Zap,
  ChevronRight,
} from "lucide-react";
import { RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Cell } from "recharts";
import { currentResult } from "@/data/dummyData";

const { subjects, exam } = currentResult;

const difficultyColor: Record<string, string> = {
  Low: "#10b981",
  Medium: "#f59e0b",
  High: "#f97316",
  "Very High": "#ef4444",
};

const performanceColor: Record<string, string> = {
  Excellent: "#10b981",
  Good: "#3b82f6",
  Average: "#f59e0b",
  Poor: "#ef4444",
};

export default function SubjectsPage() {
  const router = useRouter();

  const radarData = subjects.map((s) => ({
    subject: s.name,
    accuracy: s.accuracy,
    fullMark: 100,
  }));

  const barData = subjects.map((s) => ({
    name: s.name,
    obtained: s.marksObtained,
    total: s.totalMarks,
    color: s.color,
  }));

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors text-sm"
        >
          <ArrowLeft size={16} /> Back to Results
        </button>
        <h1 className="font-bold text-slate-900 text-lg">Subject Analysis</h1>
        <button
          onClick={() => router.push("/results/insights")}
          className="flex items-center gap-1.5 text-sm text-blue-600 hover:text-blue-700"
        >
          AI Insights <ChevronRight size={14} />
        </button>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">

        {/* Subject cards */}
        <div className="grid grid-cols-3 gap-5 mb-8">
          {subjects.map((sub, i) => {
            const pct = Math.round((sub.marksObtained / sub.totalMarks) * 100);
            return (
              <motion.div
                key={sub.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Header */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${sub.color}15` }}
                    >
                      <div className="w-4 h-4 rounded-full" style={{ backgroundColor: sub.color }} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{sub.name}</p>
                      <p className="text-xs text-slate-500">Rank #{sub.rank}</p>
                    </div>
                  </div>
                  <span
                    className="text-xs font-semibold px-2.5 py-1 rounded-full"
                    style={{
                      backgroundColor: `${performanceColor[sub.performance]}15`,
                      color: performanceColor[sub.performance],
                    }}
                  >
                    {sub.performance}
                  </span>
                </div>

                {/* Score */}
                <div className="text-center py-4 mb-4">
                  <p className="text-4xl font-black" style={{ color: sub.color }}>
                    {sub.marksObtained}
                  </p>
                  <p className="text-slate-500 text-sm">/ {sub.totalMarks} marks</p>
                  <div className="mt-3">
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: sub.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ delay: 0.4 + i * 0.1, duration: 0.8, ease: "easeOut" }}
                      />
                    </div>
                    <p className="text-xs text-slate-400 mt-1">{pct}% marks</p>
                  </div>
                </div>

                {/* Stats grid */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <div className="text-center p-2 bg-emerald-50 rounded-xl">
                    <CheckCircle size={14} className="text-emerald-500 mx-auto mb-1" />
                    <p className="text-lg font-bold text-emerald-600">{sub.correct}</p>
                    <p className="text-xs text-slate-400">Correct</p>
                  </div>
                  <div className="text-center p-2 bg-red-50 rounded-xl">
                    <XCircle size={14} className="text-red-500 mx-auto mb-1" />
                    <p className="text-lg font-bold text-red-600">{sub.wrong}</p>
                    <p className="text-xs text-slate-400">Wrong</p>
                  </div>
                  <div className="text-center p-2 bg-amber-50 rounded-xl">
                    <MinusCircle size={14} className="text-amber-500 mx-auto mb-1" />
                    <p className="text-lg font-bold text-amber-600">{sub.skipped}</p>
                    <p className="text-xs text-slate-400">Skipped</p>
                  </div>
                </div>

                {/* Meta */}
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-500 flex items-center gap-1"><Target size={12} /> Accuracy</span>
                    <span className="font-semibold text-slate-800">{sub.accuracy}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 flex items-center gap-1"><Zap size={12} /> Difficulty</span>
                    <span className="font-semibold" style={{ color: difficultyColor[sub.difficulty] }}>{sub.difficulty}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 flex items-center gap-1"><TrendingUp size={12} /> Percentile</span>
                    <span className="font-semibold text-slate-800">{sub.percentile}th</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Charts row */}
        <div className="grid grid-cols-2 gap-6">

          {/* Radar chart */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
          >
            <h3 className="font-semibold text-slate-900 mb-4">Accuracy Radar</h3>
            <ResponsiveContainer width="100%" height={220}>
              <RadarChart data={radarData}>
                <PolarGrid stroke="#e2e8f0" />
                <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12, fill: "#64748b" }} />
                <Radar
                  name="Accuracy"
                  dataKey="accuracy"
                  stroke="#3b82f6"
                  fill="#3b82f6"
                  fillOpacity={0.2}
                  strokeWidth={2}
                />
              </RadarChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Marks bar chart */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
          >
            <h3 className="font-semibold text-slate-900 mb-4">Marks Comparison</h3>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={barData} barCategoryGap="35%">
                <XAxis dataKey="name" tick={{ fontSize: 12, fill: "#64748b" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} domain={[0, exam.totalMarks / subjects.length]} />
                <Tooltip
                  contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }}
                />
                <Bar dataKey="total" fill="#e2e8f0" radius={[6, 6, 0, 0]} />
                <Bar dataKey="obtained" radius={[6, 6, 0, 0]}>
                  {barData.map((entry, index) => (
                    <Cell key={index} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* Next action */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 flex justify-center"
        >
          <button
            onClick={() => router.push("/results/insights")}
            className="flex items-center gap-2 px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl transition-all"
          >
            View AI Insights <ChevronRight size={16} />
          </button>
        </motion.div>
      </div>
    </div>
  );
}
