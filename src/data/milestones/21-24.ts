import type { Milestone } from "@/types";

const CDC_2YR_URL = "https://www.cdc.gov/act-early/milestones/2-years.html";

export const milestones_21_24: Milestone[] = [
  {
    id: "ms-motor-21-24-runs",
    ageGroupId: "21-24",
    category: "Motor",
    title: "Runs, kicks ball, climbs stairs",
    description:
      "Toddler runs, kicks a ball, walks up a few stairs with or without help, and eats with a spoon — coordinated gross motor in action.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "2-Year Milestones", url: CDC_2YR_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-motor-21-24-runs-1",
        milestoneId: "ms-motor-21-24-runs",
        ageGroupId: "21-24",
        title: "Runs",
        description:
          "Toddler runs with more coordination — arms swinging, narrower stance, fewer falls.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2YR_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-motor-21-24-runs-2",
        milestoneId: "ms-motor-21-24-runs",
        ageGroupId: "21-24",
        title: "Kicks a ball",
        description:
          "Toddler walks up to a stationary ball and kicks it with purpose and some accuracy.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2YR_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-motor-21-24-runs-3",
        milestoneId: "ms-motor-21-24-runs",
        ageGroupId: "21-24",
        title: "Walks (not climbs) up a few stairs with or without help",
        description:
          "Toddler walks up stairs upright — both feet on each step, with one hand on a rail or held.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2YR_URL },
        orderInMilestone: 3,
      },
      {
        id: "ab-motor-21-24-runs-4",
        milestoneId: "ms-motor-21-24-runs",
        ageGroupId: "21-24",
        title: "Eats with a spoon",
        description:
          "Toddler manages most bites of food using a spoon without major help — spoon skill solidifies.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2YR_URL },
        orderInMilestone: 4,
      },
    ],
  },
  {
    id: "ms-lang-21-24-phrases",
    ageGroupId: "21-24",
    category: "Language",
    title: "Two-word phrases and book pointing",
    description:
      "Toddler says at least two words together, points to things in a book when asked, points to body parts, and uses more gestures (blowing a kiss, nodding yes).",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "2-Year Milestones", url: CDC_2YR_URL },
    isKeyMilestone: true,
    redFlag: "Talk to your doctor if toddler is not using two-word combinations by 21 months.",
    abilities: [
      {
        id: "ab-lang-21-24-phrases-1",
        milestoneId: "ms-lang-21-24-phrases",
        ageGroupId: "21-24",
        title: "Says at least two words together, like 'More milk'",
        description:
          "Toddler reliably combines two words to express ideas.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2YR_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-lang-21-24-phrases-2",
        milestoneId: "ms-lang-21-24-phrases",
        ageGroupId: "21-24",
        title: "Points to things in a book when you ask, like 'Where is the bear?'",
        description:
          "Toddler can answer simple identification questions about pictures.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2YR_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-lang-21-24-phrases-3",
        milestoneId: "ms-lang-21-24-phrases",
        ageGroupId: "21-24",
        title: "Points to at least two body parts when you ask him to show you",
        description:
          "Toddler identifies and points to body parts on themselves or others.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2YR_URL },
        orderInMilestone: 3,
      },
      {
        id: "ab-lang-21-24-phrases-4",
        milestoneId: "ms-lang-21-24-phrases",
        ageGroupId: "21-24",
        title: "Uses more gestures than just waving and pointing, like blowing a kiss or nodding yes",
        description:
          "Toddler expands their gesture vocabulary — symbolic gestures emerge.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2YR_URL },
        orderInMilestone: 4,
      },
    ],
  },
  {
    id: "ms-social-21-24-emotions",
    ageGroupId: "21-24",
    category: "Social/Emotional",
    title: "Notices emotions and social references",
    description:
      "Toddler notices when others are hurt or upset and looks at your face to see how to react in a new situation — empathy and social referencing.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "2-Year Milestones", url: CDC_2YR_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-social-21-24-emotions-1",
        milestoneId: "ms-social-21-24-emotions",
        ageGroupId: "21-24",
        title: "Notices when others are hurt or upset",
        description:
          "Toddler pauses or looks sad when someone cries — early empathy in action.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2YR_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-social-21-24-emotions-2",
        milestoneId: "ms-social-21-24-emotions",
        ageGroupId: "21-24",
        title: "Looks at your face to see how to react in a new situation",
        description:
          "Toddler uses your facial expression as a guide for whether something is safe or scary — social referencing.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2YR_URL },
        orderInMilestone: 2,
      },
    ],
  },
  {
    id: "ms-social-21-24-selfaware",
    ageGroupId: "21-24",
    category: "Social/Emotional",
    title: "Develops self-awareness",
    description:
      "Toddler begins to recognize themselves in the mirror, refers to themselves by name, and shows early signs of empathy. Not a CDC milestone but a recognized developmental psychology marker.",
    source: "Custom",
    inspiredBy: { source: "DevPsych", title: "Lewis & Brooks-Gunn mirror self-recognition" },
    isKeyMilestone: false,
    abilities: [
      {
        id: "ab-social-21-24-selfaware-1",
        milestoneId: "ms-social-21-24-selfaware",
        ageGroupId: "21-24",
        title: "Recognizes self in mirror",
        description:
          "Toddler points to or touches their own nose/face when they see it marked in a mirror — the classic self-recognition test.",
        source: "Custom",
        inspiredBy: { source: "DevPsych" },
        orderInMilestone: 1,
      },
      {
        id: "ab-social-21-24-selfaware-2",
        milestoneId: "ms-social-21-24-selfaware",
        ageGroupId: "21-24",
        title: "Refers to self by name",
        description:
          "Toddler uses their own name to refer to themselves ('Lily want that').",
        source: "Custom",
        inspiredBy: { source: "DevPsych" },
        orderInMilestone: 2,
      },
      {
        id: "ab-social-21-24-selfaware-3",
        milestoneId: "ms-social-21-24-selfaware",
        ageGroupId: "21-24",
        title: "Shows signs of empathy — comforts upset others",
        description:
          "Toddler offers a toy or pat to someone who is crying — growing capacity for other-focused emotions.",
        source: "Custom",
        inspiredBy: { source: "AAP" },
        orderInMilestone: 3,
      },
    ],
  },
  {
    id: "ms-cog-21-24-functional",
    ageGroupId: "21-24",
    category: "Cognitive",
    title: "Functional play with multiple toys",
    description:
      "Toddler holds something in one hand while using the other, tries switches/knobs/buttons, and plays with more than one toy at a time (toy food on a toy plate).",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "2-Year Milestones", url: CDC_2YR_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-cog-21-24-functional-1",
        milestoneId: "ms-cog-21-24-functional",
        ageGroupId: "21-24",
        title: "Holds something in one hand while using the other hand",
        description:
          "Toddler stabilizes an object with one hand while manipulating with the other — bimanual coordination.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2YR_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-cog-21-24-functional-2",
        milestoneId: "ms-cog-21-24-functional",
        ageGroupId: "21-24",
        title: "Tries to use switches, knobs, or buttons on a toy",
        description:
          "Toddler explores cause-and-effect via interactive toy parts — pressing, twisting, sliding.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2YR_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-cog-21-24-functional-3",
        milestoneId: "ms-cog-21-24-functional",
        ageGroupId: "21-24",
        title: "Plays with more than one toy at the same time, like putting toy food on a toy plate",
        description:
          "Toddler coordinates multiple toys in one play sequence — multi-object orchestration.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2YR_URL },
        orderInMilestone: 3,
      },
    ],
  },
];
