"use client";

import { useState, useMemo, useRef, useLayoutEffect } from "react";
import type {
  AgeSectionData,
  Milestone,
  Activity,
  MilestoneCategory,
} from "@/types";
import { ALL_MILESTONES, AGE_GROUPS } from "@/data/index";
import { activities as ALL_ACTIVITIES } from "@/data/activities";
import { PrimaryMilestoneCard } from "./PrimaryMilestoneCard";
import { PrimaryActivityCard } from "./PrimaryActivityCard";
import { AssociatedActivityCard } from "./AssociatedActivityCard";
import { AssociatedMilestoneCard } from "./AssociatedMilestoneCard";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORY_ORDER: MilestoneCategory[] = [
  "Motor",
  "Language",
  "Social/Emotional",
  "Cognitive",
];

export type FocusMode = "milestone" | "activity";

interface FocusViewProps {
  data: AgeSectionData;
  mode: FocusMode;
}

export function FocusView({ data, mode }: FocusViewProps) {
  const milestones = useMemo(
    () =>
      CATEGORY_ORDER.flatMap((cat) => data.milestonesByCategory[cat] ?? []),
    [data]
  );
  const activitiesForAge = data.activities;
  const stackItems: (Milestone | Activity)[] =
    mode === "milestone" ? milestones : activitiesForAge;

  return (
    <FocusStack
      key={`${data.ageGroup.id}-${mode}`}
      mode={mode}
      stackItems={stackItems}
    />
  );
}

function FocusStack({
  mode,
  stackItems,
}: {
  mode: FocusMode;
  stackItems: (Milestone | Activity)[];
}) {
  const [index, setIndex] = useState(0);
  const total = stackItems.length;
  const safeIndex = Math.min(index, Math.max(0, total - 1));
  const current = stackItems[safeIndex];

  // Compute linked items (always called — hooks must run unconditionally)
  const linked = useMemo(() => {
    if (!current) return [];
    if (mode === "milestone") {
      const m = current as Milestone;
      return ALL_ACTIVITIES.filter((a) =>
        a.linkedMilestoneIds.includes(m.id)
      );
    } else {
      const a = current as Activity;
      return ALL_MILESTONES.filter((m) =>
        a.linkedMilestoneIds.includes(m.id)
      );
    }
  }, [current, mode]);

  if (!current) {
    return (
      <div className="flex flex-1 items-center justify-center text-sm text-muted-foreground">
        No {mode === "milestone" ? "milestones" : "activities"} for this age group yet.
      </div>
    );
  }

  const canPrev = safeIndex > 0;
  const canNext = safeIndex < total - 1;
  const goPrev = () => setIndex((i) => Math.max(0, i - 1));
  const goNext = () => setIndex((i) => Math.min(total - 1, i + 1));

  return (
    <div className="flex flex-col h-full min-h-0">
      <FocusStage mode={mode} current={current} linked={linked} />

      {/* Stack navigation */}
      <div className="shrink-0 px-6 pb-5 pt-2 flex items-center justify-center gap-4">
        <button
          onClick={goPrev}
          disabled={!canPrev}
          aria-label={`Previous ${mode}`}
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all",
            canPrev
              ? "border-border bg-white text-foreground hover:bg-muted shadow-sm hover:shadow"
              : "border-border/30 bg-muted/40 text-muted-foreground/40 cursor-not-allowed"
          )}
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-1.5 max-w-[300px] flex-wrap justify-center">
          {stackItems.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setIndex(i)}
              aria-label={`Go to item ${i + 1}`}
              className={cn(
                "h-1.5 rounded-full transition-all",
                i === safeIndex
                  ? "w-8 bg-foreground"
                  : "w-1.5 bg-muted-foreground/30 hover:bg-muted-foreground/60"
              )}
            />
          ))}
        </div>

        <span className="text-xs font-semibold tabular-nums text-muted-foreground min-w-[3rem] text-center">
          {safeIndex + 1} / {total}
        </span>

        <button
          onClick={goNext}
          disabled={!canNext}
          aria-label={`Next ${mode}`}
          className={cn(
            "inline-flex h-10 w-10 items-center justify-center rounded-full border transition-all",
            canNext
              ? "border-border bg-white text-foreground hover:bg-muted shadow-sm hover:shadow"
              : "border-border/30 bg-muted/40 text-muted-foreground/40 cursor-not-allowed"
          )}
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}

// ─── Stage: primary centered + secondaries floating right + SVG branches ────

interface FocusStageProps {
  mode: FocusMode;
  current: Milestone | Activity;
  linked: (Milestone | Activity)[];
}

