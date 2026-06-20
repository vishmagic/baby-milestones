# Activity Plan & Source Mapping (Final)

**For review before any code changes.** Once approved, this is the source-of-truth for the data updates.

---

## Decisions applied (from your answers)

| # | Decision |
|---|---|
| 1 | **Hybrid attribution** — milestones strict CDC 2022; abilities & activities can be CDC / Pathways / AAP / Custom with source tag |
| 2 | **Drop pre-2022 CDC items** — hopping, drawing a person, counting, one-foot balance, etc. removed entirely |
| 3 | **Split 18–24mo into 18–21 + 21–24** using Pathways guidance — only CDC 2022 milestones allowed, but distribute CDC 2yr items between the two bands as emerging vs achieved |
| 4 | Activity drafts written all at once (this file) — mapping table at the end |
| 5 | **Keep theme-based milestone cards** (CDC bullets become abilities under our themes) |
| 6 | **Keep two NOT-IN-CDC themes**: "Develops self-awareness" (21–24) and "Develops friendships" (30–36) with `source: "AAP"` or `"DevPsych"` attribution |
| 7 | Raising Children parked for later |
| 8 | **12 Custom activities** drafted below for your review (Section C). Will not load to frontend until you approve. |
| 9 | Loose Pathways matches: source URL preserved, but activity body adapted to the right CDC milestone/age |
| 10 | **Source badge** stored in data now; small chip with link rendered in UI when we wire it |

---

## Section A — 18–21 vs 21–24 reconciliation

CDC has 18-month and 2-year (24-month) checkpoints but nothing at 21 months. Splitting the CDC 2-year items between the two bands using developmental progression:

| CDC 2yr item | 18–21 (emerging) | 21–24 (achieved) | Reasoning |
|---|---|---|---|
| Runs | ✅ | ✅ refined | Emerges ~18mo, refined by 24mo |
| Says at least two words together | ✅ | ✅ | Emerges 18–21, common by 24mo |
| Walks up a few stairs with or without help | ✅ | ✅ | Emerges 18–24mo |
| Kicks a ball | — | ✅ | Coordinated kick is ~22mo+ per Pathways |
| Eats with a spoon | — | ✅ | Skill solidifies after 21mo |
| Points to two body parts | — | ✅ | Pathways notes this around 22–24mo |
| Points to things in a book | ✅ | ✅ | Emerges 18mo, common by 24 |
| Uses more gestures (kiss, nod) | — | ✅ | Develops 21–24mo |
| Notices when others are hurt or upset | ✅ | ✅ | Empathy buds 18–21, clearer 21–24 |
| Looks at your face to see how to react | — | ✅ | Social referencing matures 21–24 |
| Holds something in one hand while using other | ✅ | ✅ | Emerges 18–24mo |
| Tries to use switches, knobs, buttons | — | ✅ | Requires 22mo+ fine motor |
| Plays with more than one toy at once | — | ✅ | Multi-step pretend 21–24mo |

Plus CDC 18-month items that linger into 18–21:
- Copies you doing chores (CDC 18mo) → also in 18–21 as "Helps with simple household tasks"

**Result:** 18–21 has the "early/emerging" CDC 2yr items; 21–24 has all CDC 2yr items fully achieved.

---

## Section B — Per-band activity manifest

Format:
- **EXISTING** activities: kept, may be relinked to a new milestone, source URL added
- **NEW-PATHWAYS** activities: drafted in this file (11 items), adapted from a Pathways source
- **NEW-CUSTOM** activities: drafted in Section C (12 items), Custom-attributed

### 0–2 months

| # | Activity | Status | Source | Source URL | Supports milestone |
|---|---|---|---|---|---|
| 1 | Tummy Time | EXISTING | Pathways | https://pathways.org/topics-of-development/tummy-time/ | Holds head up during tummy time |
| 2 | Face-to-Face Talking | EXISTING | Pathways | https://pathways.org/activities/get-to-know-baby/ (closest hub) | Social smile · Reacts to sounds |
| 3 | High-Contrast Visual Cards | EXISTING | Pathways | https://pathways.org/activities/keep-eye-contact/ (closest) | Tracks objects and faces |
| 4 | Singing & Narrating | EXISTING | Pathways | https://pathways.org/activities/sing-along/ (likely) | Reacts to sounds |

### 2–4 months

| # | Activity | Status | Source | Source URL | Supports milestone |
|---|---|---|---|---|---|
| 5 | Tummy Time *(carry-over)* | EXISTING | Pathways | https://pathways.org/topics-of-development/tummy-time/ | Holds head steady |
| 6 | Singing & Narrating *(carry-over)* | EXISTING | Pathways | (as above) | Coos back-and-forth |
| 7 | Coo Conversation | EXISTING | Pathways | https://pathways.org/activities/yakety-yak/ | Coos back-and-forth |
| 8 | Moving Object Tracking | EXISTING | Pathways | (Pathways visual tracking — to verify) | Self-feeding cues and hand discovery |
| 9 | Smile Exchange Game | EXISTING | Pathways | https://pathways.org/activities/express-yourself/ | Smiles and engages socially |
| 10 | Activity Gym / Floor Play | EXISTING — **RELINK** | Pathways | (Pathways floor play — to verify) | Hands and reaching (was: Begins rolling) |
| 11 | **Hold-a-Rattle Play** | NEW-PATHWAYS | Pathways | https://pathways.org/activities/rattle-shakes/ | Hands and reaching |
| 12 | **Hand-to-Mouth Discovery** | NEW-CUSTOM | Custom | — | Hands and reaching ("Brings hands to mouth") |

### 4–6 months

| # | Activity | Status | Source | Source URL | Supports milestone |
|---|---|---|---|---|---|
| 13 | Rolling Encouragement | EXISTING | Pathways | (Pathways rolling — to verify) | Rolls from tummy to back |
| 14 | Reach and Grab | EXISTING | Pathways | https://pathways.org/activities/rattle-shakes/ | Object exploration |
| 15 | Mirror Discovery | EXISTING | Pathways | https://pathways.org/activities/mirror-mirror/ (likely) | Knows familiar people |
| 16 | Shake It! Cause & Effect | EXISTING — **RELINK** | Pathways | https://pathways.org/activities/rattle-shakes/ | Object exploration |
| 17 | **Raspberry Sound Play** | NEW-PATHWAYS | Pathways | https://pathways.org/activities/blow-raspberries/ | Vocal play |

### 6–9 months

| # | Activity | Status | Source | Source URL | Supports milestone |
|---|---|---|---|---|---|
| 18 | Mirror Discovery *(carry-over)* | EXISTING | Pathways | (as above) | Stranger awareness theme |
| 19 | Supported Sit and Reach | EXISTING | Pathways | (Pathways sitting practice — to verify) | Sits without support |
| 20 | Peek-a-Boo | EXISTING | Pathways | https://pathways.org/activities/peek-a-boo/ (likely) | Stranger awareness · Object permanence |
| 21 | Name Game | EXISTING | Pathways | (Pathways name response — to verify) | Babbles and recognizes name |
| 22 | In and Out Container Play | EXISTING | Pathways | (Pathways container play — to verify) | Object permanence |

