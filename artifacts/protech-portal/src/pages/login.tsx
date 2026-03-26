import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth-context";
import { useLogin } from "@workspace/api-client-react";
import { TerminalSquare, AlertTriangle } from "lucide-react";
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
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-md terminal-panel">
        <div className="flex flex-col items-center justify-center mb-8 pt-4">
          <TerminalSquare className="w-12 h-12 text-primary mb-4" />
          <h2 className="text-2xl font-bold text-center tracking-widest text-primary">AUTHENTICATION<span className="animate-blink">_</span></h2>
          <p className="text-xs text-muted-foreground mt-2 uppercase tracking-widest">Enter credentials to proceed</p>
        </div>

        {loginMutation.isError && (
          <div className="mb-6 p-3 border-2 border-destructive bg-destructive/10 text-destructive text-sm font-bold flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <span>ACCESS DENIED: {(loginMutation.error as any)?.error || "Invalid credentials"}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <TLabel htmlFor="username">Username</TLabel>
            <TInput 
              id="username"
              type="text" 
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="root_user"
              autoComplete="username"
              autoFocus
            />
          </div>
          <div>
            <TLabel htmlFor="password">Passkey</TLabel>
            <TInput 
              id="password"
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </div>
          <div className="pt-4">
            <TButton 
              type="submit" 
              variant="primary" 
              className="w-full"
              disabled={loginMutation.isPending}
            >
              {loginMutation.isPending ? "VERIFYING..." : "INITIALIZE LOGIN"}
            </TButton>
          </div>
        </form>
      </div>
    </div>
  );
}
