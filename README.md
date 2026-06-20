# Lullaby — Baby Milestones

A thoughtful map of your child's first three years — milestones, abilities, and the play that grows alongside them.

Built as a calm, source-honest companion for parents exploring early childhood development. Every milestone is anchored to the **CDC Act Early 2022 checklist**, with abilities and activities supplemented from Pathways.org, AAP guidance, and developmental psychology research — each tagged with its source.

🚧 **Status:** Active development. Some Custom-attributed activities are gated behind a review flag (`isReviewPending`) and will not appear on the frontend until approved.

---

## What's in here

- **53 milestones** across 11 age bands (0–36 months), all aligned to CDC 2022
- **149 observable abilities** — the day-to-day skills that make up each milestone
- **47 play activities** (live) + 12 review-pending drafts, with a source-attribution model that distinguishes Custom-authored content from Pathways / CDC / AAP inspiration
- **Mind-map style focus view** — pick a milestone, see linked activities branch out from the center

## Tech stack

- **Next.js 16** (App Router, Turbopack, TypeScript strict)
- **Tailwind CSS v4** with OKLCH color tokens
- **shadcn/ui** primitives + custom components
- All data is statically typed and validated by `scripts/validate-data.ts`

## Get it running

```bash
git clone https://github.com/vishmagic/baby-milestones.git
cd baby-milestones
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Project layout

```
src/
├── app/                       # Next.js routes
│   ├── page.tsx               # Landing — baby mascot + headline
│   ├── milestones/            # Timeline view
│   └── api/chat/              # LLM hook (stub for future)
├── components/
│   ├── timeline/              # Cards, FocusView, mind-map branches, source chips
│   ├── chat/                  # ChatDrawer (placeholder)
│   └── layout/                # Header, Footer
├── data/
│   ├── ageGroups.ts
│   ├── milestones/            # One file per age band
│   ├── activities.ts          # Play activities
│   └── index.ts               # Data helpers (filters review-pending)
└── types/index.ts             # Source attribution model lives here

Reference/                     # Planning docs, source mapping, audit notes
scripts/
└── validate-data.ts           # ID integrity + link validation
```

## Data sources & attribution

Each milestone, ability, and activity carries a `source: "Custom"` tag (we wrote the body text) plus an optional `inspiredBy` credit pointing back to the original source — CDC, Pathways.org, AAP, or developmental psychology research. The UI renders these as small chips on every card, with the inspiration chip linking back to the source page.

| Source | Used for |
|---|---|
| **CDC Act Early (2022)** | Authoritative milestone checkpoints. Every milestone card carries an inspiration link back to the relevant CDC page. |
| **Pathways.org** | Activity ideas. ~11 activities are adapted from specific Pathways activity pages. |
| **AAP Bright Futures** | Supplementary guidance, especially around self-care routines and safety. |
| **Developmental psychology** | Concepts like joint attention (Mundy & Newell), social referencing (Sorce et al.), and mirror self-recognition. |

## Roadmap

- [x] CDC 2022 milestone alignment
- [x] Source attribution chips
- [x] Mind-map style associated-content view
- [ ] Review and approve the 12 Custom-pending activities
- [ ] Wire YouTube video references (Pathways playlists per age band)
- [ ] LLM-powered Q&A grounded in our milestone data (`/api/chat` is stubbed)
- [ ] Raising Children Network source URLs (manually since their site blocks programmatic fetching)

## Validate data integrity

```bash
npx tsx scripts/validate-data.ts
```

Checks for duplicate IDs, broken `linkedMilestoneIds` references, mis-categorized abilities, and surfaces a count of live vs review-pending activities.

## License

Not yet specified.
