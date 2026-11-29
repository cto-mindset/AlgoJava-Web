import { IconTerminal2 } from "@tabler/icons-react";
import { CopyButton } from "./CopyButton";

interface CodeBlockProps {
  code: string;
  label?: string;
}

export function CodeBlock({ code, label }: CodeBlockProps) {
  return (
    <div className="overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--bg-code)] text-slate-100">
      <div className="flex items-center justify-between border-b border-white/10 bg-white/[0.03] px-3.5 py-2">
        <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
          <IconTerminal2 size={14} className="text-[var(--accent-light)]" />
          <span>{label ?? "Terminal"}</span>
        </div>
        <CopyButton
          text={code}
          className="!border-white/15 !bg-white/5 !text-slate-200 hover:!bg-white/10"
        />
      </div>
      <pre className="overflow-x-auto px-4 py-3 text-[13px] leading-relaxed text-slate-100">
        <code>{code}</code>
      </pre>
    </div>
  );
}
