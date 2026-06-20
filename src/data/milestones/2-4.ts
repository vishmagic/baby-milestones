import type { Milestone } from "@/types";

const CDC_4MO_URL = "https://www.cdc.gov/act-early/milestones/4-months.html";

export const milestones_2_4: Milestone[] = [
  {
    id: "ms-motor-2-4-head",
    ageGroupId: "2-4",
    category: "Motor",
    title: "Holds head steady and pushes up during tummy time",
    description:
      "Baby holds head steady without support and pushes up on forearms during tummy time — building the strength needed for rolling and sitting.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "4-Month Milestones", url: CDC_4MO_URL },
    isKeyMilestone: true,
    redFlag: "Talk to your doctor if baby cannot hold head steady or push up on arms by 4 months.",
    abilities: [
      {
        id: "ab-motor-2-4-head-1",
        milestoneId: "ms-motor-2-4-head",
        ageGroupId: "2-4",
        title: "Holds head steady without support when held upright",
        description:
          "When held against your shoulder, baby's head stays in line with the body — no longer bobbing.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_4MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-motor-2-4-head-2",
        milestoneId: "ms-motor-2-4-head",
        ageGroupId: "2-4",
        title: "Pushes up onto elbows or forearms during tummy time",
        description:
          "Baby props up on their forearms to lift the chest and head off the surface.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_4MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-motor-2-4-head-3",
        milestoneId: "ms-motor-2-4-head",
        ageGroupId: "2-4",
        title: "Holds head at 45° during tummy time",
        description:
          "Baby can lift and sustain their head at a 45-degree angle on their tummy.",
        source: "Custom",
        inspiredBy: { source: "Pathways" },
        orderInMilestone: 3,
      },
    ],
  },
  {
    id: "ms-motor-2-4-hands",
    ageGroupId: "2-4",
    category: "Motor",
    title: "Hands and reaching",
    description:
      "Baby brings their hands to their mouth, holds a toy when placed in their hand, and uses their arms to swing at toys — the beginning of intentional reach.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "4-Month Milestones", url: CDC_4MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-motor-2-4-hands-1",
        milestoneId: "ms-motor-2-4-hands",
        ageGroupId: "2-4",
        title: "Brings hands to mouth",
        description:
          "Baby deliberately moves a hand or fist to their mouth — early self-soothing and body awareness.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_4MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-motor-2-4-hands-2",
        milestoneId: "ms-motor-2-4-hands",
        ageGroupId: "2-4",
        title: "Holds a toy when you put it in his hand",
        description:
          "Baby grasps a rattle or soft toy placed in their palm and may shake or wave it briefly.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_4MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-motor-2-4-hands-3",
        milestoneId: "ms-motor-2-4-hands",
        ageGroupId: "2-4",
        title: "Uses arm to swing at toys",
        description:
          "Baby intentionally bats at hanging toys — connecting vision with arm movement, even if not yet accurate.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_4MO_URL },
        orderInMilestone: 3,
      },
    ],
  },
  {
    id: "ms-lang-2-4-coo",
    ageGroupId: "2-4",
    category: "Language",
    title: "Coos and makes sounds back-and-forth",
    description:
      "Baby engages in vocal 'conversations' — making sounds, pausing to listen, then cooing again. The template for all future conversation.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "4-Month Milestones", url: CDC_4MO_URL },
    isKeyMilestone: true,
    redFlag: "Talk to your doctor if baby doesn't make any sounds or doesn't respond to your voice by 4 months.",
    abilities: [
      {
        id: "ab-lang-2-4-coo-1",
        milestoneId: "ms-lang-2-4-coo",
        ageGroupId: "2-4",
        title: "Makes cooing sounds (\"oooo\", \"aahh\")",
        description:
          "Baby produces sustained vowel sounds, especially when content or engaged.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_4MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-lang-2-4-coo-2",
        milestoneId: "ms-lang-2-4-coo",
        ageGroupId: "2-4",
        title: "Makes sounds back when you talk to him",
        description:
          "Baby vocalizes, pauses while you respond, then vocalizes again — turn-taking before words.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_4MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-lang-2-4-coo-3",
        milestoneId: "ms-lang-2-4-coo",
        ageGroupId: "2-4",
        title: "Turns head towards the sound of your voice",
        description:
          "Baby turns toward you when you speak, even when out of sight — early auditory localization.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_4MO_URL },
        orderInMilestone: 3,
      },
      {
        id: "ab-lang-2-4-coo-4",
        milestoneId: "ms-lang-2-4-coo",
        ageGroupId: "2-4",
        title: "Chuckles (not yet a full laugh)",
        description:
          "Baby produces their first chuckles — often in response to tickling, funny faces, or favorite games.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_4MO_URL },
        orderInMilestone: 4,
        isEmergingSkill: true,
      },
    ],
  },
  {
    id: "ms-social-2-4-smile",
    ageGroupId: "2-4",
    category: "Social/Emotional",
    title: "Smiles and engages socially",
    description:
      "Baby smiles spontaneously to get attention and uses looks, sounds, and movement to keep you engaged — they want connection.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "4-Month Milestones", url: CDC_4MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-social-2-4-smile-1",
        milestoneId: "ms-social-2-4-smile",
        ageGroupId: "2-4",
        title: "Smiles on his own to get your attention",
        description:
          "Baby smiles at faces without needing to be smiled at first — using smiles intentionally to engage.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_4MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-social-2-4-smile-2",
        milestoneId: "ms-social-2-4-smile",
        ageGroupId: "2-4",
        title: "Looks, moves, or makes sounds to get or keep your attention",
        description:
          "Baby uses gaze, body movement, and sounds in coordination to engage you — early intentional communication.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_4MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-social-2-4-smile-3",
        milestoneId: "ms-social-2-4-smile",
        ageGroupId: "2-4",
        title: "Enjoys playing with people",
        description:
          "Baby actively enjoys social interaction — eye contact, faces, voices — and may protest when it ends.",
        source: "Custom",
        inspiredBy: { source: "Pathways" },
        orderInMilestone: 3,
      },
    ],
  },
  {
    id: "ms-cog-2-4-discovery",
    ageGroupId: "2-4",
    category: "Cognitive",
    title: "Self-feeding cues and hand discovery",
    description:
      "Baby shows early anticipation around feeding and looks at their own hands with interest — discovering that the body belongs to them.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "4-Month Milestones", url: CDC_4MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-cog-2-4-discovery-1",
        milestoneId: "ms-cog-2-4-discovery",
        ageGroupId: "2-4",
        title: "If hungry, opens mouth when seeing breast or bottle",
        description:
          "Baby anticipates feeding by opening their mouth at the sight of the bottle or breast — early cause-and-effect.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_4MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-cog-2-4-discovery-2",
        milestoneId: "ms-cog-2-4-discovery",
        ageGroupId: "2-4",
        title: "Looks at her hands with interest",
        description:
          "Baby discovers their hands and watches them move — an early sign of self-recognition.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_4MO_URL },
        orderInMilestone: 2,
      },
    ],
  },
];
