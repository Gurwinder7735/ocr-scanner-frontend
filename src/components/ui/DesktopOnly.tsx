"use client";

import { useEffect, useState } from "react";
import { Monitor, ScanLine } from "lucide-react";

const BREAKPOINT = 1024; // px — anything below this shows the gate

export default function DesktopOnly({ children }: { children: React.ReactNode }) {
  const [isMobile, setIsMobile] = useState(false);
  const [checked, setChecked] = useState(false);

  useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth < BREAKPOINT);
      setChecked(true);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Don't flash anything until we know the width
  if (!checked) return null;

  if (isMobile) {
    return (
      <div
        className="fixed inset-0 z-[9999] flex flex-col items-center justify-center text-center px-8"
        style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e3a5f 50%, #0f172a 100%)" }}
      >
        {/* Icon */}
        <div className="w-20 h-20 rounded-3xl bg-blue-600 flex items-center justify-center mb-6 shadow-2xl">
          <ScanLine size={36} className="text-white" />
        </div>

        {/* Monitor icon */}
        <div className="w-16 h-16 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center mb-6">
          <Monitor size={28} className="text-blue-300" />
        </div>

        <h1 className="text-2xl font-black text-white mb-2 tracking-tight">
          Desktop Required
        </h1>
        <p className="text-slate-400 text-sm leading-relaxed max-w-xs mb-6">
          Appmotiv OMR Scan AI is a kiosk and enterprise dashboard application.
          Please open it on a desktop or laptop with a screen width of at least 1024 px.
        </p>

        {/* Device hint */}
        <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-xl px-5 py-3">
          <Monitor size={16} className="text-blue-400 flex-shrink-0" />
          <span className="text-slate-300 text-xs">
            Minimum screen width: <span className="font-semibold text-white">1024 px</span>
          </span>
        </div>

        {/* Current width indicator */}
        <p className="mt-4 text-xs text-slate-600 font-mono">
          Your current width: {typeof window !== "undefined" ? window.innerWidth : "—"}px
        </p>
      </div>
    );
  }

  return <>{children}</>;
}
