// ─── Age Groups ──────────────────────────────────────────────────────────────

export type AgeGroupId =
  | "0-2"
  | "2-4"
  | "4-6"
  | "6-9"
  | "9-12"
  | "12-15"
  | "15-18"
  | "18-21"
  | "21-24"
  | "24-30"
  | "30-36";

export interface AgeGroup {
  id: AgeGroupId;
  label: string;
  shortLabel: string;
  startMonth: number;
  endMonth: number;
}

// ─── Categories ──────────────────────────────────────────────────────────────

export type MilestoneCategory =
  | "Motor"
  | "Language"
  | "Social/Emotional"
  | "Cognitive";

// ─── Source attribution model ────────────────────────────────────────────────
// `source` = who wrote the body text. "Custom" when we wrote our own.
// `inspiredBy` = optional credit when our text is adapted from an external source.

export type SourceName =
  | "CDC"
  | "Pathways"
  | "Hopkins"
  | "RaisingChildren"
  | "AAP"
  | "DevPsych";

export type DataSource = SourceName | "Custom";

// Legacy alias for backward compatibility with existing data files
export type AbilityOrMilestoneSource = DataSource;

export interface InspirationCredit {
  source: SourceName;
  title?: string;
  url?: string;
}

// ─── Ability ─────────────────────────────────────────────────────────────────

export interface Ability {
  id: string;
  milestoneId: string;
  ageGroupId: AgeGroupId;
  title: string;
  description: string;
  source: DataSource;
  inspiredBy?: InspirationCredit;
  orderInMilestone: number;
  isEmergingSkill?: boolean;
}

// ─── Milestone ───────────────────────────────────────────────────────────────

export interface Milestone {
  id: string;
  ageGroupId: AgeGroupId;
  category: MilestoneCategory;
  title: string;
  description: string;
  source: DataSource;
  inspiredBy?: InspirationCredit;
  isKeyMilestone: boolean;
  abilities: Ability[];
  redFlag?: string;
  clinicalNote?: string;
}

// ─── Activity ────────────────────────────────────────────────────────────────

export type ActivityDifficulty = "Easy" | "Moderate" | "Advanced";

export interface Activity {
  id: string;
  ageGroupIds: AgeGroupId[];
  linkedMilestoneIds: string[];
  linkedAbilityIds: string[];
  linkedCategories: MilestoneCategory[];
  title: string;
  description: string;
  materials: string[];
  difficulty: ActivityDifficulty;
  durationMinutes: number;
  source: DataSource;
  inspiredBy?: InspirationCredit;
  tips?: string;
  routineIntegration?: boolean;
  isReviewPending?: boolean;
}

// ─── Composite view ───────────────────────────────────────────────────────────

export interface AgeSectionData {
  ageGroup: AgeGroup;
  milestonesByCategory: Record<MilestoneCategory, Milestone[]>;
  activities: Activity[];
}
