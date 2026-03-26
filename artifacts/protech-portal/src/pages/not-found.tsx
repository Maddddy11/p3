import { Link } from "wouter";
import { AlertCircle } from "lucide-react";
import { TButton } from "@/components/ui/terminal";

export default function NotFound() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center">
      <div className="terminal-panel max-w-md text-center border-destructive">
        <AlertCircle className="w-16 h-16 text-destructive mx-auto mb-6" />
        <h1 className="text-4xl font-bold text-destructive mb-2">404</h1>
        <h2 className="text-xl font-bold text-foreground mb-6 tracking-widest">SECTOR_NOT_FOUND</h2>
        <p className="text-muted-foreground mb-8 font-mono text-sm">
          The requested coordinate lies outside known memory banks.
        </p>
        <Link href="/">
          <TButton variant="outline" className="w-full border-destructive text-destructive hover:bg-destructive/10">
            RETURN_TO_BASE
          </TButton>
        </Link>
      </div>
    </div>
  );
}
