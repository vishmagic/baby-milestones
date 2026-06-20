# Revised Coverage Plan — Abilities & Activities After CDC Fix

**Purpose:** assuming we apply the CDC 2022 alignment from `CDC_COMPARISON.md`, this doc shows the resulting milestone/ability/activity tree and identifies every gap, orphan, and required change.

**No code changes yet.** This is a planning artifact for review.

---

## Decision principles applied

1. **Milestone cards remain theme-grouped, not 1-card-per-CDC-bullet.** CDC's 11 bullets at 0-2mo become abilities under 4-5 themed milestone cards. This preserves our current UX.
2. **Existing abilities migrate with their parent milestone** when the milestone moves to a new band. We don't rewrite abilities unless they're inaccurate.
3. **NOT-IN-CDC items are dropped by default** for strict CDC alignment, *unless* they're flagged as "keep with Pathways attribution" below. This is the user's call on a case-by-case basis.
4. **Activities follow their linked milestones.** If an activity's `linkedMilestoneIds` all move to a new band, the activity moves with them.
5. **For brand-new CDC milestones with no existing coverage**, this doc lists the abilities and activities that need to be written.

---

## Executive summary

### Totals (after CDC fix)

| Metric | Before | After CDC fix | Δ |
|---|---|---|---|
| Milestones (total) | 53 | **~52** (1 dropped net) | −1 |
| Abilities (total) | 170 | **~155** (some dropped, ~15 added) | ≈ |
| Activities (total) | 45 | **~50** (a few removed, ~10 added) | +5 |
| Milestone bands fully CDC-covered | — | 11 / 11 | — |
| Bands needing new abilities | — | 8 | — |
| Bands needing new activities | — | 8 | — |

### What changes overall

| Change type | Count | Where |
|---|---|---|
| Milestones moved to a different band | 10 | See systematic mis-aging table in `CDC_COMPARISON.md` |
| Milestones removed (drop or re-attribute) | 7 | Mostly 24–36mo (hopping, letters, friendships, etc.) |
| Milestones added (new CDC items) | 6 | Mostly 15–18mo and 24–36mo |
| Milestone wording refined (no real change) | ~12 | Minor copy edits |
| Abilities to add | ~15 | To cover new CDC items |
| Abilities to drop or reassign | ~10 | Orphaned by milestone removal |
| Activities to add | ~10 | To cover newly-missing CDC items |
| Activities to drop | 0 | All existing activities can be relinked |
| Activities to relink | ~12 | Their target milestones moved bands |

### Bands with coverage issues after fix

| Band | Status | Main issue |
|---|---|---|
| 0–2 mo  | ✅ Full coverage | None — small ability adds only |
| 2–4 mo  | ⚠️ Need 2 new activities | "Brings hands to mouth" inherits from 0–2, but needs its own activity |
| 4–6 mo  | ⚠️ Need 1 new activity | "Blows raspberries" / "Laughs" has no activity |
| 6–9 mo  | ✅ Mostly covered | Need 1 ability ("Lifts arms to be picked up") |
| 9–12 mo | ✅ Full coverage | Add 1 activity for "Drinks from open cup" |
| 12–15 mo | ⚠️ Need 1 activity | "Shows you an object she likes" — joint attention activity |
| 15–18 mo | ❌ Largest gaps | Need ~4 new milestone groupings: declarative pointing, secure-base, "helping" self-care, "copying chores"; need ~3 new activities |
| 18–21 mo | ✅ Interpolated, mostly OK | Drop "Scribbles" (move back to 15–18) |
| 21–24 mo | ⚠️ Significant pruning | Many items must move forward to 24–30mo; need 1–2 new milestones for social referencing + gestures |
| 24–30 mo | ❌ Major rebuild | Receive moves from 21–24, drop tricycle/scissors, add 4 new CDC milestones + activities |
| 30–36 mo | ❌ Major rebuild | Drop almost everything (was pre-2022 4yr content); rebuild from scratch with CDC 3yr items |

---

## Per-band detailed plan

For each band:
- **A.** Revised milestone groupings (CDC 2022 bullets organized into themed cards)
- **B.** Ability migration / additions / orphans
- **C.** Activity migration / additions / orphans
- **D.** Net change summary

---

### 0–2 months

#### A. Revised milestone groupings (5 themes)

| Milestone (theme) | CDC bullets covered |
|---|---|
| **Holds head up during tummy time** ★ (Motor) | Holds head up when on tummy |
| **Early movement: arms, legs, hands** ★ (Motor) — *renamed/expanded* | Moves both arms and both legs · Opens hands briefly |
| **Reacts to sounds and makes sounds** ★ (Language) | Makes sounds other than crying · Reacts to loud sounds |
| **Social smile and engagement** ★ (Social/Emotional) — *expanded* | Calms down when spoken to or picked up · Looks at your face · Seems happy to see you · Smiles when you talk to or smile at her |
| **Tracks objects and faces** ★ (Cognitive) | Watches you as you move · Looks at a toy for several seconds |

#### B. Abilities — migration and changes

| Action | Ability | Reason |
|---|---|---|
| KEEP | Lifts head briefly on tummy | EXACT CDC match |
| KEEP | Looks at your face intently | EXACT |
| KEEP | Smiles in response to your smile or voice | EXACT |
| KEEP | Calms or smiles at the sound of your voice | PARAPHRASE of CDC "Calms down when spoken to" |
| KEEP | Startles at loud noises | PARAPHRASE |
| KEEP | Eyes follow a moving object partway | PARAPHRASE |
| **MOVE TO 2–4** | "Makes soft cooing sounds" | CDC has cooing at 4mo, not 2 |
| **MOVE TO 2–4** | "Brings hands to mouth for comfort" | CDC 4mo |
| **MOVE TO 2–4** | "Cries differently for different needs" | Not on CDC; keep as Pathways-attributed if desired |
| **DROP or re-attribute** | "Turns head side to side when lying on back" | Not in CDC |
| **DROP or re-attribute** | "Holds head in line with body when pulled to sit" | Pediatric exam item, not CDC |
| **DROP or re-attribute** | "Hands are fisted most of the time" | Pathways, not CDC |
| **DROP or re-attribute** | "Focuses on faces at close range" | Pathways |
| **DROP or re-attribute** | "Prefers high-contrast patterns" | Pathways |
| **ADD** | "Moves both arms and both legs" | New CDC ability under "Early movement" theme |
| **ADD** | "Opens hands briefly" | New CDC ability |
| **ADD** | "Seems happy to see you when you walk up" | New CDC ability under Social theme |
| **ADD** | "Looks at a toy for several seconds" | New CDC ability under Cognitive theme |

