import type { Milestone } from "@/types";

// 18-21 months has no direct CDC anchor. Items interpolated from CDC 18mo and 2yr.
const CDC_18MO_URL = "https://www.cdc.gov/act-early/milestones/18-months.html";
const CDC_2YR_URL = "https://www.cdc.gov/act-early/milestones/2-years.html";

export const milestones_18_21: Milestone[] = [
  {
    id: "ms-motor-18-21-run",
    ageGroupId: "18-21",
    category: "Motor",
    title: "Runs and begins jumping",
    description:
      "Toddler starts running (stiffly at first), attempts jumping with both feet, and walks up stairs holding a rail.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "Interpolated CDC 18mo → 2yr", url: CDC_2YR_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-motor-18-21-run-1",
        milestoneId: "ms-motor-18-21-run",
        ageGroupId: "18-21",
        title: "Runs stiffly but consistently",
        description:
          "Toddler runs with arms held out, a wide stance, and little coordination — but moves fast.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2YR_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-motor-18-21-run-2",
        milestoneId: "ms-motor-18-21-run",
        ageGroupId: "18-21",
        title: "Attempts jumping with both feet",
        description:
          "Toddler bends their knees and tries to leave the ground with both feet — may not fully get airborne yet.",
        source: "Custom",
        inspiredBy: { source: "CDC" },
        orderInMilestone: 2,
        isEmergingSkill: true,
      },
      {
        id: "ab-motor-18-21-run-3",
        milestoneId: "ms-motor-18-21-run",
        ageGroupId: "18-21",
        title: "Walks up stairs holding rail, one step at a time",
        description:
          "Toddler climbs stairs with support, placing both feet on each step before moving to the next.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2YR_URL },
        orderInMilestone: 3,
      },
    ],
  },
  {
    id: "ms-lang-18-21-twowords",
    ageGroupId: "18-21",
    category: "Language",
    title: "Combines two words",
    description:
      "Toddler begins putting two words together ('more milk', 'big dog') and points to pictures in books when named.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "Interpolated CDC 18mo → 2yr", url: CDC_2YR_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-lang-18-21-twowords-1",
        milestoneId: "ms-lang-18-21-twowords",
        ageGroupId: "18-21",
        title: "Combines two words spontaneously",
        description:
          "Toddler puts two words together on their own ('more cookie', 'no nap', 'mama come').",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2YR_URL },
        orderInMilestone: 1,
        isEmergingSkill: true,
      },
      {
        id: "ab-lang-18-21-twowords-2",
        milestoneId: "ms-lang-18-21-twowords",
        ageGroupId: "18-21",
        title: "Points to pictures in books when named",
        description:
          "When you say 'Show me the cat,' toddler points to the correct picture.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2YR_URL },
        orderInMilestone: 2,
      },
    ],
  },
  {
    id: "ms-social-18-21-parallel",
    ageGroupId: "18-21",
    category: "Social/Emotional",
    title: "Plays alongside other children",
    description:
      "Toddler plays near other children, mimicking their actions, and helps with simple household tasks.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "Interpolated CDC 18mo → 2yr", url: CDC_18MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-social-18-21-parallel-1",
        milestoneId: "ms-social-18-21-parallel",
        ageGroupId: "18-21",
        title: "Plays near other children, mimicking their actions",
        description:
          "Parallel play — toddler plays next to peers, often doing the same activity, but not directly with them.",
        source: "Custom",
        inspiredBy: { source: "CDC" },
        orderInMilestone: 1,
      },
      {
        id: "ab-social-18-21-parallel-2",
        milestoneId: "ms-social-18-21-parallel",
        ageGroupId: "18-21",
        title: "Helps with simple household tasks",
        description:
          "Toddler wants to help — carrying laundry, wiping spills, putting toys away.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_18MO_URL },
        orderInMilestone: 2,
      },
    ],
  },
  {
    id: "ms-cog-18-21-pretend",
    ageGroupId: "18-21",
    category: "Cognitive",
    title: "Pretend play extends to routines",
    description:
      "Toddler acts out familiar daily routines in play — bath time, meals, bedtime — replaying what they observe.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "Interpolated CDC 18mo → 2yr" },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-cog-18-21-pretend-1",
        milestoneId: "ms-cog-18-21-pretend",
        ageGroupId: "18-21",
        title: "Acts out familiar routines in play",
        description:
          "Toddler replays daily routines (feeding a doll, putting teddy to sleep) — symbolic narrative play emerging.",
        source: "Custom",
        inspiredBy: { source: "Pathways" },
        orderInMilestone: 1,
      },
    ],
  },
];
