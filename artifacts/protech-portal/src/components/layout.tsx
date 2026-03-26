import React from "react";
import { useAuth } from "@/lib/auth-context";
import { LogOut } from "lucide-react";

export function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "#f4f4f4" }}>
      <header className="bg-[#0f62fe] text-white sticky top-0 z-10 shadow-md">
        <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 bg-white" style={{ clipPath: "polygon(0 0, 100% 0, 100% 70%, 70% 100%, 0 100%)" }} />
            <span className="font-bold text-base tracking-tight hidden sm:block">ProTech 2026 — Evaluation Portal</span>
            <span className="font-bold text-base tracking-tight sm:hidden">ProTech 2026</span>
          </div>

          {user && (
            <div className="flex items-center gap-4">
              <div className="text-right hidden sm:block">
                <div className="text-xs text-blue-200">Signed in as</div>
                <div className="font-semibold text-sm">{user.name || user.username}</div>
              </div>
              <button
                onClick={logout}
                className="flex items-center gap-2 bg-white/10 hover:bg-white/20 active:bg-white/30 px-3 py-2 text-sm font-semibold transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Sign out</span>
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto p-3 sm:p-5 lg:p-8">
        {children}
      </main>

      <footer className="border-t border-[#e0e0e0] bg-white py-3 text-center text-xs text-[#6f6f6f]">
        Symbiosis Institute of Technology, Pune &nbsp;·&nbsp; ProTech 2026 &nbsp;·&nbsp; 28 March 2026
      </footer>
    </div>
  );
}
