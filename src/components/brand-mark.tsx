import { cn } from "@/lib/utils";

export function BrandMark({
  inverted = false,
  compact = false,
  className,
}: {
  inverted?: boolean;
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="grid size-9 shrink-0 place-items-center rounded-[11px] bg-mint text-navy shadow-[0_8px_24px_rgb(53_211_177/0.16)]">
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          className="size-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        >
          <path d="M5 18v-5M10 18V8M15 18V5M20 18v-7" />
        </svg>
      </span>
      {!compact && (
        <span
          className={cn(
            "text-[17px] font-semibold tracking-[-0.03em]",
            inverted ? "text-white" : "text-navy",
          )}
        >
          PreBuy <span className={inverted ? "text-mint" : "text-mint-dark"}>Copilot</span>
        </span>
      )}
    </span>
  );
}
