import type { Milestone } from "@/types";

const CDC_12MO_URL = "https://www.cdc.gov/act-early/milestones/1-year.html";

export const milestones_9_12: Milestone[] = [
  {
    id: "ms-motor-9-12-stand",
    ageGroupId: "9-12",
    category: "Motor",
    title: "Pulls up to stand and cruises",
    description:
      "Baby pulls themselves up to a standing position using furniture and walks along furniture holding on — preparation for independent walking.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "1-Year Milestones", url: CDC_12MO_URL },
    isKeyMilestone: true,
    redFlag: "Talk to your doctor if baby is not attempting to pull to stand by 12 months.",
    abilities: [
      {
        id: "ab-motor-9-12-stand-1",
        milestoneId: "ms-motor-9-12-stand",
        ageGroupId: "9-12",
        title: "Pulls up to stand",
        description:
          "Baby grabs onto a low table or couch and pulls their body to a standing position.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_12MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-motor-9-12-stand-2",
        milestoneId: "ms-motor-9-12-stand",
        ageGroupId: "9-12",
        title: "Walks, holding on to furniture",
        description:
          "Baby cruises along the couch, table, or other furniture for support — sideways stepping practice.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_12MO_URL },
        orderInMilestone: 2,
      },
    ],
  },
  {
    id: "ms-motor-9-12-pincer",
    ageGroupId: "9-12",
    category: "Motor",
    title: "Pincer grasp and self-feeding",
    description:
      "Baby picks up small bits of food between thumb and pointer finger and drinks from a cup without a lid as you hold it — refined fine motor skills.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "1-Year Milestones", url: CDC_12MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-motor-9-12-pincer-1",
        milestoneId: "ms-motor-9-12-pincer",
        ageGroupId: "9-12",
        title: "Picks things up between thumb and pointer finger",
        description:
          "Baby uses the pincer grasp to pick up small items like cereal puffs — precise fine motor control.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_12MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-motor-9-12-pincer-2",
        milestoneId: "ms-motor-9-12-pincer",
        ageGroupId: "9-12",
        title: "Drinks from a cup without a lid, as you hold it",
        description:
          "Baby sips from an open cup (with help) — building oral motor coordination that sippy cups don't develop.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_12MO_URL },
        orderInMilestone: 2,
      },
    ],
  },
  {
    id: "ms-lang-9-12-words",
    ageGroupId: "9-12",
    category: "Language",
    title: "First words and understanding 'no'",
    description:
      "Baby calls a parent 'mama' or 'dada' (or another special name) with meaning, understands 'no', and waves bye-bye.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "1-Year Milestones", url: CDC_12MO_URL },
    isKeyMilestone: true,
    redFlag: "Talk to your doctor if baby has no first words by 12 months or doesn't respond to their name.",
    abilities: [
      {
        id: "ab-lang-9-12-words-1",
        milestoneId: "ms-lang-9-12-words",
        ageGroupId: "9-12",
        title: "Calls a parent 'mama' or 'dada' or another special name",
        description:
          "Baby uses 'mama' or 'dada' to refer specifically to the right person — not just generic babble.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_12MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-lang-9-12-words-2",
        milestoneId: "ms-lang-9-12-words",
        ageGroupId: "9-12",
        title: "Understands 'no' (pauses briefly or stops when you say it)",
        description:
          "Baby pauses or stops what they're doing in response to 'no' — early receptive understanding.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_12MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-lang-9-12-words-3",
        milestoneId: "ms-lang-9-12-words",
        ageGroupId: "9-12",
        title: "Waves 'bye-bye'",
        description:
          "Baby waves hello or goodbye on cue — intentional, conventional gesture use.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_12MO_URL },
        orderInMilestone: 3,
      },
    ],
  },
  {
    id: "ms-social-9-12-games",
    ageGroupId: "9-12",
    category: "Social/Emotional",
    title: "Plays games with you",
    description:
      "Baby plays simple social games like pat-a-cake with you — anticipating sequences and joining in.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "1-Year Milestones", url: CDC_12MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-social-9-12-games-1",
        milestoneId: "ms-social-9-12-games",
        ageGroupId: "9-12",
        title: "Plays games with you, like pat-a-cake",
        description:
          "Baby participates in simple repetitive social games — clapping, peek-a-boo, mimicking your moves.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_12MO_URL },
        orderInMilestone: 1,
      },
    ],
  },
  {
    id: "ms-cog-9-12-explore",
    ageGroupId: "9-12",
    category: "Cognitive",
    title: "Hidden objects and containers",
    description:
      "Baby puts something in a container and looks for things you've hidden — testing the rules of how objects behave.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "1-Year Milestones", url: CDC_12MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-cog-9-12-explore-1",
        milestoneId: "ms-cog-9-12-explore",
        ageGroupId: "9-12",
        title: "Puts something in a container, like a block in a cup",
        description:
          "Baby deliberately drops objects into a container and may dump them out — the first 'in/out' play.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_12MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-cog-9-12-explore-2",
        milestoneId: "ms-cog-9-12-explore",
        ageGroupId: "9-12",
        title: "Looks for things he sees you hide, like a toy under a blanket",
        description:
          "Baby searches under a cloth or cup for a completely hidden toy — true object permanence.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_12MO_URL },
        orderInMilestone: 2,
      },
    ],
  },
];
