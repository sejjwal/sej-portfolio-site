import { SEED_RISKS, bandOf } from "./risks";
export const RISKS_SORTED = SEED_RISKS.map((r) => ({ ...r, score: r.likelihood * r.impact, band: bandOf(r.likelihood * r.impact) })).sort((a, b) => b.score - a.score);
