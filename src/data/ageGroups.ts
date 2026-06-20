import type { AgeGroup } from "@/types";

export const AGE_GROUPS: AgeGroup[] = [
  { id: "0-2",   label: "0–2 months",   shortLabel: "0–2m",   startMonth: 0,  endMonth: 2  },
  { id: "2-4",   label: "2–4 months",   shortLabel: "2–4m",   startMonth: 2,  endMonth: 4  },
  { id: "4-6",   label: "4–6 months",   shortLabel: "4–6m",   startMonth: 4,  endMonth: 6  },
  { id: "6-9",   label: "6–9 months",   shortLabel: "6–9m",   startMonth: 6,  endMonth: 9  },
  { id: "9-12",  label: "9–12 months",  shortLabel: "9–12m",  startMonth: 9,  endMonth: 12 },
  { id: "12-15", label: "12–15 months", shortLabel: "12–15m", startMonth: 12, endMonth: 15 },
  { id: "15-18", label: "15–18 months", shortLabel: "15–18m", startMonth: 15, endMonth: 18 },
  { id: "18-21", label: "18–21 months", shortLabel: "18–21m", startMonth: 18, endMonth: 21 },
  { id: "21-24", label: "21–24 months", shortLabel: "21–24m", startMonth: 21, endMonth: 24 },
  { id: "24-30", label: "24–30 months", shortLabel: "24–30m", startMonth: 24, endMonth: 30 },
  { id: "30-36", label: "30–36 months", shortLabel: "30–36m", startMonth: 30, endMonth: 36 },
];
