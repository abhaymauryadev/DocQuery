import type { Confidence } from "@/types";
import { cn } from "@/lib/utils";

export const CONFIDENCE_CONFIG: Record<
  Confidence,
  { label: string; color: string; dot: string; hex: string }
> = {
  HIGH: { label: "High", color: "text-verified", dot: "bg-verified", hex: "var(--color-verified)" },
  MEDIUM: { label: "Medium", color: "text-steady", dot: "bg-steady", hex: "var(--color-steady)" },
  LOW: { label: "Low", color: "text-flag", dot: "bg-flag", hex: "var(--color-flag)" },
  NOT_FOUND: { label: "Not found", color: "text-flag", dot: "bg-flag", hex: "var(--color-flag)" },
};
const config = CONFIDENCE_CONFIG;

export function ConfidenceBadge({
  confidence,
  className,
}: {
  confidence: Confidence;
  className?: string;
}) {
  const { label, color } = config[confidence];

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-[4px] border border-rule-2 px-2 py-0.5 text-xs font-medium",
        color,
        className,
      )}
    >
      {label}
    </span>
  );
}
