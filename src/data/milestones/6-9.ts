import type { Milestone } from "@/types";

const CDC_9MO_URL = "https://www.cdc.gov/act-early/milestones/9-months.html";

export const milestones_6_9: Milestone[] = [
  {
    id: "ms-motor-6-9-sit",
    ageGroupId: "6-9",
    category: "Motor",
    title: "Sits without support",
    description:
      "Baby can sit independently and even get themselves into a sitting position — a major shift in how they interact with the world.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "9-Month Milestones", url: CDC_9MO_URL },
    isKeyMilestone: true,
    redFlag: "Talk to your doctor if baby cannot sit with support by 9 months.",
    clinicalNote: "Sitting balance is a prerequisite for safe self-feeding and fine motor exploration.",
    abilities: [
      {
        id: "ab-motor-6-9-sit-1",
        milestoneId: "ms-motor-6-9-sit",
        ageGroupId: "6-9",
        title: "Sits without support",
        description:
          "Baby can hold an upright seated position with both hands free for sustained play.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_9MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-motor-6-9-sit-2",
        milestoneId: "ms-motor-6-9-sit",
        ageGroupId: "6-9",
        title: "Gets to a sitting position by herself",
        description:
          "Baby pushes up from a lying position into sitting without help — a major coordination achievement.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_9MO_URL },
        orderInMilestone: 2,
      },
    ],
  },
  {
    id: "ms-motor-6-9-transfer",
    ageGroupId: "6-9",
    category: "Motor",
    title: "Hand-to-hand transfer and rake grasp",
    description:
      "Baby moves things from one hand to the other and uses fingers to rake small objects toward themselves — coordination between both hands.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "9-Month Milestones", url: CDC_9MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-motor-6-9-transfer-1",
        milestoneId: "ms-motor-6-9-transfer",
        ageGroupId: "6-9",
        title: "Moves things from one hand to her other hand",
        description:
          "Baby transfers a toy back and forth between hands — bilateral coordination and object exploration.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_9MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-motor-6-9-transfer-2",
        milestoneId: "ms-motor-6-9-transfer",
        ageGroupId: "6-9",
        title: "Uses fingers to 'rake' food towards himself",
        description:
          "Baby pulls small bits of food (like puffs) toward themselves using all fingers — precursor to the pincer grasp.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_9MO_URL },
        orderInMilestone: 2,
      },
    ],
  },
  {
    id: "ms-lang-6-9-babble",
    ageGroupId: "6-9",
    category: "Language",
    title: "Babbles and recognizes name",
    description:
      "Baby produces strings of different consonant sounds like 'mamamama' and 'bababababa', and looks when you call their name.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "9-Month Milestones", url: CDC_9MO_URL },
    isKeyMilestone: true,
    redFlag: "Talk to your doctor if baby doesn't babble or respond to their name by 9 months.",
    abilities: [
      {
        id: "ab-lang-6-9-babble-1",
        milestoneId: "ms-lang-6-9-babble",
        ageGroupId: "6-9",
        title: "Makes a lot of different sounds like 'mamamama' and 'bababababa'",
        description:
          "Baby repeats consonant-vowel syllables in strings — the physical practice of speech.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_9MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-lang-6-9-babble-2",
        milestoneId: "ms-lang-6-9-babble",
        ageGroupId: "6-9",
        title: "Looks when you call her name",
        description:
          "Baby consistently turns to look at the person calling their name — receptive language emerging.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_9MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-lang-6-9-babble-3",
        milestoneId: "ms-lang-6-9-babble",
        ageGroupId: "6-9",
        title: "Lifts arms up to be picked up",
        description:
          "Baby raises both arms toward you to signal 'pick me up' — early intentional gestural communication.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_9MO_URL },
        orderInMilestone: 3,
      },
    ],
  },
  {
    id: "ms-social-6-9-stranger",
    ageGroupId: "6-9",
    category: "Social/Emotional",
    title: "Stranger awareness and emotions",
    description:
      "Baby becomes clingy with familiar caregivers, wary of strangers, reacts when you leave, and shows a range of facial expressions. A healthy sign of attachment.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "9-Month Milestones", url: CDC_9MO_URL },
    isKeyMilestone: true,
    clinicalNote: "Stranger anxiety peaks around 8–9 months. It is a sign of healthy cognitive and attachment development.",
    abilities: [
      {
        id: "ab-social-6-9-stranger-1",
        milestoneId: "ms-social-6-9-stranger",
        ageGroupId: "6-9",
        title: "Is shy, clingy, or fearful around strangers",
        description:
          "Baby may cry, turn away, or stare seriously at unfamiliar adults — they know who is family and who isn't.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_9MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-social-6-9-stranger-2",
        milestoneId: "ms-social-6-9-stranger",
        ageGroupId: "6-9",
        title: "Reacts when you leave",
        description:
          "Baby looks for you, reaches, or cries when you leave the room — early separation awareness.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_9MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-social-6-9-stranger-3",
        milestoneId: "ms-social-6-9-stranger",
        ageGroupId: "6-9",
        title: "Smiles or laughs when you play peek-a-boo",
        description:
          "Baby enjoys peek-a-boo with full delight — connecting object permanence with playful surprise.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_9MO_URL },
        orderInMilestone: 3,
      },
      {
        id: "ab-social-6-9-stranger-4",
        milestoneId: "ms-social-6-9-stranger",
        ageGroupId: "6-9",
        title: "Shows several facial expressions, like happy, sad, angry, and surprised",
        description:
          "Baby's emotional range is visible — distinct facial expressions for distinct feelings.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_9MO_URL },
        orderInMilestone: 4,
      },
    ],
  },
  {
    id: "ms-cog-6-9-object",
    ageGroupId: "6-9",
    category: "Cognitive",
    title: "Object permanence",
    description:
      "Baby looks for objects when dropped out of sight and bangs two things together — understanding that things still exist when hidden, and that actions cause sound.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "9-Month Milestones", url: CDC_9MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-cog-6-9-object-1",
        milestoneId: "ms-cog-6-9-object",
        ageGroupId: "6-9",
        title: "Looks for objects when dropped out of sight",
        description:
          "Baby searches for a dropped toy or spoon — object permanence in action.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_9MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-cog-6-9-object-2",
        milestoneId: "ms-cog-6-9-object",
        ageGroupId: "6-9",
        title: "Bangs two things together",
        description:
          "Baby deliberately bangs two objects together to make a sound — intentional, exploratory play.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_9MO_URL },
        orderInMilestone: 2,
      },
    ],
  },
];
