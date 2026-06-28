"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Printer,
  Download,
  CheckCircle,
  XCircle,
  MinusCircle,
  QrCode,
  Building2,
  Trophy,
  Star,
  AlertTriangle,
  BookOpen,
} from "lucide-react";
import { currentResult, institution } from "@/data/dummyData";

const { student, exam, answers, score, subjects, aiInsights, scanMetadata } = currentResult;

export default function ReportPage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-slate-100">
      {/* No-print header */}
      <div className="no-print bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-800 transition-colors text-sm"
        >
          <ArrowLeft size={16} /> Back
        </button>
        <h1 className="font-bold text-slate-900">Printable Report</h1>
        <div className="flex gap-3">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white text-sm font-medium rounded-xl transition-all"
          >
            <Printer size={15} /> Print
          </button>
          <button
            onClick={() => window.print()}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-xl transition-all"
          >
            <Download size={15} /> Download PDF
          </button>
        </div>
      </div>

      {/* Report paper */}
      <div className="max-w-3xl mx-auto my-8 px-4">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white shadow-xl rounded-2xl overflow-hidden"
          id="print-report"
        >
          {/* Header stripe */}
          <div className="bg-gradient-to-r from-blue-700 to-blue-600 px-8 py-6 text-white">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                  <Building2 size={28} className="text-white" />
                </div>
                <div>
                  <h1 className="text-xl font-black tracking-tight">{institution.name}</h1>
                  <p className="text-blue-100 text-sm">{institution.city}, {institution.state} · {institution.board}</p>
                  <p className="text-blue-200 text-xs mt-0.5">{institution.website} · {institution.contact}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="bg-white/20 rounded-xl px-4 py-2 mb-1">
                  <p className="text-xs text-blue-100">Report ID</p>
                  <p className="text-white font-bold font-mono text-sm">RPT-{student.id}-{exam.id.split("-").pop()}</p>
                </div>
                <p className="text-blue-200 text-xs">Generated: {new Date(scanMetadata.scannedAt).toLocaleDateString()}</p>
              </div>
            </div>
          </div>

          {/* Title bar */}
          <div className="bg-slate-800 px-8 py-3 flex items-center justify-between">
            <p className="text-white font-semibold text-sm">OMR RESULT REPORT – PRACTICE EXAMINATION</p>
            <p className="text-slate-300 text-xs font-mono">{institution.machineId} · {institution.softwareVersion}</p>
          </div>

          <div className="px-8 py-6">

            {/* Student info */}
            <div className="grid grid-cols-2 gap-6 mb-6 pb-6 border-b border-slate-100">
              <div>
                <p className="text-xs text-slate-400 uppercase font-semibold tracking-wider mb-3">Student Information</p>
                <div className="space-y-2 text-sm">
                  <div className="flex gap-2">
                    <span className="text-slate-500 w-28 flex-shrink-0">Name:</span>
                    <span className="font-bold text-slate-900">{student.name}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-500 w-28 flex-shrink-0">Roll Number:</span>
                    <span className="font-medium text-slate-700 font-mono">{student.rollNumber}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-500 w-28 flex-shrink-0">Batch:</span>
                    <span className="font-medium text-slate-700">{student.batch}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-500 w-28 flex-shrink-0">Section:</span>
                    <span className="font-medium text-slate-700">{student.section}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-500 w-28 flex-shrink-0">Parent:</span>
                    <span className="font-medium text-slate-700">{student.parentName}</span>
                  </div>
                </div>
              </div>
              <div>
                <p className="text-xs text-slate-400 uppercase font-semibold tracking-wider mb-3">Examination Details</p>
                <div className="space-y-2 text-sm">
                  <div className="flex gap-2">
                    <span className="text-slate-500 w-28 flex-shrink-0">Exam:</span>
                    <span className="font-medium text-slate-700">{exam.name}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-500 w-28 flex-shrink-0">Date:</span>
                    <span className="font-medium text-slate-700">{exam.date}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-500 w-28 flex-shrink-0">Duration:</span>
                    <span className="font-medium text-slate-700">{exam.duration}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-500 w-28 flex-shrink-0">Marking:</span>
                    <span className="font-medium text-slate-700">+{exam.positiveMarking} / {exam.negativeMarking}</span>
                  </div>
                  <div className="flex gap-2">
                    <span className="text-slate-500 w-28 flex-shrink-0">Total Questions:</span>
                    <span className="font-medium text-slate-700">{exam.totalQuestions}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Score summary */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-5 mb-6 border border-blue-100">
              <div className="flex items-center gap-6">
                <div className="text-center">
                  <p className="text-5xl font-black text-blue-700">{score.obtained}</p>
                  <p className="text-slate-500 text-sm">/ {score.total}</p>
                  <p className="text-xs text-slate-400 mt-0.5">Total Marks</p>
                </div>
                <div className="flex-1 grid grid-cols-4 gap-3">
                  {[
                    { label: "Percentage", val: `${score.percentage}%`, color: "#3b82f6" },
                    { label: "Overall Rank", val: `#${score.rank}`, color: "#8b5cf6" },
                    { label: "Percentile", val: `${score.percentile}%`, color: "#10b981" },
                    { label: "Grade", val: score.grade, color: "#f59e0b" },
                  ].map((s) => (
                    <div key={s.label} className="text-center bg-white rounded-xl p-3 border border-slate-100">
                      <p className="text-xl font-black" style={{ color: s.color }}>{s.val}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{s.label}</p>
                    </div>
                  ))}
                </div>
                <div className={`px-5 py-4 rounded-2xl ${score.status === "Pass" ? "bg-emerald-500" : "bg-red-500"}`}>
                  <p className="text-white font-black text-2xl">{score.status}</p>
                  <p className="text-white/70 text-xs mt-0.5">Result</p>
                </div>
              </div>
            </div>

            {/* Answer summary */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              {[
                { icon: CheckCircle, label: "Correct", val: answers.correct, marks: `+${answers.correct * exam.positiveMarking}`, bg: "bg-emerald-50", text: "text-emerald-700", iconColor: "text-emerald-500" },
                { icon: XCircle, label: "Wrong", val: answers.wrong, marks: `${answers.wrong * exam.negativeMarking}`, bg: "bg-red-50", text: "text-red-700", iconColor: "text-red-500" },
                { icon: MinusCircle, label: "Skipped", val: answers.skipped, marks: "±0", bg: "bg-amber-50", text: "text-amber-700", iconColor: "text-amber-500" },
              ].map((a) => (
                <div key={a.label} className={`${a.bg} rounded-xl p-4 text-center`}>
                  <a.icon size={20} className={`${a.iconColor} mx-auto mb-2`} />
                  <p className={`text-3xl font-black ${a.text}`}>{a.val}</p>
                  <p className="text-slate-500 text-sm">{a.label}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{a.marks} marks</p>
                </div>
              ))}
            </div>

            {/* Subject breakdown */}
            <div className="mb-6">
              <p className="text-xs text-slate-400 uppercase font-semibold tracking-wider mb-3">Subject-wise Performance</p>
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-slate-50 rounded-lg">
                    <th className="text-left p-3 text-slate-500 font-medium rounded-l-xl">Subject</th>
                    <th className="text-center p-3 text-slate-500 font-medium">Correct</th>
                    <th className="text-center p-3 text-slate-500 font-medium">Wrong</th>
                    <th className="text-center p-3 text-slate-500 font-medium">Skipped</th>
                    <th className="text-center p-3 text-slate-500 font-medium">Marks</th>
                    <th className="text-center p-3 text-slate-500 font-medium">Accuracy</th>
                    <th className="text-center p-3 text-slate-500 font-medium rounded-r-xl">Rank</th>
                  </tr>
                </thead>
                <tbody>
                  {subjects.map((sub, i) => (
                    <tr key={sub.name} className={i % 2 === 1 ? "bg-slate-50/50" : ""}>
                      <td className="p-3 font-semibold text-slate-800 flex items-center gap-2">
                        <div className="w-3 h-3 rounded-full" style={{ backgroundColor: sub.color }} />
                        {sub.name}
                      </td>
                      <td className="p-3 text-center text-emerald-600 font-medium">{sub.correct}</td>
                      <td className="p-3 text-center text-red-600 font-medium">{sub.wrong}</td>
                      <td className="p-3 text-center text-amber-600 font-medium">{sub.skipped}</td>
                      <td className="p-3 text-center font-bold text-slate-900">{sub.marksObtained}/{sub.totalMarks}</td>
                      <td className="p-3 text-center text-slate-700">{sub.accuracy}%</td>
                      <td className="p-3 text-center text-slate-700">#{sub.rank}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* AI Recommendations */}
            <div className="bg-amber-50 border border-amber-100 rounded-2xl p-5 mb-6">
              <div className="flex items-center gap-2 mb-3">
                <BookOpen size={16} className="text-amber-700" />
                <p className="font-semibold text-amber-800 text-sm">AI Study Recommendations</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs font-semibold text-emerald-700 flex items-center gap-1 mb-2">
                    <Star size={11} /> Strengths
                  </p>
                  <ul className="space-y-1">
                    {aiInsights.strengths.slice(0, 3).map((s) => (
                      <li key={s} className="text-xs text-slate-600 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full flex-shrink-0" />
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-xs font-semibold text-amber-700 flex items-center gap-1 mb-2">
                    <AlertTriangle size={11} /> Focus Areas
                  </p>
                  <ul className="space-y-1">
                    {aiInsights.weakAreas.slice(0, 3).map((w) => (
                      <li key={w} className="text-xs text-slate-600 flex items-center gap-1.5">
                        <span className="w-1.5 h-1.5 bg-amber-500 rounded-full flex-shrink-0" />
                        {w}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-start justify-between pt-4 border-t border-slate-100">
              <div className="flex-1">
                <p className="text-xs text-slate-400">
                  Processing Time: {scanMetadata.processingTime}s · OCR Confidence: {scanMetadata.ocrConfidence}%
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Generated by Appmotiv OMR Scan AI {institution.softwareVersion} · AI Model: OMR-AI-v2.1
                </p>
                <p className="text-xs text-slate-300 mt-3 font-mono">
                  Verify at: appmotiv.com/verify/{student.rollNumber}
                </p>
              </div>
              <div className="w-20 h-20 bg-slate-100 rounded-xl flex items-center justify-center border border-slate-200">
                <div className="text-center">
                  <QrCode size={36} className="text-slate-400 mx-auto" />
                  <p className="text-xs text-slate-400 mt-1">Verify</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