#### C. Activities — no change needed

All 4 activities in 0–2 stay valid:
- Tummy Time → still supports the head milestone ✓
- Face-to-Face Talking → still supports social smile + reacts to sounds ✓
- High-Contrast Visual Cards → still supports tracking ✓ (even if "prefers high-contrast" ability is dropped, the activity is about the broader tracking milestone)
- Singing & Narrating → still supports reacts to sounds ✓

#### D. Net change summary
- Milestones: 5 → 5 (renamed 1, expanded 1)
- Abilities: 16 → ~15 (3 moved out, 5 dropped/re-attributed, 4 added)
- Activities: 4 → 4 (no change)
- **Status: ✅ Full coverage**

---

### 2–4 months

#### A. Revised milestone groupings (5 themes)

| Milestone (theme) | CDC bullets covered |
|---|---|
| **Holds head steady and pushes up during tummy time** ★ (Motor) | Holds head steady · Pushes up onto elbows/forearms |
| **Hands and reaching** ★ (Motor) — *new theme, replaces "Begins rolling"* | Brings hands to mouth · Holds a toy when you put it in his hand · Uses his arm to swing at toys |
| **Coos and makes sounds back-and-forth** ★ (Language) | Cooing · Makes sounds back when you talk · Turns head towards sound of your voice |
| **Smiles and engages socially** ★ (Social/Emotional) | Smiles on his own · Chuckles · Looks/moves/makes sounds to get attention |
| **Self-feeding cues and hand discovery** ★ (Cognitive) | Opens mouth when sees breast/bottle · Looks at her hands with interest |

#### B. Abilities — migration and changes

| Action | Ability | Reason |
|---|---|---|
| KEEP | Holds head at 45° during tummy time | PARAPHRASE OK |
| KEEP | Pushes up on forearms | EXACT |
| KEEP | Holds head steady when held upright | EXACT |
| KEEP | Coos with vowel sounds | EXACT |
| KEEP | Takes turns 'talking' with you | EXACT |
| KEEP | Laughs or chuckles | EXACT |
| KEEP | Smiles at people spontaneously | EXACT |
| **MOVE IN from 0–2** | "Brings hands to mouth for comfort" | CDC 4mo |
| **MOVE IN from 0–2** | "Makes soft cooing sounds" | CDC 4mo |
| **DROP "Begins rolling — side to back" milestone entirely** | Move its 2 abilities to 4–6 band or drop | CDC has rolling at 6mo |
| **RECATEGORIZE** | "Looks at own hands with interest" | Move from S/E to Cognitive (CDC categorization) |
| **DROP or re-attribute** | "Recognizes familiar people and objects" milestone | CDC has at 6mo |
| → orphan ability: Tracks an object across full 180° arc | DROP — pre-2022 CDC | |
| → orphan ability: Recognizes familiar faces and brightens | MOVE to 4–6 | |
| → orphan ability: Shows boredom — fusses | DROP | |
| **ADD** | "Holds a toy when you put it in his hand" | New CDC ability under "Hands and reaching" |
| **ADD** | "Uses his arm to swing at toys" | New CDC ability |
| **ADD** | "Turns head towards the sound of your voice" | New CDC ability under Language |
| **ADD** | "Looks/moves/makes sounds to get attention" | New CDC ability under Social |
| **ADD** | "If hungry, opens mouth when he sees breast or bottle" | New CDC ability under Cognitive |

#### C. Activities — small additions

| Action | Activity | Reason |
|---|---|---|
| KEEP | Tummy Time | Supports head milestone ✓ |
| KEEP | Singing & Narrating | Supports Coos milestone ✓ |
| KEEP | Coo Conversation | Supports Coos milestone ✓ |
| KEEP | Moving Object Tracking | Supports Cognitive ✓ (after recategorization) |
| KEEP | Smile Exchange Game | Supports Smiles spontaneously ✓ |
| KEEP | Activity Gym / Floor Play | Now supports "Hands and reaching" instead of "Begins rolling" — re-link |
| **ADD** | "Hand-to-Mouth Discovery" (new) | Supports "Brings hands to mouth" — *gap, was carried from 0–2 but no dedicated activity* |
| **ADD** | "Hold-a-Rattle Play" (new) | Supports "Holds a toy when you put it in his hand" |

#### D. Net change summary
- Milestones: 5 → 5 (dropped "Begins rolling", added "Hands and reaching")
- Abilities: 14 → ~15 (3 dropped, 4 added, 2 moved in from 0–2)
- Activities: 6 → 8 (+2 new)
- **Status: ⚠️ Need 2 new activities**

---

### 4–6 months

#### A. Revised milestone groupings (4 themes)

| Milestone (theme) | CDC bullets covered |
|---|---|
| **Rolls from tummy to back** ★ (Motor) | Rolls from tummy to back · Pushes up with straight arms |
| **Beginning sitting support** (Motor) — *new* | Leans on hands to support herself when sitting |
| **Knows familiar people** ★ (Social/Emotional) | Knows familiar people · Likes to look at self in a mirror · Laughs |
| **Vocal play** ★ (Language) | Takes turns making sounds with you · Blows raspberries · Makes squealing noises |
| **Object exploration** ★ (Cognitive) | Puts things in her mouth · Reaches to grab a toy · Closes lips to refuse food |

#### B. Abilities — migration and changes

