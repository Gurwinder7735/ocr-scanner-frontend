"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ScanLine,
  Printer,
  Cpu,
  Wifi,
  HardDrive,
  Thermometer,
  Activity,
  CheckCircle,
  RefreshCw,
  Save,
  AlertTriangle,
  Server,
  Package,
  Globe,
  Phone,
  Mail,
} from "lucide-react";
import { machineSettings, institution } from "@/data/dummyData";

const { scanner, printer, hardware, software } = machineSettings;

function StatusBadge({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full ${
      ok ? "bg-emerald-50 text-emerald-700" : "bg-red-50 text-red-600"
    }`}>
      <span className={`w-1.5 h-1.5 rounded-full ${ok ? "bg-emerald-500" : "bg-red-500"}`} />
      {label}
    </span>
  );
}

function ProgressBar({ value, color = "#3b82f6" }: { value: number; color?: string }) {
  return (
    <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
      <motion.div
        className="h-full rounded-full"
        style={{ backgroundColor: color }}
        initial={{ width: 0 }}
        animate={{ width: `${value}%` }}
        transition={{ delay: 0.3, duration: 0.7, ease: "easeOut" }}
      />
    </div>
  );
}

const tabs = ["Scanner", "Printer", "Hardware", "Institution", "Software"];

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState("Scanner");
  const [saved, setSaved] = useState(false);

  const handleSave = () => {
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  return (
    <div className="p-6 max-w-5xl mx-auto">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex items-center justify-between mb-8"
      >
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Machine Settings</h1>
          <p className="text-slate-500 text-sm mt-0.5">Configure scanner, printer, hardware, and system settings</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-4 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-xl transition-all">
            <RefreshCw size={14} /> Refresh Status
          </button>
          <button
            onClick={handleSave}
            className={`flex items-center gap-2 px-4 py-2.5 text-white text-sm font-semibold rounded-xl transition-all shadow-sm ${
              saved ? "bg-emerald-600" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {saved ? <CheckCircle size={15} /> : <Save size={15} />}
            {saved ? "Saved!" : "Save Changes"}
          </button>
        </div>
      </motion.div>

      {/* System health overview */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="grid grid-cols-4 gap-4 mb-8"
      >
        {[
          { label: "CPU Usage", val: hardware.cpuUsage, unit: "%", color: hardware.cpuUsage > 80 ? "#ef4444" : "#10b981", icon: Cpu },
          { label: "RAM Usage", val: hardware.ramUsage, unit: "%", color: hardware.ramUsage > 80 ? "#ef4444" : "#3b82f6", icon: Server },
          { label: "Storage Used", val: hardware.storageUsed, unit: "GB", color: "#8b5cf6", icon: HardDrive },
          { label: "CPU Temp", val: hardware.cpuTemp, unit: "°C", color: hardware.cpuTemp > 70 ? "#ef4444" : "#10b981", icon: Thermometer },
        ].map((m, i) => (
          <motion.div
            key={m.label}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.07 }}
            className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="w-8 h-8 rounded-xl flex items-center justify-center" style={{ backgroundColor: `${m.color}15` }}>
                <m.icon size={15} style={{ color: m.color }} />
              </div>
              <span className="text-lg font-black" style={{ color: m.color }}>{m.val}{m.unit}</span>
            </div>
            <p className="text-xs text-slate-500 mb-2">{m.label}</p>
            <ProgressBar value={typeof m.val === "number" && m.unit === "%" ? m.val : (m.val / 100) * 100} color={m.color} />
          </motion.div>
        ))}
      </motion.div>

      {/* Tabs */}
      <div className="flex gap-1 bg-slate-100 p-1 rounded-xl w-fit mb-6">
        {tabs.map((t) => (
          <button
            key={t}
            onClick={() => setActiveTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeTab === t ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <motion.div
        key={activeTab}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden"
      >

        {activeTab === "Scanner" && (
          <div>
            <div className="p-6 border-b border-slate-100 flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center">
                <ScanLine size={20} className="text-blue-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-slate-900">{scanner.model}</p>
                <p className="text-xs text-slate-500 mt-0.5">Last calibrated: {scanner.lastCalibrated} · Total scanned: {scanner.totalScanned.toLocaleString()}</p>
              </div>
              <StatusBadge ok={scanner.status === "Online"} label={scanner.status} />
            </div>
            <div className="p-6 grid grid-cols-2 gap-6">
              {[
                { label: "Resolution (DPI)", val: scanner.dpi, editable: true, options: ["300", "600", "1200"] },
                { label: "Color Mode", val: scanner.colorMode, editable: true, options: ["Grayscale", "Color", "Black & White"] },
                { label: "Feed Type", val: scanner.feedType, editable: true, options: ["Auto", "Manual", "Batch"] },
                { label: "Sheets Per Minute", val: scanner.sheetsPerMinute, editable: false },
              ].map((field) => (
                <div key={field.label}>
                  <label className="text-sm font-medium text-slate-700 block mb-1.5">{field.label}</label>
                  {field.editable && field.options ? (
                    <select defaultValue={String(field.val)} className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50">
                      {field.options.map((o) => <option key={o}>{o}</option>)}
                    </select>
                  ) : (
                    <div className="w-full border border-slate-100 bg-slate-50 rounded-xl px-4 py-2.5 text-sm text-slate-600">
                      {field.val}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="px-6 pb-6">
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-4 flex items-start gap-3">
                <AlertTriangle size={16} className="text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-sm text-amber-700">Changing DPI settings will require scanner recalibration. Please schedule calibration after modifying these settings.</p>
              </div>
            </div>
          </div>
        )}

        {activeTab === "Printer" && (
          <div>
            <div className="p-6 border-b border-slate-100 flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-50 rounded-xl flex items-center justify-center">
                <Printer size={20} className="text-purple-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-slate-900">{printer.model}</p>
                <p className="text-xs text-slate-500 mt-0.5">Last job: {printer.lastPrintJob} · Total printed: {printer.totalPrinted.toLocaleString()}</p>
              </div>
              <StatusBadge ok={printer.status === "Online"} label={printer.status} />
            </div>
            <div className="p-6 space-y-5">
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="text-sm font-medium text-slate-700 block mb-1.5">Paper Size</label>
                  <select className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50">
                    <option>A4 / Thermal 80mm</option>
                    <option>A5</option>
                    <option>Thermal 58mm</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-700 block mb-1.5">Print Mode</label>
                  <select className="w-full border border-slate-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50">
                    <option>Automatic</option>
                    <option>Manual</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="text-sm font-medium text-slate-700 block mb-2">Ink Level</label>
                <div className="flex items-center gap-4">
                  <div className="flex-1">
                    <ProgressBar value={printer.inkLevel} color={printer.inkLevel < 20 ? "#ef4444" : "#10b981"} />
                  </div>
                  <span className="text-sm font-bold text-slate-700 w-12 text-right">{printer.inkLevel}%</span>
                </div>
                {printer.inkLevel < 30 && (
                  <p className="text-xs text-amber-600 mt-2 flex items-center gap-1.5">
                    <AlertTriangle size={11} /> Ink level is low. Consider replacing the cartridge soon.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === "Hardware" && (
          <div className="p-6 space-y-6">
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Device Model", val: hardware.raspberryPiModel, icon: Cpu },
                { label: "Operating System", val: hardware.os, icon: Server },
                { label: "IP Address", val: hardware.ipAddress, icon: Wifi },
                { label: "MAC Address", val: hardware.macAddress, icon: Globe },
                { label: "Network Status", val: hardware.networkStatus, icon: Wifi },
                { label: "Signal Strength", val: hardware.signalStrength, icon: Activity },
                { label: "System Uptime", val: hardware.uptime, icon: Activity },
                { label: "Last Reboot", val: hardware.lastReboot, icon: RefreshCw },
              ].map((field) => (
                <div key={field.label} className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl">
                  <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center border border-slate-200">
                    <field.icon size={14} className="text-slate-500" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400">{field.label}</p>
                    <p className="text-sm font-semibold text-slate-800 font-mono">{field.val}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "Institution" && (
          <div className="p-6 space-y-5">
            <div className="grid grid-cols-2 gap-5">
              {[
                { label: "Institution Name", val: institution.name, icon: Globe },
                { label: "Short Name / Code", val: institution.shortName, icon: Globe },
                { label: "City", val: institution.city, icon: Globe },
                { label: "State", val: institution.state, icon: Globe },
                { label: "Contact Number", val: institution.contact, icon: Phone },
                { label: "Email Address", val: institution.email, icon: Mail },
                { label: "Website", val: institution.website, icon: Globe },
                { label: "Machine ID", val: institution.machineId, icon: Cpu },
              ].map((field) => (
                <div key={field.label}>
                  <label className="text-sm font-medium text-slate-700 block mb-1.5">{field.label}</label>
                  <div className="flex items-center border border-slate-200 rounded-xl overflow-hidden focus-within:ring-2 focus-within:ring-blue-500">
                    <div className="px-3 py-2.5 bg-slate-50 border-r border-slate-200">
                      <field.icon size={14} className="text-slate-400" />
                    </div>
                    <input
                      defaultValue={field.val}
                      className="flex-1 px-3 py-2.5 text-sm focus:outline-none bg-white text-slate-700"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "Software" && (
          <div className="p-6 space-y-6">
            <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-2xl border border-blue-100">
              <div className="w-12 h-12 bg-blue-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                <Package size={22} className="text-white" />
              </div>
              <div>
                <p className="font-bold text-slate-900">Appmotiv OMR Scan AI</p>
                <p className="text-sm text-slate-600 mt-0.5">Version {software.version} · Built {software.buildDate}</p>
              </div>
              <div className="ml-auto flex items-center gap-2 bg-emerald-100 text-emerald-700 text-xs font-semibold px-3 py-1.5 rounded-full">
                <CheckCircle size={12} /> Up to date
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "Software Version", val: software.version },
                { label: "Build Date", val: software.buildDate },
                { label: "AI Model Version", val: software.aiModelVersion },
                { label: "Last Updated", val: software.lastUpdated },
                { label: "License Type", val: software.licenseType },
                { label: "License Expiry", val: software.licenseExpiry },
              ].map((field) => (
                <div key={field.label} className="p-3 bg-slate-50 rounded-xl">
                  <p className="text-xs text-slate-400">{field.label}</p>
                  <p className="text-sm font-semibold text-slate-800 mt-0.5 font-mono">{field.val}</p>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
              <div>
                <p className="text-sm font-semibold text-slate-800">Automatic Updates</p>
                <p className="text-xs text-slate-500 mt-0.5">Automatically install minor updates overnight</p>
              </div>
              <div
                className={`w-11 h-6 rounded-full flex items-center transition-colors cursor-pointer ${software.autoUpdate ? "bg-blue-600 justify-end" : "bg-slate-200 justify-start"}`}
              >
                <div className="w-5 h-5 bg-white rounded-full shadow-sm mx-0.5" />
              </div>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}
