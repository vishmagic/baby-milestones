# Video Playlist Mapping — for verification

**Status:** Researched 2026-06-11. Awaiting your sign-off before wiring into the data.

---

## ⚠️ Important finding first

The 4 YouTube playlists you shared (with `PLM4AuOeGO88…` IDs) are owned by **Raising Children Network (Australia)** — not Pathways. The channel is `@raisingchildren` (`raisingchildren.net.au`). Each playlist's HTML lists Raising Children as the canonical author.

**Pathways.org has its own YouTube channel** (`@PathwaysBaby`) with **27 playlists** that are much more tightly age-banded — in many cases exactly matching our 11 age groups. We should probably use those as the primary source, with Raising Children's playlists as supplements where useful.

Both sets are mapped below so you can decide.

---

## Option A — Pathways' own playlists (recommended)

Pathways' channel publishes per-age milestone playlists in 2-3 month bands, matching our internal groups closely. **I have NOT individually verified each playlist URL** — they came from the channel's playlists listing. You should spot-check before we commit.

| Internal age group | Pathways playlist (title)                              | Playlist ID |
|---|---|---|
| 0-2 mo   | 0-2 Month Baby Milestones                              | `PLyPj1_Wge_0RucgGrQnWDSYKpLvNcKCeL` |
| 2-4 mo   | 2-4 Month Baby Milestones                              | `PLyPj1_Wge_0QzN9Laxl0rT41OG0mL4sT_` |
| 4-6 mo   | 4-6 Month Baby Milestones                              | `PLyPj1_Wge_0Tm3REgTciq8pyZFw9D6GEq` |
| 6-9 mo   | 6-9 Month Baby Milestones                              | `PLyPj1_Wge_0T6DXUKaWK_ZzJJv9uOjdNV` |
| 9-12 mo  | 9-12 Month Baby Milestones                             | `PLyPj1_Wge_0Tjeq351BIXzddkt2KZ9aoT` |
| 12-15 mo | Baby Development \| 13-18 Months *(shared 12-18 chunk)*   | `PLyPj1_Wge_0T4dkpKkqPf8HkLs5xNUOf4` |
| 15-18 mo | Baby Development \| 13-18 Months *(same as above)*         | `PLyPj1_Wge_0T4dkpKkqPf8HkLs5xNUOf4` |
| 18-21 mo | Games to Play with Your 13-18 Month Old *(closest match)* | `PLyPj1_Wge_0Q2AhZ1_5AOLUAjHahKnfrD` |
| 21-24 mo | *(no exact Pathways playlist — fall back to Raising Children "Toddlers")* | — |
| 24-30 mo | Games to Play with Your 2-3 Year Old Toddler           | `PLyPj1_Wge_0S9M7HBHilVvYWFmakJbauY` |
| 30-36 mo | Games to Play with Your 2-3 Year Old Toddler *(same)*  | `PLyPj1_Wge_0S9M7HBHilVvYWFmakJbauY` |

**Gap:** Pathways' bands run out cleanly at 18 months. For 18-36 months we either supplement with Raising Children's "Toddlers" playlist (see Option B) or rely on the games-by-age playlists.

**Other Pathways playlists worth knowing about** (topical, not age-banded — could be linked from specific milestones/activities later):
- `PLyPj1_Wge_0ToOXi-cf4mqfJB1izTO3cI` — Feeding Milestones
- `PLyPj1_Wge_0SCGXvyyia4uGLhfn4AJv02` — Baby's Core Strength
- `PLyPj1_Wge_0SrxdRrEcIz37CIyLYt9d7b` — Tummy Time Skills by Age
- `PLyPj1_Wge_0RXHN-fNF9op3JOP0xwIX__` — Your Guide to Baby Crawling
- `PLyPj1_Wge_0ROilWFQP-EryMZJC2CjoLl` — Baby Motor Development Exam Series
- `PLyPj1_Wge_0RZIvZTdaA_opSV-n3cMDjy` — Torticollis
- `PLyPj1_Wge_0T5j6UUvkBxY0KqaC3ir5l_` — Massage+ 30, 10, 5
- `PLyPj1_Wge_0SJ3P6i3F118iONMQPpiUIf` — NICU and RMHC Family Rooms
- `PLyPj1_Wge_0TTxrWXEuGc7O360fW2OVJT` — New Parent Hacks
- `PLyPj1_Wge_0SQ8nz7gFXZ11zOhbVGPpRz` — Games for Baby Development By Week

---

## Option B — The 4 playlists you originally shared (Raising Children)

These are broader (multi-month spans), so multiple internal groups share a playlist. Useful as supplements, especially for 21-36 months where Pathways thins out.

| Playlist ID | Title | Description | Covers internal groups |
|---|---|---|---|
| `PLM4AuOeGO88ulyPpeIIkGjFWQgBQr4Gau` | Baby & toddler development 0-2 years | Birth to 2 years umbrella series | 0-2 → 21-24 |
| `PLM4AuOeGO88vHeHtA5eJZtnJKmviapfVp` | Newborns | Newborn-care topics (swaddling, settling, holding) | 0-2 (primary), 2-4 (secondary) |
| `PLM4AuOeGO88swjv_i2f-fez5ojgmxOJV7` | Babies | Baby content 0-12 months + 4-18mo play | 0-2 → 12-15 |
| `PLM4AuOeGO88uwi33t9S737WX_F6ORiwpC` | Toddlers | Toddler content 12-36 months | 12-15 → 30-36 |