| Action | Ability | Reason |
|---|---|---|
| KEEP | Rolls from tummy to back | EXACT |
| KEEP | Pushes up with straight arms during tummy time | EXACT |
| KEEP | Reaches toward a dangling toy | EXACT |
| KEEP | Enjoys looking in a mirror | EXACT |
| KEEP | Mouths and explores objects | EXACT |
| **MOVE TO 6–9** | "Rolls from back to tummy" | Not on CDC 6mo; Pathways has at ~6–7mo |
| **MOVE TO 4mo (i.e. 2–4 band) or DROP** | "Grasps a rattle when placed in hand" | CDC 4mo |
| **MOVE TO 6–9** | "Transfers object from one hand to the other" | CDC 9mo |
| **MOVE TO 6–9** | "Studies unfamiliar faces with curiosity or wariness" | CDC 9mo |
| **MOVE TO 6–9** | "Looks for a toy that has partially disappeared" | CDC 9mo |
| **DROP or re-attribute** | "Shows excitement by waving arms and legs" | Not in CDC |
| **MERGE & RENAME milestone** | "Babbles and responds to name" → split: babble moves to 6–9, "responds to name" moves to 6–9 (CDC 9mo) | Both are CDC 9mo items |
| → orphan ability: Produces single consonant-vowel syllables | MOVE TO 6–9 | |
| → orphan ability: Varies pitch and volume | KEEP (matches "Makes squealing noises") | |
| → orphan ability: Turns toward familiar voice | MOVE TO 2–4 (CDC 4mo) | |
| **DROP "Discovers cause and effect" milestone** as primary | Not labeled CDC milestone | |
| → orphan ability: Shakes a rattle on purpose to hear sound | Re-link under "Object exploration" or drop | |
| **ADD** | "Laughs" | New CDC ability under Knows familiar people |
| **ADD** | "Blows raspberries" | New CDC ability under Vocal play |
| **ADD** | "Leans on hands to support herself when sitting" | New CDC ability under Beginning sitting support |
| **ADD** | "Closes lips to show she doesn't want more food" | New CDC ability under Object exploration |
| **MOVE IN from 2–4** | "Recognizes familiar faces and brightens" | CDC has at 6mo |

#### C. Activities — need 1 new

| Action | Activity | Reason |
|---|---|---|
| KEEP | Rolling Encouragement | Supports rolls ✓ |
| KEEP | Reach and Grab | Supports reaches ✓ |
| KEEP | Mirror Discovery | Supports "Knows familiar people" + "Mirror" ✓ |
| KEEP | Shake It! Cause & Effect | Re-link to "Object exploration" milestone |
| **ADD** | "Raspberry Sound Play" or "Pre-feeding Spoon Play" | Supports "Blows raspberries" / "Closes lips" — no current activity |

#### D. Net change summary
- Milestones: 5 → 5 (split "Babbles and responds to name" into 6–9 items; added "Beginning sitting support"; merged "Cause and effect" into object exploration)
- Abilities: 14 → ~13 (several moves outbound; 4 added)
- Activities: 4 → 5 (+1)
- **Status: ⚠️ Need 1 new activity**

---

### 6–9 months

#### A. Revised milestone groupings (5 themes)

| Milestone (theme) | CDC bullets covered |
|---|---|
| **Sits without support** ★ (Motor) | Sits without support · Gets to a sitting position by herself |
| **Hand-to-hand object transfer & rake grasp** (Motor) — *new theme* | Moves things hand to hand · Rakes food with fingers |
| **Babbles and recognizes name** ★ (Language) | Makes a lot of different sounds (mamamama, bababababa) · Looks when you call her name · Lifts arms up to be picked up |
| **Stranger awareness and emotions** ★ (Social/Emotional) | Is shy, clingy, fearful around strangers · Shows several facial expressions · Reacts when you leave · Smiles or laughs at peek-a-boo |
| **Object permanence** ★ (Cognitive) | Looks for objects when dropped out of sight · Bangs two things together |

#### B. Abilities — migration and changes

