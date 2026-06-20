"use client";

import { useEffect, useRef, useState } from "react";
import type { AgeGroupId } from "@/types";

export function useActiveAgeGroup(ids: AgeGroupId[]) {
  const [activeId, setActiveId] = useState<AgeGroupId>(ids[0]);
  const refs = useRef<Map<AgeGroupId, HTMLElement>>(new Map());

  const setRef = (id: AgeGroupId, el: HTMLElement | null) => {
    if (el) refs.current.set(id, el);
    else refs.current.delete(id);
  };

  useEffect(() => {
    const sections = ids
      .map((id) => ({ id, el: refs.current.get(id)! }))
      .filter((s) => s.el != null);

    if (sections.length === 0) return;

    // Use IntersectionObserver on the horizontal scroll container.
    // threshold: 0.5 means the section must be at least half visible.
    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the entry with the highest intersectionRatio
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          const id = visible[0].target.getAttribute(
            "data-age-group"
          ) as AgeGroupId;
          if (id) setActiveId(id);
        }
      },
      {
        // Root is the scroll container (the parent of these sections)
        root: sections[0]?.el?.parentElement ?? null,
        threshold: 0.5,
      }
    );

    sections.forEach(({ el }) => observer.observe(el));
    return () => observer.disconnect();
  }, [ids]);

  return { activeId, setRef };
}
