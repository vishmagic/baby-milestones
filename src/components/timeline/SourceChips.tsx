import type { DataSource, InspirationCredit, SourceName } from "@/types";
import { ExternalLink, Lightbulb, Repeat } from "lucide-react";

// Public CDC milestone URLs by age group (used when source is "CDC")
const CDC_BAND_URL: Partial<Record<string, string>> = {
  "0-2": "https://www.cdc.gov/act-early/milestones/2-months.html",
  "2-4": "https://www.cdc.gov/act-early/milestones/4-months.html",
  "4-6": "https://www.cdc.gov/act-early/milestones/6-months.html",
  "6-9": "https://www.cdc.gov/act-early/milestones/9-months.html",
  "9-12": "https://www.cdc.gov/act-early/milestones/1-year.html",
  "12-15": "https://www.cdc.gov/act-early/milestones/15-months.html",
  "15-18": "https://www.cdc.gov/act-early/milestones/18-months.html",
  "18-21": "https://www.cdc.gov/act-early/milestones/2-years.html",
  "21-24": "https://www.cdc.gov/act-early/milestones/2-years.html",
  "24-30": "https://www.cdc.gov/act-early/milestones/30-months.html",
  "30-36": "https://www.cdc.gov/act-early/milestones/3-years.html",
};

const SOURCE_LABEL: Record<SourceName | "Custom", string> = {
  CDC: "CDC",
  Pathways: "Pathways",
  Hopkins: "Hopkins",
  RaisingChildren: "Raising Children",
  AAP: "AAP",
  DevPsych: "Dev. Psych",
  Custom: "Custom",
};

// Tint pairs (bg, fg) for each source
const SOURCE_STYLE: Record<SourceName | "Custom", { bg: string; fg: string; border: string }> = {
  CDC: { bg: "oklch(0.95 0.04 250)", fg: "oklch(0.40 0.18 250)", border: "oklch(0.86 0.07 250)" },
  Pathways: { bg: "oklch(0.95 0.04 145)", fg: "oklch(0.38 0.14 145)", border: "oklch(0.85 0.07 145)" },
  Hopkins: { bg: "oklch(0.95 0.04 60)", fg: "oklch(0.42 0.14 60)", border: "oklch(0.85 0.07 60)" },
  RaisingChildren: { bg: "oklch(0.95 0.04 180)", fg: "oklch(0.40 0.12 180)", border: "oklch(0.85 0.06 180)" },
  AAP: { bg: "oklch(0.95 0.04 280)", fg: "oklch(0.40 0.14 280)", border: "oklch(0.85 0.07 280)" },
  DevPsych: { bg: "oklch(0.95 0.04 25)", fg: "oklch(0.45 0.15 25)", border: "oklch(0.85 0.07 25)" },
  Custom: { bg: "oklch(0.95 0.005 250)", fg: "oklch(0.45 0.02 250)", border: "oklch(0.88 0.01 250)" },
};

// ─── Source chip (primary attribution) ───────────────────────────────────────

interface SourceChipProps {
  source: DataSource;
  ageGroupId?: string;
  className?: string;
}

export function SourceChip({ source, ageGroupId, className = "" }: SourceChipProps) {
  const style = SOURCE_STYLE[source];
  const label = SOURCE_LABEL[source];

  // Resolve an external link when source has a canonical reference page
  const href =
    source === "CDC" && ageGroupId ? CDC_BAND_URL[ageGroupId] : undefined;

  const baseClasses =
    "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold tracking-wide";

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClasses} hover:underline ${className}`}
        style={{ backgroundColor: style.bg, color: style.fg, borderColor: style.border }}
        title={`Source: ${label}. Click to open ${label} reference.`}
      >
        {label}
        <ExternalLink className="h-2.5 w-2.5" />
      </a>
    );
  }

  return (
    <span
      className={`${baseClasses} ${className}`}
      style={{ backgroundColor: style.bg, color: style.fg, borderColor: style.border }}
      title={`Source: ${label}`}
    >
      {label}
    </span>
  );
}

// ─── Inspiration chip (💡 bulb credit) ───────────────────────────────────────

interface InspirationChipProps {
  inspiredBy: InspirationCredit;
  className?: string;
}

export function InspirationChip({ inspiredBy, className = "" }: InspirationChipProps) {
  const style = SOURCE_STYLE[inspiredBy.source];
  const label = SOURCE_LABEL[inspiredBy.source];
  const titleText = inspiredBy.title ? `${label}: ${inspiredBy.title}` : label;

  const baseClasses =
    "inline-flex items-center gap-1 rounded-full border border-dashed px-2 py-0.5 text-[10px] font-medium";

  if (inspiredBy.url) {
    return (
      <a
        href={inspiredBy.url}
        target="_blank"
        rel="noopener noreferrer"
        className={`${baseClasses} hover:underline ${className}`}
        style={{ backgroundColor: "transparent", color: style.fg, borderColor: style.border }}
        title={`Inspired by ${titleText}. Click to open source.`}
      >
        <Lightbulb className="h-2.5 w-2.5" />
        <span>Inspired by {label}</span>
        {inspiredBy.title && (
          <span className="opacity-70">· {inspiredBy.title}</span>
        )}
        <ExternalLink className="h-2.5 w-2.5" />
      </a>
    );
  }

  return (
    <span
      className={`${baseClasses} ${className}`}
      style={{ backgroundColor: "transparent", color: style.fg, borderColor: style.border }}
      title={`Inspired by ${titleText}`}
    >
      <Lightbulb className="h-2.5 w-2.5" />
      <span>Inspired by {label}</span>
      {inspiredBy.title && <span className="opacity-70">· {inspiredBy.title}</span>}
    </span>
  );
}

// ─── Routine integration chip ────────────────────────────────────────────────

export function RoutineChip({ className = "" }: { className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold ${className}`}
      style={{
        backgroundColor: "oklch(0.95 0.04 95)",
        color: "oklch(0.42 0.10 95)",
        borderColor: "oklch(0.85 0.06 95)",
      }}
      title="This is a routine integration — woven into daily life rather than a sit-down activity."
    >
      <Repeat className="h-2.5 w-2.5" />
      Routine integration
    </span>
  );
}
