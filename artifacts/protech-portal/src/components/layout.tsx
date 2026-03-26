import React from "react";
import { useAuth } from "@/lib/auth-context";
import { LogOut, TerminalSquare } from "lucide-react";

export function Layout({ children }: { children: React.ReactNode }) {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-screen flex flex-col scanline relative">
      <header className="border-b-2 border-primary bg-background/95 backdrop-blur z-10 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 text-primary">
            <TerminalSquare className="w-6 h-6" />
            <h1 className="font-bold text-lg tracking-widest hidden sm:block">PROTECH_EVAL_SYS_V2.0</h1>
            <h1 className="font-bold text-lg tracking-widest sm:hidden">PROTECH</h1>
          </div>
          
          {user && (
            <div className="flex items-center gap-6">
              <div className="text-right hidden sm:block">
                <div className="text-xs text-primary/70 uppercase">Logged in as</div>
                <div className="font-bold text-sm">USER: {user.username}</div>
              </div>
              <div className="h-8 w-2 bg-primary/20"></div>
              <button 
                onClick={logout}
                className="text-muted-foreground hover:text-destructive flex items-center gap-2 transition-colors uppercase text-sm font-bold"
              >
                <LogOut className="w-4 h-4" />
                <span className="hidden sm:inline">Abort</span>
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1 w-full max-w-7xl mx-auto p-4 sm:p-6 lg:p-8 z-10">
        {children}
      </main>
      
      <footer className="border-t-2 border-border py-4 z-10 text-center text-xs text-muted-foreground uppercase tracking-widest">
        SYSTEM NORMAL :: STATUS ONLINE :: ALL PROTOCOLS ACTIVE
      </footer>
    </div>
  );
}
