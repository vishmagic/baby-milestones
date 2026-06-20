import type { AgeSectionData } from "@/types";
import { FocusView, type FocusMode } from "./FocusView";

interface AgeSectionProps {
  data: AgeSectionData;
  mode: FocusMode;
  sectionRef?: React.Ref<HTMLElement>;
}

export function AgeSection({ data, mode, sectionRef }: AgeSectionProps) {
  const { ageGroup, milestonesByCategory, activities } = data;
  const totalMilestones = Object.values(milestonesByCategory).reduce(
    (sum, arr) => sum + arr.length,
    0
  );
  const totalActivities = activities.length;

  return (
    <section
      ref={sectionRef as React.Ref<HTMLElement>}
      id={`age-${ageGroup.id}`}
      data-age-group={ageGroup.id}
      className="w-screen shrink-0 snap-start flex flex-col h-full"
      aria-label={`Milestones for ${ageGroup.label}`}
    >
      {/* Section header */}
      <div className="shrink-0 flex items-baseline gap-3 px-6 pt-4 pb-3">
        <h2 className="font-heading text-xl font-extrabold" style={{ color: "#1a1c1a" }}>
          {ageGroup.label}
        </h2>
        <span className="text-xs text-muted-foreground">
          {totalMilestones} milestone{totalMilestones !== 1 ? "s" : ""}
          {totalActivities > 0 && ` · ${totalActivities} activit${totalActivities !== 1 ? "ies" : "y"}`}
        </span>
      </div>

      <FocusView data={data} mode={mode} />
    </section>
  );
}
