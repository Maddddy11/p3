import * as React from "react";
import { cn } from "@/lib/utils";

export const TButton = React.forwardRef<HTMLButtonElement, React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'destructive' | 'outline' | 'ghost' }>(({ className, variant = 'outline', children, ...props }, ref) => {
  const variants = {
    primary: "bg-primary text-white border-primary hover:bg-[#0043ce] active:bg-[#002d9c]",
    destructive: "bg-[#da1e28] text-white border-[#da1e28] hover:bg-[#b81922]",
    outline: "bg-white text-primary border-primary hover:bg-[#edf5ff] active:bg-[#d0e2ff]",
    ghost: "bg-transparent text-[#525252] border-[#e0e0e0] hover:bg-[#f4f4f4]",
  };

  return (
    <button
      ref={ref}
      className={cn(
        "border px-4 py-2.5 font-semibold text-sm tracking-wide transition-colors duration-150 disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
});
TButton.displayName = "TButton";

export const TInput = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(({ className, ...props }, ref) => {
  return (
    <input
      ref={ref}
      className={cn(
        "w-full bg-[#f4f4f4] border-0 border-b-2 border-[#8d8d8d] px-4 py-3 text-[#161616] placeholder:text-[#a8a8a8] focus:outline-none focus:border-primary focus:bg-white transition-all text-base",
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
      className={cn("block text-xs font-semibold text-[#525252] uppercase tracking-wider mb-1", className)}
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
        "w-full bg-[#f4f4f4] border-0 border-b-2 border-[#8d8d8d] px-4 py-3 text-[#161616] placeholder:text-[#a8a8a8] focus:outline-none focus:border-primary focus:bg-white transition-all resize-none min-h-[80px] text-base",
        className
      )}
      {...props}
    />
  );
});
TTextarea.displayName = "TTextarea";

export const TTable = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <div className={cn("w-full overflow-x-auto border border-[#e0e0e0]", className)}>
    <table className="w-full text-left border-collapse text-sm">
      {children}
    </table>
  </div>
);

export const TTh = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <th className={cn("border-b border-[#e0e0e0] p-3 font-semibold uppercase tracking-wider text-[#525252] bg-[#f4f4f4] text-xs", className)}>
    {children}
  </th>
);

export const TTd = ({ children, className }: { children: React.ReactNode, className?: string }) => (
  <td className={cn("border-b border-[#e0e0e0] p-3 text-[#161616]", className)}>
    {children}
  </td>
);
