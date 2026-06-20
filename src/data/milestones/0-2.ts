import type { Milestone } from "@/types";

const CDC_2MO_URL = "https://www.cdc.gov/act-early/milestones/2-months.html";

export const milestones_0_2: Milestone[] = [
  {
    id: "ms-motor-0-2-head",
    ageGroupId: "0-2",
    category: "Motor",
    title: "Holds head up during tummy time",
    description:
      "When placed on their stomach, baby lifts their head briefly, beginning to build the neck and shoulder strength needed for all future motor development.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "2-Month Milestones", url: CDC_2MO_URL },
    isKeyMilestone: true,
    redFlag: "Talk to your doctor if baby cannot lift their head at all during tummy time by 2 months.",
    abilities: [
      {
        id: "ab-motor-0-2-head-1",
        milestoneId: "ms-motor-0-2-head",
        ageGroupId: "0-2",
        title: "Lifts head briefly on tummy",
        description:
          "When on their stomach, baby can momentarily raise their chin off the surface.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-motor-0-2-head-2",
        milestoneId: "ms-motor-0-2-head",
        ageGroupId: "0-2",
        title: "Turns head side to side when lying on back",
        description:
          "Baby rotates their head left and right, showing early neck muscle control.",
        source: "Custom",
        inspiredBy: { source: "Pathways" },
        orderInMilestone: 2,
      },
      {
        id: "ab-motor-0-2-head-3",
        milestoneId: "ms-motor-0-2-head",
        ageGroupId: "0-2",
        title: "Holds head in line with body when pulled to sit",
        description:
          "When gently pulled from lying to sitting, baby's head doesn't flop completely backward. Pediatricians call this the pull-to-sit head lag fading.",
        source: "Custom",
        inspiredBy: { source: "Hopkins" },
        orderInMilestone: 3,
        isEmergingSkill: true,
      },
    ],
  },
  {
    id: "ms-motor-0-2-movement",
    ageGroupId: "0-2",
    category: "Motor",
    title: "Early movement: arms, legs, and hands",
    description:
      "Baby moves both arms and both legs, with hands that open and close. Limb movement is jerky and symmetrical — both sides do roughly the same thing.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "2-Month Milestones", url: CDC_2MO_URL },
    isKeyMilestone: true,
    abilities: [
      {
        id: "ab-motor-0-2-movement-1",
        milestoneId: "ms-motor-0-2-movement",
        ageGroupId: "0-2",
        title: "Moves both arms and both legs",
        description:
          "Baby moves both arms and both legs (not just one side). Asymmetry at this age warrants a check-up.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-motor-0-2-movement-2",
        milestoneId: "ms-motor-0-2-movement",
        ageGroupId: "0-2",
        title: "Opens hands briefly",
        description:
          "Newborn hands are mostly fisted, but they begin to open and close. By 2 months, hands open more often.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-motor-0-2-movement-3",
        milestoneId: "ms-motor-0-2-movement",
        ageGroupId: "0-2",
        title: "Moves arms in jerky, symmetrical motions",
        description:
          "Both arms move together in uncoordinated but symmetrical sweeping movements — typical for this age.",
        source: "Custom",
        inspiredBy: { source: "Pathways" },
        orderInMilestone: 3,
      },
    ],
  },
  {
    id: "ms-lang-0-2-sounds",
    ageGroupId: "0-2",
    category: "Language",
    title: "Reacts to sounds and makes sounds",
    description:
      "Baby shows awareness of voices and sounds, and begins producing their own — the very first steps in communication.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "2-Month Milestones", url: CDC_2MO_URL },
    isKeyMilestone: true,
    redFlag: "Talk to your doctor if baby doesn't react to loud sounds or doesn't make any sounds other than crying by 2 months.",
    abilities: [
      {
        id: "ab-lang-0-2-sounds-1",
        milestoneId: "ms-lang-0-2-sounds",
        ageGroupId: "0-2",
        title: "Reacts to loud sounds",
        description:
          "Baby startles, blinks, or cries in response to sudden loud noises — showing the auditory system is working.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-lang-0-2-sounds-2",
        milestoneId: "ms-lang-0-2-sounds",
        ageGroupId: "0-2",
        title: "Makes sounds other than crying",
        description:
          "Baby produces soft sounds — early coos and gurgles — distinct from crying.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-lang-0-2-sounds-3",
        milestoneId: "ms-lang-0-2-sounds",
        ageGroupId: "0-2",
        title: "Calms or smiles at the sound of your voice",
        description:
          "Baby recognizes familiar voices and settles or brightens when they hear them.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2MO_URL },
        orderInMilestone: 3,
      },
      {
        id: "ab-lang-0-2-sounds-4",
        milestoneId: "ms-lang-0-2-sounds",
        ageGroupId: "0-2",
        title: "Cries differently for different needs",
        description:
          "Different cries signal hunger, pain, or tiredness — baby is communicating needs through sound.",
        source: "Custom",
        inspiredBy: { source: "RaisingChildren" },
        orderInMilestone: 4,
      },
    ],
  },
  {
    id: "ms-social-0-2-engage",
    ageGroupId: "0-2",
    category: "Social/Emotional",
    title: "Social smile and engagement",
    description:
      "Baby looks at your face, smiles in response, and seems happy when familiar people come close. This is the foundation of social bonding.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "2-Month Milestones", url: CDC_2MO_URL },
    isKeyMilestone: true,
    redFlag: "Talk to your doctor if baby doesn't smile back at you by 2 months or doesn't look at your face.",
    abilities: [
      {
        id: "ab-social-0-2-engage-1",
        milestoneId: "ms-social-0-2-engage",
        ageGroupId: "0-2",
        title: "Looks at your face",
        description:
          "Baby stares at faces with focused attention — newborns see best at 8–12 inches, the distance of a feeding hold.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-social-0-2-engage-2",
        milestoneId: "ms-social-0-2-engage",
        ageGroupId: "0-2",
        title: "Smiles when you talk to or smile at her",
        description:
          "Baby produces a real, deliberate smile (not a reflex) when you smile or talk to them — the 'social smile'.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-social-0-2-engage-3",
        milestoneId: "ms-social-0-2-engage",
        ageGroupId: "0-2",
        title: "Calms down when spoken to or picked up",
        description:
          "Familiar voices and the safety of being held bring baby out of distress — early emotional regulation.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2MO_URL },
        orderInMilestone: 3,
      },
      {
        id: "ab-social-0-2-engage-4",
        milestoneId: "ms-social-0-2-engage",
        ageGroupId: "0-2",
        title: "Seems happy to see you when you walk up",
        description:
          "Baby brightens when you approach — kicks, smiles, vocalizes. Early sign of preferential attachment.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2MO_URL },
        orderInMilestone: 4,
      },
    ],
  },
  {
    id: "ms-cog-0-2-tracking",
    ageGroupId: "0-2",
    category: "Cognitive",
    title: "Tracks objects and faces",
    description:
      "Baby watches you as you move and can look at a toy for several seconds — early signs of visual attention and focus.",
    source: "Custom",
    inspiredBy: { source: "CDC", title: "2-Month Milestones", url: CDC_2MO_URL },
    isKeyMilestone: true,
    redFlag: "Discuss with your pediatrician if baby doesn't seem to focus on or follow objects by 2 months.",
    abilities: [
      {
        id: "ab-cog-0-2-tracking-1",
        milestoneId: "ms-cog-0-2-tracking",
        ageGroupId: "0-2",
        title: "Watches you as you move",
        description:
          "Baby's eyes follow you when you move around the room within their field of vision.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2MO_URL },
        orderInMilestone: 1,
      },
      {
        id: "ab-cog-0-2-tracking-2",
        milestoneId: "ms-cog-0-2-tracking",
        ageGroupId: "0-2",
        title: "Looks at a toy for several seconds",
        description:
          "Baby's gaze rests on a toy or object for sustained attention rather than glancing away immediately.",
        source: "Custom",
        inspiredBy: { source: "CDC", url: CDC_2MO_URL },
        orderInMilestone: 2,
      },
      {
        id: "ab-cog-0-2-tracking-3",
        milestoneId: "ms-cog-0-2-tracking",
        ageGroupId: "0-2",
        title: "Eyes follow a moving object partway",
        description:
          "Baby tracks a slowly moving toy or face from the center toward the side, though may lose it before a full 180°.",
        source: "Custom",
        inspiredBy: { source: "Pathways" },
        orderInMilestone: 3,
      },
    ],
  },
];
