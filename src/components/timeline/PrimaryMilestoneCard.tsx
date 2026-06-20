"use client";

import { useState } from "react";
import type { Milestone, MilestoneCategory } from "@/types";
import { Star, AlertTriangle, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import { SourceChip, InspirationChip } from "./SourceChips";

const CATEGORY_CONFIG: Record<
  MilestoneCategory,
  { label: string; color: string; tint: string }
> = {
  Motor: { label: "Motor", color: "oklch(0.55 0.16 145)", tint: "oklch(0.96 0.04 145)" },
  Language: { label: "Language", color: "oklch(0.60 0.17 60)", tint: "oklch(0.96 0.04 60)" },
  "Social/Emotional": { label: "Social", color: "oklch(0.58 0.17 330)", tint: "oklch(0.97 0.03 330)" },
  Cognitive: { label: "Cognitive", color: "oklch(0.55 0.17 280)", tint: "oklch(0.96 0.04 280)" },
};

const SOURCE_LABELS: Record<string, string> = {
  CDC: "CDC",
  Pathways: "Pathways",
  Hopkins: "Hopkins",
  RaisingChildren: "Raising Children",
  AAP: "AAP",
};

interface PrimaryMilestoneCardProps {
  milestone: Milestone;
}

export function PrimaryMilestoneCard({ milestone }: PrimaryMilestoneCardProps) {
  const [expandedAbility, setExpandedAbility] = useState<string | null>(null);
  const config = CATEGORY_CONFIG[milestone.category];

  return (
    <article
      className="flex flex-col h-full rounded-3xl border-2 bg-white p-6 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.08)]"
      style={{ borderColor: config.tint }}
    >
      {/* Header */}
      <div className="shrink-0">
        <div className="flex items-center gap-2 mb-3">
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-wide"
            style={{ backgroundColor: config.tint, color: config.color }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: config.color }}
            />
            {config.label}
          </span>
          {milestone.isKeyMilestone && (
            <span
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold"
              style={{ backgroundColor: "#fff4cc", color: "#8a6500" }}
            >
              <Star className="h-2.5 w-2.5 fill-current" />
              Key milestone
            </span>
          )}
          <div className="ml-auto flex items-center gap-1.5 flex-wrap justify-end">
            <SourceChip source={milestone.source} ageGroupId={milestone.ageGroupId} />
            {milestone.inspiredBy && <InspirationChip inspiredBy={milestone.inspiredBy} />}
          </div>
        </div>

        <h3
          className="font-heading text-xl font-extrabold leading-tight"
          style={{ color: "#1a1c1a" }}
        >
          {milestone.title}
        </h3>

        <p className="mt-2 text-sm leading-relaxed" style={{ color: "#514345" }}>
          {milestone.description}
        </p>
      </div>

      {/* Abilities */}
      <div className="mt-5 flex-1 min-h-0 overflow-hidden flex flex-col">
        <p className="shrink-0 text-[11px] font-bold uppercase tracking-wider text-muted-foreground mb-2">
          Observable abilities ({milestone.abilities.length})
        </p>
        <ol className="flex-1 space-y-1.5 overflow-y-auto pr-1" style={{ scrollbarWidth: "thin" }}>
          {milestone.abilities.map((ability, i) => {
            const isOpen = expandedAbility === ability.id;
            return (
              <li
                key={ability.id}
                className="rounded-xl border border-border bg-muted/30 overflow-hidden"
              >
                <button
                  onClick={() =>
                    setExpandedAbility((id) => (id === ability.id ? null : ability.id))
                  }
                  className="w-full flex items-start gap-2.5 px-3 py-2 text-left hover:bg-muted/60 transition-colors"
                >
                  <span
                    className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full text-[10px] font-bold"
                    style={{ backgroundColor: config.tint, color: config.color }}
                  >
                    {i + 1}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span
                      className={cn(
                        "text-sm font-semibold leading-snug",
                        ability.isEmergingSkill && "italic"
                      )}
                      style={{ color: "#1a1c1a" }}
                    >
                      {ability.title}
                      {ability.isEmergingSkill && (
                        <span className="ml-1.5 text-[10px] font-normal not-italic text-muted-foreground">
                          (emerging)
                        </span>
                      )}
                    </span>
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform mt-1",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                {isOpen && (
                  <div className="px-3 pb-2.5 pt-0.5 border-t border-border bg-background">
                    <p className="text-xs leading-relaxed text-muted-foreground">
                      {ability.description}
                    </p>
                    <p className="mt-1.5 text-[10px] font-semibold uppercase tracking-wide text-muted-foreground/70">
                      {SOURCE_LABELS[ability.source] ?? ability.source}
                    </p>
                  </div>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      {/* Red flag */}
      {milestone.redFlag && (
        <details className="shrink-0 mt-3 group">
          <summary className="flex items-center gap-1.5 cursor-pointer text-xs font-semibold text-destructive select-none list-none">
            <AlertTriangle className="h-3.5 w-3.5" />
            When to talk to your doctor
            <ChevronDown className="ml-auto h-3.5 w-3.5 transition-transform group-open:rotate-180" />
          </summary>
          <p className="mt-1.5 rounded-lg bg-destructive/8 px-3 py-2 text-xs leading-relaxed text-destructive">
            {milestone.redFlag}
          </p>
        </details>
      )}
    </article>
  );
}
