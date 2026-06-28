"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ScanLine,
  Zap,
  Shield,
  Wifi,
  Clock,
  ChevronRight,
  Activity,
  CheckCircle,
  BarChart3,
} from "lucide-react";
import { institution, machineSettings } from "@/data/dummyData";

const statusItems = [
  { label: "Scanner", value: "Online", ok: true },
  { label: "Printer", value: "Online", ok: true },
  { label: "Network", value: "Connected", ok: true },
  { label: "AI Engine", value: "Ready", ok: true },
];

const features = [
  { icon: Zap, label: "Instant Results", desc: "< 5 seconds" },
  { icon: Shield, label: "99.1% Accuracy", desc: "AI-powered OCR" },
  { icon: BarChart3, label: "Live Analytics", desc: "Real-time insights" },
];

export default function WelcomePage() {
  const router = useRouter();
  const now = new Date();
  const timeStr = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });
  const dateStr = now.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

  return (
    <div
      className="h-screen overflow-hidden flex flex-col"
      style={{ background: "linear-gradient(135deg, #f8fafc 0%, #eff6ff 60%, #f0f9ff 100%)" }}
    >
      {/* ── Top status bar ───────────────────────────── */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex-shrink-0 flex items-center justify-between px-6 py-2 bg-white border-b border-slate-200"
      >
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <Clock size={12} />
          <span>{timeStr} · {dateStr}</span>
        </div>

        <div className="flex items-center gap-5">
          {statusItems.map((s) => (
            <div key={s.label} className="flex items-center gap-1 text-xs">
              <span className={`w-1.5 h-1.5 rounded-full ${s.ok ? "bg-emerald-500" : "bg-red-500"}`} />
              <span className="text-slate-500">{s.label}:</span>
              <span className={`font-medium ${s.ok ? "text-emerald-600" : "text-red-600"}`}>{s.value}</span>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <Wifi size={11} className="text-emerald-500" />
          <span>{machineSettings.hardware.ipAddress}</span>
        </div>
      </motion.div>

      {/* ── Main content ─────────────────────────────── */}
      <div className="flex-1 flex items-center justify-center px-8 min-h-0">
        <div className="w-full max-w-5xl flex items-center gap-10">

          {/* Left — branding + actions */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex-1 flex flex-col gap-5"
          >
            {/* Logo + name */}
            <div className="flex items-center gap-4">
              <div className="relative flex-shrink-0">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center shadow-lg">
                  <ScanLine size={26} className="text-white" />
                </div>
                <span className="absolute -top-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-400 rounded-full border-2 border-white" />
              </div>
              <div>
                <h1 className="text-2xl font-black text-slate-900 tracking-tight leading-tight">
                  {institution.shortName}
                </h1>
                <p className="text-sm text-slate-500 leading-tight">{institution.name}</p>
              </div>
            </div>

            {/* Headline */}
            <div>
              <h2 className="text-3xl font-black text-slate-900 leading-tight mb-1">
                AI-Powered<br />OMR Scanner
              </h2>
              <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
                Insert your answer sheet below. Get your score, rank, and AI insights in seconds.
              </p>
            </div>

            {/* CTA buttons */}
            <div className="flex gap-3">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => router.push("/scan")}
                className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl shadow-md shadow-blue-200 transition-all text-sm"
              >
                <ScanLine size={16} />
                Start Scan
                <ChevronRight size={14} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => router.push("/scan")}
                className="flex items-center gap-2 px-5 py-2.5 bg-white hover:bg-slate-50 text-slate-700 font-semibold rounded-xl border border-slate-200 transition-all text-sm"
              >
                <Activity size={15} />
                Demo Mode
              </motion.button>
            </div>

            {/* Feature pills */}
            <div className="flex gap-2.5">
              {features.map(({ icon: Icon, label, desc }) => (
                <div
                  key={label}
                  className="flex items-center gap-2 bg-white rounded-xl px-3 py-2 border border-slate-100 shadow-sm"
                >
                  <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center flex-shrink-0">
                    <Icon size={13} className="text-blue-600" />
                  </div>
                  <div>
                    <div className="text-xs font-semibold text-slate-800 leading-tight">{label}</div>
                    <div className="text-xs text-slate-400 leading-tight">{desc}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Admin links */}
            <div className="flex items-center gap-3 text-xs text-slate-400">
              <button onClick={() => router.push("/admin")} className="hover:text-slate-600 transition-colors hover:underline underline-offset-2">
                Admin Dashboard
              </button>
              <span>·</span>
              <button onClick={() => router.push("/architecture")} className="hover:text-slate-600 transition-colors hover:underline underline-offset-2">
                Architecture
              </button>
              <span>·</span>
              <span className="font-mono">{institution.softwareVersion}</span>
            </div>
          </motion.div>

          {/* Right — scanner animation */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex-shrink-0 flex flex-col items-center gap-4"
          >
            {/* Scanner body */}
            <div className="relative">
              {/* Glow */}
              <div className="absolute inset-0 rounded-2xl bg-blue-400 opacity-10 blur-2xl scale-110" />

              {/* Device shell */}
              <div className="relative w-60 bg-gradient-to-b from-slate-800 to-slate-900 rounded-2xl border border-slate-700 shadow-2xl overflow-hidden px-5 pt-4 pb-5">

                {/* Slot */}
                <div className="w-36 h-2.5 bg-slate-700 rounded-b-lg mx-auto mb-3 border border-slate-600" />

                {/* OMR sheet */}
                <div className="relative bg-white rounded-lg overflow-hidden mx-auto shadow-md" style={{ width: 140, height: 190 }}>
                  {/* Sheet header */}
                  <div className="p-2 border-b border-slate-100">
                    <div className="h-1.5 bg-slate-200 rounded w-16 mx-auto mb-1" />
                    <div className="h-1 bg-slate-100 rounded w-10 mx-auto" />
                  </div>
                  {/* Bubble grid */}
                  <div className="p-2 grid grid-cols-5 gap-1">
                    {Array.from({ length: 45 }).map((_, i) => (
                      <motion.div
                        key={i}
                        className="w-4 h-4 rounded-full border border-slate-200"
                        animate={{ backgroundColor: i % 5 === 2 ? "#1d4ed8" : "transparent" }}
                        transition={{ delay: i * 0.02, duration: 0.3 }}
                      />
                    ))}
                  </div>
                  {/* Laser line */}
                  <motion.div
                    className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent"
                    animate={{ top: ["10%", "90%", "10%"] }}
                    transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
                  />
                </div>

                {/* LED strip */}
                <div className="flex justify-center gap-2 mt-3">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 rounded-full bg-blue-400"
                      animate={{ opacity: [0.3, 1, 0.3] }}
                      transition={{ duration: 1, repeat: Infinity, delay: i * 0.3 }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Insert prompt */}
            <div className="flex items-center gap-2 bg-blue-600 text-white text-xs font-semibold px-4 py-2 rounded-xl shadow-md shadow-blue-200">
              <ScanLine size={13} />
              Insert OMR Sheet Here
            </div>

            {/* Stats row */}
            <div className="flex gap-3">
              {[
                { val: "284", label: "Students" },
                { val: "24", label: "Exams" },
                { val: "4.7s", label: "Avg Time" },
              ].map((s) => (
                <div key={s.label} className="text-center bg-white rounded-xl px-4 py-2 border border-slate-100 shadow-sm">
                  <p className="text-base font-black text-slate-900">{s.val}</p>
                  <p className="text-xs text-slate-400">{s.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>

      {/* ── Bottom bar ────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
        className="flex-shrink-0 px-6 py-2 bg-white border-t border-slate-100 flex items-center justify-between text-xs text-slate-400"
      >
        <span>{institution.name} · {institution.city}, {institution.state}</span>
        <div className="flex items-center gap-1.5">
          <CheckCircle size={11} className="text-emerald-500" />
          <span>All systems operational</span>
        </div>
        <span className="font-mono">{institution.machineId}</span>
        <span className="text-slate-300">·</span>
        <span className="text-slate-400">
          Powered by{" "}
          <span className="font-semibold text-blue-500">Appmotiv</span>
        </span>
      </motion.div>
    </div>
  );
}