function FocusStage({ mode, current, linked }: FocusStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const primaryRef = useRef<HTMLDivElement>(null);
  const secondaryRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [paths, setPaths] = useState<{ d: string; from: P; to: P }[]>([]);
  const [containerSize, setContainerSize] = useState({ w: 0, h: 0 });

  useLayoutEffect(() => {
    function measure() {
      const c = containerRef.current;
      const p = primaryRef.current;
      if (!c || !p) return;
      const cRect = c.getBoundingClientRect();
      const pRect = p.getBoundingClientRect();
      const from: P = {
        x: pRect.right - cRect.left - 4,
        y: pRect.top + pRect.height / 2 - cRect.top,
      };

      const next = secondaryRefs.current
        .map((el) => {
          if (!el) return null;
          const sRect = el.getBoundingClientRect();
          const to: P = {
            x: sRect.left - cRect.left + 4,
            y: sRect.top + sRect.height / 2 - cRect.top,
          };
          return { d: bezier(from, to), from, to };
        })
        .filter((x): x is { d: string; from: P; to: P } => x !== null);

      setPaths(next);
      setContainerSize({ w: cRect.width, h: cRect.height });
    }
    measure();
    const ro = new ResizeObserver(measure);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [current.id, linked.length]);

  // Reset secondary refs array when count changes
  secondaryRefs.current = secondaryRefs.current.slice(0, linked.length);

  return (
    <div
      ref={containerRef}
      className="relative flex-1 min-h-0 w-full overflow-hidden"
    >
      {/* SVG branches layer */}
      <svg
        aria-hidden
        className="absolute inset-0 pointer-events-none"
        width={containerSize.w}
        height={containerSize.h}
      >
        <defs>
          <linearGradient id="branch-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#864e5a" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#864e5a" stopOpacity="0.25" />
          </linearGradient>
        </defs>
        {paths.map((p, i) => (
          <g key={i}>
            <path
              d={p.d}
              stroke="url(#branch-gradient)"
              strokeWidth={1.75}
              fill="none"
              strokeLinecap="round"
              style={{
                strokeDasharray: 800,
                strokeDashoffset: 800,
                animation: `draw-branch 700ms ${i * 80}ms ease-out forwards`,
              }}
            />
            <circle
              cx={p.from.x}
              cy={p.from.y}
              r={3}
              fill="#864e5a"
              opacity="0"
              style={{ animation: `fade-in 300ms ${i * 80 + 300}ms ease-out forwards` }}
            />
            <circle
              cx={p.to.x}
              cy={p.to.y}
              r={4}
              fill="#fff"
              stroke="#864e5a"
              strokeWidth={1.5}
              opacity="0"
              style={{ animation: `fade-in 300ms ${i * 80 + 600}ms ease-out forwards` }}
            />
          </g>
        ))}
      </svg>

      <style>{`
        @keyframes draw-branch {
          to { stroke-dashoffset: 0; }
        }
        @keyframes fade-in {
          to { opacity: 1; }
        }
      `}</style>

      {/* Primary at center */}
      <div
        ref={primaryRef}
        className="
          absolute top-1/2 -translate-y-1/2
          left-1/2 -translate-x-1/2
          w-[min(560px,calc(100vw-2rem))]
          h-[min(620px,100%-2rem)]
          animate-in fade-in zoom-in-95 duration-300
        "
        key={current.id}
      >
        {mode === "milestone" ? (
          <PrimaryMilestoneCard milestone={current as Milestone} />
        ) : (
          <PrimaryActivityCard activity={current as Activity} />
        )}
      </div>

      {/* Secondary stack — anchored to the right of primary */}
      {linked.length > 0 && (
        <div
          className="
            absolute top-1/2 -translate-y-1/2
            left-[calc(50%+min(280px,calc(50vw-1rem))+72px)]
            w-[320px]
            max-h-[calc(100%-2rem)]
            overflow-y-auto pr-2 -mr-2
            flex flex-col gap-4
          "
          style={{ scrollbarWidth: "thin" }}
        >
          {linked.map((item, i) => (
            <div
              key={item.id}
              ref={(el) => {
                secondaryRefs.current[i] = el;
              }}
              className="animate-in fade-in slide-in-from-right-2"
              style={{ animationDelay: `${i * 80 + 400}ms`, animationFillMode: "both" }}
            >
              {mode === "milestone" ? (
                <AssociatedActivityCard activity={item as Activity} />
              ) : (
                <AssociatedMilestoneCardWithAge milestone={item as Milestone} />
              )}
            </div>
          ))}
        </div>
      )}

      {/* Empty state when no linked content */}
      {linked.length === 0 && (
        <div
          className="
            absolute top-1/2 -translate-y-1/2
            left-[calc(50%+min(280px,calc(50vw-1rem))+72px)]
            w-[280px]
            flex items-center
          "
        >
          <div className="rounded-2xl border border-dashed border-border bg-muted/30 px-4 py-5 text-center">
            <p className="text-xs font-semibold text-muted-foreground">
              No linked {mode === "milestone" ? "activities" : "milestones"} yet
            </p>
            <p className="mt-1 text-[10px] text-muted-foreground/70">
              More content is being curated.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function AssociatedMilestoneCardWithAge({ milestone }: { milestone: Milestone }) {
  const ag = AGE_GROUPS.find((g) => g.id === milestone.ageGroupId);
  return <AssociatedMilestoneCard milestone={milestone} ageLabel={ag?.label} />;
}

// ─── Bezier helpers ──────────────────────────────────────────────────────────

interface P {
  x: number;
  y: number;
}

function bezier(from: P, to: P): string {
  const dx = Math.max(40, (to.x - from.x) * 0.55);
  const c1x = from.x + dx;
  const c2x = to.x - dx;
  return `M ${from.x} ${from.y} C ${c1x} ${from.y}, ${c2x} ${to.y}, ${to.x} ${to.y}`;
}
