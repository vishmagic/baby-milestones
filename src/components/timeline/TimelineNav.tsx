"use client";

import { useRef } from "react";
import type { AgeGroup, AgeGroupId } from "@/types";
import type { FocusMode } from "./FocusView";
import { cn } from "@/lib/utils";

interface TimelineNavProps {
  ageGroups: AgeGroup[];
  activeId: AgeGroupId;
  onSelect: (id: AgeGroupId) => void;
  mode: FocusMode;
  onModeChange: (mode: FocusMode) => void;
}

export function TimelineNav({
  ageGroups,
  activeId,
  onSelect,
  mode,
  onModeChange,
}: TimelineNavProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  const handleSelect = (id: AgeGroupId) => {
    onSelect(id);
    const pill = scrollRef.current?.querySelector(`[data-nav-id="${id}"]`);
    pill?.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
  };

  return (
    <nav
      aria-label="Timeline navigation"
      className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur-sm"
    >
      <div className="flex items-center gap-3 px-4 py-2">
        {/* Mode toggle (segmented) */}
        <div
          role="group"
          aria-label="Focus mode"
          className="shrink-0 inline-flex items-center gap-0.5 rounded-full bg-muted p-0.5"
        >
          <ModeButton
            active={mode === "milestone"}
            onClick={() => onModeChange("milestone")}
          >
            Milestones first
          </ModeButton>
          <ModeButton
            active={mode === "activity"}
            onClick={() => onModeChange("activity")}
          >
            Activities first
          </ModeButton>
        </div>

        <div className="h-5 w-px bg-border shrink-0" />

        {/* Age group pills */}
        <div
          ref={scrollRef}
          className="flex flex-1 gap-1.5 overflow-x-auto"
          style={{ scrollbarWidth: "none" }}
        >
          {ageGroups.map((ag) => {
            const isActive = ag.id === activeId;
            return (
              <button
                key={ag.id}
                data-nav-id={ag.id}
                onClick={() => handleSelect(ag.id)}
                aria-current={isActive ? "true" : undefined}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1 text-xs font-semibold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "bg-primary text-primary-foreground shadow-sm"
                    : "bg-muted text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                )}
              >
                {ag.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}

function ModeButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={cn(
        "rounded-full px-3 py-1 text-[11px] font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
        active
          ? "bg-white text-foreground shadow-sm"
          : "text-muted-foreground hover:text-foreground"
      )}
    >
      {children}
    </button>
  );
}
