"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Search,
  Filter,
  Download,
  User,
  TrendingUp,
  TrendingDown,
  Minus,
  Eye,
  FileText,
  ChevronRight,
} from "lucide-react";
import { studentsList } from "@/data/dummyData";
import { useRouter } from "next/navigation";

const batchOptions = ["All", "JEE Advanced 2025", "JEE Mains 2025", "NEET 2025", "Foundation XI"];

export default function StudentsPage() {
  const router = useRouter();
  const [search, setSearch] = useState("");
  const [batch, setBatch] = useState("All");

  const filtered = studentsList.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.roll.toLowerCase().includes(search.toLowerCase());
    const matchBatch = batch === "All" || s.batch === batch;
    return matchSearch && matchBatch;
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
          <h1 className="text-2xl font-bold text-slate-900">Student Management</h1>
          <p className="text-slate-500 text-sm mt-0.5">{studentsList.length} students enrolled across all batches</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold rounded-xl transition-all shadow-sm">
          <Download size={15} />
          Export All
        </button>
      </motion.div>

      {/* Filters */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-white rounded-2xl border border-slate-100 shadow-sm p-4 mb-6 flex items-center gap-4"
      >
        <div className="flex-1 relative">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by name or roll number..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-slate-50"
          />
        </div>
        <div className="flex items-center gap-2">
          <Filter size={14} className="text-slate-400" />
          <select
            value={batch}
            onChange={(e) => setBatch(e.target.value)}
            className="text-sm border border-slate-200 rounded-xl px-3 py-2.5 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-700"
          >
            {batchOptions.map((b) => <option key={b}>{b}</option>)}
          </select>
        </div>
        <div className="text-sm text-slate-400">
          Showing <span className="font-semibold text-slate-700">{filtered.length}</span> students
        </div>
      </motion.div>

      {/* Student cards */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15 }}
        className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
      >
        <div className="grid grid-cols-12 gap-4 px-5 py-3 bg-slate-50 text-xs font-semibold text-slate-500 uppercase tracking-wider">
          <div className="col-span-4">Student</div>
          <div className="col-span-2">Batch</div>
          <div className="col-span-1 text-center">Tests</div>
          <div className="col-span-2 text-center">Avg Score</div>
          <div className="col-span-1 text-center">Last Rank</div>
          <div className="col-span-1 text-center">Trend</div>
          <div className="col-span-1 text-right">Actions</div>
        </div>

        <div className="divide-y divide-slate-50">
          {filtered.map((student, i) => (
            <motion.div
              key={student.id}
              initial={{ opacity: 0, x: -8 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.04 }}
              className="grid grid-cols-12 gap-4 px-5 py-4 items-center hover:bg-slate-50 transition-colors group"
            >
              {/* Student info */}
              <div className="col-span-4 flex items-center gap-3">
                <div className="w-9 h-9 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                  <span className="text-white text-xs font-bold">
                    {student.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">{student.name}</p>
                  <p className="text-xs text-slate-400 font-mono">{student.roll}</p>
                </div>
              </div>

              {/* Batch */}
              <div className="col-span-2">
                <span className="text-xs font-medium px-2.5 py-1 bg-blue-50 text-blue-700 rounded-full">
                  {student.batch.replace(" 2025", "").replace(" 2024", "")}
                </span>
              </div>

              {/* Tests */}
              <div className="col-span-1 text-center">
                <span className="text-sm font-semibold text-slate-700">{student.tests}</span>
              </div>

              {/* Avg score */}
              <div className="col-span-2 text-center">
                <p className="text-sm font-bold text-slate-900">{student.avg}</p>
                <p className="text-xs text-slate-400">Last: {student.lastScore}</p>
              </div>

              {/* Last rank */}
              <div className="col-span-1 text-center">
                <span className="text-sm font-bold text-slate-700">#{student.lastRank}</span>
              </div>

              {/* Trend */}
              <div className="col-span-1 flex justify-center">
                {student.trend === "up" ? (
                  <div className="flex items-center gap-1 text-emerald-600 text-xs">
                    <TrendingUp size={14} /> Up
                  </div>
                ) : student.trend === "down" ? (
                  <div className="flex items-center gap-1 text-red-500 text-xs">
                    <TrendingDown size={14} /> Down
                  </div>
                ) : (
                  <div className="flex items-center gap-1 text-slate-400 text-xs">
                    <Minus size={14} /> Stable
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="col-span-1 flex justify-end gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => router.push("/results")}
                  className="p-1.5 hover:bg-blue-50 rounded-lg transition-colors text-slate-400 hover:text-blue-600"
                  title="View Reports"
                >
                  <Eye size={14} />
                </button>
                <button
                  onClick={() => router.push("/results/report")}
                  className="p-1.5 hover:bg-blue-50 rounded-lg transition-colors text-slate-400 hover:text-blue-600"
                  title="Download Report"
                >
                  <FileText size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Student profile modal placeholder */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4 }}
        className="mt-6 bg-blue-50 border border-blue-100 rounded-2xl p-4 flex items-center gap-3"
      >
        <User size={16} className="text-blue-600 flex-shrink-0" />
        <p className="text-sm text-blue-700">
          Click on any student row to view detailed profile, complete test history, and subject-wise analytics.
        </p>
        <button
          onClick={() => router.push("/student")}
          className="ml-auto flex items-center gap-1 text-sm text-blue-600 font-medium hover:text-blue-700 flex-shrink-0"
        >
          View Sample Profile <ChevronRight size={14} />
        </button>
      </motion.div>
    </div>
  );
}
