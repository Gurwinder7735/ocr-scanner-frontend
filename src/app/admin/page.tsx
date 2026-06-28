"use client";

import { motion } from "framer-motion";
import {
  Users,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Clock,
  ScanLine,
  AlertCircle,
  Trophy,
  Activity,
  CheckCircle,
  Circle,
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
  Cell,
  PieChart,
  Pie,
  Legend,
} from "recharts";
import {
  adminStats,
  dailyTestsData,
  scoreDistribution,
  subjectPerformance,
  topPerformers,
  weakTopics,
  institution,
} from "@/data/dummyData";

function StatCard({
  label,
  value,
  sub,
  icon: Icon,
  color,
  trend,
  trendVal,
}: {
  label: string;
  value: string | number;
  sub?: string;
  icon: React.ElementType;
  color: string;
  trend?: "up" | "down" | "neutral";
  trendVal?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between mb-4">
        <div
          className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: `${color}15` }}
        >
          <Icon size={18} style={{ color }} />
        </div>
        {trend && trendVal && (
          <span
            className={`text-xs font-semibold flex items-center gap-0.5 ${
              trend === "up" ? "text-emerald-600" : trend === "down" ? "text-red-500" : "text-slate-400"
            }`}
          >
            {trend === "up" ? <TrendingUp size={12} /> : trend === "down" ? <TrendingDown size={12} /> : null}
            {trendVal}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-slate-900 mb-0.5">{value}</p>
      {sub && <p className="text-xs text-slate-500">{sub}</p>}
      <p className="text-sm text-slate-500 mt-1">{label}</p>
    </motion.div>
  );
}

