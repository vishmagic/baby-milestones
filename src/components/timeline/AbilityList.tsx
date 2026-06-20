import type { Ability } from "@/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

const SOURCE_LABELS: Record<string, string> = {
  CDC: "CDC",
  Pathways: "Pathways",
  Hopkins: "Hopkins",
  RaisingChildren: "Raising Children",
  AAP: "AAP",
};

const SOURCE_CLASSES: Record<string, string> = {
  CDC: "bg-[oklch(0.93_0.04_250)] text-[oklch(0.35_0.15_250)] border-[oklch(0.80_0.08_250)]",
  Pathways: "bg-[oklch(0.93_0.04_145)] text-[oklch(0.35_0.12_145)] border-[oklch(0.80_0.07_145)]",
  Hopkins: "bg-[oklch(0.94_0.05_60)] text-[oklch(0.40_0.14_60)] border-[oklch(0.82_0.08_60)]",
  RaisingChildren: "bg-[oklch(0.93_0.04_180)] text-[oklch(0.35_0.10_180)] border-[oklch(0.80_0.06_180)]",
  AAP: "bg-[oklch(0.93_0.04_280)] text-[oklch(0.35_0.12_280)] border-[oklch(0.80_0.07_280)]",
};

interface AbilityListProps {
  abilities: Ability[];
}

export function AbilityList({ abilities }: AbilityListProps) {
  if (abilities.length === 0) return null;

  return (
    <div className="mt-3 space-y-2">
      <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        Abilities
      </p>
      <ol className="space-y-2">
        {abilities.map((ability, i) => (
          <li key={ability.id} className="flex items-start gap-2.5">
            <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-muted text-[10px] font-bold text-muted-foreground">
              {i + 1}
            </span>
            <div className="flex-1 min-w-0">
              <div className="flex flex-wrap items-center gap-1.5">
                <span
                  className={cn(
                    "text-sm font-medium leading-snug text-foreground",
                    ability.isEmergingSkill && "italic"
                  )}
                >
                  {ability.title}
                  {ability.isEmergingSkill && (
                    <span className="ml-1 text-xs font-normal not-italic text-muted-foreground">
                      (emerging)
                    </span>
                  )}
                </span>
                <Badge
                  variant="outline"
                  className={cn(
                    "text-[10px] px-1.5 py-0 h-4 border",
                    SOURCE_CLASSES[ability.source] ?? ""
                  )}
                >
                  {SOURCE_LABELS[ability.source] ?? ability.source}
                </Badge>
              </div>
              <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
                {ability.description}
              </p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
