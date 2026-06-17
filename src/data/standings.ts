import { StandingGroup } from "../types";

export const standings: StandingGroup[] = [
  {
    group: "A组",
    source: "mock://world-cup-dashboard/standings/A",
    rows: [
      { team: "东道主 A", played: 1, won: 0, drawn: 1, lost: 0, goalsFor: 1, goalsAgainst: 1, goalDiff: 0, points: 1, rank: 2 },
      { team: "欧洲劲旅 B", played: 1, won: 0, drawn: 1, lost: 0, goalsFor: 1, goalsAgainst: 1, goalDiff: 0, points: 1, rank: 3 },
      { team: "南美技术流 C", played: 1, won: 0, drawn: 1, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDiff: 0, points: 1, rank: 1 },
      { team: "非洲黑马 D", played: 1, won: 0, drawn: 0, lost: 1, goalsFor: 1, goalsAgainst: 2, goalDiff: -1, points: 0, rank: 4 },
    ],
  },
  {
    group: "B组",
    source: "mock://world-cup-dashboard/standings/B",
    rows: [
      { team: "中东速度派 E", played: 1, won: 1, drawn: 0, lost: 0, goalsFor: 2, goalsAgainst: 1, goalDiff: 1, points: 3, rank: 1 },
      { team: "亚洲韧性派 F", played: 1, won: 0, drawn: 0, lost: 1, goalsFor: 1, goalsAgainst: 2, goalDiff: -1, points: 0, rank: 3 },
      { team: "传统豪门 G", played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDiff: 0, points: 0, rank: 2 },
      { team: "新锐力量 H", played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDiff: 0, points: 0, rank: 4 },
    ],
  },
  {
    group: "C组",
    source: "mock://world-cup-dashboard/standings/C",
    rows: [
      { team: "北欧铁血 I", played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDiff: 0, points: 0, rank: 1 },
      { team: "南欧技术 J", played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDiff: 0, points: 0, rank: 2 },
      { team: "南亚新军 K", played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDiff: 0, points: 0, rank: 3 },
      { team: "美洲快马 L", played: 0, won: 0, drawn: 0, lost: 0, goalsFor: 0, goalsAgainst: 0, goalDiff: 0, points: 0, rank: 4 },
    ],
  },
];
