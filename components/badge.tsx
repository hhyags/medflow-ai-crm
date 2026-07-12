import { cn, statusTone } from "@/lib/utils";

export function Badge({ children, tone = "slate" }: { children: React.ReactNode; tone?: string }) {
  return (
    <span className={cn("inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1", statusTone(tone))}>
      {children}
    </span>
  );
}
