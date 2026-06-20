"use client";

import { useCallback, useRef, useState } from "react";
import type { AgeSectionData, AgeGroupId } from "@/types";
import { useActiveAgeGroup } from "@/hooks/useActiveAgeGroup";
import { TimelineNav } from "./TimelineNav";
import { AgeSection } from "./AgeSection";
import { AGE_GROUPS } from "@/data/ageGroups";
import type { FocusMode } from "./FocusView";

interface TimelineProps {
  sections: AgeSectionData[];
  initialAgeGroupId?: AgeGroupId;
}

// Heights of fixed chrome: site header (56px = h-14) + timeline nav (~44px) = ~100px = 6.25rem
const CONTENT_HEIGHT = "calc(100dvh - 6.25rem)";

export function Timeline({ sections }: TimelineProps) {
  const ids = AGE_GROUPS.map((ag) => ag.id);
  const { activeId, setRef } = useActiveAgeGroup(ids);
  const sectionEls = useRef<Map<AgeGroupId, HTMLElement>>(new Map());
  const [mode, setMode] = useState<FocusMode>("milestone");

  const handleSelect = useCallback((id: AgeGroupId) => {
    const el = sectionEls.current.get(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "start" });
    }
  }, []);

  const setSectionRef = useCallback(
    (id: AgeGroupId, el: HTMLElement | null) => {
      if (el) sectionEls.current.set(id, el);
      else sectionEls.current.delete(id);
      setRef(id, el);
    },
    [setRef]
  );

  return (
    <div className="flex flex-col">
      <TimelineNav
        ageGroups={AGE_GROUPS}
        activeId={activeId}
        onSelect={handleSelect}
        mode={mode}
        onModeChange={setMode}
      />

      {/* Snap-scroll container — exactly fills remaining viewport */}
      <div
        className="flex overflow-x-auto snap-x snap-mandatory"
        style={{ height: CONTENT_HEIGHT, scrollbarWidth: "none" }}
        role="region"
        aria-label="Milestone timeline"
      >
        {sections.map((section) => (
          <AgeSection
            key={section.ageGroup.id}
            data={section}
            mode={mode}
            sectionRef={(el) =>
              setSectionRef(section.ageGroup.id, el as HTMLElement | null)
            }
          />
        ))}
      </div>
    </div>
  );
}
