import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth-context";
import { useLogin } from "@workspace/api-client-react";
import { AlertTriangle } from "lucide-react";
import { TButton, TInput, TLabel } from "@/components/ui/terminal";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [, setLocation] = useLocation();
  const { login, setRequiresPasswordChange } = useAuth();

  const loginMutation = useLogin({
    mutation: {
      onSuccess: (data) => {
        login(data.token);
        if (data.requiresPasswordChange) {
          setRequiresPasswordChange(true);
          setLocation("/change-password");
        } else {
          setLocation(data.user.role === "admin" ? "/admin" : "/judge");
        }
      }
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!username || !password) return;
    loginMutation.mutate({ data: { username, password } });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-[#0f62fe] mb-5">
            <svg width="28" height="28" viewBox="0 0 32 32" fill="white">
              <path d="M16 2L2 9v14l14 7 14-7V9L16 2zm0 3.5l10 5v11l-10 5-10-5V10.5l10-5z"/>
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-[#161616] font-mono">ProTech 2026</h1>
          <p className="text-sm text-[#525252] mt-1">Evaluation Portal — SIT Pune</p>
        </div>

        {/* Error */}
        {loginMutation.isError && (
          <div className="mb-5 p-4 bg-[#fff1f1] border-l-4 border-[#da1e28] flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#da1e28] shrink-0 mt-0.5" />
            <p className="text-sm text-[#da1e28] font-medium">
              {(loginMutation.error as any)?.error || "Invalid credentials. Please try again."}
            </p>
          </div>
        )}

        {/* Form */}
        <div className="bg-white border border-[#e0e0e0] p-6 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <TLabel htmlFor="username">Username</TLabel>
              <TInput
                id="username"
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. judge01"
                autoComplete="username"
                autoFocus
              />
            </div>
            <div>
              <TLabel htmlFor="password">Password</TLabel>
              <TInput
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter password"
                autoComplete="current-password"
              />
            </div>
            <TButton
              type="submit"
              variant="primary"
              className="w-full mt-2 py-3 text-base"
              disabled={loginMutation.isPending}
            >
              {loginMutation.isPending ? "Signing in..." : "Sign In"}
            </TButton>
          </form>
        </div>

        <p className="text-center text-xs text-[#a8a8a8] mt-6">
          Symbiosis Institute of Technology · Pune · 2026
        </p>
      </div>
    </div>
  );
}
