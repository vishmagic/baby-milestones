import type { Milestone } from "@/types";

const CDC_6MO_URL = "https://www.cdc.gov/act-early/milestones/6-months.html";

export const milestones_4_6: Milestone[] = [
  {
    id: "ms-motor-4-6-roll",
    ageGroupId: "4-6",
    category: "Motor",
    title: "Rolls from tummy to back",
    description:
      "Baby uses arms and body momentum to roll from stomach onto back, and pushes up with straight arms during tummy time.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "6-Month Milestones", url: CDC_6MO_URL },
    isKeyMilestone: true,
    redFlag: "Talk to your doctor if baby cannot roll over in either direction by 6 months.",
    abilities: [
      {
        id: "ab-motor-4-6-roll-1",
        milestoneId: "ms-motor-4-6-roll",
        ageGroupId: "4-6",
        title: "Rolls from tummy to back",
        description:
          "Baby uses their arms and body momentum to roll from their stomach onto their back.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_6MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-motor-4-6-roll-2",
        milestoneId: "ms-motor-4-6-roll",
        ageGroupId: "4-6",
        title: "Pushes up with straight arms during tummy time",
        description:
          "Baby fully extends arms to lift chest high off the floor — building shoulder and core strength for sitting.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_6MO_URL },
        orderInMilestone: 2,
      },
    ],
  },
  {
    id: "ms-motor-4-6-sit-support",
    ageGroupId: "4-6",
    category: "Motor",
    title: "Beginning sitting support",
    description:
      "Baby leans on hands to support themselves when sitting — the first stage of independent sitting.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "6-Month Milestones", url: CDC_6MO_URL },
    isKeyMilestone: false,
    abilities: [
      {
        id: "ab-motor-4-6-sit-support-1",
        milestoneId: "ms-motor-4-6-sit-support",
        ageGroupId: "4-6",
        title: "Leans on hands to support herself when sitting",
        description:
          "Baby sits upright using both hands on the floor in front for balance — the tripod sitting precursor.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_6MO_URL },
        orderInMilestone: 1,
      },
    ],
  },
  {
    id: "ms-lang-4-6-vocal",
    ageGroupId: "4-6",
    category: "Language",
    title: "Vocal play",
    description:
      "Baby takes turns making sounds with you, blows raspberries, and makes squealing noises — vocal experimentation in full swing.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "6-Month Milestones", url: CDC_6MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-lang-4-6-vocal-1",
        milestoneId: "ms-lang-4-6-vocal",
        ageGroupId: "4-6",
        title: "Takes turns making sounds with you",
        description:
          "Baby vocalizes, listens to your response, then vocalizes again — strengthening conversational rhythm.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_6MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-lang-4-6-vocal-2",
        milestoneId: "ms-lang-4-6-vocal",
        ageGroupId: "4-6",
        title: "Blows raspberries",
        description:
          "Baby sticks tongue out and blows, producing the classic raspberry sound — mouth and tongue control practice.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_6MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-lang-4-6-vocal-3",
        milestoneId: "ms-lang-4-6-vocal",
        ageGroupId: "4-6",
        title: "Makes squealing noises",
        description:
          "Baby's vocalizations expand in pitch and volume — squeals of delight, frustration, or experimentation.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_6MO_URL },
        orderInMilestone: 3,
      },
    ],
  },
  {
    id: "ms-social-4-6-familiar",
    ageGroupId: "4-6",
    category: "Social/Emotional",
    title: "Knows familiar people",
    description:
      "Baby clearly recognizes familiar people, laughs, and enjoys looking at themselves in a mirror — distinguishing the social world.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "6-Month Milestones", url: CDC_6MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-social-4-6-familiar-1",
        milestoneId: "ms-social-4-6-familiar",
        ageGroupId: "4-6",
        title: "Knows familiar people",
        description:
          "Baby reacts with increased alertness and excitement at the sight of familiar caregivers.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_6MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-social-4-6-familiar-2",
        milestoneId: "ms-social-4-6-familiar",
        ageGroupId: "4-6",
        title: "Likes to look at self in a mirror",
        description:
          "Baby is fascinated by the baby in the mirror — not yet recognizing the reflection as themselves.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_6MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-social-4-6-familiar-3",
        milestoneId: "ms-social-4-6-familiar",
        ageGroupId: "4-6",
        title: "Laughs",
        description:
          "Baby produces real, full laughs — often during peek-a-boo, raspberries, or other vocal play.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_6MO_URL },
        orderInMilestone: 3,
      },
    ],
  },
  {
    id: "ms-cog-4-6-explore",
    ageGroupId: "4-6",
    category: "Cognitive",
    title: "Object exploration",
    description:
      "Baby reaches to grab toys, puts things in their mouth to explore them, and closes lips to refuse food — actively investigating the world.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "6-Month Milestones", url: CDC_6MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-cog-4-6-explore-1",
        milestoneId: "ms-cog-4-6-explore",
        ageGroupId: "4-6",
        title: "Reaches to grab a toy she wants",
        description:
          "Baby extends their arm directly toward a toy with the intent to grab it — coordinated reach and grasp.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_6MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-cog-4-6-explore-2",
        milestoneId: "ms-cog-4-6-explore",
        ageGroupId: "4-6",
        title: "Puts things in her mouth to explore them",
        description:
          "Baby learns about texture, shape, and temperature through mouthing — a primary mode of investigation.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_6MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-cog-4-6-explore-3",
        milestoneId: "ms-cog-4-6-explore",
        ageGroupId: "4-6",
        title: "Closes lips to show she doesn't want more food",
        description:
          "Baby actively signals fullness — early self-regulation around eating.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_6MO_URL },
        orderInMilestone: 3,
      },
    ],
  },
];
