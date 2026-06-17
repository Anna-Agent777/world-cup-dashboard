export type MatchStatus =
  | "未开始"
  | "进行中"
  | "已结束"
  | "加时"
  | "点球"
  | "延期"
  | "取消";

export type AttentionLevel = "高" | "中" | "低";
export type ContentPlatform =
  | "朋友圈"
  | "小红书"
  | "视频号"
  | "抖音"
  | "公众号"
  | "OPC社群"
  | "GitHub案例展示";

export interface MatchRecord {
  id: string;
  date: string;
  kickoff: string;
  stage: string;
  round: string;
  homeTeam: string;
  awayTeam: string;
  score: string;
  status: MatchStatus;
  venue: string;
  channel: string;
  attention: AttentionLevel;
  focal: boolean;
  note: string;
  group?: string;
  source: string;
  goals?: { team: string; player: string; minute: string }[];
  cards?: { team: string; player: string; type: "黄牌" | "红牌"; minute: string }[];
  events?: { minute: string; label: string }[];
  preMatch?: string[];
  postSummary?: string;
  contentAngles?: string[];
  homeRecent?: string;
  awayRecent?: string;
}

export interface TeamRecord {
  id: string;
  team: string;
  group: string;
  rank: string;
  keyPlayers: string[];
  coach: string;
  recentForm: string;
  history: string;
  reason: string;
  popularity: AttentionLevel;
  note: string;
  source: string;
}

export interface StandingRow {
  team: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDiff: number;
  points: number;
  rank: number;
}

export interface StandingGroup {
  group: string;
  rows: StandingRow[];
  source: string;
}

export interface BracketSlot {
  team: string;
  score?: string;
  note?: string;
}

export interface BracketMatch {
  id: string;
  label: string;
  date: string;
  home: BracketSlot;
  away: BracketSlot;
  winner?: string;
}

export interface ContentIdea {
  id: string;
  match: string;
  title: string;
  type: string;
  platforms: ContentPlatform[];
  angle: string;
  opening: string;
  image: string;
  status: string;
  note: string;
  source: string;
}

export interface NoteRecord {
  id: string;
  date: string;
  match: string;
  observation: string;
  highlight: string;
  reviewPoint: string;
  contentPoint: string;
  tomorrowFocus: string;
  note: string;
}

export interface LearningTopic {
  title: string;
  summary: string;
}
