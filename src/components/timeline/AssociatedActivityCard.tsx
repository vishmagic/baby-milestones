import type { Activity, MilestoneCategory } from "@/types";
import { Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { SourceChip, InspirationChip, RoutineChip } from "./SourceChips";

const CATEGORY_DOT: Record<MilestoneCategory, string> = {
  Motor: "bg-[oklch(0.55_0.16_145)]",
  Language: "bg-[oklch(0.60_0.17_60)]",
  "Social/Emotional": "bg-[oklch(0.58_0.17_330)]",
  Cognitive: "bg-[oklch(0.55_0.17_280)]",
};

const DIFFICULTY_CLASS: Record<string, string> = {
  Easy: "bg-[oklch(0.94_0.06_145)] text-[oklch(0.40_0.14_145)]",
  Moderate: "bg-[oklch(0.94_0.06_60)] text-[oklch(0.42_0.15_60)]",
  Advanced: "bg-[oklch(0.93_0.05_330)] text-[oklch(0.40_0.14_330)]",
};

interface AssociatedActivityCardProps {
  activity: Activity;
}

export function AssociatedActivityCard({ activity }: AssociatedActivityCardProps) {
  return (
    <article className="rounded-2xl border border-border bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-2 mb-2">
        <h4 className="font-heading text-sm font-bold leading-snug" style={{ color: "#1a1c1a" }}>
          {activity.title}
        </h4>
        <span
          className={cn(
            "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-bold",
            DIFFICULTY_CLASS[activity.difficulty]
          )}
        >
          {activity.difficulty}
        </span>
      </div>

      <p className="text-xs leading-relaxed text-muted-foreground line-clamp-3">
        {activity.description}
      </p>

      <div className="mt-3 flex items-center justify-between">
        <div className="flex gap-1">
          {activity.linkedCategories.map((cat) => (
            <span
              key={cat}
              title={cat}
              className={cn("h-2 w-2 rounded-full", CATEGORY_DOT[cat])}
            />
          ))}
        </div>
        <span className="flex items-center gap-1 text-[10px] text-muted-foreground">
          <Clock className="h-3 w-3" />
          {activity.durationMinutes}m
        </span>
      </div>

      {/* Source attribution row */}
      <div className="mt-3 pt-2 border-t border-border/50 flex items-center gap-1 flex-wrap">
        <SourceChip source={activity.source} ageGroupId={activity.ageGroupIds[0]} />
        {activity.inspiredBy && <InspirationChip inspiredBy={activity.inspiredBy} />}
        {activity.routineIntegration && <RoutineChip />}
      </div>
    </article>
  );
}
