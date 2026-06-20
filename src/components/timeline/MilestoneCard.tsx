import type { Milestone } from "@/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { AbilityList } from "./AbilityList";
import { cn } from "@/lib/utils";
import { AlertTriangle, Star } from "lucide-react";

const SOURCE_LABELS: Record<string, string> = {
  CDC: "CDC",
  Pathways: "Pathways",
  Hopkins: "Hopkins",
  RaisingChildren: "Raising Children",
  AAP: "AAP",
};

interface MilestoneCardProps {
  milestone: Milestone;
  categoryColor: string;
}

export function MilestoneCard({ milestone, categoryColor }: MilestoneCardProps) {
  return (
    <Card
      className={cn(
        "border shadow-sm transition-shadow hover:shadow-md",
        milestone.isKeyMilestone && "ring-1 ring-primary/30"
      )}
    >
      <CardHeader className="pb-2 pt-4 px-4">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-start gap-2 min-w-0">
            {milestone.isKeyMilestone && (
              <Star
                className="mt-0.5 h-3.5 w-3.5 shrink-0 fill-amber-400 text-amber-400"
                aria-label="Key milestone"
              />
            )}
            <h3 className="font-heading text-sm font-bold leading-snug text-foreground">
              {milestone.title}
            </h3>
          </div>
          <Badge
            variant="outline"
            className="shrink-0 text-[10px] px-1.5 py-0 h-4 border"
            style={{ borderColor: categoryColor, color: categoryColor }}
          >
            {SOURCE_LABELS[milestone.source] ?? milestone.source}
          </Badge>
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed mt-1">
          {milestone.description}
        </p>
      </CardHeader>

      <CardContent className="px-4 pb-4">
        <AbilityList abilities={milestone.abilities} />

        {milestone.redFlag && (
          <details className="mt-3 group">
            <summary className="flex cursor-pointer items-center gap-1.5 text-xs font-medium text-destructive select-none list-none">
              <AlertTriangle className="h-3.5 w-3.5 shrink-0" />
              When to talk to your doctor
              <span className="ml-auto text-[10px] text-muted-foreground group-open:hidden">
                Expand
              </span>
            </summary>
            <p className="mt-2 rounded-md bg-destructive/8 px-3 py-2 text-xs text-destructive leading-relaxed">
              {milestone.redFlag}
            </p>
          </details>
        )}

        {milestone.clinicalNote && (
          <p className="mt-3 rounded-md bg-muted px-3 py-2 text-[11px] text-muted-foreground leading-relaxed italic">
            {milestone.clinicalNote}
          </p>
        )}
      </CardContent>
    </Card>
  );
}
