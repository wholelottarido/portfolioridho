import { cn } from "@/lib/utils";

type SkillBadgeProps = {
  label: string;
  className?: string;
};

export function SkillBadge({ label, className }: SkillBadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-slate-200 bg-white/70 px-3 py-1 text-xs font-medium text-slate-700 shadow-sm",
        className
      )}
    >
      {label}
    </span>
  );
}