### 9–12 months

| # | Activity | Status | Source | Source URL | Supports milestone |
|---|---|---|---|---|---|
| 23 | Peek-a-Boo *(carry-over)* | EXISTING | Pathways | (as above) | First words / play games |
| 24 | In and Out Container Play *(carry-over)* | EXISTING | Pathways | (as above) | Hidden objects and containers |
| 25 | Pull to Stand Practice | EXISTING | Pathways | (Pathways pull-to-stand — to verify) | Pulls up to stand and cruises |
| 26 | Pat-a-Cake | EXISTING | Pathways | https://pathways.org/activities/wave-hello/ (closest) | Plays games with you |
| 27 | Finger Food Pickup | EXISTING | Pathways | https://pathways.org/activities/figuring-out-food/ | Pincer grasp and self-feeding |
| 28 | Hidden Toy Search | EXISTING | Pathways | (Pathways object permanence — to verify) | Hidden objects and containers |
| 29 | **Open Cup Sipping** | NEW-PATHWAYS | Pathways | https://pathways.org/activities/big-kid-cup/ | Pincer grasp and self-feeding |

### 12–15 months

| # | Activity | Status | Source | Source URL | Supports milestone |
|---|---|---|---|---|---|
| 30 | Push Toy Walking | EXISTING | Pathways | (Pathways walking — to verify) | Takes first independent steps |
| 31 | Block Stacking Tower | EXISTING — **RELINK** | Pathways | (Pathways block play — to verify) | Begins simple pretend play and stacks blocks |
| 32 | Point and Name | EXISTING | Pathways | https://pathways.org/activities/word-connections/ | First-word stage and gesture pointing |
| 33 | Pretend Play with Props | EXISTING | Pathways | https://pathways.org/activities/toy-talk/ | Begins simple pretend play |
| 34 | **Show and Share** | NEW-CUSTOM | Custom | — | First-word stage (joint attention — "Shows you an object she likes") |

### 15–18 months

| # | Activity | Status | Source | Source URL | Supports milestone |
|---|---|---|---|---|---|
| 35 | Vocabulary Walk | EXISTING — **RELINK** | Pathways | https://pathways.org/activities/word-connections/ | Tries 3+ words |
| 36 | Feed the Doll | EXISTING — **RELINK** | Pathways | https://pathways.org/activities/toy-talk/ | Copies chores and simple toy play |
| 37 | ~~Shape Sorter~~ | **DROPPED** | — | — | (no CDC milestone supported) |
| 38 | **Self-Feeding Practice** | NEW-PATHWAYS | Pathways | https://pathways.org/activities/spoon-savvy/ | Self-care with help |
| 39 | **Chore Copy Play** | NEW-PATHWAYS | Pathways | https://pathways.org/activities/chore-time/ | Copies chores and simple toy play |
| 40 | **Pointing & Naming Game** | NEW-CUSTOM | Custom | — | Secure base and declarative pointing |
| 41 | **Helping Hands Routine** | NEW-CUSTOM | Custom | — | Secure base and declarative pointing |

### 18–21 months

| # | Activity | Status | Source | Source URL | Supports milestone |
|---|---|---|---|---|---|
| 42 | Chase and Tag | EXISTING | Pathways | (Pathways running — to verify) | Runs and begins jumping |
| 43 | Expand to Two Words | EXISTING | Pathways | https://pathways.org/activities/word-connections/ | Combines two words |
| 44 | Little Helper Tasks | EXISTING | Pathways | https://pathways.org/activities/chore-time/ | Plays alongside other children |
| 45 | Kitchen Role Play | EXISTING | Pathways | https://pathways.org/activities/toy-talk/ | Pretend play extends to routines |

### 21–24 months

| # | Activity | Status | Source | Source URL | Supports milestone |
|---|---|---|---|---|---|
| 46 | Ball Kick and Roll | EXISTING — **MOVED IN from 15–18** | Pathways | (Pathways kicking — to verify) | Runs, kicks ball, climbs stairs |
| 47 | Feelings Faces Book | EXISTING — **RELINK** | Pathways | https://pathways.org/activities/face-feelings/ | Notices emotions and social references |
| 48 | ~~Sort the Animals~~ | **DROPPED** | — | — | (sorting not on CDC 2yr) |
| 49 | ~~Simple Puzzle~~ | **DROPPED** | — | — | (puzzles not on CDC 2yr) |
| 50 | **Switch-and-Button Box** | NEW-PATHWAYS | Pathways | https://pathways.org/activities/buttons-levers-and-more/ | Functional play with multiple toys |
| 51 | **Pretend Picnic** | NEW-PATHWAYS | Pathways | https://pathways.org/activities/toy-talk/ | Functional play with multiple toys |
| 52 | **Social Referencing Walk** | NEW-CUSTOM | Custom | — | Notices emotions and social references |

### 24–30 months

| # | Activity | Status | Source | Source URL | Supports milestone |
|---|---|---|---|---|---|
| 53 | Tell the Story | EXISTING — **RELINK** | Pathways | https://pathways.org/activities/read-and-respond/ | 50+ words, action phrases, names |
| 54 | Doctor Role Play | EXISTING | Pathways | https://pathways.org/activities/act-out/ | Object pretend and problem-solving |
| 55 | Jump from Step | EXISTING — **MOVED IN from 21–24** | Pathways | (Pathways jumping — to verify) | Jumps with both feet, twists hands |
| 56 | ~~Copy Drawing~~ | **MOVED OUT to 30–36** | — | — | (CDC 3yr) |
| 57 | ~~Simple Turn-Taking Games~~ | **DROPPED** | — | — | (light at CDC 30mo) |
| 58 | **Color Hunt** | NEW-PATHWAYS *(loose age)* | Pathways | https://pathways.org/activities/chalk-walk/ | Object pretend and problem-solving |
| 59 | **Doorknob & Lid Twist Play** | NEW-CUSTOM | Custom | — | Jumps with both feet, twists hands |
| 60 | **Take Off Your Shoes!** | NEW-CUSTOM | Custom | — | Self-care: dressing and book pages |
| 61 | **Two-Step Instructions Game** | NEW-CUSTOM | Custom | — | Object pretend and problem-solving |

### 30–36 months

