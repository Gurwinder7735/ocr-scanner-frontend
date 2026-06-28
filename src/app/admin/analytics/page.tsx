"use client";

import { motion } from "framer-motion";
import {
  BarChart3,
  TrendingUp,
  Target,
  Users,
  Zap,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Legend,
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  Cell,
} from "recharts";
import {
  batchComparison,
  performanceTrend,
  questionWiseAnalysis,
  subjectPerformance,
  scoreDistribution,
} from "@/data/dummyData";

const batchColors = ["#3b82f6", "#10b981", "#8b5cf6", "#f59e0b"];

const radarData = subjectPerformance.map((s) => ({
  subject: s.subject,
  avgScore: s.avg,
  passRate: s.pass,
}));

export default function AnalyticsPage() {
  return (
    <div className="p-6 max-w-7xl mx-auto">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Analytics</h1>
          <p className="text-slate-500 text-sm mt-0.5">Comprehensive performance insights across batches and subjects</p>
        </div>
        <div className="flex gap-2">
          {["Week", "Month", "Quarter", "Year"].map((p) => (
            <button
              key={p}
              className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${
                p === "Month" ? "bg-blue-600 text-white" : "bg-white border border-slate-200 text-slate-600 hover:bg-slate-50"
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </motion.div>

      {/* Key metrics */}
      <div className="grid grid-cols-4 gap-4 mb-8">
        {[
          { label: "Batch Avg Score", val: "231", sub: "JEE Advanced", icon: BarChart3, color: "#3b82f6", trend: "+12 pts" },
          { label: "Success Rate", val: "83.2%", sub: "This month", icon: Target, color: "#10b981", trend: "+3.1%" },
          { label: "Accuracy Avg", val: "74.8%", sub: "All subjects", icon: Zap, color: "#8b5cf6", trend: "+1.4%" },
          { label: "Students Tested", val: "284", sub: "This month", icon: Users, color: "#f59e0b", trend: "+28" },
        ].map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${m.color}15` }}>
                <m.icon size={17} style={{ color: m.color }} />
              </div>
              <span className="text-xs text-emerald-600 font-semibold flex items-center gap-0.5">
                <TrendingUp size={11} /> {m.trend}
              </span>
            </div>
            <p className="text-2xl font-bold text-slate-900">{m.val}</p>
            <p className="text-xs text-slate-400 mt-0.5">{m.sub}</p>
            <p className="text-sm text-slate-600 mt-0.5">{m.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-2 gap-6 mb-6">

        {/* Performance trend over months */}
        <motion.div
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
        >
          <h3 className="font-semibold text-slate-900 mb-1">Performance Trend</h3>
          <p className="text-xs text-slate-400 mb-4">Average score trend by batch (Jan–Jun)</p>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={performanceTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }} />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Line type="monotone" dataKey="jee" name="JEE" stroke="#3b82f6" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="neet" name="NEET" stroke="#10b981" strokeWidth={2.5} dot={false} />
              <Line type="monotone" dataKey="foundation" name="Foundation" stroke="#8b5cf6" strokeWidth={2.5} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Batch comparison */}
        <motion.div
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
        >
          <h3 className="font-semibold text-slate-900 mb-1">Batch Comparison</h3>
          <p className="text-xs text-slate-400 mb-4">Average score and pass rate by batch</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={batchComparison} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="batch" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }} />
              <Bar dataKey="avgScore" name="Avg Score" radius={[5, 5, 0, 0]}>
                {batchComparison.map((_, i) => <Cell key={i} fill={batchColors[i]} />)}
              </Bar>
              <Bar dataKey="passRate" name="Pass %" fill="#e2e8f0" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-3 gap-6 mb-6">

        {/* Radar: subject accuracy */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
        >
          <h3 className="font-semibold text-slate-900 mb-1">Subject Accuracy Radar</h3>
          <p className="text-xs text-slate-400 mb-2">Average vs pass rate</p>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 11, fill: "#64748b" }} />
              <Radar name="Avg Score" dataKey="avgScore" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.2} strokeWidth={2} />
              <Radar name="Pass Rate" dataKey="passRate" stroke="#10b981" fill="#10b981" fillOpacity={0.15} strokeWidth={2} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </RadarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Question-wise analysis */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="col-span-2 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
        >
          <h3 className="font-semibold text-slate-900 mb-1">Question-wise Analysis</h3>
          <p className="text-xs text-slate-400 mb-4">Correct/Wrong/Skipped distribution per question group</p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={questionWiseAnalysis} barCategoryGap="20%" stackOffset="expand">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="q" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} tickFormatter={(v) => `${Math.round(v * 100)}%`} />
              <Tooltip
                  contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }}
                />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              <Bar dataKey="correct" name="Correct" stackId="a" fill="#10b981" radius={[0, 0, 0, 0]} />
              <Bar dataKey="wrong" name="Wrong" stackId="a" fill="#ef4444" />
              <Bar dataKey="skip" name="Skipped" stackId="a" fill="#e2e8f0" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Score distribution */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
      >
        <h3 className="font-semibold text-slate-900 mb-1">Score Distribution</h3>
        <p className="text-xs text-slate-400 mb-5">Student count across score bands</p>
        <div className="flex items-end gap-2 h-32">
          {scoreDistribution.map((band) => {
            const maxCount = Math.max(...scoreDistribution.map((b) => b.count));
            const heightPct = (band.count / maxCount) * 100;
            return (
              <div key={band.range} className="flex-1 flex flex-col items-center gap-1 group">
                <span className="text-xs text-slate-500 opacity-0 group-hover:opacity-100 transition-opacity font-semibold">{band.count}</span>
                <motion.div
                  className="w-full rounded-t-lg"
                  style={{ backgroundColor: band.color }}
                  initial={{ height: 0 }}
                  animate={{ height: `${heightPct}%` }}
                  transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
                />
                <span className="text-xs text-slate-500 text-center leading-tight">{band.range}</span>
              </div>
            );
          })}
        </div>
      </motion.div>
    </div>
  );
}
