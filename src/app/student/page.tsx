"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  User,
  Trophy,
  TrendingUp,
  Star,
  Target,
  Calendar,
  ChevronRight,
  BarChart3,
  Zap,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from "recharts";
import { currentResult, studentTimeline, achievements } from "@/data/dummyData";

const { student, score } = currentResult;

const achievementIcons: Record<string, React.ElementType> = {
  trophy: Trophy,
  star: Star,
  zap: Zap,
  "trending-up": TrendingUp,
};

export default function StudentDashboard() {
  const router = useRouter();

  const rankData = studentTimeline.map((t) => ({ ...t, invRank: 300 - t.rank }));

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors text-sm"
        >
          <ArrowLeft size={16} /> Back
        </button>
        <h1 className="font-bold text-slate-900 text-lg">Student Dashboard</h1>
        <button
          onClick={() => router.push("/results")}
          className="flex items-center gap-1.5 text-sm text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-all"
        >
          Latest Result <ChevronRight size={14} />
        </button>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">

        {/* Student profile hero */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-blue-700 to-indigo-800 rounded-2xl p-6 text-white mb-8 relative overflow-hidden"
        >
          <div className="absolute bottom-0 right-8 w-48 h-48 bg-white/5 rounded-full translate-y-1/2" />
          <div className="relative flex items-center gap-6">
            <div className="w-20 h-20 bg-white/20 rounded-2xl flex items-center justify-center flex-shrink-0">
              <User size={36} className="text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-black mb-1">{student.name}</h2>
              <p className="text-blue-100 mb-3">{student.rollNumber} · {student.batch} · Section {student.section}</p>
              <div className="flex gap-6">
                <div>
                  <p className="text-blue-200 text-xs">Latest Score</p>
                  <p className="text-white font-bold text-xl">{score.obtained}/{score.total}</p>
                </div>
                <div>
                  <p className="text-blue-200 text-xs">Current Rank</p>
                  <p className="text-white font-bold text-xl">#{score.rank}</p>
                </div>
                <div>
                  <p className="text-blue-200 text-xs">Tests Taken</p>
                  <p className="text-white font-bold text-xl">{studentTimeline.length}</p>
                </div>
                <div>
                  <p className="text-blue-200 text-xs">Best Rank</p>
                  <p className="text-white font-bold text-xl">#{Math.min(...studentTimeline.map((t) => t.rank))}</p>
                </div>
              </div>
            </div>
            <div className="flex-shrink-0 text-right">
              <div className="bg-white/15 rounded-xl px-4 py-3 mb-2">
                <p className="text-3xl font-black text-yellow-300">{score.percentile}%</p>
                <p className="text-blue-100 text-xs">Percentile</p>
              </div>
              <span className="badge bg-emerald-400/20 text-emerald-200 text-xs">Active Student</span>
            </div>
          </div>
        </motion.div>

        {/* Quick stats */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[
            { label: "Avg Score", val: Math.round(studentTimeline.reduce((s, t) => s + t.score, 0) / studentTimeline.length), icon: BarChart3, color: "#3b82f6" },
            { label: "Best Score", val: Math.max(...studentTimeline.map((t) => t.score)), icon: Trophy, color: "#f59e0b" },
            { label: "Improvement", val: `+${studentTimeline[studentTimeline.length - 1].score - studentTimeline[0].score}`, icon: TrendingUp, color: "#10b981" },
            { label: "Best Rank", val: `#${Math.min(...studentTimeline.map((t) => t.rank))}`, icon: Target, color: "#8b5cf6" },
          ].map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
            >
              <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ backgroundColor: `${stat.color}15` }}>
                <stat.icon size={17} style={{ color: stat.color }} />
              </div>
              <p className="text-2xl font-bold text-slate-900">{stat.val}</p>
              <p className="text-xs text-slate-500 mt-0.5">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-3 gap-6 mb-6">

          {/* Score timeline */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="col-span-2 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
          >
            <h3 className="font-semibold text-slate-900 mb-1">Performance Timeline</h3>
            <p className="text-xs text-slate-400 mb-4">Score trend across all tests</p>
            <ResponsiveContainer width="100%" height={200}>
              <AreaChart data={studentTimeline}>
                <defs>
                  <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.15} />
                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="test" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} domain={[150, 270]} />
                <Tooltip
                  contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }}
                />
                <Area type="monotone" dataKey="score" stroke="#3b82f6" strokeWidth={2.5} fill="url(#scoreGrad)" dot={{ fill: "#3b82f6", strokeWidth: 2, r: 4 }} />
              </AreaChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Rank history */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
          >
            <h3 className="font-semibold text-slate-900 mb-4">Rank History</h3>
            <div className="space-y-2.5">
              {studentTimeline.map((t, i) => {
                const isLatest = i === studentTimeline.length - 1;
                return (
                  <div key={t.test} className={`flex items-center gap-3 p-2.5 rounded-xl ${isLatest ? "bg-blue-50 border border-blue-100" : "hover:bg-slate-50"} transition-colors`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${isLatest ? "bg-blue-600 text-white" : "bg-slate-100 text-slate-600"}`}>
                      {t.test.replace("PT-", "")}
                    </div>
                    <div className="flex-1">
                      <p className={`text-sm font-medium ${isLatest ? "text-blue-700" : "text-slate-700"}`}>{t.test}</p>
                      <p className="text-xs text-slate-400">{t.percentile}th %ile</p>
                    </div>
                    <div className="text-right">
                      <p className={`text-sm font-bold ${isLatest ? "text-blue-700" : "text-slate-700"}`}>#{t.rank}</p>
                      <p className="text-xs text-slate-400">{t.score}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>

        {/* Achievements */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm mb-6"
        >
          <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
            <Trophy size={16} className="text-amber-500" />
            Achievements
          </h3>
          <div className="grid grid-cols-4 gap-4">
            {achievements.map((ach, i) => {
              const Icon = achievementIcons[ach.icon] || Star;
              return (
                <motion.div
                  key={ach.title}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + i * 0.07 }}
                  className="text-center p-4 rounded-2xl border border-slate-100 hover:border-yellow-200 hover:bg-yellow-50/30 transition-all"
                >
                  <div
                    className="w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3"
                    style={{ backgroundColor: `${ach.color}15` }}
                  >
                    <Icon size={22} style={{ color: ach.color }} />
                  </div>
                  <p className="text-sm font-bold text-slate-800 mb-1">{ach.title}</p>
                  <p className="text-xs text-slate-500 leading-tight">{ach.description}</p>
                  <div className="flex items-center justify-center gap-1 mt-2">
                    <Calendar size={10} className="text-slate-400" />
                    <span className="text-xs text-slate-400">{ach.date}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Recent tests table */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45 }}
          className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
        >
          <div className="p-5 border-b border-slate-100">
            <h3 className="font-semibold text-slate-900">Previous Tests</h3>
          </div>
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="text-left p-4 text-slate-500 font-medium">Test</th>
                <th className="text-center p-4 text-slate-500 font-medium">Score</th>
                <th className="text-center p-4 text-slate-500 font-medium">Rank</th>
                <th className="text-center p-4 text-slate-500 font-medium">Percentile</th>
                <th className="text-center p-4 text-slate-500 font-medium">Trend</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {studentTimeline.map((t, i) => {
                const prev = studentTimeline[i - 1];
                const improved = prev ? t.score > prev.score : null;
                return (
                  <tr key={t.test} className="hover:bg-slate-50 transition-colors">
                    <td className="p-4 font-semibold text-slate-800">{t.test}</td>
                    <td className="p-4 text-center font-bold text-slate-900">{t.score}/300</td>
                    <td className="p-4 text-center text-slate-700">#{t.rank}</td>
                    <td className="p-4 text-center text-slate-700">{t.percentile}%</td>
                    <td className="p-4 text-center">
                      {improved === null ? (
                        <span className="text-slate-400 text-xs">—</span>
                      ) : improved ? (
                        <span className="text-emerald-600 text-xs flex items-center justify-center gap-1">
                          <TrendingUp size={12} /> +{t.score - (prev?.score ?? 0)}
                        </span>
                      ) : (
                        <span className="text-red-500 text-xs flex items-center justify-center gap-1">
                          <TrendingUp size={12} className="rotate-180" /> {t.score - (prev?.score ?? 0)}
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </motion.div>
      </div>
    </div>
  );
}
