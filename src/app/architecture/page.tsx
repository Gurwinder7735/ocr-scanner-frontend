"use client";

import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ScanLine,
  Cpu,
  Server,
  Database,
  Brain,
  LayoutDashboard,
  User,
  ArrowDown,
  Wifi,
  Shield,
  Zap,
  CheckCircle,
  Globe,
} from "lucide-react";
import { institution } from "@/data/dummyData";

const architectureLayers = [
  {
    id: "scanner",
    label: "OMR Scanner",
    sub: "OMR-PRO X1 Dual Feed",
    icon: ScanLine,
    color: "#3b82f6",
    bg: "#eff6ff",
    border: "#bfdbfe",
    detail: "600 DPI · 45 sheets/min · Auto-feed",
    badge: "Hardware",
    badgeColor: "#3b82f6",
  },
  {
    id: "pi",
    label: "Raspberry Pi 4B",
    sub: "Edge Processing Unit",
    icon: Cpu,
    color: "#8b5cf6",
    bg: "#f5f3ff",
    border: "#ddd6fe",
    detail: "8GB RAM · Pi OS 64-bit · 192.168.1.105",
    badge: "Edge Device",
    badgeColor: "#8b5cf6",
  },
  {
    id: "scanner-service",
    label: "Scanning Service",
    sub: "Image capture & OCR preprocessing",
    icon: Zap,
    color: "#06b6d4",
    bg: "#ecfeff",
    border: "#a5f3fc",
    detail: "Python · OpenCV · Tesseract OCR",
    badge: "Microservice",
    badgeColor: "#06b6d4",
  },
  {
    id: "api",
    label: "Backend API",
    sub: "REST API Gateway & Business Logic",
    icon: Server,
    color: "#f59e0b",
    bg: "#fffbeb",
    border: "#fde68a",
    detail: "FastAPI · Redis · Celery Workers",
    badge: "API Layer",
    badgeColor: "#f59e0b",
  },
  {
    id: "ai",
    label: "AI Evaluation Engine",
    sub: "Answer analysis & insights generation",
    icon: Brain,
    color: "#10b981",
    bg: "#ecfdf5",
    border: "#a7f3d0",
    detail: "OMR-AI-v2.1 · PyTorch · Transformer",
    badge: "AI Model",
    badgeColor: "#10b981",
  },
  {
    id: "db",
    label: "Database",
    sub: "Persistent storage & analytics",
    icon: Database,
    color: "#f97316",
    bg: "#fff7ed",
    border: "#fed7aa",
    detail: "PostgreSQL · TimescaleDB · S3 Storage",
    badge: "Data Layer",
    badgeColor: "#f97316",
  },
  {
    id: "admin",
    label: "Admin Dashboard",
    sub: "Institution management portal",
    icon: LayoutDashboard,
    color: "#6366f1",
    bg: "#eef2ff",
    border: "#c7d2fe",
    detail: "Next.js · Real-time analytics · Reports",
    badge: "Web App",
    badgeColor: "#6366f1",
  },
  {
    id: "student",
    label: "Student Portal",
    sub: "Results, analysis & insights",
    icon: User,
    color: "#14b8a6",
    bg: "#f0fdfa",
    border: "#99f6e4",
    detail: "Kiosk mode · Print reports · Mobile view",
    badge: "Frontend",
    badgeColor: "#14b8a6",
  },
];

const sideFeatures = [
  { icon: Shield, label: "End-to-End Security", detail: "TLS 1.3 · JWT · Encrypted storage", color: "#3b82f6" },
  { icon: Wifi, label: "Real-time Sync", detail: "WebSocket · Live updates · Auto-sync", color: "#10b981" },
  { icon: Zap, label: "Sub-5s Processing", detail: "Optimized pipeline · Edge compute", color: "#f59e0b" },
  { icon: Globe, label: "Cloud Ready", detail: "AWS / GCP · Docker · Kubernetes", color: "#8b5cf6" },
];

