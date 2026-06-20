import { AGE_GROUPS } from "./ageGroups";
import { milestones_0_2 } from "./milestones/0-2";
import { milestones_2_4 } from "./milestones/2-4";
import { milestones_4_6 } from "./milestones/4-6";
import { milestones_6_9 } from "./milestones/6-9";
import { milestones_9_12 } from "./milestones/9-12";
import { milestones_12_15 } from "./milestones/12-15";
import { milestones_15_18 } from "./milestones/15-18";
import { milestones_18_21 } from "./milestones/18-21";
import { milestones_21_24 } from "./milestones/21-24";
import { milestones_24_30 } from "./milestones/24-30";
import { milestones_30_36 } from "./milestones/30-36";
import { activities as ALL_ACTIVITIES_INCLUDING_PENDING } from "./activities";

// Filter out review-pending activities from the public-facing data set.
// Drafts stay in the source file but don't render until isReviewPending = false.
const activities = ALL_ACTIVITIES_INCLUDING_PENDING.filter(
  (a) => !a.isReviewPending
);

// Exported separately so internal tooling / validation can see all of them.
export const activities_all = ALL_ACTIVITIES_INCLUDING_PENDING;
import type {
  AgeGroupId,
  AgeSectionData,
  Milestone,
  MilestoneCategory,
} from "@/types";

export { AGE_GROUPS };

const CATEGORIES: MilestoneCategory[] = [
  "Motor",
  "Language",
  "Social/Emotional",
  "Cognitive",
];

export const ALL_MILESTONES: Milestone[] = [
  ...milestones_0_2,
  ...milestones_2_4,
  ...milestones_4_6,
  ...milestones_6_9,
  ...milestones_9_12,
  ...milestones_12_15,
  ...milestones_15_18,
  ...milestones_18_21,
  ...milestones_21_24,
  ...milestones_24_30,
  ...milestones_30_36,
];

export function getAgeSectionData(id: AgeGroupId): AgeSectionData {
  const ageGroup = AGE_GROUPS.find((ag) => ag.id === id);
  if (!ageGroup) throw new Error(`Unknown age group: ${id}`);

  const sectionMilestones = ALL_MILESTONES.filter(
    (m) => m.ageGroupId === id
  );

  const milestonesByCategory = Object.fromEntries(
    CATEGORIES.map((cat) => [
      cat,
      sectionMilestones.filter((m) => m.category === cat),
    ])
  ) as AgeSectionData["milestonesByCategory"];

  const sectionActivities = activities.filter((a) =>
    a.ageGroupIds.includes(id)
  );

  return { ageGroup, milestonesByCategory, activities: sectionActivities };
}

export function getAllAgeSectionData(): AgeSectionData[] {
  return AGE_GROUPS.map((ag) => getAgeSectionData(ag.id));
}

export function getMilestoneById(id: string): Milestone | undefined {
  return ALL_MILESTONES.find((m) => m.id === id);
}
