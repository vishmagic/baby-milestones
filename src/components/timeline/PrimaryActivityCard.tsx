import type { Activity, MilestoneCategory } from "@/types";
import { Clock, Package, Lightbulb } from "lucide-react";
import { SourceChip, InspirationChip, RoutineChip } from "./SourceChips";

const CATEGORY_DOT: Record<MilestoneCategory, { color: string; tint: string; label: string }> = {
  Motor: { color: "oklch(0.55 0.16 145)", tint: "oklch(0.96 0.04 145)", label: "Motor" },
  Language: { color: "oklch(0.60 0.17 60)", tint: "oklch(0.96 0.04 60)", label: "Language" },
  "Social/Emotional": { color: "oklch(0.58 0.17 330)", tint: "oklch(0.97 0.03 330)", label: "Social" },
  Cognitive: { color: "oklch(0.55 0.17 280)", tint: "oklch(0.96 0.04 280)", label: "Cognitive" },
};

const DIFFICULTY_CLASS: Record<string, string> = {
  Easy: "bg-[oklch(0.94_0.06_145)] text-[oklch(0.40_0.14_145)]",
  Moderate: "bg-[oklch(0.94_0.06_60)] text-[oklch(0.42_0.15_60)]",
  Advanced: "bg-[oklch(0.93_0.05_330)] text-[oklch(0.40_0.14_330)]",
};

interface PrimaryActivityCardProps {
  activity: Activity;
}

export function PrimaryActivityCard({ activity }: PrimaryActivityCardProps) {
  return (
    <article className="flex flex-col h-full rounded-3xl border-2 border-muted bg-white p-6 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.08)]">
      {/* Header */}
      <div className="shrink-0">
        <div className="flex items-center gap-2 flex-wrap mb-3">
          {activity.linkedCategories.map((cat) => {
            const c = CATEGORY_DOT[cat];
            return (
              <span
                key={cat}
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide"
                style={{ backgroundColor: c.tint, color: c.color }}
              >
                <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: c.color }} />
                {c.label}
              </span>
            );
          })}
          <span
            className={`ml-auto rounded-full px-2.5 py-1 text-[10px] font-bold ${DIFFICULTY_CLASS[activity.difficulty]}`}
          >
            {activity.difficulty}
          </span>
        </div>

        <h3 className="font-heading text-xl font-extrabold leading-tight" style={{ color: "#1a1c1a" }}>
          {activity.title}
        </h3>

        <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {activity.durationMinutes} min
          </span>
          {activity.materials.length > 0 && (
            <span className="flex items-center gap-1">
              <Package className="h-3.5 w-3.5" />
              {activity.materials.length} item{activity.materials.length !== 1 ? "s" : ""}
            </span>
          )}
        </div>
      </div>

      {/* How-to */}
      <div className="mt-4 shrink-0">
        <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
          How to do it
        </p>
        <p className="text-sm leading-relaxed" style={{ color: "#1a1c1a" }}>
          {activity.description}
        </p>
      </div>

      {/* Materials */}
      {activity.materials.length > 0 && (
        <div className="mt-4 shrink-0">
          <p className="text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-1.5">
            What you&apos;ll need
          </p>
          <div className="flex flex-wrap gap-1.5">
            {activity.materials.map((m) => (
              <span
                key={m}
                className="rounded-full bg-muted px-2.5 py-0.5 text-xs text-foreground"
              >
                {m}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Tips */}
      {activity.tips && (
        <div
          className="mt-4 rounded-2xl px-4 py-3"
          style={{ backgroundColor: "#fff8dc" }}
        >
          <div className="flex items-start gap-2">
            <Lightbulb className="h-4 w-4 mt-0.5 shrink-0" style={{ color: "#8a6500" }} />
            <p className="text-xs leading-relaxed" style={{ color: "#5c4400" }}>
              {activity.tips}
            </p>
          </div>
        </div>
      )}

      {/* Source attribution row */}
      <div className="mt-auto pt-4 flex items-center gap-1.5 flex-wrap">
        <SourceChip source={activity.source} ageGroupId={activity.ageGroupIds[0]} />
        {activity.inspiredBy && <InspirationChip inspiredBy={activity.inspiredBy} />}
        {activity.routineIntegration && <RoutineChip />}
      </div>
    </article>
  );
}