export default function AdminDashboard() {
  const now = new Date();

  return (
    <div className="p-6 max-w-7xl mx-auto">

      {/* Page header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Admin Dashboard</h1>
          <p className="text-slate-500 text-sm mt-0.5">
            {now.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
            &nbsp;·&nbsp; {institution.name}
          </p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-50 border border-emerald-100 rounded-xl px-4 py-2">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-sm font-medium text-emerald-700">All Systems Operational</span>
        </div>
      </motion.div>

      {/* Stats grid */}
      <div className="grid grid-cols-6 gap-4 mb-8">
        <StatCard label="Students Today" value={adminStats.studentsToday} sub="scans processed" icon={Users} color="#3b82f6" trend="up" trendVal="+12%" />
        <StatCard label="Average Score" value={adminStats.averageScore} sub="out of 300" icon={BarChart3} color="#8b5cf6" trend="up" trendVal="+8 pts" />
        <StatCard label="Highest Score" value={adminStats.highestScore} sub="Aditya Bhatt" icon={Trophy} color="#f59e0b" />
        <StatCard label="Lowest Score" value={adminStats.lowestScore} sub="out of 300" icon={TrendingDown} color="#ef4444" />
        <StatCard label="Avg Processing" value={`${adminStats.avgProcessingTime}s`} sub="per sheet" icon={Clock} color="#10b981" trend="down" trendVal="-0.3s" />
        <StatCard label="Pending Scans" value={adminStats.pendingScans} sub="in queue" icon={AlertCircle} color="#f97316" />
      </div>

      {/* Charts row 1 */}
      <div className="grid grid-cols-3 gap-6 mb-6">

        {/* Daily tests */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="col-span-2 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
        >
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-semibold text-slate-900">Daily Tests This Week</h3>
              <p className="text-xs text-slate-400 mt-0.5">Tests conducted vs passed</p>
            </div>
            <div className="flex gap-3 text-xs">
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-blue-500" /> Tests</span>
              <span className="flex items-center gap-1.5"><span className="w-3 h-3 rounded bg-emerald-400" /> Passed</span>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={dailyTestsData} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="day" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }} />
              <Bar dataKey="tests" fill="#3b82f6" radius={[5, 5, 0, 0]} />
              <Bar dataKey="passed" fill="#10b981" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Score distribution */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
        >
          <h3 className="font-semibold text-slate-900 mb-1">Score Distribution</h3>
          <p className="text-xs text-slate-400 mb-4">Students by score range</p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={scoreDistribution} layout="vertical" barCategoryGap="20%">
              <XAxis type="number" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis dataKey="range" type="category" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} width={52} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }} />
              <Bar dataKey="count" radius={[0, 5, 5, 0]}>
                {scoreDistribution.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </motion.div>
      </div>

      {/* Charts row 2 */}
      <div className="grid grid-cols-3 gap-6 mb-6">

        {/* Subject performance */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="col-span-2 bg-white rounded-2xl p-5 border border-slate-100 shadow-sm"
        >
          <h3 className="font-semibold text-slate-900 mb-4">Subject Performance Overview</h3>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={subjectPerformance} barCategoryGap="30%">
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="subject" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} domain={[0, 100]} />
              <Tooltip contentStyle={{ borderRadius: 10, border: "1px solid #e2e8f0", fontSize: 12 }} />
              <Bar dataKey="avg" name="Avg %" fill="#3b82f6" radius={[5, 5, 0, 0]} />
              <Bar dataKey="pass" name="Pass %" fill="#10b981" radius={[5, 5, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </motion.div>

        {/* Pass rate donut */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm flex flex-col"
        >
          <h3 className="font-semibold text-slate-900 mb-2">Overall Pass Rate</h3>
          <div className="flex-1 flex items-center justify-center">
            <div className="relative w-36 h-36">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={[
                      { name: "Pass", value: adminStats.passRate },
                      { name: "Fail", value: 100 - adminStats.passRate },
                    ]}
                    cx="50%"
                    cy="50%"
                    innerRadius={42}
                    outerRadius={60}
                    startAngle={90}
                    endAngle={-270}
                    paddingAngle={2}
                  >
                    <Cell fill="#10b981" />
                    <Cell fill="#f1f5f9" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <p className="text-2xl font-black text-emerald-600">{adminStats.passRate}%</p>
                <p className="text-xs text-slate-400">Pass Rate</p>
              </div>
            </div>
          </div>
          <div className="flex justify-between text-sm mt-2 border-t border-slate-100 pt-3">
            <div className="text-center">
              <p className="font-bold text-slate-900">{Math.round(adminStats.totalStudents * adminStats.passRate / 100)}</p>
              <p className="text-xs text-slate-400">Passed</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-slate-900">{Math.round(adminStats.totalStudents * (100 - adminStats.passRate) / 100)}</p>
              <p className="text-xs text-slate-400">Failed</p>
            </div>
            <div className="text-center">
              <p className="font-bold text-slate-900">{adminStats.totalStudents}</p>
              <p className="text-xs text-slate-400">Total</p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Bottom tables */}
      <div className="grid grid-cols-2 gap-6">

        {/* Top performers */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.35 }}
          className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
        >
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900 flex items-center gap-2">
              <Trophy size={16} className="text-amber-500" /> Top Performers
            </h3>
            <span className="text-xs text-slate-400">Today&apos;s test</span>
          </div>
          <div className="divide-y divide-slate-50">
            {topPerformers.map((p) => (
              <div key={p.rank} className="flex items-center gap-3 px-5 py-3 hover:bg-slate-50 transition-colors">
                <div className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black ${
                  p.rank === 1 ? "bg-amber-400 text-white" :
                  p.rank === 2 ? "bg-slate-300 text-slate-700" :
                  p.rank === 3 ? "bg-orange-300 text-white" :
                  "bg-slate-100 text-slate-600"
                }`}>
                  {p.rank}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-semibold text-slate-800">{p.name}</p>
                  <p className="text-xs text-slate-400">{p.batch}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-slate-900">{p.score}</p>
                  <p className="text-xs text-slate-400">{p.percentile}%ile</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Weak topics */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
        >
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900 flex items-center gap-2">
              <AlertCircle size={16} className="text-red-500" /> Common Weak Topics
            </h3>
            <span className="text-xs text-slate-400">Batch average</span>
          </div>
          <div className="p-5 space-y-3">
            {weakTopics.map((topic) => (
              <div key={topic.topic}>
                <div className="flex justify-between text-sm mb-1">
                  <div>
                    <span className="font-medium text-slate-800">{topic.topic}</span>
                    <span className="text-slate-400 text-xs ml-2">({topic.subject})</span>
                  </div>
                  <span className="text-red-600 font-semibold text-xs">{topic.failRate}% fail</span>
                </div>
                <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-red-400 to-red-500 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${topic.failRate}%` }}
                    transition={{ delay: 0.5, duration: 0.7, ease: "easeOut" }}
                  />
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* System status bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="mt-6 bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex items-center justify-between"
      >
        <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
          <Activity size={15} className="text-blue-600" />
          System Health
        </div>
        <div className="flex items-center gap-6 text-sm">
          {[
            { label: "Scanner", ok: true },
            { label: "Printer", ok: true },
            { label: "AI Engine", ok: true },
            { label: "Network", ok: true },
            { label: "Database", ok: true },
            { label: "Raspberry Pi", ok: true },
          ].map((s) => (
            <div key={s.label} className="flex items-center gap-1.5">
              {s.ok ? <CheckCircle size={13} className="text-emerald-500" /> : <Circle size={13} className="text-red-400" />}
              <span className="text-slate-600">{s.label}</span>
            </div>
          ))}
        </div>
        <div className="text-xs text-slate-400 font-mono">
          v{institution.softwareVersion?.replace("v", "")} · Uptime: 14d 6h 22m
        </div>
      </motion.div>
    </div>
  );
}
