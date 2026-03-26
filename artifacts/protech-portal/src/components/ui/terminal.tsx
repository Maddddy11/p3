import * as React from "react";
import { cn } from "@/lib/utils";

export const TButton = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'destructive' | 'outline' }>(({ className, variant = 'outline', ...props }, ref) => {
  const variants = {
    primary: "bg-primary text-primary-foreground border-primary hover:bg-transparent hover:text-primary",
    destructive: "bg-destructive text-destructive-foreground border-destructive hover:bg-transparent hover:text-destructive",
    outline: "bg-transparent text-foreground border-border hover:border-primary hover:text-primary",
  };

  return (
    <button
      ref={ref}
      className={cn(
        "border-2 px-4 py-2 font-bold tracking-widest uppercase transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        className
      )}
      {...props}
    >
      [ {props.children} ]
    </button>
  );
});
TButton.displayName = "TButton";

export const TInput = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        "w-full bg-input border-2 border-border px-3 py-2 text-foreground font-mono placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:shadow-[0_0_10px_rgba(0,255,100,0.2)] transition-all",
        className
      )}
      {...props}
    />
  );
});
TInput.displayName = "TInput";

export const TLabel = React.forwardRef<HTMLLabelElement, React.LabelHTMLAttributes<HTMLLabelElement>>(({ className, ...props }, ref) => {
  return (
    <label
      ref={ref}
      className={cn("block text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1", className)}
      {...props}
    />
  );
});
TLabel.displayName = "TLabel";

export const TTextarea = React.forwardRef<HTMLTextAreaElement, React.TextareaHTMLAttributes<HTMLTextAreaElement>>(({ className, ...props }, ref) => {
  return (
    <textarea
      ref={ref}
      className={cn(
        "w-full bg-input border-2 border-border px-3 py-2 text-foreground font-mono placeholder:text-muted-foreground focus:outline-none focus:border-primary focus:shadow-[0_0_10px_rgba(0,255,100,0.2)] transition-all resize-y min-h-[100px]",
        className
      )}
      {...props}
    />
  );
});
TTextarea.displayName = "TTextarea";

export const TTable = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={cn("w-full overflow-x-auto border-2 border-border", className)}>
    <table className="w-full text-left border-collapse text-sm">
      {children}
    </table>
  </div>
);

export const TTh = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <th className={cn("border-b-2 border-border p-3 font-bold uppercase tracking-wider text-muted-foreground bg-muted/50", className)}>
    {children}
  </th>
);

export const TTd = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <td className={cn("border-b border-border/50 p-3", className)}>
    {children}
  </td>
);
