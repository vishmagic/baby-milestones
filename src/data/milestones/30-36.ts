import type { Milestone } from "@/types";

const CDC_3YR_URL = "https://www.cdc.gov/act-early/milestones/3-years.html";

export const milestones_30_36: Milestone[] = [
  {
    id: "ms-motor-30-36-finemotor",
    ageGroupId: "30-36",
    category: "Motor",
    title: "Strings beads, dresses self, uses fork",
    description:
      "Toddler strings large items together (beads, macaroni), puts on some clothes by themselves, and uses a fork — refined self-care fine motor.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "3-Year Milestones", url: CDC_3YR_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-motor-30-36-finemotor-1",
        milestoneId: "ms-motor-30-36-finemotor",
        ageGroupId: "30-36",
        title: "Strings items together, like large beads or macaroni",
        description:
          "Toddler threads beads or pasta onto a string or pipe cleaner — refined eye-hand coordination.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_3YR_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-motor-30-36-finemotor-2",
        milestoneId: "ms-motor-30-36-finemotor",
        ageGroupId: "30-36",
        title: "Puts on some clothes by himself, like loose pants or a jacket",
        description:
          "Toddler dresses themselves in simple clothing items — independence in daily routines.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_3YR_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-motor-30-36-finemotor-3",
        milestoneId: "ms-motor-30-36-finemotor",
        ageGroupId: "30-36",
        title: "Uses a fork",
        description:
          "Toddler stabs food with a fork and brings it to their mouth — adding to spoon skills.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_3YR_URL },
        orderInMilestone: 3,
      },
    ],
  },
  {
    id: "ms-cog-30-36-cognitive",
    ageGroupId: "30-36",
    category: "Cognitive",
    title: "Draws a circle, avoids hot objects",
    description:
      "Toddler draws a circle when shown how and avoids touching hot objects when warned — symbolic drawing and safety awareness.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "3-Year Milestones", url: CDC_3YR_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-cog-30-36-cognitive-1",
        milestoneId: "ms-cog-30-36-cognitive",
        ageGroupId: "30-36",
        title: "Draws a circle, when you show him how",
        description:
          "Toddler reproduces a circular shape after seeing it demonstrated — first deliberate shape drawing.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_3YR_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-cog-30-36-cognitive-2",
        milestoneId: "ms-cog-30-36-cognitive",
        ageGroupId: "30-36",
        title: "Avoids touching hot objects, like a stove, when you warn her",
        description:
          "Toddler associates verbal warnings with danger and avoids the object — internalized safety understanding.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_3YR_URL },
        orderInMilestone: 2,
      },
    ],
  },
  {
    id: "ms-lang-30-36-conversation",
    ageGroupId: "30-36",
    category: "Language",
    title: "Conversation and questions",
    description:
      "Toddler talks with you in conversation using at least two back-and-forth exchanges, asks who/what/where/why questions, says what is happening in a picture, and says their first name.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "3-Year Milestones", url: CDC_3YR_URL },
    isKeyMilestone: true,
    redFlag: "Talk to your doctor if strangers cannot understand most of what your child says by 36 months.",
    abilities: [
      {
        id: "ab-lang-30-36-conversation-1",
        milestoneId: "ms-lang-30-36-conversation",
        ageGroupId: "30-36",
        title: "Talks with you in conversation using at least two back-and-forth exchanges",
        description:
          "Toddler sustains a conversation through at least two paired exchanges — true conversational turn-taking.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_3YR_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-lang-30-36-conversation-2",
        milestoneId: "ms-lang-30-36-conversation",
        ageGroupId: "30-36",
        title: "Asks 'who,' 'what,' 'where,' or 'why' questions",
        description:
          "Toddler uses wh-question forms to seek information — curiosity is driving language at high speed.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_3YR_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-lang-30-36-conversation-3",
        milestoneId: "ms-lang-30-36-conversation",
        ageGroupId: "30-36",
        title: "Says what action is happening in a picture or book when asked",
        description:
          "Toddler describes actions in pictures — 'running,' 'eating,' 'playing' — naming verbs, not just objects.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_3YR_URL },
        orderInMilestone: 3,
      },
      {
        id: "ab-lang-30-36-conversation-4",
        milestoneId: "ms-lang-30-36-conversation",
        ageGroupId: "30-36",
        title: "Says first name, when asked",
        description:
          "Toddler responds with their first name when asked — identity and confidence emerging.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_3YR_URL },
        orderInMilestone: 4,
      },
      {
        id: "ab-lang-30-36-conversation-5",
        milestoneId: "ms-lang-30-36-conversation",
        ageGroupId: "30-36",
        title: "Talks well enough for others to understand, most of the time",
        description:
          "Most of what the toddler says can be understood by familiar adults and even strangers.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_3YR_URL },
        orderInMilestone: 5,
      },
    ],
  },
  {
    id: "ms-social-30-36-calms",
    ageGroupId: "30-36",
    category: "Social/Emotional",
    title: "Calms down and joins play",
    description:
      "Toddler calms down within 10 minutes after you leave (like at childcare drop off) and notices other children, joining them in play.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "3-Year Milestones", url: CDC_3YR_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-social-30-36-calms-1",
        milestoneId: "ms-social-30-36-calms",
        ageGroupId: "30-36",
        title: "Calms down within 10 minutes after you leave her, like at a childcare drop off",
        description:
          "Toddler self-regulates after separation — protests are normal but they recover within a short time.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_3YR_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-social-30-36-calms-2",
        milestoneId: "ms-social-30-36-calms",
        ageGroupId: "30-36",
        title: "Notices other children and joins them to play",
        description:
          "Toddler approaches peers and enters their play activity — early peer-initiated social engagement.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_3YR_URL },
        orderInMilestone: 2,
      },
    ],
  },
  {
    id: "ms-social-30-36-friends",
    ageGroupId: "30-36",
    category: "Social/Emotional",
    title: "Develops friendships and negotiates",
    description:
      "Toddler develops favorite friendships, negotiates roles in play, and follows simple game rules. Not a CDC 3yr item but a recognized developmental marker we keep for parent value.",
    source: "Custom",
    inspiredBy: { source: "AAP", title: "Bright Futures early friendship guidance" },
    isKeyMilestone: false,
    abilities: [
      {
        id: "ab-social-30-36-friends-1",
        milestoneId: "ms-social-30-36-friends",
        ageGroupId: "30-36",
        title: "Has a favorite friend and seeks them out",
        description:
          "Toddler shows clear preference for specific peers — the beginning of true friendship.",
        source: "Custom",
        inspiredBy: { source: "AAP" },
        orderInMilestone: 1,
      },
      {
        id: "ab-social-30-36-friends-2",
        milestoneId: "ms-social-30-36-friends",
        ageGroupId: "30-36",
        title: "Negotiates roles and rules in play",
        description:
          "Toddler assigns and accepts roles ('You be the baby, I be the mama') and adjusts when rules are challenged.",
        source: "Custom",
        inspiredBy: { source: "Pathways" },
        orderInMilestone: 2,
      },
      {
        id: "ab-social-30-36-friends-3",
        milestoneId: "ms-social-30-36-friends",
        ageGroupId: "30-36",
        title: "Understands and follows simple game rules",
        description:
          "Toddler can play simple rule-based games and understands turn-taking within them.",
        source: "Custom",
        inspiredBy: { source: "AAP" },
        orderInMilestone: 3,
      },
    ],
  },
];
