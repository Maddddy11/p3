import { useState } from "react";
import { useLocation } from "wouter";
import { useAuth } from "@/lib/auth-context";
import { useChangePassword } from "@workspace/api-client-react";
import { AlertTriangle, KeyRound } from "lucide-react";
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
    <div className="min-h-screen flex items-center justify-center bg-white px-4">
      <div className="w-full max-w-sm">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-[#f1c21b] mb-5">
            <KeyRound className="w-7 h-7 text-[#161616]" />
          </div>
          <h1 className="text-2xl font-bold text-[#161616] font-mono">Set New Password</h1>
          <p className="text-sm text-[#525252] mt-1">First login — please update your password</p>
        </div>

        {/* Error */}
        {changePwdMutation.isError && (
          <div className="mb-5 p-4 bg-[#fff1f1] border-l-4 border-[#da1e28] flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-[#da1e28] shrink-0 mt-0.5" />
            <p className="text-sm text-[#da1e28] font-medium">
              {(changePwdMutation.error as any)?.error || "Update failed. Please try again."}
            </p>
          </div>
        )}

        {/* Info box */}
        <div className="mb-5 p-4 bg-[#edf5ff] border-l-4 border-[#0f62fe]">
          <p className="text-sm text-[#0043ce]">
            Enter the <strong>Secret Key</strong> provided by the admin, then choose a new password (min. 4 characters).
          </p>
        </div>

        {/* Form */}
        <div className="bg-white border border-[#e0e0e0] p-6 shadow-sm">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <TLabel htmlFor="secretKey">Secret Key (provided by admin)</TLabel>
              <TInput
                id="secretKey"
                type="text"
                value={secretKey}
                onChange={(e) => setSecretKey(e.target.value)}
                placeholder="e.g. PT26-HEMA-1"
                autoFocus
                autoComplete="off"
              />
            </div>
            <div>
              <TLabel htmlFor="newPassword">New Password</TLabel>
              <TInput
                id="newPassword"
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder="Choose a password (min. 4 chars)"
                autoComplete="new-password"
              />
            </div>
            <TButton
              type="submit"
              variant="primary"
              className="w-full mt-2 py-3 text-base"
              disabled={changePwdMutation.isPending}
            >
              {changePwdMutation.isPending ? "Updating..." : "Set Password & Continue"}
            </TButton>
          </form>
        </div>

        <p className="text-center text-xs text-[#a8a8a8] mt-6">
          Contact admin if you have not received your secret key.
        </p>
      </div>
    </div>
  );
}