Verified — these all open and report the titles above.

---

## Recommended hybrid (my pick)

Use Pathways' age-banded playlists as **primary** for every age group up to 18 months, and Raising Children's "Toddlers" playlist as **primary** for 21-36 months. This gives the best alignment with our data and avoids gaps.

| Internal group | Primary playlist | Source |
|---|---|---|
| 0-2 mo   | `PLyPj1_Wge_0RucgGrQnWDSYKpLvNcKCeL` (Pathways 0-2 Month Baby Milestones) | Pathways |
| 2-4 mo   | `PLyPj1_Wge_0QzN9Laxl0rT41OG0mL4sT_` (Pathways 2-4 Month Baby Milestones) | Pathways |
| 4-6 mo   | `PLyPj1_Wge_0Tm3REgTciq8pyZFw9D6GEq` (Pathways 4-6 Month Baby Milestones) | Pathways |
| 6-9 mo   | `PLyPj1_Wge_0T6DXUKaWK_ZzJJv9uOjdNV` (Pathways 6-9 Month Baby Milestones) | Pathways |
| 9-12 mo  | `PLyPj1_Wge_0Tjeq351BIXzddkt2KZ9aoT` (Pathways 9-12 Month Baby Milestones) | Pathways |
| 12-15 mo | `PLyPj1_Wge_0T4dkpKkqPf8HkLs5xNUOf4` (Pathways 13-18 Months Development) | Pathways |
| 15-18 mo | `PLyPj1_Wge_0T4dkpKkqPf8HkLs5xNUOf4` (Pathways 13-18 Months Development) | Pathways (shared) |
| 18-21 mo | `PLyPj1_Wge_0Q2AhZ1_5AOLUAjHahKnfrD` (Pathways Games 13-18 Months)        | Pathways |
| 21-24 mo | `PLM4AuOeGO88uwi33t9S737WX_F6ORiwpC` (Raising Children "Toddlers")         | Raising Children |
| 24-30 mo | `PLyPj1_Wge_0S9M7HBHilVvYWFmakJbauY` (Pathways Games 2-3 Year Old)         | Pathways |
| 30-36 mo | `PLyPj1_Wge_0S9M7HBHilVvYWFmakJbauY` (Pathways Games 2-3 Year Old, shared) | Pathways |

---

## External "Watch more" links

Pathways' `/videos?ageRange=…` listing pages all exist and return 200 — they're client-side rendered, so embedding isn't useful, but they make solid "Watch more on Pathways.org" deep-links from the side panel.

Caveat: Pathways uses 12-18 and 18-24 bands on its site (6-month chunks). Two of our internal groups will share each Pathways deep-link in the 12-24 range.

| Internal group | Pathways URL |
|---|---|
| 0-2 mo   | https://pathways.org/videos?ageRange=0%E2%80%932+Months |
| 2-4 mo   | https://pathways.org/videos?ageRange=2%E2%80%934+Months |
| 4-6 mo   | https://pathways.org/videos?ageRange=4%E2%80%936+Months |
| 6-9 mo   | https://pathways.org/videos?ageRange=6%E2%80%939+Months |
| 9-12 mo  | https://pathways.org/videos?ageRange=9%E2%80%9312+Months |
| 12-15 mo | https://pathways.org/videos?ageRange=12%E2%80%9318+Months *(shared)* |
| 15-18 mo | https://pathways.org/videos?ageRange=12%E2%80%9318+Months *(shared)* |
| 18-21 mo | https://pathways.org/videos?ageRange=18%E2%80%9324+Months *(shared)* |
| 21-24 mo | https://pathways.org/videos?ageRange=18%E2%80%9324+Months *(shared)* |
| 24-30 mo | https://pathways.org/videos?ageRange=24%E2%80%9330+Months |
| 30-36 mo | https://pathways.org/videos?ageRange=30%E2%80%9336+Months |

Raising Children category pages also confirmed working:
- https://raisingchildren.net.au/newborns/videos
- https://raisingchildren.net.au/babies/videos
- https://raisingchildren.net.au/toddlers/videos

---

## What to verify before we wire this in

1. **Confirm the Pathways channel is real and active.** Open https://www.youtube.com/@PathwaysBaby/playlists in your browser — does it list these 27 playlists?
2. **Spot-check a few Pathways playlist IDs.** Open 2-3 of the IDs above as `https://www.youtube.com/playlist?list=<ID>` and confirm the title matches what I reported.
3. **Approve the hybrid recommendation** in the table above (or pick Option A or Option B exclusively).
4. **Optional:** Tell me if you want the topical Pathways playlists (Tummy Time, Crawling, Feeding, etc.) tied to specific milestones — e.g. the Tummy Time playlist linked to the "Holds head up during tummy time" milestone. I can map these manually.

Once you confirm, I'll:
- Write `src/data/playlists.ts` with the chosen mapping
- Add `videoPlaylists` to `AgeGroup` type
- Add `featuredVideo?: VideoReference` to `Activity` / `Milestone` types (left empty initially)
- Build `LiteYouTubeEmbed` and `VideoPlaylistStrip` components
- Wire into `PrimaryActivityCard` and the side panel