| # | Activity | Status | Source | Source URL | Supports milestone |
|---|---|---|---|---|---|
| 62 | ~~Hopping Games~~ | **DROPPED** | — | — | (pre-2022 CDC) |
| 63 | ~~Letter Hunt~~ | **DROPPED** | — | — | (pre-2022 CDC 4yr+) |
| 64 | ~~Count Everything~~ | **DROPPED** | — | — | (pre-2022 CDC 4yr+) |
| 65 | Story Retelling | EXISTING — **RELINK** | Pathways | https://pathways.org/activities/yakety-yak/ | Conversation and questions |
| 66 | ~~Role Play with a Friend~~ | **DROPPED** | — | — | (friendships are pre-2022 4yr) |
| 67 | **Get Dressed Yourself** | NEW-PATHWAYS *(loose)* | Pathways | https://pathways.org/activities/costume-change/ | Strings beads, dresses self, uses fork |
| 68 | **Conversation Time** | NEW-PATHWAYS | Pathways | https://pathways.org/activities/yakety-yak/ | Conversation and questions |
| 69 | **Circle-Drawing Practice** | NEW-PATHWAYS *(loose)* | Pathways | https://pathways.org/activities/early-art/ | Draws a circle, avoids hot objects |
| 70 | **Bead Stringing** | NEW-CUSTOM | Custom | — | Strings beads, dresses self, uses fork |
| 71 | **What's Happening Here?** | NEW-CUSTOM | Custom | — | Conversation and questions |
| 72 | **Name Game (their own)** | NEW-CUSTOM | Custom | — | Conversation and questions |
| 73 | **Hot Object Safety Walk** | NEW-CUSTOM | Custom | — | Draws a circle, avoids hot objects |

---

## Section C — Activity drafts (REFINED — Pathways pages fetched 2026-06-15)

> **New source attribution model** (per your Q5 answer):
> All 23 activities have `source: "Custom"` because we wrote the body text. Where we drew from a published source, an `inspiredBy` tag is attached — rendered in the UI as **💡 Inspired by [source] ↗** with a link. Schema detail in Section E.

### NEW-PATHWAYS drafts (11) — refined to align with Pathways content

I fetched all 11 Pathways pages and refined each draft to stay close to what Pathways actually says while keeping our voice. For each, the **CDC age verification** confirms which band it belongs in — note that several Pathways activities are tagged for a different age than where CDC places the related milestone, and we follow CDC.

---

