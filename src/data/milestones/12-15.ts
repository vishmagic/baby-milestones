import type { Milestone } from "@/types";

const CDC_15MO_URL = "https://www.cdc.gov/act-early/milestones/15-months.html";

export const milestones_12_15: Milestone[] = [
  {
    id: "ms-motor-12-15-walk",
    ageGroupId: "12-15",
    category: "Motor",
    title: "Takes first independent steps and self-feeds",
    description:
      "Toddler takes a few steps on their own and uses fingers to feed themselves — major milestones of independence.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "15-Month Milestones", url: CDC_15MO_URL },
    isKeyMilestone: true,
    redFlag: "Talk to your doctor if toddler is not walking independently or with support by 15 months.",
    abilities: [
      {
        id: "ab-motor-12-15-walk-1",
        milestoneId: "ms-motor-12-15-walk",
        ageGroupId: "12-15",
        title: "Takes a few steps on his own",
        description:
          "Toddler launches from standing and takes a few steps before sitting down or falling.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_15MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-motor-12-15-walk-2",
        milestoneId: "ms-motor-12-15-walk",
        ageGroupId: "12-15",
        title: "Uses fingers to feed herself some food",
        description:
          "Toddler picks up bite-sized foods and brings them to their mouth, managing most bites independently.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_15MO_URL },
        orderInMilestone: 2,
      },
    ],
  },
  {
    id: "ms-lang-12-15-words",
    ageGroupId: "12-15",
    category: "Language",
    title: "First-word stage and gesture pointing",
    description:
      "Toddler tries to say one or two words besides 'mama' and 'dada', follows directions with gesture and words, and points to ask for things.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "15-Month Milestones", url: CDC_15MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-lang-12-15-words-1",
        milestoneId: "ms-lang-12-15-words",
        ageGroupId: "12-15",
        title: "Tries to say one or two words besides 'mama' or 'dada'",
        description:
          "Toddler attempts new words like 'ba' for ball or 'da' for dog — approximations count.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_15MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-lang-12-15-words-2",
        milestoneId: "ms-lang-12-15-words",
        ageGroupId: "12-15",
        title: "Points to ask for something or to get help",
        description:
          "Toddler points to objects out of reach to indicate wants — protoimperative pointing.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_15MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-lang-12-15-words-3",
        milestoneId: "ms-lang-12-15-words",
        ageGroupId: "12-15",
        title: "Looks at a familiar object when you name it",
        description:
          "Say 'Where's the ball?' and toddler looks toward the ball — receptive vocabulary growing.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_15MO_URL },
        orderInMilestone: 3,
      },
      {
        id: "ab-lang-12-15-words-4",
        milestoneId: "ms-lang-12-15-words",
        ageGroupId: "12-15",
        title: "Follows directions given with both a gesture and words",
        description:
          "Toddler responds to combined cues like 'Give me the spoon' said while extending your hand.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_15MO_URL },
        orderInMilestone: 4,
      },
    ],
  },
  {
    id: "ms-social-12-15-affection",
    ageGroupId: "12-15",
    category: "Social/Emotional",
    title: "Shows affection and copies other children",
    description:
      "Toddler shows affection (hugs, kisses, cuddles), copies other children at play, claps when excited, and shows you objects they like.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "15-Month Milestones", url: CDC_15MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-social-12-15-affection-1",
        milestoneId: "ms-social-12-15-affection",
        ageGroupId: "12-15",
        title: "Shows you affection (hugs, cuddles, or kisses you)",
        description:
          "Toddler initiates physical affection — hugs and kisses are intentional and meaningful.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_15MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-social-12-15-affection-2",
        milestoneId: "ms-social-12-15-affection",
        ageGroupId: "12-15",
        title: "Copies other children while playing",
        description:
          "Toddler watches peers and tries to do what they do — the beginning of peer learning.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_15MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-social-12-15-affection-3",
        milestoneId: "ms-social-12-15-affection",
        ageGroupId: "12-15",
        title: "Claps when excited",
        description:
          "Toddler claps spontaneously to express excitement — using gesture to share emotion.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_15MO_URL },
        orderInMilestone: 3,
      },
      {
        id: "ab-social-12-15-affection-4",
        milestoneId: "ms-social-12-15-affection",
        ageGroupId: "12-15",
        title: "Hugs stuffed doll or other toy",
        description:
          "Toddler treats stuffed animals or dolls as social partners — emerging symbolic play.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_15MO_URL },
        orderInMilestone: 4,
      },
      {
        id: "ab-social-12-15-affection-5",
        milestoneId: "ms-social-12-15-affection",
        ageGroupId: "12-15",
        title: "Shows you an object she likes",
        description:
          "Toddler holds up something interesting for you to see — declarative joint attention, a strong language predictor.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_15MO_URL },
        orderInMilestone: 5,
      },
    ],
  },
  {
    id: "ms-cog-12-15-pretend",
    ageGroupId: "12-15",
    category: "Cognitive",
    title: "Begins simple pretend play and stacks blocks",
    description:
      "Toddler tries to use things the right way (phone, cup, book) and stacks at least two small objects — symbolic understanding is dawning.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "15-Month Milestones", url: CDC_15MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-cog-12-15-pretend-1",
        milestoneId: "ms-cog-12-15-pretend",
        ageGroupId: "12-15",
        title: "Tries to use things the right way, like a phone, cup, or book",
        description:
          "Toddler holds a phone to their ear, drinks from an empty cup, or 'reads' a book — functional pretend use.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_15MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-cog-12-15-pretend-2",
        milestoneId: "ms-cog-12-15-pretend",
        ageGroupId: "12-15",
        title: "Stacks at least two small objects, like blocks",
        description:
          "Toddler places one block precisely on top of another — visual planning plus fine motor.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_15MO_URL },
        orderInMilestone: 2,
      },
    ],
  },
];
