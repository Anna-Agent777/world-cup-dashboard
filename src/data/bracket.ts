import { BracketMatch } from "../types";

export const bracketRound16: BracketMatch[] = [
  { id: "R16-1", label: "16强 01", date: "2026-07-01", home: { team: "A组 1" }, away: { team: "B组 2" }, winner: "A组 1" },
  { id: "R16-2", label: "16强 02", date: "2026-07-01", home: { team: "C组 1" }, away: { team: "D组 2" }, winner: "D组 2" },
  { id: "R16-3", label: "16强 03", date: "2026-07-02", home: { team: "E组 1" }, away: { team: "F组 2" } },
  { id: "R16-4", label: "16强 04", date: "2026-07-02", home: { team: "G组 1" }, away: { team: "H组 2" } },
];

export const bracketQuarter: BracketMatch[] = [
  { id: "QF1", label: "8强 01", date: "2026-07-05", home: { team: "A组 1" }, away: { team: "D组 2" } },
  { id: "QF2", label: "8强 02", date: "2026-07-05", home: { team: "E组 1" }, away: { team: "H组 2" } },
];

export const bracketSemi: BracketMatch[] = [
  { id: "SF1", label: "半决赛 01", date: "2026-07-09", home: { team: "QF1 胜者" }, away: { team: "QF2 胜者" } },
];

export const bracketFinal: BracketMatch[] = [
  { id: "F1", label: "决赛", date: "2026-07-13", home: { team: "SF1 胜者" }, away: { team: "SF2 胜者" }, winner: "待定" },
];