#### #11 Rattle Play (2–4mo)
- **Description:** Place a baby-safe rattle just within reach — above their chest, between their knees, off to one side. Encourage them to reach for it. When they grab it, gently shake their wrist with them so the rattle makes a sound. Don't forget to let baby shake it themselves.
- **Materials:** 2–3 baby-safe rattles
- **Difficulty:** Easy
- **Duration:** 5 min
- **Tips:** Don't worry if they drop it — that's part of learning grip control.
- **Source:** Custom · 💡 Inspired by Pathways "Rattle Shakes" (https://pathways.org/activities/rattle-shakes/)
- **CDC age check:** ✅ Pathways tags 2–4mo. CDC has "Holds a toy when placed in hand" at 4mo. Band correct.

#### #17 Raspberry Sound Play (4–6mo)
- **Description:** During a quiet moment — before dressing, after a bath, during diaper changes — press your lips against baby's tummy or cheek and blow gently to make a raspberry sound. Pause and watch their reaction. Then sit face-to-face and blow raspberries while they watch your mouth, so they can see how. They'll likely giggle, then try to copy.
- **Materials:** None
- **Difficulty:** Easy
- **Duration:** 5 min
- **Tips:** Built into daily care moments, this becomes a regular vocal-play habit rather than an extra task.
- **Source:** Custom · 💡 Inspired by Pathways "Blow Raspberries" (https://pathways.org/activities/blow-raspberries/)
- **CDC age check:** ⚠️ Pathways tags 2–4mo (early raspberry blowing as a sound game). CDC has "Blows raspberries" at **6mo**. We place at 4–6mo to align with CDC. Activity body works for both bands.

#### #29 Open Cup Sipping (9–12mo)
- **Description:** Offer a small open cup (non-breakable, child-sized) with a tiny amount of water — 1–2 tablespoons. Hold the cup with baby and tilt gently to their lips. Let them feel the rim. Expect spills. Repeat at every meal until they can sip independently.
- **Materials:** Small non-breakable child-sized cup; water
- **Difficulty:** Easy
- **Duration:** 5 min (at meals)
- **Tips:** Pathways recommends open cups over sippy cups to develop oral motor skills. Patience matters — this skill takes weeks.
- **Source:** Custom · 💡 Inspired by Pathways "Big Kid Cup" (https://pathways.org/activities/big-kid-cup/)
- **CDC age check:** ✅ Pathways tags 12–15mo. CDC places "Drinks from a cup without a lid, as you hold it" at **12mo** (boundary between our 9–12 and 12–15 bands). Keeping in 9–12 as introduction stage is fine.

#### #38 Self-Feeding Practice (15–18mo)
- **Description:** Place a plastic toddler-sized spoon and a sticky scoopable food (yogurt, mashed sweet potato, oatmeal) on the high-chair tray. Let toddler try to scoop and bring the spoon to their mouth. Pre-load the spoon if they struggle, then hand it over. Food on the face and hands is part of learning — let them get messy.
- **Materials:** Toddler-sized plastic spoon; sticky/scoopable food; high-chair tray
- **Difficulty:** Easy
- **Duration:** 15 min
- **Tips:** Stickier foods stay on the spoon better — start there. Pathways: patience and many repetitions are key.
- **Source:** Custom · 💡 Inspired by Pathways "Spoon Savvy" (https://pathways.org/activities/spoon-savvy/)
- **CDC age check:** ⚠️ Pathways tags 12–15mo. CDC places "Tries to use a spoon" at **18mo**. We extend to 15–18mo to align with CDC.

#### #39 Chore Time (15–18mo)
- **Description:** When you do simple household tasks — sweeping, wiping spills, folding laundry — invite toddler to copy you. Hand them a child-sized broom, a damp cloth, or a sock to fold. Narrate what you're doing ("I'm sweeping the floor"). Praise the trying, not the outcome.
- **Materials:** Child-sized broom or cloth; fold-friendly clothing item
- **Difficulty:** Easy
- **Duration:** 10 min
- **Tips:** Toddlers are biologically wired to imitate caregivers. Let them "help" even when it slows you down — this is the foundation of competence.
- **Source:** Custom · 💡 Inspired by Pathways "Chore Time" (https://pathways.org/activities/chore-time/)
- **CDC age check:** ⚠️ Pathways tags 9–12mo with an attention-focus framing. CDC places "Copies you doing chores" at **18mo**. We adapt the activity for the 15–18mo CDC imitation milestone (different framing from Pathways' original).

#### #50 Buttons, Levers, and More (21–24mo)
- **Description:** Gather safe objects with switches, buttons, knobs, and levers — a wall light switch (let them flip it), a battery-powered toy with buttons, a play remote, a knob-turn activity board. Take turns pressing and twisting. Narrate cause and effect: "You pushed the button — the light came on!"
- **Materials:** Activity board with buttons/levers; assorted safe household objects
- **Difficulty:** Easy
- **Duration:** 10 min
- **Tips:** Pathways notes this is when fine motor and cause-and-effect understanding really click.
- **Source:** Custom · 💡 Inspired by Pathways "Buttons, Levers, and More" (https://pathways.org/activities/buttons-levers-and-more/)
- **CDC age check:** ⚠️ Pathways tags 9–12mo as a fine motor introduction. CDC places "Tries to use switches, knobs, or buttons on a toy" at **2yr (24mo)**. We extend to 21–24mo for the CDC milestone.

#### #51 Pretend Picnic (21–24mo)
- **Description:** Lay a small towel on the floor as a picnic blanket. Set out a play plate, cup, and a few pretend food items. Invite a stuffed animal as a guest. Toddler "serves" food, "pours" water, and offers bites. Ask the stuffed animal questions: "Are you hungry, bear?" Take turns being the host.
- **Materials:** Towel, play plate + cup, play food, stuffed animals
- **Difficulty:** Easy
- **Duration:** 15 min
- **Tips:** This exercises "plays with more than one toy at the same time" — the multi-object orchestration CDC tracks at 2yr.
- **Source:** Custom · 💡 Inspired by Pathways "Toy Talk" (https://pathways.org/activities/toy-talk/)
- **CDC age check:** ✅ Pathways tags 18–24mo. CDC 2yr has "Plays with more than one toy at the same time, like putting toy food on a toy plate." Direct match — keeping at 21–24mo.

#### #58 Color Hunt (24–30mo)
- **Description:** Outdoors with sidewalk chalk: draw 4–5 large colored squares. Indoors: use sheets of colored paper as "stepping stones." Pick one color and ask toddler to walk to it: "Walk to the red square!" Celebrate. Start with one color, then add a second. Build to a short sequence ("Red, then blue") for older toddlers.
- **Materials:** Sidewalk chalk (multiple colors) OR colored paper sheets
- **Difficulty:** Easy
- **Duration:** 10 min
- **Tips:** CDC 30mo asks only that toddler "knows at least one color." Don't drill all colors — master one, then add another over weeks.
- **Source:** Custom · 💡 Inspired by Pathways "Chalk Walk" (https://pathways.org/activities/chalk-walk/)
- **CDC age check:** ⚠️ Pathways tags 18–24mo. CDC places "Shows he knows at least one color" at **30mo**. Loose age fit but skill matches; we use at 24–30mo.

#### #67 Get Dressed Yourself (30–36mo)
- **Description:** Lay out 3–4 simple daily clothing items in put-on order (underwear, pants, shirt, socks). Let toddler try each without help. Give simple prompts ("Both arms in"). Cheer the effort. Once daily dressing is comfortable, Pathways' costume-bin idea is a fun playful extension.
- **Materials:** Loose-fitting daily clothes (Velcro shoes, elastic-waist pants, pull-on shirt); optional: costume bin
- **Difficulty:** Moderate
- **Duration:** 15 min
- **Tips:** Loose pull-on pants and shirts with wide neck holes succeed first. Skip buttons and zippers initially.
- **Source:** Custom · 💡 Inspired by Pathways "Costume Change" (https://pathways.org/activities/costume-change/)
- **CDC age check:** ⚠️ Pathways tags 18–24mo for dress-up play. CDC places "Puts on some clothes by himself" at **3yr (36mo)**. We adapt the dress-up framing to the daily-dressing skill at 30–36mo.

#### #68 Conversation Time (30–36mo)
- **Description:** Pathways' Yakety Yak teaches infant serve-and-return; we extend the same principle to real toddler conversation. At a quiet moment (snack, bath, bedtime), ask an open-ended question: "What did you see at the park today?" Listen fully. Follow up: "Did the dog have a name?" Aim for at least two back-and-forth exchanges before changing topic.
- **Materials:** None
- **Difficulty:** Easy
- **Duration:** 10 min
- **Tips:** CDC 3yr defines conversational competence as two back-and-forth exchanges. Avoid yes/no questions — they end the conversation.
- **Source:** Custom · 💡 Inspired by Pathways "Yakety Yak" (https://pathways.org/activities/yakety-yak/)
- **CDC age check:** ⚠️ Pathways tags 2–4mo (infant turn-taking via coos). CDC places "Two back-and-forth exchanges in conversation" at **3yr**. We extend the same serve-and-return principle to toddler conversation at 30–36mo.

#### #69 Circle-Drawing Practice (30–36mo)
- **Description:** Sit beside toddler at a small table with paper taped down and chunky crayons. Slowly draw a large circle, narrating: "Round and round, and back to where I started — circle!" Then draw another. Hand them a crayon: "Can you make a circle?" Praise the attempt, not the outcome.
- **Materials:** Large paper, chunky crayons or markers, tape
- **Difficulty:** Easy
- **Duration:** 10 min
- **Tips:** CDC 3yr says "draws a circle when shown how" — the demonstration matters. Don't expect a perfect circle.
- **Source:** Custom · 💡 Inspired by Pathways "Early Art" (https://pathways.org/activities/early-art/)
- **CDC age check:** ⚠️ Pathways "Early Art" tags 18–24mo as general mark-making. CDC places "Draws a circle when shown how" at **3yr**. We adapt the general mark-making activity to the specific circle skill at 30–36mo.

---

### NEW-CUSTOM drafts (12) — review needed

These have no Pathways source. Original drafts inspired by CDC milestones, AAP guidance, or developmental psychology — awaiting your sign-off before going in the data.

#### #12 Hand-to-Mouth Discovery (2–4mo)
- **Description:** Place baby on their back. Gently guide one of their hands toward their mouth — don't force, just bring it close. Let them complete the motion. Notice when they bring their hands to their face on their own; smile and react when they do. This is the foundation of self-soothing.
- **Materials:** None
- **Difficulty:** Easy
- **Duration:** 5 min
- **Tips:** This is one of baby's earliest "I can do something" discoveries. Resist pacifying — let the natural hand-to-mouth take over.
- **Source:** Custom · 💡 Inspired by AAP self-regulation guidance
- **Why Custom:** Pathways' "Chew On This" targets 4–6mo teething, not the 2–4mo discovery phase. No Raising Children fallback (site blocked).

#### #34 Show and Share (joint attention, 12–15mo)
- **Description:** When toddler picks up something they're interested in, get down to their eye level and look at it with them. Name it ("That's a red leaf!") and react with shared delight. Then offer them something interesting from your side: "Look! A bird!" Take turns showing each other things throughout the day.
- **Materials:** None
- **Difficulty:** Easy
- **Duration:** 5 min (spread throughout the day)
- **Tips:** Joint attention — sharing what you find interesting — is a stronger predictor of later language than vocabulary itself. Build it through small, frequent moments.
- **Source:** Custom · 💡 Inspired by developmental psychology (Mundy & Newell joint attention research)
- **Why Custom:** Pathways' social-emotional catalog has only 4 activities; none cover declarative joint attention.
- **✅ Per your review:** Keeping as a separate card (not folding into Point and Name).

#### #40 Pointing & Naming Game (15–18mo)
- **Description:** Walk slowly with toddler — around the house, in a stroller, at the park. When they point at something, say its name and react. ("Yes! A truck!") Then point at something yourself and name it. Don't quiz — just point, name, and move on. The point-then-name rhythm builds vocabulary fast.
- **Materials:** None
- **Difficulty:** Easy
- **Duration:** 10 min
- **Tips:** This isn't a lesson — it's narration. The reward for pointing is your attention, not a correct answer.
- **Source:** Custom · 💡 Inspired by AAP language-development guidance
- **Why Custom:** Pathways' "Body Points" is about body parts, not pointing-to-show. No declarative-pointing activity exists.

#### #41 Helping Hands (Routine Integration, 15–18mo)
- **Description:** This is a **routine integration**, not a sit-down activity — work helping moments into your existing daily routines. Before bath, ask toddler to put their hands out for washing. During dressing, hand them a sock and let them try to push it onto their foot. When you bring laundry in, give them one item to carry. Praise the trying, not the doing.
- **Materials:** Whatever the routine already uses
- **Difficulty:** Easy
- **Duration:** 5 min (spread across routines)
- **Type tag:** `routine-integration` (shown as a small chip on the card; still appears in the Activities section)
- **Tips:** CDC 18mo specifically tracks "Puts hands out for you to wash them" and "Helps you dress him." These are cooperation milestones — not independence yet.
- **Source:** Custom · 💡 Inspired by AAP cooperative-routine guidance
- **✅ Per your review:** Renamed to "Helping Hands (Routine Integration)" — displayed in the Activities section with a small `routine-integration` chip to distinguish it from sit-down activities.

#### #52 Social Referencing Walk (21–24mo)
- **Description:** Take toddler somewhere mildly new — a different aisle of the grocery store, a new playground, a friend's living room. When something unfamiliar appears (a barking dog, a loud noise, a new toy), pause. Watch what toddler does. If they look at you, give them a warm, calm reaction ("That's a friendly dog. It's OK."). This teaches them to use your face as a reference.
- **Materials:** None
- **Difficulty:** Easy
- **Duration:** 15 min
- **Tips:** CDC 2yr specifically lists "Looks at your face to see how to react in a new situation." Your calm face teaches the world is safe.
- **Source:** Custom · 💡 Inspired by developmental psychology (Sorce et al. social referencing research) and AAP
- **Why Custom:** Pathways' "Express Yourself" comes close but doesn't frame the referencing dynamic.

#### #59 Doorknob & Lid Twist Play (24–30mo)
- **Description:** Gather safe-to-twist items: an empty jar with a lid, a peanut-butter jar (clean), a doorknob, a screw-cap water bottle. Let toddler practice twisting. Show them the motion first. Cheer when the lid comes off — it's a satisfying success.
- **Materials:** 3–4 jars or bottles with twist lids; access to a doorknob
- **Difficulty:** Easy
- **Duration:** 10 min
- **Tips:** Once toddler can twist doorknobs, child-proof every door in the house. This is a strong signal that fine motor is leveling up.
- **Source:** Custom · 💡 Inspired by AAP fine motor milestone guidance

#### #60 Take Off Your Shoes! (24–30mo)
- **Description:** When you come home, sit with toddler and announce "Time to take off your shoes!" Show them how once. Let them try. If the shoe is loose enough, they'll succeed. Build this into the daily entry routine.
- **Materials:** Loose-fitting shoes (Velcro or slip-on)
- **Difficulty:** Easy
- **Duration:** 5 min
- **Tips:** CDC 30mo tracks "Takes some clothes off by himself." Shoes are usually the easiest first independent undressing skill.
- **Source:** Custom · 💡 Inspired by AAP self-care guidance

#### #61 Two-Step Instructions Game (24–30mo)
- **Description:** Make daily routines a game. Give two related instructions: "Get your shoes and bring them to me." "Pick up the ball and put it in the basket." Praise the completion. As they master two-step, try three-step ("Get the cup, fill it with water, bring it to the table").
- **Materials:** Everyday objects
- **Difficulty:** Easy
- **Duration:** 5 min
- **Tips:** CDC 30mo: "Follows two-step instructions." This is working memory in action — the same skill that supports school readiness later.
- **Source:** Custom · 💡 Inspired by AAP cognitive milestone guidance

#### #70 Bead Stringing (30–36mo)
- **Description:** Give toddler a length of pipe cleaner or thick string and a small bowl of large wooden beads (or O-shaped cereal like Cheerios). Show them how to push the bead onto the string. Let them work. Celebrate every bead.
- **Materials:** Pipe cleaner or thick string; large beads (or O-cereal)
- **Difficulty:** Moderate
- **Duration:** 15 min
- **Tips:** CDC 3yr specifically lists "Strings items together, like large beads or macaroni." Pipe cleaners are easier than floppy string — start there.
- **Source:** Custom · 💡 Inspired by AAP fine motor guidance
- **❗ Safety note in body text:** Use large beads only. Choking hazard if small.

#### #71 What's Happening Here? (30–36mo)
- **Description:** Open a picture book to any page with an interesting scene. Ask "What's happening here?" Wait. When toddler responds — even a one-word answer — expand it ("Yes, the dog is running! Why is he running?"). Take turns asking each other "What's happening?" on different pages.
- **Materials:** Picture book with action-rich scenes (Richard Scarry, "The Snowy Day", etc.)
- **Difficulty:** Easy
- **Duration:** 10 min
- **Tips:** CDC 3yr: "Says what action is happening in a picture or book." Picture talk is one of the strongest predictors of later reading comprehension.
- **Source:** Custom · 💡 Inspired by AAP literacy guidance and dialogic reading research

#### #72 Name Game — their own first name (30–36mo)
- **Description:** Throughout the day, ask toddler their name. "What's your name?" When meeting new people: "Tell them your name!" Celebrate the answer. Also use their name often in conversation so they have many models.
- **Materials:** None
- **Difficulty:** Easy
- **Duration:** 5 min (spread throughout the day)
- **Tips:** CDC 3yr: "Says first name, when asked." This is identity and confidence — saying your own name to a stranger is a milestone.
- **Source:** Custom · 💡 Inspired by AAP social-emotional guidance

#### #73 Hot Object Safety Walk (30–36mo)
- **Description:** **Start single-object.** Pick one hot or dangerous object — typically the stove. At a calm moment (not during cooking), walk toddler over and say "Hot! We don't touch." Use a serious tone, not playful. Let them say "hot!" back. Practice: "If it's hot, what do we do?" → "Don't touch!" Repeat for several days until the response is automatic. **Then expand:** add a second hot object (kettle, oven, fireplace, candle). Build up to a full house tour over the following weeks.
- **Materials:** None
- **Difficulty:** Easy
- **Duration:** 5 min (single-object phase) → 10 min (multi-object phase)
- **Tips:** CDC 3yr: "Avoids touching hot objects when warned." Repetition + serious tone + the same warning word builds the response. Single-object first so the lesson sticks before you generalize.
- **Source:** Custom · 💡 Inspired by AAP child safety guidance
- **✅ Per your review:** Restructured to start with single object (the stove) and expand to multiple over time.

---

### NEW-CUSTOM drafts (12) — review needed

These have no Pathways source. Custom-written; awaiting your sign-off before going in the data.

#### #12 Hand-to-Mouth Discovery (2–4mo)
- **Description:** Place baby on their back. Gently guide one of their hands toward their mouth — don't force, just bring it close. Let them complete the motion. Notice when they bring their hands to their face on their own; smile and react when they do. This is the foundation of self-soothing.
- **Materials:** None
- **Difficulty:** Easy
- **Duration:** 5 min
- **Tips:** This is one of baby's earliest "I can do something" discoveries. Resist pacifying — let the natural hand-to-mouth take over.
- **Source:** Custom (based on AAP self-regulation guidance)
- **Why Custom:** Pathways' "Chew On This" targets 4–6mo teething, not the 2–4mo discovery phase. No Raising Children fallback (site blocked).
- **❓ Review:** Is the framing right? Should this also include "Brings hands to face"?

#### #34 Show and Share (joint attention, 12–15mo)
- **Description:** When toddler picks up something they're interested in, get down to their eye level and look at it with them. Name it ("That's a red leaf!") and react with shared delight. Then offer them something interesting from your side: "Look! A bird!" Take turns showing each other things throughout the day.
- **Materials:** None
- **Difficulty:** Easy
- **Duration:** 5 min (spread throughout the day)
- **Tips:** Joint attention — sharing what you find interesting — is a stronger predictor of later language than vocabulary itself. Build it through small, frequent moments.
- **Source:** Custom (based on developmental psychology — Mundy & Newell joint attention research; AAP early language tip sheets)
- **Why Custom:** Pathways' social-emotional catalog has only 4 activities; none cover declarative joint attention.
- **❓ Review:** Important enough to deserve its own card, or fold into "Point and Name"?

#### #40 Pointing & Naming Game (15–18mo)
- **Description:** Walk slowly with toddler — around the house, in a stroller, at the park. When they point at something, say its name and react. ("Yes! A truck!") Then point at something yourself and name it. Don't quiz — just point, name, and move on. The point-then-name rhythm builds vocabulary fast.
- **Materials:** None
- **Difficulty:** Easy
- **Duration:** 10 min
- **Tips:** This isn't a lesson — it's narration. The reward for pointing is your attention, not a correct answer.
- **Source:** Custom (based on AAP language-development guidance)
- **Why Custom:** Pathways' "Body Points" is about body parts, not pointing-to-show. No declarative-pointing activity exists.

#### #41 Helping Hands Routine (15–18mo)
- **Description:** Build helping moments into your daily routines. Before bath, ask toddler to put their hands out for washing. During dressing, hand them a sock and let them try to push it onto their foot. When you bring laundry in, give them one item to carry. Praise the trying, not the doing.
- **Materials:** Whatever the routine already uses
- **Difficulty:** Easy
- **Duration:** 5 min (spread across routines)
- **Tips:** CDC 18mo specifically tracks "Puts hands out for you to wash them" and "Helps you dress him." These are cooperation milestones — not independence yet.
- **Source:** Custom (based on AAP cooperative-routine guidance)
- **❓ Review:** OK to be a "routine integration" rather than a single sit-down activity?

#### #52 Social Referencing Walk (21–24mo)
- **Description:** Take toddler somewhere mildly new — a different aisle of the grocery store, a new playground, a friend's living room. When something unfamiliar appears (a barking dog, a loud noise, a new toy), pause. Watch what toddler does. If they look at you, give them a warm, calm reaction ("That's a friendly dog. It's OK."). This teaches them to use your face as a reference.
- **Materials:** None
- **Difficulty:** Easy
- **Duration:** 15 min
- **Tips:** CDC 2yr specifically lists "Looks at your face to see how to react in a new situation." Your calm face teaches the world is safe.
- **Source:** Custom (based on developmental psychology — Sorce et al. social referencing research; AAP)
- **Why Custom:** Pathways "Express Yourself" comes close but doesn't frame the referencing dynamic.

#### #59 Doorknob & Lid Twist Play (24–30mo)
- **Description:** Gather safe-to-twist items: an empty jar with a lid, a peanut-butter jar (clean), a doorknob, a screw-cap water bottle. Let toddler practice twisting. Show them the motion first. Cheer when the lid comes off — it's a satisfying success.
- **Materials:** 3–4 jars or bottles with twist lids; access to a doorknob
- **Difficulty:** Easy
- **Duration:** 10 min
- **Tips:** Once toddler can twist doorknobs, child-proof every door in the house. This is a strong signal that fine motor is leveling up.
- **Source:** Custom (based on AAP fine motor milestones)

#### #60 Take Off Your Shoes! (24–30mo)
- **Description:** When you come home, sit with toddler and announce "Time to take off your shoes!" Show them how once. Let them try. If the shoe is loose enough, they'll succeed. Build this into the daily entry routine.
- **Materials:** Loose-fitting shoes (Velcro or slip-on)
- **Difficulty:** Easy
- **Duration:** 5 min
- **Tips:** CDC 30mo tracks "Takes some clothes off by himself." Shoes are usually the easiest first independent undressing skill.
- **Source:** Custom (based on AAP self-care guidance)

#### #61 Two-Step Instructions Game (24–30mo)
- **Description:** Make daily routines a game. Give two related instructions: "Get your shoes and bring them to me." "Pick up the ball and put it in the basket." Praise the completion. As they master two-step, try three-step ("Get the cup, fill it with water, bring it to the table").
- **Materials:** Everyday objects
- **Difficulty:** Easy
- **Duration:** 5 min
- **Tips:** CDC 30mo: "Follows two-step instructions." This is working memory in action — the same skill that supports school readiness later.
- **Source:** Custom (based on AAP cognitive milestone guidance)

#### #70 Bead Stringing (30–36mo)
- **Description:** Give toddler a length of pipe cleaner or thick string and a small bowl of large wooden beads (or cereal with a hole — Cheerios work). Show them how to push the bead onto the string. Let them work. Celebrate every bead.
- **Materials:** Pipe cleaner or thick string; large beads (or O-cereal)
- **Difficulty:** Moderate
- **Duration:** 15 min
- **Tips:** CDC 3yr specifically lists "Strings items together, like large beads or macaroni." Pipe cleaners are easier than floppy string — start there.
- **Source:** Custom (based on AAP fine motor guidance)
- **❓ Safety note:** Use large beads only. Choking hazard if small.

#### #71 What's Happening Here? (30–36mo)
- **Description:** Open a picture book to any page with an interesting scene. Ask "What's happening here?" Wait. When toddler responds — even a one-word answer — expand it ("Yes, the dog is running! Why is he running?"). Take turns asking each other "What's happening?" on different pages.
- **Materials:** Picture book with action-rich scenes (Richard Scarry, "The Snowy Day", etc.)
- **Difficulty:** Easy
- **Duration:** 10 min
- **Tips:** CDC 3yr: "Says what action is happening in a picture or book." Picture talk is one of the strongest predictors of later reading comprehension.
- **Source:** Custom (based on AAP literacy guidance and dialogic reading research)

#### #72 Name Game (their own first name, 30–36mo)
- **Description:** Throughout the day, ask toddler their name. "What's your name?" When meeting new people: "Tell them your name!" Celebrate the answer. Also use their name often in conversation so they have many models.
- **Materials:** None
- **Difficulty:** Easy
- **Duration:** 5 min (spread throughout the day)
- **Tips:** CDC 3yr: "Says first name, when asked." This is identity and confidence — saying your own name to a stranger is a milestone.
- **Source:** Custom (based on AAP social-emotional guidance)

#### #73 Hot Object Safety Walk (30–36mo)
- **Description:** Walk through the house with toddler and identify hot or dangerous objects: stove, oven, kettle, fireplace, candles. At each one, say "Hot! We don't touch." Use a serious tone (not playful). Let them say "hot!" back. Practice the response: "If it's hot, what do we do?" → "Don't touch!"
- **Materials:** None
- **Difficulty:** Easy
- **Duration:** 10 min
- **Tips:** CDC 3yr: "Avoids touching hot objects when warned." Repetition + serious tone + the same warning word builds the response.
- **Source:** Custom (based on AAP child safety guidance)
- **❓ Review:** Should this be more focused on a single object (the stove) instead of multiple?

---

## Section D — Master mapping table

(Compact summary of all 73 activity slots — for quick scanning.)

| # | Activity | Band | Status | Source | Linked CDC milestone |
|---|---|---|---|---|---|
| 1 | Tummy Time | 0–2 | EXISTING | Pathways | Holds head up |
| 2 | Face-to-Face Talking | 0–2 | EXISTING | Pathways | Social smile · Reacts to sounds |
| 3 | High-Contrast Visual Cards | 0–2 | EXISTING | Pathways | Tracks objects |
| 4 | Singing & Narrating | 0–2,2–4 | EXISTING | Pathways | Reacts to sounds |
| 7 | Coo Conversation | 2–4 | EXISTING | Pathways (Yakety Yak) | Coos back-and-forth |
| 8 | Moving Object Tracking | 2–4 | EXISTING | Pathways | Self-feeding cues / hand discovery |
| 9 | Smile Exchange Game | 2–4 | EXISTING | Pathways | Smiles socially |
| 10 | Activity Gym / Floor Play | 2–4 | EXISTING (relinked) | Pathways | Hands and reaching |
| 11 | **Hold-a-Rattle Play** | 2–4 | NEW-PATHWAYS | Pathways (Rattle Shakes) | Hands and reaching |
| 12 | **Hand-to-Mouth Discovery** | 2–4 | NEW-CUSTOM | Custom (AAP) | Hands and reaching |
| 13 | Rolling Encouragement | 4–6 | EXISTING | Pathways | Rolls tummy to back |
| 14 | Reach and Grab | 4–6 | EXISTING | Pathways | Object exploration |
| 15 | Mirror Discovery | 4–6, 6–9 | EXISTING | Pathways | Knows familiar people |
| 16 | Shake It! Cause & Effect | 4–6 | EXISTING (relinked) | Pathways | Object exploration |
| 17 | **Raspberry Sound Play** | 4–6 | NEW-PATHWAYS | Pathways (Blow Raspberries) | Vocal play |
| 19 | Supported Sit and Reach | 6–9 | EXISTING | Pathways | Sits without support |
| 20 | Peek-a-Boo | 6–9, 9–12 | EXISTING | Pathways | Stranger awareness · Object permanence |
| 21 | Name Game | 6–9 | EXISTING | Pathways | Babbles + recognizes name |
| 22 | In and Out Container Play | 6–9, 9–12 | EXISTING | Pathways | Object permanence |
| 25 | Pull to Stand Practice | 9–12 | EXISTING | Pathways | Pulls up + cruises |
| 26 | Pat-a-Cake | 9–12 | EXISTING | Pathways | Plays games with you |
| 27 | Finger Food Pickup | 9–12 | EXISTING | Pathways (Figuring Out Food) | Pincer + self-feeding |
| 28 | Hidden Toy Search | 9–12 | EXISTING | Pathways | Hidden objects + containers |
| 29 | **Open Cup Sipping** | 9–12 | NEW-PATHWAYS | Pathways (Big Kid Cup) | Pincer + self-feeding |
| 30 | Push Toy Walking | 12–15 | EXISTING | Pathways | First independent steps |
| 31 | Block Stacking Tower | 12–15 | EXISTING (relinked) | Pathways | Pretend play + stacks blocks |
| 32 | Point and Name | 12–15 | EXISTING | Pathways (Word Connections) | First-word stage |
| 33 | Pretend Play with Props | 12–15 | EXISTING | Pathways (Toy Talk) | Begins simple pretend |
| 34 | **Show and Share** | 12–15 | NEW-CUSTOM | Custom (DevPsych) | First-word stage / joint attention |
| 35 | Vocabulary Walk | 15–18 | EXISTING (relinked) | Pathways | Tries 3+ words |
| 36 | Feed the Doll | 15–18 | EXISTING (relinked) | Pathways (Toy Talk) | Copies chores |
| 37 | ~~Shape Sorter~~ | 15–18 | **DROPPED** | — | — |
| 38 | **Self-Feeding Practice** | 15–18 | NEW-PATHWAYS | Pathways (Spoon Savvy) | Self-care with help |
| 39 | **Chore Copy Play** | 15–18 | NEW-PATHWAYS | Pathways (Chore Time) | Copies chores |
| 40 | **Pointing & Naming Game** | 15–18 | NEW-CUSTOM | Custom (AAP) | Declarative pointing |
| 41 | **Helping Hands Routine** | 15–18 | NEW-CUSTOM | Custom (AAP) | Cooperative routines |
| 42 | Chase and Tag | 18–21 | EXISTING | Pathways | Runs + jumps |
| 43 | Expand to Two Words | 18–21 | EXISTING | Pathways | Combines two words |
| 44 | Little Helper Tasks | 18–21 | EXISTING | Pathways (Chore Time) | Plays alongside |
| 45 | Kitchen Role Play | 18–21 | EXISTING | Pathways (Toy Talk) | Pretend play extends |
| 46 | Ball Kick and Roll | 21–24 | EXISTING (moved in) | Pathways | Kicks a ball |
| 47 | Feelings Faces Book | 21–24 | EXISTING (relinked) | Pathways (Face Feelings) | Notices emotions |
| 48 | ~~Sort the Animals~~ | 21–24 | **DROPPED** | — | — |
| 49 | ~~Simple Puzzle~~ | 21–24 | **DROPPED** | — | — |
| 50 | **Switch-and-Button Box** | 21–24 | NEW-PATHWAYS | Pathways (Buttons Levers) | Functional play |
| 51 | **Pretend Picnic** | 21–24 | NEW-PATHWAYS | Pathways (Toy Talk) | Multi-toy play |
| 52 | **Social Referencing Walk** | 21–24 | NEW-CUSTOM | Custom (DevPsych) | Looks at face to react |
| 53 | Tell the Story | 24–30 | EXISTING (relinked) | Pathways | 50+ words / action phrases |
| 54 | Doctor Role Play | 24–30 | EXISTING | Pathways (Act Out) | Object pretend + problem-solving |
| 55 | Jump from Step | 24–30 | EXISTING (moved in) | Pathways | Jumps + twists |
| 56 | ~~Copy Drawing~~ | 24–30 | MOVED OUT to 30–36 | — | — |
| 57 | ~~Simple Turn-Taking~~ | 24–30 | **DROPPED** | — | — |
| 58 | **Color Hunt** | 24–30 | NEW-PATHWAYS (loose) | Pathways (Chalk Walk) | Knows one color |
| 59 | **Doorknob & Lid Twist Play** | 24–30 | NEW-CUSTOM | Custom (AAP) | Twists things |
| 60 | **Take Off Your Shoes!** | 24–30 | NEW-CUSTOM | Custom (AAP) | Takes some clothes off |
| 61 | **Two-Step Instructions Game** | 24–30 | NEW-CUSTOM | Custom (AAP) | Follows two-step instructions |
| 62 | ~~Hopping Games~~ | 30–36 | **DROPPED** | — | — |
| 63 | ~~Letter Hunt~~ | 30–36 | **DROPPED** | — | — |
| 64 | ~~Count Everything~~ | 30–36 | **DROPPED** | — | — |
| 65 | Story Retelling | 30–36 | EXISTING (relinked) | Pathways (Yakety Yak) | Conversation + questions |
| 66 | ~~Role Play with a Friend~~ | 30–36 | **DROPPED** | — | — |
| 67 | **Get Dressed Yourself** | 30–36 | NEW-PATHWAYS (loose) | Pathways (Costume Change) | Puts on clothes |
| 68 | **Conversation Time** | 30–36 | NEW-PATHWAYS | Pathways (Yakety Yak) | Two-exchange conversation |
| 69 | **Circle-Drawing Practice** | 30–36 | NEW-PATHWAYS (loose) | Pathways (Early Art) | Draws a circle |
| 70 | **Bead Stringing** | 30–36 | NEW-CUSTOM | Custom (AAP) | Strings items together |
| 71 | **What's Happening Here?** | 30–36 | NEW-CUSTOM | Custom (AAP) | Action in picture |
| 72 | **Name Game (their own)** | 30–36 | NEW-CUSTOM | Custom (AAP) | Says first name |
| 73 | **Hot Object Safety Walk** | 30–36 | NEW-CUSTOM | Custom (AAP) | Avoids hot objects |

### Totals after this plan

| Status | Count |
|---|---|
| EXISTING (kept) | 38 |
| EXISTING (relinked or moved) | 11 |
| **DROPPED** | 7 |
| **NEW-PATHWAYS** (loaded after approval) | 11 |
| **NEW-CUSTOM** (loaded after your review) | 12 |
| **Total active after plan** | **61** (38 + 11 + 11 + 12 − duplicates = 61 active) |
| **Total Custom flagged for your review** | **12** |

---

## Section E — Schema & UI changes implied by this plan

### New source attribution model (your Q5 answer)

- `source` field describes who wrote the body text. For everything in this plan, that's us → `"Custom"`.
- `inspiredBy` is an **optional** field carrying source credit when we adapted from an external source.
- The UI renders `inspiredBy` as a **💡 Inspired by [SourceName] ↗** chip with a hover/click link to the source page.
- If we ever ingest verbatim source content (e.g. quoting CDC directly), that would flip `source` to the source name. For now, every activity is `"Custom"`.

### Type changes (`src/types/index.ts`)

```typescript
// All published sources we credit
export type SourceName =
  | "CDC"
  | "Pathways"
  | "Hopkins"
  | "RaisingChildren"
  | "AAP"
  | "DevPsych";

// Primary author of the body text
export type ActivitySource = SourceName | "Custom";

// Optional inspiration credit. Renders as 💡 chip in UI.
export interface InspirationCredit {
  source: SourceName;        // who inspired us
  title?: string;            // e.g. "Rattle Shakes"
  url?: string;              // canonical link
}

export interface Activity {
  // ... existing fields
  source: ActivitySource;          // "Custom" for everything we wrote
  inspiredBy?: InspirationCredit;  // optional — render 💡 chip
  isReviewPending?: boolean;       // if true, hide from frontend until approved
  routineIntegration?: boolean;    // for activities like Helping Hands — small chip
}

// Same pattern on Milestone and Ability (already source-tagged; just add inspiredBy)
export interface Milestone {
  // ... existing
  source: ActivitySource;
  inspiredBy?: InspirationCredit;
}
export interface Ability {
  // ... existing
  source: ActivitySource;
  inspiredBy?: InspirationCredit;
}
```

### UI changes

Each activity / milestone card gets up to **two chips**:

1. **Source chip** (always present):
   - `📝 Custom` — grey, no link
   - `📋 CDC ↗` — blue chip with external link
   - `📚 Pathways ↗` — green chip
   - etc.

2. **Inspiration chip** (only when `inspiredBy` is set):
   - `💡 Pathways "Rattle Shakes" ↗` — small, light style, opens source URL in new tab
   - `💡 AAP guidance` — no link variant when there's no specific URL

For `routineIntegration: true` activities (Helping Hands), add a third small chip: `🔄 Routine integration` so users know it's woven into daily life rather than a sit-down activity.

For `isReviewPending: true` activities: **excluded entirely from the frontend** at data-helper time (in `src/data/index.ts`, filter them out from the activities array). They live in the data file so we don't lose the drafts, but they don't render until the flag flips.

### Data file changes summary

- `src/data/activities.ts`: 7 deletions, 11 reframed Pathways adds (all `source: "Custom"` + `inspiredBy`), 12 Custom adds (with `isReviewPending: true`), ~12 `linkedMilestoneIds` updates
- `src/data/milestones/*.ts`: all 11 files updated per CDC alignment + theme renames + ability migrations + source tagging
- `src/types/index.ts`: new `SourceName`, `ActivitySource`, `InspirationCredit` types + optional fields on existing interfaces

---

## What you need to review before code changes

1. ✅ **The 11 NEW-PATHWAYS drafts** — refined per actual Pathways pages (Section C). Look right?
2. ✅ **The 12 NEW-CUSTOM drafts** — including the two updated per your feedback (Helping Hands as routine integration; Hot Object Safety Walk starting single-object). Look right?
3. **The CDC age-check notes** in each Pathways draft — I flagged 8 of the 11 as ⚠️ age-mismatched between Pathways and CDC, with our band following CDC. Any you want to move?
4. **The new source attribution model** in Section E — happy with two chips (source + 💡 inspiration), routine-integration chip on Helping Hands?
5. **`isReviewPending` flag** — confirmed approach: drafts stored in code but excluded from frontend rendering until flag flips. OK?

Once these are signed off, I apply the file-by-file changes to the codebase.
