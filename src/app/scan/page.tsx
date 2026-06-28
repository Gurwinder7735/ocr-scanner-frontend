"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ScanLine, CheckCircle, ArrowLeft, AlertCircle } from "lucide-react";
import { institution } from "@/data/dummyData";

const steps = [
  { id: 1, label: "Scanning Sheet...", sub: "Please keep the sheet steady", duration: 1800 },
  { id: 2, label: "Reading Responses...", sub: "Detecting marked answers", duration: 1600 },
  { id: 3, label: "Validating Data...", sub: "Verifying answer integrity", duration: 1200 },
  { id: 4, label: "Preparing AI Analysis...", sub: "Handoff to processing engine", duration: 800 },
];

export default function ScanPage() {
  const router = useRouter();
  const [currentStep, setCurrentStep] = useState(0);
  const [completed, setCompleted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let stepIndex = 0;
    let totalElapsed = 0;
    const totalDuration = steps.reduce((s, st) => s + st.duration, 0);

    const tick = () => {
      if (stepIndex >= steps.length) {
        setProgress(100);
        setCompleted(true);
        setTimeout(() => router.push("/processing"), 900);
        return;
      }
      setCurrentStep(stepIndex);
      const st = steps[stepIndex];
      const pct = Math.round((totalElapsed / totalDuration) * 100);
      setProgress(pct);

      setTimeout(() => {
        totalElapsed += st.duration;
        stepIndex++;
        tick();
      }, st.duration);
    };

    const start = setTimeout(tick, 600);
    return () => clearTimeout(start);
  }, [router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900">
      {/* Back button */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        onClick={() => router.push("/")}
        className="absolute top-6 left-6 flex items-center gap-2 text-slate-400 hover:text-white transition-colors text-sm"
      >
        <ArrowLeft size={16} /> Back
      </motion.button>

      {/* Institution name */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="absolute top-6 text-center"
      >
        <p className="text-slate-400 text-sm font-medium">{institution.shortName} · OMR Scanner</p>
      </motion.div>

      <div className="flex flex-col items-center gap-10 px-6 max-w-lg w-full">

        {/* Scanner graphic */}
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="relative"
        >
          {/* Glow ring */}
          <div className="absolute inset-0 rounded-3xl bg-blue-500 opacity-20 blur-2xl animate-pulse-ring" />

          {/* Scanner body */}
          <div className="relative w-72 h-96 bg-gradient-to-b from-slate-800 to-slate-900 rounded-3xl border border-slate-700 shadow-2xl overflow-hidden flex flex-col items-center">

            {/* Sheet slot at top */}
            <div className="w-44 h-3 bg-slate-700 rounded-b-lg mt-4 border border-slate-600" />

            {/* Sheet paper graphic */}
            <motion.div
              className="mt-3 w-40 bg-white rounded-lg overflow-hidden shadow-lg"
              animate={!completed ? { y: [0, 12, 0] } : { y: 0 }}
              transition={{ duration: 2, repeat: completed ? 0 : Infinity, ease: "easeInOut" }}
              style={{ height: 200 }}
            >
              <div className="p-3">
                <div className="text-center mb-2">
                  <div className="h-1.5 bg-slate-200 rounded w-20 mx-auto mb-1" />
                  <div className="h-1 bg-slate-100 rounded w-16 mx-auto" />
                </div>
                <div className="grid grid-cols-5 gap-1 mt-2">
                  {Array.from({ length: 50 }).map((_, i) => (
                    <motion.div
                      key={i}
                      className="w-4 h-4 rounded-full border border-slate-200"
                      animate={currentStep >= 1 && i < (currentStep * 15) ? { backgroundColor: "#1e40af" } : { backgroundColor: "transparent" }}
                      transition={{ delay: i * 0.015 }}
                    />
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Laser scan line */}
            {!completed && (
              <motion.div
                className="absolute left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-blue-400 to-transparent"
                animate={{ top: ["30%", "75%", "30%"] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              />
            )}

            {/* Done state */}
            <AnimatePresence>
              {completed && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute inset-0 flex flex-col items-center justify-center bg-slate-900/80 backdrop-blur-sm"
                >
                  <CheckCircle size={52} className="text-emerald-400 mb-3" />
                  <p className="text-emerald-400 font-semibold">Scan Complete!</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Scanner LED strip */}
            <div className="absolute bottom-4 flex gap-2">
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
        </motion.div>

        {/* Steps */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="w-full"
        >
          {/* Progress bar */}
          <div className="h-1.5 bg-slate-800 rounded-full mb-6 overflow-hidden">
            <motion.div
              className="h-full bg-gradient-to-r from-blue-500 to-blue-400 rounded-full"
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.4, ease: "easeOut" }}
            />
          </div>

          {/* Step list */}
          <div className="space-y-3">
            {steps.map((step, i) => {
              const isDone = i < currentStep || completed;
              const isActive = i === currentStep && !completed;
              return (
                <motion.div
                  key={step.id}
                  initial={{ opacity: 0, x: -12 }}
                  animate={{ opacity: i <= currentStep || completed ? 1 : 0.3, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 ${
                    isDone ? "bg-emerald-500" : isActive ? "bg-blue-500" : "bg-slate-800 border border-slate-600"
                  }`}>
                    {isDone ? (
                      <CheckCircle size={14} className="text-white" />
                    ) : isActive ? (
                      <motion.div
                        className="w-3 h-3 rounded-full bg-white"
                        animate={{ scale: [1, 1.3, 1] }}
                        transition={{ duration: 0.8, repeat: Infinity }}
                      />
                    ) : (
                      <span className="text-xs text-slate-500 font-medium">{step.id}</span>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className={`text-sm font-medium ${isDone ? "text-emerald-400" : isActive ? "text-white" : "text-slate-500"}`}>
                      {step.label}
                    </p>
                    {isActive && (
                      <p className="text-xs text-slate-400 mt-0.5">{step.sub}</p>
                    )}
                  </div>
                  {isActive && (
                    <div className="flex gap-1">
                      {[0, 1, 2].map((d) => (
                        <motion.div
                          key={d}
                          className="w-1.5 h-1.5 rounded-full bg-blue-400"
                          animate={{ opacity: [0.2, 1, 0.2] }}
                          transition={{ duration: 0.8, repeat: Infinity, delay: d * 0.2 }}
                        />
                      ))}
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Warning note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="flex items-start gap-2 text-xs text-slate-500 bg-slate-800/50 rounded-xl px-4 py-3 w-full"
        >
          <AlertCircle size={14} className="text-amber-400 flex-shrink-0 mt-0.5" />
          <p>Do not remove the sheet until scanning is complete. Keep the machine surface clear.</p>
        </motion.div>
      </div>
    </div>
  );
}
