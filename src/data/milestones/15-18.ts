import type { Milestone } from "@/types";

const CDC_18MO_URL = "https://www.cdc.gov/act-early/milestones/18-months.html";

export const milestones_15_18: Milestone[] = [
  {
    id: "ms-motor-15-18-walk",
    ageGroupId: "15-18",
    category: "Motor",
    title: "Walks well, climbs, and scribbles",
    description:
      "Toddler walks without holding on, climbs on and off furniture without help, and scribbles — confident motor exploration.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "18-Month Milestones", url: CDC_18MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-motor-15-18-walk-1",
        milestoneId: "ms-motor-15-18-walk",
        ageGroupId: "15-18",
        title: "Walks without holding on to anyone or anything",
        description:
          "Toddler walks independently with growing confidence — feet still wide, but steady.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_18MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-motor-15-18-walk-2",
        milestoneId: "ms-motor-15-18-walk",
        ageGroupId: "15-18",
        title: "Climbs on and off a couch or chair without help",
        description:
          "Toddler uses arms and legs to clamber onto furniture — motivation high, safety awareness low.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_18MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-motor-15-18-walk-3",
        milestoneId: "ms-motor-15-18-walk",
        ageGroupId: "15-18",
        title: "Scribbles",
        description:
          "Toddler makes intentional marks on paper with a crayon held in a fisted grip.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_18MO_URL },
        orderInMilestone: 3,
      },
    ],
  },
  {
    id: "ms-motor-15-18-selfcare",
    ageGroupId: "15-18",
    category: "Motor",
    title: "Self-care with help: cup, spoon, fingers",
    description:
      "Toddler drinks from a cup without a lid (with spills), feeds themselves with their fingers, and tries to use a spoon.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "18-Month Milestones", url: CDC_18MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-motor-15-18-selfcare-1",
        milestoneId: "ms-motor-15-18-selfcare",
        ageGroupId: "15-18",
        title: "Drinks from a cup without a lid and may spill sometimes",
        description:
          "Toddler holds and tilts an open cup with growing control. Spills are normal and part of learning.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_18MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-motor-15-18-selfcare-2",
        milestoneId: "ms-motor-15-18-selfcare",
        ageGroupId: "15-18",
        title: "Feeds himself with his fingers",
        description:
          "Toddler self-feeds finger foods independently across most of the meal.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_18MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-motor-15-18-selfcare-3",
        milestoneId: "ms-motor-15-18-selfcare",
        ageGroupId: "15-18",
        title: "Tries to use a spoon",
        description:
          "Toddler attempts to scoop with a spoon and bring it to their mouth — messy but intentional.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_18MO_URL },
        orderInMilestone: 3,
      },
    ],
  },
  {
    id: "ms-lang-15-18-vocab",
    ageGroupId: "15-18",
    category: "Language",
    title: "Tries 3+ words and follows simple directions",
    description:
      "Toddler tries to say three or more words besides 'mama' and 'dada' and follows one-step directions without gestures.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "18-Month Milestones", url: CDC_18MO_URL },
    isKeyMilestone: true,
    redFlag: "Discuss with your doctor if toddler has fewer than 3 words by 18 months or has lost words they previously used.",
    abilities: [
      {
        id: "ab-lang-15-18-vocab-1",
        milestoneId: "ms-lang-15-18-vocab",
        ageGroupId: "15-18",
        title: "Tries to say three or more words besides 'mama' or 'dada'",
        description:
          "Toddler's vocabulary expands beyond family names — animals, foods, favorite objects.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_18MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-lang-15-18-vocab-2",
        milestoneId: "ms-lang-15-18-vocab",
        ageGroupId: "15-18",
        title: "Follows one-step directions without any gestures",
        description:
          "Toddler responds to verbal-only instructions like 'Get your shoes' without you pointing.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_18MO_URL },
        orderInMilestone: 2,
      },
    ],
  },
  {
    id: "ms-social-15-18-securebase",
    ageGroupId: "15-18",
    category: "Social/Emotional",
    title: "Secure base and declarative pointing",
    description:
      "Toddler explores away from you but looks back to check in, points to show you interesting things, and cooperates with daily routines.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "18-Month Milestones", url: CDC_18MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-social-15-18-securebase-1",
        milestoneId: "ms-social-15-18-securebase",
        ageGroupId: "15-18",
        title: "Moves away from you, but looks to make sure you are close by",
        description:
          "Toddler explores independently but uses you as the 'secure base' — looking back periodically for reassurance.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_18MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-social-15-18-securebase-2",
        milestoneId: "ms-social-15-18-securebase",
        ageGroupId: "15-18",
        title: "Points to show you something interesting",
        description:
          "Toddler points purely to share — not to ask for something. Declarative pointing is a key communication milestone.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_18MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-social-15-18-securebase-3",
        milestoneId: "ms-social-15-18-securebase",
        ageGroupId: "15-18",
        title: "Puts hands out for you to wash them",
        description:
          "Toddler cooperates with handwashing by extending their hands — early routine participation.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_18MO_URL },
        orderInMilestone: 3,
      },
      {
        id: "ab-social-15-18-securebase-4",
        milestoneId: "ms-social-15-18-securebase",
        ageGroupId: "15-18",
        title: "Helps you dress him by pushing arm through sleeve or lifting up foot",
        description:
          "Toddler actively cooperates with being dressed — pushing arms through sleeves, lifting a foot for a shoe.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_18MO_URL },
        orderInMilestone: 4,
      },
      {
        id: "ab-social-15-18-securebase-5",
        milestoneId: "ms-social-15-18-securebase",
        ageGroupId: "15-18",
        title: "Looks at a few pages in a book with you",
        description:
          "Toddler engages with a shared book — turning pages, pointing, listening.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_18MO_URL },
        orderInMilestone: 5,
      },
    ],
  },
  {
    id: "ms-cog-15-18-chores",
    ageGroupId: "15-18",
    category: "Cognitive",
    title: "Copies chores and simple toy play",
    description:
      "Toddler copies you doing chores (sweeping, wiping) and plays with toys in a simple way like pushing a toy car.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "18-Month Milestones", url: CDC_18MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-cog-15-18-chores-1",
        milestoneId: "ms-cog-15-18-chores",
        ageGroupId: "15-18",
        title: "Copies you doing chores, like sweeping with a broom",
        description:
          "Toddler imitates household activities with their own little broom, cloth, or toy version.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_18MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-cog-15-18-chores-2",
        milestoneId: "ms-cog-15-18-chores",
        ageGroupId: "15-18",
        title: "Plays with toys in a simple way, like pushing a toy car",
        description:
          "Toddler uses toys for their functional purpose — pushing cars, stacking blocks, brushing a doll.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_18MO_URL },
        orderInMilestone: 2,
      },
    ],
  },
];
