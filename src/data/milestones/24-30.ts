import type { Milestone } from "@/types";

const CDC_30MO_URL = "https://www.cdc.gov/act-early/milestones/30-months.html";

export const milestones_24_30: Milestone[] = [
  {
    id: "ms-motor-24-30-jumptwist",
    ageGroupId: "24-30",
    category: "Motor",
    title: "Jumps with both feet, twists hands",
    description:
      "Toddler jumps off the ground with both feet and uses hands to twist things — turning doorknobs and unscrewing lids.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "30-Month Milestones", url: CDC_30MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-motor-24-30-jumptwist-1",
        milestoneId: "ms-motor-24-30-jumptwist",
        ageGroupId: "24-30",
        title: "Jumps off the ground with both feet",
        description:
          "Toddler propels their body off the ground with both feet leaving simultaneously — full jump achieved.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_30MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-motor-24-30-jumptwist-2",
        milestoneId: "ms-motor-24-30-jumptwist",
        ageGroupId: "24-30",
        title: "Uses hands to twist things, like turning doorknobs or unscrewing lids",
        description:
          "Toddler has the wrist rotation and grip strength to turn knobs and lids — child-proofing time.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_30MO_URL },
        orderInMilestone: 2,
      },
    ],
  },
  {
    id: "ms-motor-24-30-selfcare",
    ageGroupId: "24-30",
    category: "Motor",
    title: "Self-care: dressing and book pages",
    description:
      "Toddler takes some clothes off by themselves (loose pants, open jacket) and turns book pages one at a time.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "30-Month Milestones", url: CDC_30MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-motor-24-30-selfcare-1",
        milestoneId: "ms-motor-24-30-selfcare",
        ageGroupId: "24-30",
        title: "Takes some clothes off by himself, like loose pants or an open jacket",
        description:
          "Toddler removes clothing items independently — first independent undressing skill.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_30MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-motor-24-30-selfcare-2",
        milestoneId: "ms-motor-24-30-selfcare",
        ageGroupId: "24-30",
        title: "Turns book pages, one at a time, when you read to her",
        description:
          "Toddler turns pages with control — both fine motor and engagement in shared reading.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_30MO_URL },
        orderInMilestone: 2,
      },
    ],
  },
  {
    id: "ms-lang-24-30-vocab",
    ageGroupId: "24-30",
    category: "Language",
    title: "50+ words, action phrases, names",
    description:
      "Toddler says about 50 words, combines two or more words with an action word, names things in a book, and uses 'I', 'me', or 'we'.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "30-Month Milestones", url: CDC_30MO_URL },
    isKeyMilestone: true,
    redFlag: "Discuss with your doctor if speech is not understandable to family at least 50% of the time by 30 months.",
    abilities: [
      {
        id: "ab-lang-24-30-vocab-1",
        milestoneId: "ms-lang-24-30-vocab",
        ageGroupId: "24-30",
        title: "Says about 50 words",
        description:
          "Toddler's vocabulary has expanded to roughly 50 different words used regularly.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_30MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-lang-24-30-vocab-2",
        milestoneId: "ms-lang-24-30-vocab",
        ageGroupId: "24-30",
        title: "Says two or more words together, with one action word, like 'Doggie run'",
        description:
          "Toddler's phrases include verbs — sentence structure beginning to form.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_30MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-lang-24-30-vocab-3",
        milestoneId: "ms-lang-24-30-vocab",
        ageGroupId: "24-30",
        title: "Names things in a book when you point and ask, 'What is this?'",
        description:
          "Toddler can label pictured objects with the correct word.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_30MO_URL },
        orderInMilestone: 3,
      },
      {
        id: "ab-lang-24-30-vocab-4",
        milestoneId: "ms-lang-24-30-vocab",
        ageGroupId: "24-30",
        title: "Says words like 'I,' 'me,' or 'we'",
        description:
          "Toddler uses pronouns to refer to themselves — major linguistic and self-concept step.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_30MO_URL },
        orderInMilestone: 4,
      },
    ],
  },
  {
    id: "ms-social-24-30-cooperative",
    ageGroupId: "24-30",
    category: "Social/Emotional",
    title: "Plays next to children and shows off",
    description:
      "Toddler plays next to other children (and sometimes with them), shows off ('Look at me!'), and follows simple routines when told.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "30-Month Milestones", url: CDC_30MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-social-24-30-cooperative-1",
        milestoneId: "ms-social-24-30-cooperative",
        ageGroupId: "24-30",
        title: "Plays next to other children and sometimes plays with them",
        description:
          "Toddler still mostly does parallel play but begins true cooperative interactions.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_30MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-social-24-30-cooperative-2",
        milestoneId: "ms-social-24-30-cooperative",
        ageGroupId: "24-30",
        title: "Shows you what she can do by saying, 'Look at me!'",
        description:
          "Toddler seeks your attention to share an accomplishment — early self-presentation.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_30MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-social-24-30-cooperative-3",
        milestoneId: "ms-social-24-30-cooperative",
        ageGroupId: "24-30",
        title: "Follows simple routines when told, like helping to pick up toys",
        description:
          "Toddler joins in clean-up and other simple cooperative routines when prompted.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_30MO_URL },
        orderInMilestone: 3,
      },
    ],
  },
  {
    id: "ms-cog-24-30-pretend",
    ageGroupId: "24-30",
    category: "Cognitive",
    title: "Object pretend and problem-solving",
    description:
      "Toddler uses things to pretend (feeding a block to a doll), shows simple problem-solving (standing on a stool to reach), follows two-step instructions, and shows they know at least one color.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "30-Month Milestones", url: CDC_30MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-cog-24-30-pretend-1",
        milestoneId: "ms-cog-24-30-pretend",
        ageGroupId: "24-30",
        title: "Uses things to pretend, like feeding a block to a doll as if it were food",
        description:
          "Toddler treats one object as if it were another — true symbolic pretend play.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_30MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-cog-24-30-pretend-2",
        milestoneId: "ms-cog-24-30-pretend",
        ageGroupId: "24-30",
        title: "Shows simple problem-solving skills, like standing on a small stool to reach something",
        description:
          "Toddler uses tools/objects to extend their reach — means-end thinking.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_30MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-cog-24-30-pretend-3",
        milestoneId: "ms-cog-24-30-pretend",
        ageGroupId: "24-30",
        title: "Follows two-step instructions",
        description:
          "Toddler can carry out two related instructions in sequence ('Get the cup and put it on the table').",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_30MO_URL },
        orderInMilestone: 3,
      },
      {
        id: "ab-cog-24-30-pretend-4",
        milestoneId: "ms-cog-24-30-pretend",
        ageGroupId: "24-30",
        title: "Shows he knows at least one color",
        description:
          "Toddler can identify or name a color correctly when asked. Mastering one color before adding others is realistic.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_30MO_URL },
        orderInMilestone: 4,
      },
    ],
  },
];
