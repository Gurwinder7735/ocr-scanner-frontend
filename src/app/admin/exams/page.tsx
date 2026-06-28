"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Plus,
  Upload,
  Calendar,
  Clock,
  Users,
  BarChart3,
  CheckCircle,
  Circle,
  Edit,
  Eye,
  Trash2,
  FileText,
  BookOpen,
  Layers,
} from "lucide-react";
import { examsList } from "@/data/dummyData";

const tabs = ["All Exams", "Scheduled", "Completed", "Draft"];

const statusConfig: Record<string, { color: string; bg: string; icon: React.ElementType }> = {
  Completed: { color: "#10b981", bg: "#dcfce7", icon: CheckCircle },
  Scheduled: { color: "#3b82f6", bg: "#dbeafe", icon: Clock },
  Draft: { color: "#94a3b8", bg: "#f1f5f9", icon: Circle },
};

const subjects = ["Physics", "Chemistry", "Mathematics", "Biology"];
const batches = ["JEE Advanced 2025", "JEE Mains 2025", "NEET 2025", "Foundation XI"];
const examTypes = ["JEE Main", "JEE Advanced", "NEET", "Unit Test", "Grand Test", "Mock Test"];

export default function ExamsPage() {
  const [activeTab, setActiveTab] = useState("All Exams");
  const [showCreate, setShowCreate] = useState(false);

  const filtered = examsList.filter((e) => {
    if (activeTab === "All Exams") return true;
    return e.status === activeTab;
  });

  return (
    <div className="p-6 max-w-7xl mx-auto">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-6"
      >
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Exam Management</h1>
          <p className="text-slate-500 text-sm mt-0.5">{examsList.length} exams total · {examsList.filter(e => e.status === "Scheduled").length} upcoming</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-xl transition-all">
            <Upload size={15} /> Upload Answer Key
          </button>
          <button
            onClick={() => setShowCreate(true)}
            className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-all shadow-sm"
          >
            <Plus size={15} /> Create Exam
          </button>
        </div>
      </motion.div>

      {/* Quick stats */}
      <div className="grid grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total Exams", val: examsList.length, icon: FileText, color: "#3b82f6" },
          { label: "Scheduled", val: examsList.filter(e => e.status === "Scheduled").length, icon: Calendar, color: "#f59e0b" },
          { label: "Completed", val: examsList.filter(e => e.status === "Completed").length, icon: CheckCircle, color: "#10b981" },
          { label: "Total Students Appeared", val: examsList.reduce((s, e) => s + e.studentsAppeared, 0), icon: Users, color: "#8b5cf6" },
        ].map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.07 }}
            className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm flex items-center gap-4"
          >
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${s.color}15` }}>
              <s.icon size={18} style={{ color: s.color }} />
            </div>
            <div>
              <p className="text-2xl font-bold text-slate-900">{s.val}</p>
              <p className="text-xs text-slate-500">{s.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit mb-6">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-4 py-1.5 rounded-lg text-sm font-medium transition-all ${
              activeTab === t ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Exams list */}
      <div className="space-y-3">
        {filtered.map((exam, i) => {
          const cfg = statusConfig[exam.status] || statusConfig.Draft;
          const StatusIcon = cfg.icon;
          return (
            <motion.div
              key={exam.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.07 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all p-5"
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <BookOpen size={20} className="text-blue-600" />
                </div>

                {/* Main info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-bold text-slate-900 text-base">{exam.name}</h3>
                    <span
                      className="text-xs font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1"
                      style={{ backgroundColor: cfg.bg, color: cfg.color }}
                    >
                      <StatusIcon size={10} /> {exam.status}
                    </span>
                    <span className="badge badge-blue text-xs">{exam.type}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-500 mb-3">
                    <span className="flex items-center gap-1.5"><Calendar size={13} /> {exam.date} · {exam.time}</span>
                    <span className="flex items-center gap-1.5"><Clock size={13} /> {exam.duration}</span>
                    <span className="flex items-center gap-1.5"><Layers size={13} /> {exam.totalQ} questions</span>
                    <span className="flex items-center gap-1.5"><FileText size={13} /> {exam.totalMarks} marks</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full">{exam.batch}</span>
                    {exam.subjects.map((subj) => (
                      <span key={subj} className="text-xs px-2 py-0.5 bg-blue-50 text-blue-600 rounded-full">{subj}</span>
                    ))}
                  </div>
                </div>

                {/* Stats */}
                {exam.status === "Completed" && (
                  <div className="flex gap-6 text-center flex-shrink-0 mr-4">
                    <div>
                      <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1">
                        <Users size={11} /> Appeared
                      </div>
                      <p className="text-lg font-bold text-slate-900">{exam.studentsAppeared}</p>
                    </div>
                    <div>
                      <div className="flex items-center gap-1.5 text-slate-500 text-xs mb-1">
                        <BarChart3 size={11} /> Avg Score
                      </div>
                      <p className="text-lg font-bold text-slate-900">{exam.avgScore}</p>
                    </div>
                  </div>
                )}
                {exam.status === "Scheduled" && (
                  <div className="flex-shrink-0 mr-4 text-center">
                    <p className="text-xs text-slate-400 mb-1">Starts in</p>
                    <p className="text-lg font-bold text-blue-600">7 days</p>
                  </div>
                )}

                {/* Actions */}
                <div className="flex gap-1 flex-shrink-0">
                  <button className="p-2 hover:bg-blue-50 rounded-xl transition-colors text-slate-400 hover:text-blue-600">
                    <Eye size={15} />
                  </button>
                  <button className="p-2 hover:bg-blue-50 rounded-xl transition-colors text-slate-400 hover:text-blue-600">
                    <Edit size={15} />
                  </button>
                  <button className="p-2 hover:bg-red-50 rounded-xl transition-colors text-slate-400 hover:text-red-500">
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Create exam modal */}
      {showCreate && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="p-6 border-b border-slate-100 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Create New Exam</h2>
              <button onClick={() => setShowCreate(false)} className="text-slate-400 hover:text-slate-600 p-1">✕</button>
            </div>
            <div className="p-6 space-y-5">
              <div>
                <label className="text-sm font-medium text-slate-700 block mb-1.5">Exam Name</label>
                <input className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="e.g. JEE Main Practice Test – 5" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 block mb-1.5">Exam Type</label>
                  <select className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    {examTypes.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 block mb-1.5">Batch</label>
                  <select className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                    {batches.map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 block mb-1.5">Date</label>
                  <input type="date" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 block mb-1.5">Time</label>
                  <input type="time" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-700 block mb-1.5">Total Questions</label>
                  <input type="number" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="90" />
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 block mb-1.5">Total Marks</label>
                  <input type="number" className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="300" />
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 block mb-1.5">Subjects</label>
                <div className="flex gap-2 flex-wrap">
                  {subjects.map((s) => (
                    <button
                      key={s}
                      className="px-3 py-1.5 text-sm rounded-xl border border-slate-200 hover:border-blue-400 hover:bg-blue-50 hover:text-blue-700 transition-colors"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 block mb-1.5">Upload Answer Key (CSV/PDF)</label>
                <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:border-blue-300 hover:bg-blue-50/30 transition-colors cursor-pointer">
                  <Upload size={24} className="text-slate-300 mx-auto mb-2" />
                  <p className="text-sm text-slate-400">Click to upload or drag & drop</p>
                  <p className="text-xs text-slate-300 mt-1">CSV, PDF, or OMR template files</p>
                </div>
              </div>
            </div>
            <div className="p-6 border-t border-slate-100 flex justify-end gap-3">
              <button
                onClick={() => setShowCreate(false)}
                className="px-4 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-xl transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => setShowCreate(false)}
                className="px-6 py-2.5 text-sm font-semibold bg-blue-600 hover:bg-blue-700 text-white rounded-xl transition-all shadow-sm"
              >
                Create Exam
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