| Action | Ability | Reason |
|---|---|---|
| KEEP | Sits with hands for support (tripod sitting) | PARAPHRASE OK (CDC 6mo precursor item) |
| KEEP | Sits unsupported for several seconds | EXACT |
| KEEP | Produces reduplicated babble | EXACT |
| KEEP | Clings to familiar adults | EXACT |
| KEEP | Shows wariness or distress with strangers | EXACT |
| KEEP | Enjoys peek-a-boo and social games | EXACT |
| KEEP | Finds a partially hidden toy | EXACT |
| KEEP | Bangs objects together | EXACT |
| **MOVE TO Cognitive→Motor** | "Passes objects from hand to hand to examine them" | CDC categorizes hand transfer as Motor |
| **MOVE IN from 4–6** | "Rolls from back to tummy" — actually drop or move to 4–6mo as Pathways | Re-decide |
| **MOVE IN from 4–6** | "Transfers object from one hand to the other" | CDC 9mo |
| **MOVE IN from 4–6** | "Studies unfamiliar faces" | CDC 9mo |
| **MOVE IN from 4–6** | "Looks for a toy that has partially disappeared" | CDC 9mo |
| **MOVE IN from 4–6** | "Produces single consonant-vowel syllables" | CDC 9mo |
| **MOVE IN from 9–12** | "Rakes small objects with fingers" | CDC 9mo |
| **DROP "Begins getting ready to crawl" milestone** | CDC removed crawling from 2022 lists | |
| → orphan abilities: Gets on hands and knees and rocks · Army crawls · Pivots in a circle | DROP (or keep as Pathways-attributed supplement) | |
| **DROP "Uses voice to show emotion" ability** | Not in CDC | |
| **DROP "Looks toward a sound source" ability** | Off-age (CDC 4mo) — move there if desired | |
| **DROP "Reaches for a toy while sitting without falling" ability** | Pathways | |
| **ADD** | "Gets to a sitting position by herself" | New CDC ability under Sits |
| **ADD** | "Looks when you call her name" | New CDC ability under Language/Babbles |
| **ADD** | "Lifts arms up to be picked up" | New CDC ability under Language (CDC's odd Language placement) |
| **ADD** | "Reacts when you leave" | New CDC ability under Stranger awareness |
| **ADD** | "Shows several facial expressions" | New CDC ability under S/E |

#### C. Activities — no new needed

| Action | Activity | Reason |
|---|---|---|
| KEEP | Mirror Discovery (carryover) | ✓ |
| KEEP | Supported Sit and Reach | ✓ |
| KEEP | Peek-a-Boo | ✓ |
| KEEP | Name Game | Now perfectly supports new "Looks when you call her name" ability ✓ |
| KEEP | In and Out Container Play | ✓ |

#### D. Net change summary
- Milestones: 5 → 5 (dropped "Crawl prep", added "Hand-to-hand transfer & rake")
- Abilities: 15 → ~17 (3 dropped, 5 added, several moves inbound)
- Activities: 5 → 5
- **Status: ✅ Full coverage**

---

### 9–12 months

#### A. Revised milestone groupings (4 themes)

| Milestone (theme) | CDC bullets covered |
|---|---|
| **Pulls up to stand and cruises** ★ (Motor) — *renamed from "Crawls and pulls to stand"* | Pulls up to stand · Walks holding furniture |
| **Pincer grasp and self-feeding** ★ (Motor) — *renamed/combined* | Picks things up between thumb and finger · Drinks from an open cup as you hold it |
| **First words and understanding 'no'** ★ (Language) | Calls a parent 'mama' or 'dada' · Understands 'no' · Waves 'bye-bye' |
| **Plays games with you** ★ (Social/Emotional) | Plays games with you, like pat-a-cake |
| **Hidden objects and containers** ★ (Cognitive) | Puts something in a container · Looks for things he sees you hide |

#### B. Abilities — migration and changes

| Action | Ability | Reason |
|---|---|---|
| KEEP | Pulls up to standing using furniture | EXACT |
| KEEP | Cruises — walks along furniture sideways | EXACT |
| KEEP | Picks up small objects with thumb and one finger | EXACT |
| KEEP | Says 'mama' or 'dada' with meaning | EXACT |
| KEEP | Understands and responds to 'no' | EXACT |
| KEEP | Plays social games like pat-a-cake | EXACT |
| KEEP | Puts objects in and takes them out of containers | EXACT |
| KEEP | Looks for a fully hidden object | EXACT |
| **DROP "Crawls on hands and knees"** | Not in CDC 2022 | |
| **MOVE TO 6–9** | "Rakes small objects with fingers" | CDC 9mo |
| **DROP** | "Releases objects intentionally" | Pathways |
| **DROP** | "Uses varied jargon" | CDC removed jargoning in 2022 |
| **MOVE TO 12–15** | "Claps hands in imitation" | CDC: "Claps when excited" at 15mo |
| **DROP or move to 18mo/2yr** | "Checks back with caregiver in new situations" | CDC 18mo / 2yr |
| **DROP** | "Responds to simple instructions ('Give me the ball')" | CDC 15mo as "Follows directions with gesture and words" |
| **ADD** | "Waves 'bye-bye'" | New CDC ability under First words |
| **ADD** | "Drinks from a cup without a lid, as you hold it" | New CDC ability under Pincer/self-feeding |

#### C. Activities

| Action | Activity | Reason |
|---|---|---|
| KEEP | Peek-a-Boo (carryover) | ✓ |
| KEEP | In and Out Container Play (carryover) | ✓ |
| KEEP | Pull to Stand Practice | ✓ |
| KEEP | Pat-a-Cake | ✓ |
| KEEP | Finger Food Pickup | ✓ |
| KEEP | Hidden Toy Search | ✓ |
| **ADD** | "Open Cup Sipping" or "First Cup Practice" | Supports new "Drinks from a cup" ability |

#### D. Net change summary
- Milestones: 5 → 5 (mostly intact, dropped "Imitates gestures" S/E, merged into pincer)
- Abilities: 17 → ~15 (4 dropped, 2 added, some moves)
- Activities: 6 → 7 (+1)
- **Status: ✅ Full coverage**

---

### 12–15 months

#### A. Revised milestone groupings (5 themes)

| Milestone (theme) | CDC bullets covered |
|---|---|
| **Takes first independent steps and self-feeds** ★ (Motor) | Takes a few steps on his own · Uses fingers to feed herself |
| **Shows affection and copies other children** ★ (Social/Emotional) | Copies other children · Shows you an object she likes · Claps when excited · Hugs stuffed doll · Shows affection |
| **First-word stage and gesture pointing** ★ (Language) | Tries to say one or two words besides mama/dada · Looks at a familiar object when you name it · Follows directions with gesture and words · Points to ask |
| **Begins simple pretend play and stacks blocks** ★ (Cognitive) | Tries to use things the right way · Stacks at least two small objects |

> Note: only 4 themes here (vs 5 currently). "Uses cup and spoon" milestone moves out (CDC has it at 18mo).

#### B. Abilities — migration and changes

| Action | Ability | Reason |
|---|---|---|
| KEEP | Stands momentarily without support | PARAPHRASE OK |
| KEEP | Takes 2–3 independent steps | EXACT |
| KEEP | Uses 3–5 consistent words | PARAPHRASE OK (CDC 15mo "one or two") |
| KEEP | Points to ask for something or show interest | EXACT |
| KEEP | Hugs or pats familiar people | EXACT |
| KEEP | Watches other children and tries to do what they do | EXACT |
| KEEP | Pretends to use objects (phone, spoon, cup) | EXACT |
| KEEP | Stacks 2 blocks (recategorize from Motor to Cognitive) | EXACT but in CDC Cognitive bucket |
| **MOVE TO 15–18** | "Follows simple 1-step directions without gesture" | CDC 18mo |
| **DROP "Uses cup and spoon" milestone** | CDC has all these at 18mo | |
| → orphan ability: Drinks from a sippy cup | DROP (CDC says open cup, not sippy) | |
| → orphan ability: Turns pages of a board book | MOVE TO 30–36 (CDC 30mo) | |
| **DROP** | "Walks with a wide-based, arms-out gait" | Pathways |
| **DROP** | "Bends to pick up toy from floor while standing" | Pathways |
| **DROP** | "Shows strong preferences" | Not in CDC |
| **DROP** | "Understands 'mine' and possession" | Not in CDC |
| **MOVE TO 21–24** | "Points to body parts when named" | CDC 2yr: "Points to at least two body parts" |
| **MOVE IN from 9–12** | "Claps hands in imitation" → rename to "Claps when excited" | CDC 15mo |
| **ADD** | "Shows you an object she likes" | New CDC ability — joint attention |
| **ADD** | "Looks at a familiar object when you name it" | New CDC ability |
| **ADD** | "Uses fingers to feed herself some food" | New CDC ability under Motor |

#### C. Activities

| Action | Activity | Reason |
|---|---|---|
| KEEP | Push Toy Walking | ✓ |
| **RELINK** | Block Stacking Tower | Was linked to "Uses cup and spoon"; relink to "Begins simple pretend play and stacks blocks" |
| KEEP | Point and Name | ✓ |
| KEEP | Pretend Play with Props | ✓ |
| **ADD** | "Show and Share" (joint attention game) | Supports "Shows you an object she likes" — no current activity |

#### D. Net change summary
- Milestones: 5 → 4 (dropped "Uses cup and spoon")
- Abilities: 17 → ~14 (multiple moves and drops, 3 added)
- Activities: 4 → 5 (+1)
- **Status: ⚠️ Need 1 new activity**

---

### 15–18 months

> ❌ **This band needs the largest changes.**

#### A. Revised milestone groupings (5 themes)

| Milestone (theme) | CDC bullets covered |
|---|---|
| **Walks well, climbs, and scribbles** ★ (Motor) | Walks without holding on · Scribbles · Climbs on/off couch |
| **Self-care with help: cup, spoon, fingers** ★ (Motor) — *new theme, moved in from 12–15* | Drinks from cup with spills · Feeds himself with fingers · Tries to use a spoon |
| **Tries 3+ words and follows simple directions** ★ (Language) | Tries to say three or more words · Follows one-step directions without gestures |
| **Secure base and declarative pointing** ★ (Social/Emotional) — *new theme* | Moves away from you but looks to make sure you're close · Points to show you something interesting · Puts hands out for washing · Looks at a few pages in a book with you · Helps you dress him |
| **Copies chores and simple toy play** ★ (Cognitive) — *new theme* | Copies you doing chores · Plays with toys in a simple way (pushing toy car) |

#### B. Abilities — migration and changes

| Action | Ability | Reason |
|---|---|---|
| KEEP | Climbs onto low chairs and sofas | EXACT |
| KEEP | Uses 10–20 words consistently (or rename to "Tries 3+ words consistently") | PARAPHRASE; CDC 18mo says 3+, our 10-20 is from Pathways — consider dropping to CDC's wording |
| KEEP | Names familiar objects and pictures in books | Move to 24–30 (CDC 30mo) |
| **MOVE IN from 18–21** | "Scribbles with crayons" | CDC 18mo |
| **MOVE IN from 12–15** | "Drinks from a sippy cup" → rename "Drinks from a cup with spills" | CDC 18mo |
| **MOVE IN from 12–15** | "Stacks 4 blocks" — actually drop, CDC 15mo has 2 blocks | DROP |
| **MOVE IN from 12–15** | "Follows simple 1-step directions without gesture" | CDC 18mo |
| **DROP "Shows range of emotions including frustration" milestone** | Not in CDC at 18mo | |
| → orphan ability: Shows frustration when unable | DROP | |
| → orphan ability: Shows fear in new situations | DROP | |
| → orphan ability: Notices and reacts to other children's distress | MOVE to 21–24 (CDC 2yr) | |
| **DROP "Expands pretend play and sorts shapes" milestone** | Sorts shapes is not CDC | |
| → orphan ability: Feeds or rocks a doll | KEEP, move to "Copies chores and simple toy play" theme | |
| → orphan ability: Sorts objects by shape or color | DROP | |
| → orphan ability: Points to several body parts when named | MOVE to 21–24 | |
| **DROP** | "Walks steadily with heel-to-toe pattern" | Pathways |
| **DROP** | "Walks up stairs with hand held" | Not in CDC at 18mo |
| **MOVE TO 21–24** | "Kicks a ball" | CDC 2yr |
| **DROP** | "Uses single words to express full ideas" | Pathways/SLT concept |
| **ADD ~10 new abilities** | All the CDC 18mo items currently missing — see below | |

##### New abilities to add (15–18mo)

| Theme | New ability |
|---|---|
| Walks well, climbs, scribbles | (Scribbles — moved in) |
| Self-care | Drinks from a cup with spills (moved in & renamed) |
| Self-care | Feeds himself with fingers |
| Self-care | Tries to use a spoon |
| Language | (Tries to say 3+ words — adjusted from existing) |
| Language | (Follows one-step directions — moved in) |
| Secure base & pointing | Moves away from you but looks to make sure you're close |
| Secure base & pointing | Points to show you something interesting |
| Secure base & pointing | Puts hands out for you to wash them |
| Secure base & pointing | Looks at a few pages in a book with you |
| Secure base & pointing | Helps you dress him |
| Copies chores | Copies you doing chores (sweeping, etc.) |
| Copies chores | Plays with toys in a simple way (pushing toy car) |

#### C. Activities — need new

| Action | Activity | Reason |
|---|---|---|
| KEEP | Ball Kick and Roll | Move to 21–24 (CDC 2yr kick) |
| **RENAME/RELINK** | Vocabulary Walk → relink to "Tries 3+ words" | ✓ |
| KEEP | Feed the Doll | Move to "Copies chores and simple toy play" |
| **DROP** | Shape Sorter | Sorts shapes is not CDC |
| **ADD** | "Self-Feeding Practice" (cup + spoon + finger foods) | Supports new self-care theme |
| **ADD** | "Pointing & Naming Game" | Supports declarative pointing + secure base |
| **ADD** | "Chore Copy Play" (mini broom, mini wipe) | Supports "Copies you doing chores" |
| **ADD** | "Helping Hands Routine" (handwashing, dressing help) | Supports "Helps you dress him" + "Puts hands out for washing" |

#### D. Net change summary
- Milestones: 4 → 5 (added 2: Self-care, Secure base; dropped 1: Range of emotions)
- Abilities: 14 → ~18 (~7 dropped/moved, ~10 added)
- Activities: 4 → 6 (+2 after dropping Shape Sorter)
- **Status: ❌ Needs significant rebuild — biggest band of work**

---

### 18–21 months (no CDC anchor — interpolated)

#### A. Revised milestone groupings (4 themes)

| Milestone (theme) | Source |
|---|---|
| **Runs and begins jumping** ★ (Motor) | CDC 2yr "Runs" + CDC 30mo "Jumps off ground" (emerging) |
| **Combines two words** ★ (Language) — *aligned to CDC 2yr early* | CDC 2yr "Says at least two words together" |
| **Plays alongside other children** ★ (Social/Emotional) — *renamed* | Bridge: CDC 18mo "Copies you doing chores" + CDC 2yr "Notices when others are hurt" |
| **Pretend play extends to routines** ★ (Cognitive) | Bridge: CDC 18mo "Copies you doing chores" + CDC 30mo "Uses things to pretend" |

#### B. Abilities — migration and changes

| Action | Ability | Reason |
|---|---|---|
| KEEP | Runs stiffly but consistently | EXACT |
| KEEP | Attempts jumping with both feet | PARAPHRASE OK (CDC 30mo emerging) |
| KEEP | Walks up stairs holding rail | PARAPHRASE OK (CDC 2yr) |
| KEEP | Combines two words spontaneously | EXACT (CDC 2yr) |
| KEEP | Points to pictures in books when named | EXACT (CDC 2yr) |
| KEEP | Plays near other children, mimicking | PARAPHRASE OK |
| KEEP | Helps with simple household tasks | PARAPHRASE OK (CDC 18mo "Copies chores") |
| KEEP | Acts out familiar routines in play | PARAPHRASE OK |
| **DROP "Uses 20+ words"** | Pathways; CDC 30mo says ~50 | |
| **MOVE TO 24–30** | "Follows 2-step instructions" | CDC 30mo |
| **MOVE TO 15–18** | "Scribbles with crayons" | CDC 18mo |
| **DROP** | "Says 'no' and asserts will" | Not in CDC |
| **DROP** | "Matches objects that go together" | Not in CDC |

#### C. Activities — no change

| Action | Activity | Reason |
|---|---|---|
| KEEP | Chase and Tag | ✓ |
| KEEP | Expand to Two Words | ✓ |
| KEEP | Little Helper Tasks | ✓ |
| KEEP | Kitchen Role Play | ✓ |

#### D. Net change summary
- Milestones: 4 → 4 (stable)
- Abilities: 13 → ~10 (mostly moves out)
- Activities: 4 → 4
- **Status: ✅ Full coverage (interpolated)**

---

### 21–24 months

#### A. Revised milestone groupings (5 themes)

| Milestone (theme) | CDC bullets covered |
|---|---|
| **Runs, kicks ball, climbs stairs** ★ (Motor) | Runs · Kicks a ball · Walks up a few stairs · Eats with a spoon |
| **Two-word phrases and book pointing** ★ (Language) | Says at least two words together · Points to things in a book · Points to two body parts · Uses more gestures (kiss, nod) |
| **Notices emotions and social references** ★ (Social/Emotional) — *new theme* | Notices when others are hurt or upset · Looks at your face to see how to react |
| **Functional play with multiple toys** ★ (Cognitive) — *new theme* | Holds something in one hand while using the other · Tries switches/knobs/buttons · Plays with more than one toy at once (toy food on plate) |

> Note: 4 themes. Old "Develops self-awareness" milestone is dropped (CDC doesn't include mirror self-recognition or "refers to self by name" at 2yr).

#### B. Abilities — migration and changes

| Action | Ability | Reason |
|---|---|---|
| KEEP | Kicks a ball in a forward direction | EXACT |
| KEEP | Shows signs of empathy — comforts upset others | EXACT |
| **MOVE TO 24–30** | "Jumps off a low step with both feet" | CDC 30mo |
| **MOVE TO 24–30** | "Walks up and down stairs independently both feet per step" | Implicit advance — keep here if "walks up a few stairs" satisfies CDC 2yr |
| **DROP "Stacks 6 blocks and uses fork/spoon" milestone** | None of these are CDC 2yr | |
| → orphan: Stacks 6+ blocks | DROP (not CDC) | |
| → orphan: Uses a spoon and fork | KEEP "Eats with a spoon" (CDC 2yr), drop fork (CDC 3yr) | |
| → orphan: Turns door handles | MOVE TO 24–30 (CDC 30mo "Uses hands to twist things") | |
| **MOVE TO 24–30** | "50+ word vocabulary" | CDC 30mo "Says about 50 words" |
| **MOVE TO 24–30** | "Uses 'I', 'me', 'mine' pronouns" | CDC 30mo |
| **DROP** | "Regularly uses 2–3 word phrases" | CDC 2yr just says "two together"; consolidate with "Combines two words" |
| **MOVE TO 24–30 (or to 30–36 if stricter)** | "Speech is understandable to familiar adults ~50% of time" | CDC progression item |
| **DROP "Develops self-awareness and shows defiance" milestone** | Not CDC framing | |
| → orphan: Recognizes self in mirror | DROP (psych classic, not CDC) | |
| → orphan: Refers to self by name | DROP (CDC 3yr has "Says first name") | |
| **DROP "Solves simple problems and sorts by category" milestone** | Not labeled at CDC 2yr | |
| → orphan: Sorts objects into categories | DROP | |
| → orphan: Completes 3–4 piece puzzle | DROP | |
| → orphan: Understands 'one' vs 'many' | DROP |
| **MOVE IN from 12–15** | "Points to body parts when named" → CDC 2yr "Points to at least two body parts" | |
| **MOVE IN from 15–18** | "Notices and reacts to other children's distress" → CDC 2yr "Notices when others are hurt or upset" | |
| **MOVE IN from 15–18** | "Kicks a ball" (consolidate with existing) | |
| **ADD** | "Looks at your face to see how to react" (social referencing) | New CDC ability |
| **ADD** | "Uses more gestures than just waving and pointing (kiss, nod)" | New CDC ability |
| **ADD** | "Holds something in one hand while using the other" | New CDC ability |
| **ADD** | "Tries to use switches, knobs, or buttons on a toy" | New CDC ability |
| **ADD** | "Plays with more than one toy at the same time" | New CDC ability |
| **ADD** | "Walks up a few stairs with or without help" | If not already captured |

#### C. Activities — relink and add

| Action | Activity | Reason |
|---|---|---|
| **MOVE IN from 15–18** | Ball Kick and Roll | Relink to CDC 2yr "Kicks a ball" |
| **DROP "Jump from Step"** | Move to 24–30 (CDC 30mo jumps) | |
| **DROP "Sort the Animals"** | Sorts is not CDC 2yr | |
| KEEP | Feelings Faces Book | Relink to "Notices when others are hurt or upset" |
| **DROP "Simple Puzzle"** | Not CDC | |
| **ADD** | "Switch-and-Button Box" | Supports new "Tries switches/knobs/buttons" |
| **ADD** | "Pretend Picnic" (toy food on plate) | Supports "Plays with more than one toy at the same time" |
| **ADD** | "Social Referencing Walk" (new situations, look at parent) | Supports new social referencing |

#### D. Net change summary
- Milestones: 5 → 4 (dropped self-awareness, problem-solving; added social-references, functional play)
- Abilities: 16 → ~17 (many moves and adds)
- Activities: 4 → ~5 (drop 3, add 3, move 1 in)
- **Status: ⚠️ Need 3 new activities**

---

### 24–30 months

#### A. Revised milestone groupings (5 themes)

| Milestone (theme) | CDC bullets covered |
|---|---|
| **Jumps with both feet, twists hands** ★ (Motor) — *new theme* | Jumps off the ground with both feet · Uses hands to twist things (doorknobs, lids) |
| **Self-care: dressing and book pages** ★ (Motor) — *new theme* | Takes some clothes off by himself · Turns book pages, one at a time |
| **50+ words, action phrases, names** ★ (Language) — *renamed* | About 50 words · Two or more words together with one action word · Names things in a book · Says I/me/we |
| **Plays next to children and shows off** ★ (Social/Emotional) — *new theme* | Plays next to other children and sometimes plays with them · Shows you what she can do ("Look at me!") · Follows simple routines |
| **Object pretend and problem-solving** ★ (Cognitive) — *new theme* | Uses things to pretend (feeds doll a block) · Shows simple problem-solving · Follows two-step instructions · Shows he knows at least one color |

#### B. Abilities — migration and changes

| Action | Ability | Reason |
|---|---|---|
| KEEP | Refers to self as 'I' or 'me' consistently | EXACT |
| **MOVE IN from 21–24** | "Jumps off a low step with both feet" → rename "Jumps off the ground with both feet" | CDC 30mo |
| **MOVE IN from 21–24** | "Turns door handles and unscrews lids" → rename CDC's wording | CDC 30mo |
| **MOVE IN from 21–24** | "50+ word vocabulary" → "Says about 50 words" | CDC 30mo |
| **MOVE IN from 21–24** | "Uses 'I', 'me', 'mine' pronouns" | CDC 30mo |
| **MOVE IN from 18–21** | "Follows 2-step instructions" | CDC 30mo |
| **MOVE IN from 12–15** | "Turns pages of a board book" → "Turns book pages, one at a time" | CDC 30mo |
| **DROP "Runs with coordination and climbs playground equipment" milestone** | None on CDC 30mo | |
| → orphan: Runs smoothly with arm swing | DROP (CDC 2yr just says "Runs") | |
| → orphan: Climbs playground structures | DROP | |
| → orphan: Pedals a tricycle | DROP (CDC removed 2022) | |
| → orphan: Stands briefly on one foot | DROP (pre-2022) | |
| **DROP "Draws lines, copies circles, and uses scissors" milestone** | None on CDC 30mo | |
| → orphan: Copies a horizontal and vertical line | DROP | |
| → orphan: Copies a circle | MOVE TO 30–36 (CDC 3yr) | |
| → orphan: Snips with child-safe scissors | DROP | |
| **DROP** | "Asks simple questions" | MOVE TO 30–36 (CDC 3yr) |
| **DROP** | "Names friends and family members" | Not CDC 30mo |
| **DROP** | "Takes on roles in play ('I'm the doctor')" | Not CDC 30mo (CDC is object pretend) |
| **DROP** | "Counts 2–3 objects correctly" | Not CDC |
| **DROP** | "Understands 'big' and 'little'" | Not CDC |
| **DROP** | "Shares toys when prompted" | Not CDC |
| **DROP** | "Uses words to express emotions" | Not CDC |
| **ADD** | "Takes some clothes off by himself" | New CDC ability under Self-care |
| **ADD** | "Says two or more words together with an action word" | New CDC ability |
| **ADD** | "Names things in a book when you point and ask" | New CDC ability |
| **ADD** | "Shows you what she can do, 'Look at me!'" | New CDC ability under S/E |
| **ADD** | "Follows simple routines when told" | New CDC ability under S/E |
| **ADD** | "Uses things to pretend (feeds a block to a doll)" | New CDC ability |
| **ADD** | "Shows simple problem-solving skills" | New CDC ability |
| **ADD** | "Shows he knows at least one color" | New CDC ability |

#### C. Activities — major relink

| Action | Activity | Reason |
|---|---|---|
| **DROP "Copy Drawing"** | Move to 30–36 if kept (CDC 3yr) | |
| **DROP "Simple Turn-Taking Games"** | Cooperative play is light at CDC 30mo; consolidate with new "Plays next to" | |
| **RELINK** | Tell the Story → relink to new "Names things in a book" | |
| **RELINK** | Doctor Role Play → keep as supplementary but relink to new pretend milestone | |
| **MOVE IN from 21–24** | Jump from Step | |
| **ADD** | "Doorknob & Lid Twist Play" | Supports new "Uses hands to twist things" |
| **ADD** | "Take Off Your Shoes!" (independence routine) | Supports new "Takes some clothes off" |
| **ADD** | "Color Hunt" | Supports new "Knows at least one color" |
| **ADD** | "Two-Step Instructions Game" | Supports new "Follows two-step instructions" |

#### D. Net change summary
- Milestones: 5 → 5 (dropped 2, added 2 new themes)
- Abilities: 14 → ~17 (8 dropped/moved, 8 added)
- Activities: 4 → ~6 (1 moved in, 4 added, 2 dropped/moved out)
- **Status: ❌ Major rebuild**

---

### 30–36 months

#### A. Revised milestone groupings (5 themes)

| Milestone (theme) | CDC bullets covered |
|---|---|
| **Strings beads, dresses self, uses fork** ★ (Motor) — *new* | Strings items together (beads, macaroni) · Puts on some clothes by himself · Uses a fork |
| **Draws a circle, avoids hot objects** ★ (Cognitive) — *new* | Draws a circle when shown · Avoids touching hot objects when warned |
| **Conversation and questions** ★ (Language) | Two back-and-forth conversational exchanges · Asks who/what/where/why · Says what's happening in a picture · Says first name when asked · Talks well enough for others to understand most of the time |
| **Calms down and joins play** ★ (Social/Emotional) — *new* | Calms down within 10 minutes after you leave · Notices other children and joins them to play |

> Note: only 4 themes. The CDC 3yr page is genuinely sparse (CDC moved many items to 4yr). Resist the urge to add 4yr content.

#### B. Abilities — drop most current; add CDC 3yr items

| Action | Ability | Reason |
|---|---|---|
| KEEP | Speech is understandable to strangers ~75% of time | EXACT (CDC 3yr) |
| **MOVE IN from 24–30** | "Asks simple questions" → "Asks who/what/where/why questions" | CDC 3yr |
| **MOVE IN from 24–30** | "Copies a circle" → "Draws a circle when you show him how" | CDC 3yr |
| **DROP "Hops, balances on one foot, and catches a ball" milestone** | All pre-2022 4yr content | |
| → orphan: Hops on one foot 1–2 times | DROP | |
| → orphan: Balances on one foot for 3+ seconds | DROP | |
| → orphan: Catches a large ball with arms extended | DROP | |
| → orphan: Walks up and down stairs alternating feet | DROP | |
| **DROP "Draws a person and uses preferred hand" milestone** | Pre-2022 4yr | |
| → orphan: Draws a person with 2–4 body parts | DROP | |
| → orphan: Shows consistent hand preference | DROP | |
| → orphan: Cuts along a line with scissors | DROP | |
| **DROP "Develops friendships and negotiates" milestone** | Pre-2022 4yr; CDC 3yr is just "Notices and joins" | |
| → orphan: Has a favorite friend | DROP | |
| → orphan: Negotiates roles and rules | DROP | |
| → orphan: Understands game rules | DROP | |
| **DROP "Shows early literacy and number concepts" milestone** | Pre-2022 4yr+ | |
| → orphan: Recognizes some letters | DROP | |
| → orphan: Counts 5–10 objects | DROP | |
| → orphan: Understands left-to-right reading | DROP | |
| → orphan: Understands same/different, more/less | DROP | |
| **DROP** | "Uses 3–5 word sentences with grammar" | Not CDC directly |
| **DROP** | "Tells simple stories about their day" | Not CDC 3yr |
| **DROP** | "Answers wh-questions" | CDC says child *asks*, not answers |
| **MOVE IN from 24–30** | "Uses a fork" | CDC 3yr |
| **ADD** | "Strings items together, like large beads or macaroni" | New CDC ability under Motor |
| **ADD** | "Puts on some clothes by himself" | New CDC ability under Motor |
| **ADD** | "Avoids touching hot objects when warned" | New CDC ability under Cognitive |
| **ADD** | "Talks with you in conversation using at least two back-and-forth exchanges" | New CDC ability under Language |
| **ADD** | "Says what action is happening in a picture or book" | New CDC ability |
| **ADD** | "Says first name, when asked" | New CDC ability |
| **ADD** | "Calms down within 10 minutes after you leave her" | New CDC ability under S/E |
| **ADD** | "Notices other children and joins them to play" | New CDC ability under S/E |

#### C. Activities — major rebuild

| Action | Activity | Reason |
|---|---|---|
| **DROP** | Hopping Games | Not CDC 3yr |
| **DROP** | Letter Hunt | Not CDC 3yr |
| **DROP** | Count Everything | Not CDC 3yr |
| **DROP or RELINK** | Story Retelling | CDC 3yr is "two back-and-forth exchanges"; relink |
| **DROP** | Role Play with a Friend | Friendships are pre-2022 4yr |
| **ADD** | "Bead Stringing" | New "Strings items together" |
| **ADD** | "Get Dressed Yourself" | New "Puts on some clothes" |
| **ADD** | "Conversation Time" (back-and-forth) | New "Two-exchange conversation" |
| **ADD** | "What's Happening Here?" (picture description) | New "Says what action is happening" |
| **ADD** | "Name Game (theirs)" | New "Says first name" |
| **ADD** | "Hot Object Safety Walk" | New "Avoids touching hot objects" |
| **ADD** | "Circle-Drawing Practice" | New "Draws a circle" (uses moved-in ability) |

#### D. Net change summary
- Milestones: 5 → 4 (dropped 4 pre-2022 milestones, added 3 new CDC themes)
- Abilities: 18 → ~10 (16 dropped, 8 added — major shrink)
- Activities: 5 → ~7 (5 dropped, 7 added)
- **Status: ❌ Largest rebuild — old band was essentially pre-2022 4yr content**

---

## Cross-band totals

### Milestone count after fix
| Band | Before | After | Δ |
|---|---|---|---|
| 0–2  | 5 | 5 | 0 |
| 2–4  | 5 | 5 | 0 |
| 4–6  | 5 | 5 | 0 |
| 6–9  | 5 | 5 | 0 |
| 9–12 | 5 | 5 | 0 |
| 12–15| 5 | 4 | −1 |
| 15–18| 4 | 5 | +1 |
| 18–21| 4 | 4 | 0 |
| 21–24| 5 | 4 | −1 |
| 24–30| 5 | 5 | 0 |
| 30–36| 5 | 4 | −1 |
| **Total** | **53** | **51** | **−2** |

### Abilities to add (estimated)
- 0–2:   4 new
- 2–4:   5 new
- 4–6:   4 new
- 6–9:   5 new
- 9–12:  2 new
- 12–15: 3 new
- 15–18: 13 new
- 18–21: 0 new
- 21–24: 6 new
- 24–30: 8 new
- 30–36: 8 new
- **Total ~58 new abilities** (offset by ~50 dropped or moved → net ≈ stable around 170)

### Activities to add (estimated)
- 0–2: 0
- 2–4: 2
- 4–6: 1
- 6–9: 0
- 9–12: 1
- 12–15: 1
- 15–18: 4
- 18–21: 0
- 21–24: 3
- 24–30: 4
- 30–36: 7
- **Total ~23 new activities** (offset by ~10 dropped → net +13, from 45 to ~58)

### Activities to drop or relink
- Drop: Shape Sorter (15–18), Sort the Animals (21–24), Simple Puzzle (21–24), Hopping Games (30–36), Letter Hunt (30–36), Count Everything (30–36), Role Play with a Friend (30–36) — **7 dropped**
- Relink to different milestones (no content change): ~12 activities

---

## Open decisions for the user

Before we implement any of this, please decide:

1. **Strict CDC 2022 or hybrid?** Strict drops ~25 abilities and 7 activities that aren't on CDC. A hybrid approach keeps them but tags them `source: "Pathways"` or `source: "AAP"` so the source-badge in the UI is honest. Recommend **hybrid** — parents still benefit from knowing about crawling, scribbling-with-grip-development, etc.

2. **Pre-2022 CDC items in the 24–36mo range** — these are real, evidence-based, just no longer on CDC's 2022 list because they belong to the 4-year-old page. Options:
   - **Drop entirely** (matches 2022 CDC)
   - **Keep, re-attribute to Pathways/AAP** (more parent value, source-honest)

3. **18–21 band** — there's no CDC anchor. Acceptable to leave the milestones as-is (carefully interpolated from CDC 18mo + CDC 2yr)?

4. **Activity coverage gap policy** — for the ~23 new activities needed, do you want me to:
   - **Write them all in one batch** (you review)
   - **Suggest titles + outlines first**, you approve, then I expand
   - **Skip activity gaps** and just align milestones/abilities first; activities can backfill later

5. **Milestone theming** — I propose preserving theme-based grouping (CDC's bullets become abilities). Alternative: switch to 1-card-per-CDC-bullet (~11 cards per band on average). Recommend keeping theming.

6. **NOT-IN-CDC milestone themes worth keeping** — particularly "Develops self-awareness" (mirror recognition, name use) at 21–24 — psychologically meaningful even if not on CDC. Same for "Develops friendships" at 30–36. Drop them or keep them?

Once these are answered I can produce a precise edit plan (file-by-file diff) to apply to the codebase.