export default function ArchitecturePage() {
  const router = useRouter();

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
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
            <Server size={14} className="text-white" />
          </div>
          <span className="font-bold text-slate-900">System Architecture</span>
        </div>
        <button
          onClick={() => router.push("/admin")}
          className="flex items-center gap-1.5 text-sm text-blue-600 bg-blue-50 hover:bg-blue-100 px-3 py-1.5 rounded-lg transition-all"
        >
          Admin Dashboard
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 rounded-full px-4 py-1.5 mb-4">
            <CheckCircle size={13} className="text-blue-600" />
            <span className="text-blue-700 text-sm font-medium">Full-Stack Architecture Overview</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 mb-2">
            {institution.name}
          </h1>
          <p className="text-slate-500 text-base max-w-xl mx-auto">
            End-to-end OMR scanning system architecture — from hardware input to AI-powered insights output
          </p>
        </motion.div>

        <div className="flex gap-8">

          {/* Main pipeline */}
          <div className="flex-1">
            <div className="relative">
              {architectureLayers.map((layer, i) => {
                const Icon = layer.icon;
                const isLast = i === architectureLayers.length - 1;
                return (
                  <div key={layer.id} className="relative">
                    {/* Card */}
                    <motion.div
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="rounded-2xl border-2 p-4 hover:shadow-md transition-all flex items-center gap-4 mb-0"
                      style={{
                        backgroundColor: layer.bg,
                        borderColor: layer.border,
                      }}
                    >
                      <div
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm"
                        style={{ backgroundColor: layer.color }}
                      >
                        <Icon size={22} className="text-white" />
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-0.5">
                          <h3 className="font-bold text-slate-900">{layer.label}</h3>
                          <span
                            className="text-xs font-semibold px-2 py-0.5 rounded-full"
                            style={{
                              backgroundColor: `${layer.badgeColor}20`,
                              color: layer.badgeColor,
                            }}
                          >
                            {layer.badge}
                          </span>
                        </div>
                        <p className="text-sm text-slate-600 font-medium">{layer.sub}</p>
                        <p className="text-xs text-slate-400 mt-0.5 font-mono">{layer.detail}</p>
                      </div>

                      <div className="flex-shrink-0">
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-sm shadow-emerald-200" />
                      </div>
                    </motion.div>

                    {/* Connector */}
                    {!isLast && (
                      <div className="flex justify-center py-2">
                        <div className="flex flex-col items-center gap-0.5">
                          <div className="w-0.5 h-3 bg-slate-300" />
                          <ArrowDown size={14} className="text-slate-400" />
                          <div className="w-0.5 h-1 bg-slate-300" />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right panel */}
          <div className="w-72 flex-shrink-0 space-y-4">

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5"
            >
              <h3 className="font-semibold text-slate-900 mb-4">System Features</h3>
              <div className="space-y-4">
                {sideFeatures.map((f) => (
                  <div key={f.label} className="flex items-start gap-3">
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center flex-shrink-0"
                      style={{ backgroundColor: `${f.color}15` }}
                    >
                      <f.icon size={15} style={{ color: f.color }} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">{f.label}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{f.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Tech stack */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white rounded-2xl border border-slate-100 shadow-sm p-5"
            >
              <h3 className="font-semibold text-slate-900 mb-4">Technology Stack</h3>
              <div className="space-y-2">
                {[
                  { category: "Frontend", techs: ["Next.js 16", "TypeScript", "Tailwind CSS"] },
                  { category: "Backend", techs: ["FastAPI", "Python 3.11", "Celery"] },
                  { category: "AI/ML", techs: ["PyTorch", "OpenCV", "Tesseract"] },
                  { category: "Database", techs: ["PostgreSQL", "Redis", "AWS S3"] },
                  { category: "Hardware", techs: ["Raspberry Pi 4", "OMR Scanner", "Printer"] },
                  { category: "DevOps", techs: ["Docker", "GitHub Actions", "Nginx"] },
                ].map((group) => (
                  <div key={group.category}>
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-1">{group.category}</p>
                    <div className="flex flex-wrap gap-1 mb-2">
                      {group.techs.map((tech) => (
                        <span key={tech} className="text-xs px-2 py-0.5 bg-slate-100 text-slate-600 rounded-full font-mono">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Data flow */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
              className="bg-gradient-to-br from-blue-700 to-indigo-800 rounded-2xl p-5 text-white"
            >
              <h3 className="font-semibold mb-3 text-white">Processing Pipeline</h3>
              <div className="space-y-2 text-sm">
                {[
                  "Sheet inserted into scanner",
                  "Image captured at 600 DPI",
                  "OCR detects bubble marks",
                  "Answers extracted & validated",
                  "AI compares with answer key",
                  "Score & rank calculated",
                  "AI insights generated",
                  "Report sent to printer & portal",
                ].map((step, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <span className="w-5 h-5 rounded-full bg-white/20 flex items-center justify-center text-xs font-bold flex-shrink-0">{i + 1}</span>
                    <p className="text-blue-100 text-xs">{step}</p>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-white/20">
                <p className="text-blue-200 text-xs font-semibold flex items-center gap-1.5">
                  <Zap size={12} className="text-yellow-300" />
                  Total processing time: &lt; 5 seconds
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
