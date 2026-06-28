"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  Trophy,
  CheckCircle,
  XCircle,
  MinusCircle,
  Printer,
  Download,
  BarChart3,
  Lightbulb,
  User,
  Clock,
  ChevronRight,
  ArrowLeft,
  LayoutDashboard,
  TrendingUp,
} from "lucide-react";
import { currentResult } from "@/data/dummyData";

const { student, exam, answers, score, subjects, scanMetadata } = currentResult;

function StatCard({ label, value, sub, color, icon: Icon }: { label: string; value: string | number; sub?: string; color: string; icon: React.ElementType }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="flex items-start justify-between mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${color}15` }}>
          <Icon size={18} style={{ color }} />
        </div>
      </div>
      <p className="text-2xl font-bold text-slate-900">{value}</p>
      {sub && <p className="text-sm text-slate-500 mt-0.5">{sub}</p>}
      <p className="text-xs text-slate-400 mt-1">{label}</p>
    </motion.div>
  );
}

export default function ResultsPage() {
  const router = useRouter();
  const isPass = score.status === "Pass";

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Top nav */}
      <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <button
          onClick={() => router.push("/")}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors text-sm"
        >
          <ArrowLeft size={16} />
          New Scan
        </button>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
            <Trophy size={14} className="text-white" />
          </div>
          <span className="font-semibold text-slate-900">Instant Results</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => router.push("/results/report")}
            className="flex items-center gap-1.5 text-sm text-slate-600 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 px-3 py-1.5 rounded-lg transition-all"
          >
            <Printer size={14} /> Print
          </button>
          <button
            onClick={() => router.push("/results/report")}
            className="flex items-center gap-1.5 text-sm text-white bg-blue-600 hover:bg-blue-700 px-3 py-1.5 rounded-lg transition-all"
          >
            <Download size={14} /> Download PDF
          </button>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-6 py-8">

        {/* Student info + score hero */}
        <div className="grid grid-cols-3 gap-6 mb-8">

          {/* Student card */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            className="col-span-2 bg-white rounded-2xl p-6 border border-slate-100 shadow-sm"
          >
            <div className="flex items-start gap-5">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-700 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                <User size={28} className="text-white" />
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <h2 className="text-xl font-bold text-slate-900">{student.name}</h2>
                  <span className={`badge ${isPass ? "badge-success" : "badge-danger"} text-xs font-bold`}>
                    {score.status}
                  </span>
                </div>
                <p className="text-slate-500 text-sm mb-3">Roll No: <span className="font-medium text-slate-700">{student.rollNumber}</span></p>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <p className="text-xs text-slate-400">Batch</p>
                    <p className="text-sm font-medium text-slate-700">{student.batch}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Section</p>
                    <p className="text-sm font-medium text-slate-700">{student.section}</p>
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">Exam Date</p>
                    <p className="text-sm font-medium text-slate-700">{exam.date}</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-slate-100">
              <p className="text-sm font-semibold text-slate-700 mb-1">{exam.name}</p>
              <div className="flex gap-4 text-xs text-slate-500">
                <span>Duration: {exam.duration}</span>
                <span>·</span>
                <span>Questions: {exam.totalQuestions}</span>
                <span>·</span>
                <span>Marking: +{exam.positiveMarking} / {exam.negativeMarking}</span>
              </div>
            </div>
          </motion.div>

          {/* Score hero */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.1 }}
            className={`rounded-2xl p-6 flex flex-col items-center justify-center text-center shadow-lg ${
              isPass
                ? "bg-gradient-to-br from-blue-600 to-blue-700"
                : "bg-gradient-to-br from-rose-600 to-rose-700"
            }`}
          >
            <Trophy size={28} className="text-white/70 mb-2" />
            <p className="text-6xl font-black text-white mb-1">{score.obtained}</p>
            <p className="text-blue-100 text-sm mb-3">/ {score.total} Marks</p>
            <div className="bg-white/20 rounded-xl px-4 py-2 mb-3">
              <p className="text-white font-bold text-lg">{score.percentage}%</p>
              <p className="text-blue-100 text-xs">Percentage</p>
            </div>
            <div className="flex items-center gap-1">
              <TrendingUp size={14} className="text-yellow-300" />
              <p className="text-yellow-200 text-sm font-semibold">Rank #{score.rank} of {score.totalStudents}</p>
            </div>
          </motion.div>
        </div>

        {/* Marks breakdown */}
        <div className="grid grid-cols-4 gap-4 mb-8">
          <StatCard label="Correct Answers" value={answers.correct} sub={`+${answers.correct * exam.positiveMarking} marks`} color="#10b981" icon={CheckCircle} />
          <StatCard label="Wrong Answers" value={answers.wrong} sub={`${answers.wrong * exam.negativeMarking} marks`} color="#ef4444" icon={XCircle} />
          <StatCard label="Skipped" value={answers.skipped} sub="No penalty" color="#f59e0b" icon={MinusCircle} />
          <StatCard label="Percentile" value={`${score.percentile}%`} sub={`Grade: ${score.grade}`} color="#8b5cf6" icon={Trophy} />
        </div>

        {/* Subject-wise quick view */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-2xl border border-slate-100 shadow-sm mb-8 overflow-hidden"
        >
          <div className="p-5 border-b border-slate-100 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900 flex items-center gap-2">
              <BarChart3 size={18} className="text-blue-600" />
              Subject-wise Breakdown
            </h3>
            <button
              onClick={() => router.push("/results/subjects")}
              className="text-sm text-blue-600 hover:text-blue-700 flex items-center gap-1"
            >
              Full Analysis <ChevronRight size={14} />
            </button>
          </div>
          <div className="divide-y divide-slate-50">
            {subjects.map((sub) => {
              const pct = Math.round((sub.marksObtained / sub.totalMarks) * 100);
              return (
                <div key={sub.name} className="px-5 py-4 flex items-center gap-4">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${sub.color}15` }}
                  >
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: sub.color }} />
                  </div>
                  <div className="w-24 flex-shrink-0">
                    <p className="text-sm font-semibold text-slate-800">{sub.name}</p>
                    <p className="text-xs text-slate-400">{sub.correct}/{sub.questions} correct</p>
                  </div>
                  <div className="flex-1">
                    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                      <motion.div
                        className="h-full rounded-full"
                        style={{ backgroundColor: sub.color }}
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                      />
                    </div>
                  </div>
                  <div className="w-28 text-right flex-shrink-0">
                    <p className="text-sm font-bold text-slate-900">{sub.marksObtained}/{sub.totalMarks}</p>
                    <p className="text-xs text-slate-500">{pct}% · Rank #{sub.rank}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid grid-cols-4 gap-4"
        >
          {[
            { icon: BarChart3, label: "Subject Analysis", sub: "Detailed breakdown", path: "/results/subjects", color: "#3b82f6" },
            { icon: Lightbulb, label: "AI Insights", sub: "Personalized tips", path: "/results/insights", color: "#8b5cf6" },
            { icon: Printer, label: "Print Report", sub: "A4 / Thermal", path: "/results/report", color: "#10b981" },
            { icon: LayoutDashboard, label: "My Dashboard", sub: "Performance history", path: "/student", color: "#f59e0b" },
          ].map((action) => (
            <motion.button
              key={action.label}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => router.push(action.path)}
              className="bg-white rounded-2xl p-5 border border-slate-100 shadow-sm hover:shadow-md transition-all text-left"
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                style={{ backgroundColor: `${action.color}15` }}
              >
                <action.icon size={18} style={{ color: action.color }} />
              </div>
              <p className="text-sm font-semibold text-slate-800">{action.label}</p>
              <p className="text-xs text-slate-500 mt-0.5">{action.sub}</p>
            </motion.button>
          ))}
        </motion.div>

        {/* Scan metadata */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 flex items-center justify-center gap-6 text-xs text-slate-400"
        >
          <div className="flex items-center gap-1">
            <Clock size={11} />
            <span>Scanned: {new Date(scanMetadata.scannedAt).toLocaleTimeString()}</span>
          </div>
          <span>·</span>
          <span>Processing: {scanMetadata.processingTime}s</span>
          <span>·</span>
          <span>OCR Confidence: {scanMetadata.ocrConfidence}%</span>
          <span>·</span>
          <span>Machine: {scanMetadata.machineName}</span>
        </motion.div>
      </div>
    </div>
  );
}
