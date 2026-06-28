"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Menu,
  X,
  Bell,
  Search,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { APP_ROUTES } from "@/lib/constants/appConstants";
import { useAuth } from "@/hooks/useAuth";

function getInitials(email: string): string {
  const parts = email.split("@")[0].split(/[._-]/);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? "")
    .join("");
}

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { user, logout } = useAuth();
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isDesktopCollapsed, setIsDesktopCollapsed] = useState(false);

  const navigation = [
    { name: "Dashboard", href: APP_ROUTES.dashboard, icon: LayoutDashboard },
    { name: "Users", href: APP_ROUTES.users, icon: Users },
  ];

  const SidebarContent = ({ isMobile = false }) => (
    <div className="flex h-full flex-col justify-between py-6">
      <div>
        <div
          className={`flex items-center px-6 mb-8 ${
            isDesktopCollapsed && !isMobile ? "justify-center px-0" : ""
          }`}
        >
          <div className="w-8 h-8 bg-zinc-950 rounded-lg flex items-center justify-center shrink-0 shadow-md">
            <div className="w-4 h-4 bg-white rounded-sm" />
          </div>
          {(!isDesktopCollapsed || isMobile) && (
            <span className="ml-3 text-zinc-950 font-bold text-lg tracking-tight truncate">
              Admin Platform
            </span>
          )}
        </div>

        <nav className="space-y-1 px-3">
          {navigation.map((item) => {
            const isActive = pathname === item.href || pathname?.startsWith(item.href + "/");
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => isMobile && setIsMobileOpen(false)}
                className={`group flex items-center rounded-lg px-3 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-zinc-100 text-zinc-950"
                    : "text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950"
                } ${isDesktopCollapsed && !isMobile ? "justify-center" : ""}`}
                title={isDesktopCollapsed && !isMobile ? item.name : undefined}
              >
                <item.icon
                  className={`shrink-0 ${
                    isActive ? "text-zinc-950" : "text-zinc-400 group-hover:text-zinc-600"
                  } ${isDesktopCollapsed && !isMobile ? "w-6 h-6" : "w-5 h-5 mr-3"}`}
                  aria-hidden="true"
                />
                {(!isDesktopCollapsed || isMobile) && (
                  <span className="truncate">{item.name}</span>
                )}
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="px-3">
        <nav className="space-y-1">
          <Link
            href="#"
            className={`group flex items-center rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-600 hover:bg-zinc-50 hover:text-zinc-950 transition-all ${
              isDesktopCollapsed && !isMobile ? "justify-center" : ""
            }`}
            title={isDesktopCollapsed && !isMobile ? "Settings" : undefined}
          >
            <Settings
              className={`shrink-0 text-zinc-400 group-hover:text-zinc-600 ${
                isDesktopCollapsed && !isMobile ? "w-6 h-6" : "w-5 h-5 mr-3"
              }`}
            />
            {(!isDesktopCollapsed || isMobile) && <span className="truncate">Settings</span>}
          </Link>

          <button
            onClick={logout}
            className={`group flex w-full items-center rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-600 hover:bg-red-50 hover:text-red-600 transition-all ${
              isDesktopCollapsed && !isMobile ? "justify-center" : ""
            }`}
            title={isDesktopCollapsed && !isMobile ? "Log out" : undefined}
          >
            <LogOut
              className={`shrink-0 text-zinc-400 group-hover:text-red-500 ${
                isDesktopCollapsed && !isMobile ? "w-6 h-6" : "w-5 h-5 mr-3"
              }`}
            />
            {(!isDesktopCollapsed || isMobile) && <span className="truncate">Log out</span>}
          </button>
        </nav>

        {!isMobile && (
          <button
            onClick={() => setIsDesktopCollapsed(!isDesktopCollapsed)}
            className="w-full mt-6 group flex items-center rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-400 hover:bg-zinc-100 hover:text-zinc-950 transition-all justify-center"
            aria-label={isDesktopCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {isDesktopCollapsed ? (
              <ChevronRight className="w-5 h-5" />
            ) : (
              <ChevronLeft className="w-5 h-5" />
            )}
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="h-screen overflow-hidden bg-zinc-50 flex selection:bg-zinc-900 selection:text-white">
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-zinc-950/20 backdrop-blur-sm lg:hidden"
          onClick={() => setIsMobileOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-zinc-200 transform transition-transform duration-300 ease-in-out lg:hidden ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          onClick={() => setIsMobileOpen(false)}
          className="absolute top-6 right-6 p-2 rounded-lg bg-zinc-100 text-zinc-500 hover:text-zinc-950"
          aria-label="Close sidebar"
        >
          <X className="w-5 h-5" />
        </button>
        <SidebarContent isMobile={true} />
      </div>

      {/* Desktop Sidebar */}
      <div
        className={`hidden lg:flex flex-col bg-white border-r border-zinc-200 transition-all duration-300 ease-in-out z-20 relative ${
          isDesktopCollapsed ? "w-[80px]" : "w-72"
        }`}
      >
        <SidebarContent isMobile={false} />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white/80 backdrop-blur-md border-b border-zinc-200/50 flex items-center justify-between px-4 sm:px-6 lg:px-8 z-10 sticky top-0">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsMobileOpen(true)}
              className="p-2 -ml-2 rounded-lg text-zinc-500 hover:bg-zinc-100 lg:hidden"
              aria-label="Open sidebar"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="hidden sm:flex items-center gap-2 px-3 py-1.5 bg-zinc-50 border border-zinc-200 rounded-lg text-zinc-500 hover:bg-white hover:border-zinc-300 transition-all group w-64">
              <Search className="w-4 h-4 text-zinc-400 group-hover:text-zinc-600 shrink-0" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent border-none outline-none text-sm w-full placeholder:text-zinc-400 text-zinc-900"
              />
              <div className="flex items-center gap-1 shrink-0">
                <kbd className="hidden sm:inline-block text-[10px] bg-white border border-zinc-200 rounded px-1.5 py-0.5 font-mono text-zinc-400">
                  ⌘
                </kbd>
                <kbd className="hidden sm:inline-block text-[10px] bg-white border border-zinc-200 rounded px-1.5 py-0.5 font-mono text-zinc-400">
                  K
                </kbd>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              className="relative w-9 h-9 rounded-full hover:bg-zinc-100 flex items-center justify-center text-zinc-500 transition-colors"
              aria-label="Notifications"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white" />
            </button>
            <div className="h-5 w-px bg-zinc-200 mx-1" />
            <div
              className="flex items-center gap-2 p-1 pr-3 rounded-full hover:bg-zinc-100 transition-colors cursor-default"
              title={user?.email ?? ""}
            >
              <div className="w-8 h-8 rounded-full bg-zinc-950 flex items-center justify-center text-white font-bold text-xs shrink-0">
                {user?.email ? getInitials(user.email) : "?"}
              </div>
              <span className="hidden sm:block text-sm font-medium text-zinc-700 max-w-[120px] truncate">
                {user?.email ?? ""}
              </span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-8 w-full max-w-[1600px] mx-auto">
          {children}
        </main>
      </div>
    </div>
  );
}
