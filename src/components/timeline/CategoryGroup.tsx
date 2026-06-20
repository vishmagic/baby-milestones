import type { Milestone, MilestoneCategory } from "@/types";
import { MilestoneCard } from "./MilestoneCard";

const CATEGORY_CONFIG: Record<
  MilestoneCategory,
  { label: string; color: string; bgClass: string; dotClass: string }
> = {
  Motor: {
    label: "Motor",
    color: "oklch(0.55 0.16 145)",
    bgClass: "bg-[oklch(0.94_0.06_145)]",
    dotClass: "bg-[oklch(0.55_0.16_145)]",
  },
  Language: {
    label: "Language",
    color: "oklch(0.60 0.17 60)",
    bgClass: "bg-[oklch(0.95_0.06_60)]",
    dotClass: "bg-[oklch(0.60_0.17_60)]",
  },
  "Social/Emotional": {
    label: "Social & Emotional",
    color: "oklch(0.58 0.17 330)",
    bgClass: "bg-[oklch(0.95_0.05_330)]",
    dotClass: "bg-[oklch(0.58_0.17_330)]",
  },
  Cognitive: {
    label: "Cognitive",
    color: "oklch(0.55 0.17 280)",
    bgClass: "bg-[oklch(0.94_0.06_280)]",
    dotClass: "bg-[oklch(0.55_0.17_280)]",
  },
};

interface CategoryGroupProps {
  category: MilestoneCategory;
  milestones: Milestone[];
}

export function CategoryGroup({ category, milestones }: CategoryGroupProps) {
  if (milestones.length === 0) return null;
  const config = CATEGORY_CONFIG[category];

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Sticky column header */}
      <div className="shrink-0 flex items-center gap-2 px-4 py-3 border-b border-border bg-background sticky top-0 z-10">
        <span className={`h-2 w-2 rounded-full ${config.dotClass}`} />
        <span
          className="text-xs font-bold"
          style={{ color: config.color }}
        >
          {config.label}
        </span>
        <span className="ml-auto text-[10px] text-muted-foreground">
          {milestones.length}
        </span>
      </div>

      {/* Scrollable cards area */}
      <div className="flex-1 overflow-y-auto px-4 py-3 space-y-3">
        {milestones.map((m) => (
          <MilestoneCard
            key={m.id}
            milestone={m}
            categoryColor={config.color}
          />
        ))}
      </div>
    </div>
  );
}
