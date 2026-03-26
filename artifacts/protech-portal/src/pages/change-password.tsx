import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth-context";
import { useChangePassword } from "@workspace/api-client-react";
import { AlertTriangle, ShieldAlert } from "lucide-react";
import { TButton, TInput, TLabel } from "@/components/ui/terminal";

export default function ChangePassword() {
  const [secretKey, setSecretKey] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [, setLocation] = useLocation();
  const { user, setRequiresPasswordChange } = useAuth();

  const changePwdMutation = useChangePassword({
    mutation: {
      onSuccess: () => {
        setRequiresPasswordChange(false);
        setLocation(user?.role === "admin" ? "/admin" : "/judge");
      }
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!secretKey || !newPassword) return;
    changePwdMutation.mutate({ data: { secretKey, newPassword } });
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="w-full max-w-md terminal-panel border-warning">
        <div className="flex flex-col items-center justify-center mb-8 pt-4 text-warning">
          <ShieldAlert className="w-12 h-12 mb-4" />
          <h2 className="text-xl font-bold text-center tracking-widest">SECURITY_ALERT</h2>
          <p className="text-xs text-muted-foreground mt-2 uppercase tracking-widest text-center">First login detected.<br/>Password change required.</p>
        </div>

        {changePwdMutation.isError && (
          <div className="mb-6 p-3 border-2 border-destructive bg-destructive/10 text-destructive text-sm font-bold flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <span>ERROR: {(changePwdMutation.error as any)?.error || "Update failed"}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <TLabel htmlFor="secretKey" className="text-warning">Current Password (Secret Key)</TLabel>
            <TInput 
              id="secretKey"
              type="password" 
              value={secretKey}
              onChange={(e) => setSecretKey(e.target.value)}
              placeholder="••••••••"
              autoFocus
            />
          </div>
          <div>
            <TLabel htmlFor="newPassword" className="text-warning">New Password</TLabel>
            <TInput 
              id="newPassword"
              type="password" 
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              placeholder="••••••••"
            />
          </div>
          <div className="pt-4">
            <TButton 
              type="submit" 
              className="w-full bg-warning text-warning-foreground border-warning hover:bg-transparent hover:text-warning"
              disabled={changePwdMutation.isPending}
            >
              {changePwdMutation.isPending ? "UPDATING..." : "UPDATE CREDENTIALS"}
            </TButton>
          </div>
        </form>
      </div>
    </div>
  );
}
