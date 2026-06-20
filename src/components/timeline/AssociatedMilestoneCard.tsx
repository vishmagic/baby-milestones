import type { Milestone, MilestoneCategory } from "@/types";
import { Star } from "lucide-react";
import { SourceChip, InspirationChip } from "./SourceChips";

const CATEGORY_CONFIG: Record<MilestoneCategory, { color: string; tint: string; label: string }> = {
  Motor: { color: "oklch(0.55 0.16 145)", tint: "oklch(0.96 0.04 145)", label: "Motor" },
  Language: { color: "oklch(0.60 0.17 60)", tint: "oklch(0.96 0.04 60)", label: "Language" },
  "Social/Emotional": { color: "oklch(0.58 0.17 330)", tint: "oklch(0.97 0.03 330)", label: "Social" },
  Cognitive: { color: "oklch(0.55 0.17 280)", tint: "oklch(0.96 0.04 280)", label: "Cognitive" },
};

interface AssociatedMilestoneCardProps {
  milestone: Milestone;
  ageLabel?: string; // optional, e.g. "6-9 months" when the milestone is from a different age
}

export function AssociatedMilestoneCard({
  milestone,
  ageLabel,
}: AssociatedMilestoneCardProps) {
  const config = CATEGORY_CONFIG[milestone.category];

  return (
    <article className="rounded-2xl border border-border bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-center gap-2 flex-wrap mb-2">
        <span
          className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide"
          style={{ backgroundColor: config.tint, color: config.color }}
        >
          <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: config.color }} />
          {config.label}
        </span>
        {milestone.isKeyMilestone && (
          <Star className="h-3 w-3 fill-amber-400 text-amber-400" aria-label="Key milestone" />
        )}
        {ageLabel && (
          <span className="ml-auto text-[10px] font-medium text-muted-foreground">
            {ageLabel}
          </span>
        )}
      </div>

      <h4 className="font-heading text-sm font-bold leading-snug" style={{ color: "#1a1c1a" }}>
        {milestone.title}
      </h4>
      <p className="mt-1 text-xs leading-relaxed text-muted-foreground line-clamp-2">
        {milestone.description}
      </p>

      <p className="mt-2 text-[10px] text-muted-foreground">
        {milestone.abilities.length} observable abilit
        {milestone.abilities.length !== 1 ? "ies" : "y"}
      </p>

      <div className="mt-3 pt-2 border-t border-border/50 flex items-center gap-1 flex-wrap">
        <SourceChip source={milestone.source} ageGroupId={milestone.ageGroupId} />
        {milestone.inspiredBy && <InspirationChip inspiredBy={milestone.inspiredBy} />}
      </div>
    </article>
  );
}
