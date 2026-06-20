import type { Activity } from "@/types";
import { Clock, Package } from "lucide-react";
import { cn } from "@/lib/utils";

const DIFFICULTY_CLASSES: Record<string, string> = {
  Easy: "bg-[oklch(0.93_0.06_145)] text-[oklch(0.40_0.14_145)]",
  Moderate: "bg-[oklch(0.94_0.06_60)] text-[oklch(0.42_0.15_60)]",
  Advanced: "bg-[oklch(0.93_0.05_330)] text-[oklch(0.40_0.14_330)]",
};

const CATEGORY_DOT_CLASSES: Record<string, string> = {
  Motor: "bg-[oklch(0.55_0.16_145)]",
  Language: "bg-[oklch(0.60_0.17_60)]",
  "Social/Emotional": "bg-[oklch(0.58_0.17_330)]",
  Cognitive: "bg-[oklch(0.55_0.17_280)]",
};

interface ActivityCardProps {
  activity: Activity;
}

export function ActivityCard({ activity }: ActivityCardProps) {
  return (
    <div className="flex w-64 shrink-0 flex-col gap-2 rounded-xl border border-border bg-card p-3 shadow-sm hover:shadow-md transition-shadow">
      {/* Header row */}
      <div className="flex items-start justify-between gap-2">
        <p className="font-heading text-sm font-bold leading-snug text-foreground line-clamp-2">
          {activity.title}
        </p>
        <span
          className={cn(
            "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold",
            DIFFICULTY_CLASSES[activity.difficulty]
          )}
        >
          {activity.difficulty}
        </span>
      </div>

      {/* Description */}
      <p className="text-xs text-muted-foreground leading-relaxed line-clamp-3">
        {activity.description}
      </p>

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between gap-2">
        {/* Category dots */}
        <div className="flex gap-1">
          {activity.linkedCategories.map((cat) => (
            <span
              key={cat}
              title={cat}
              className={cn("h-2 w-2 rounded-full", CATEGORY_DOT_CLASSES[cat])}
            />
          ))}
        </div>

        <div className="flex items-center gap-2 text-[10px] text-muted-foreground">
          {activity.materials.length > 0 && (
            <span className="flex items-center gap-0.5">
              <Package className="h-3 w-3" />
              {activity.materials.length}
            </span>
          )}
          <span className="flex items-center gap-0.5">
            <Clock className="h-3 w-3" />
            {activity.durationMinutes}m
          </span>
        </div>
      </div>

      {/* Tips */}
      {activity.tips && (
        <p className="rounded-md bg-muted/60 px-2 py-1.5 text-[10px] text-muted-foreground italic leading-relaxed">
          💡 {activity.tips}
        </p>
      )}
    </div>
  );
}
