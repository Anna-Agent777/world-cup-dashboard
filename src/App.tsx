import { useMemo, useState } from "react";
import {
  AlertCircle,
  CalendarDays,
  ChevronRight,
  CircleDot,
  Clock3,
  Flame,
  Goal,
  PlayCircle,
  Shield,
  Sparkles,
  Trophy,
  Users,
} from "lucide-react";
import NavTabs from "./components/NavTabs";
import SectionTitle from "./components/SectionTitle";
import StatCard from "./components/StatCard";
import MatchCard from "./components/MatchCard";
import BracketColumn from "./components/BracketColumn";
import ContentTable from "./components/ContentTable";
import { matches, todaysDate } from "./data/matches";
import { teams } from "./data/teams";
import { standings } from "./data/standings";
import { bracketFinal, bracketQuarter, bracketRound16, bracketSemi } from "./data/bracket";
import { contentIdeas } from "./data/contentIdeas";
import { notes } from "./data/notes";
import { learningTopics } from "./data/learning";
import { formatChineseDate, getTodayISO, minutesToCountdown } from "./utils/date";
import type { MatchRecord, StandingGroup } from "./types";

function getProgress(matchesCount: number, done: number) {
  const percent = matchesCount === 0 ? 0 : Math.round((done / matchesCount) * 100);
  return `${percent}%`;
}

function App() {
  const [activePage, setActivePage] = useState("首页总览");
  const [activeGroup, setActiveGroup] = useState("A组");
  const [activeMatch, setActiveMatch] = useState<MatchRecord>(matches[0]);
  const today = getTodayISO();

  const todaysMatches = matches.filter((match) => match.date === todaysDate);
  const liveMatch = todaysMatches.find((match) => match.status === "进行中");
  const upcomingMatch = todaysMatches
    .filter((match) => match.status === "未开始")
    .sort((a, b) => a.kickoff.localeCompare(b.kickoff))[0];
  const finishedMatches = todaysMatches.filter((match) => match.status === "已结束");
  const focusMatch = todaysMatches.find((match) => match.focal) ?? matches.find((match) => match.focal) ?? matches[0];
  const groupedStandings = standings.find((group) => group.group === activeGroup) ?? standings[0];
  const currentStanding = groupedStandings.rows.slice().sort((a, b) => a.rank - b.rank);
  const currentTeam = teams.find((team) => team.team === activeMatch.homeTeam) ?? teams[0];
  const nextCountdown = upcomingMatch ? minutesToCountdown(upcomingMatch.kickoff) : "暂无";
  const contentPreview = contentIdeas.slice(0, 3);

  const dashboardStats = useMemo(
    () => [
      { label: "今日比赛数量", value: String(todaysMatches.length), hint: "聚焦今日全部赛程", icon: <CalendarDays size={18} /> },
      { label: "正在进行", value: String(liveMatch ? 1 : 0), hint: liveMatch ? `${liveMatch.homeTeam} vs ${liveMatch.awayTeam}` : "暂无直播中比赛", icon: <PlayCircle size={18} /> },
      { label: "即将开始", value: String(todaysMatches.filter((m) => m.status === "未开始").length), hint: upcomingMatch ? `${upcomingMatch.kickoff} 开球` : "暂无待开赛", icon: <Clock3 size={18} /> },
      { label: "已结束", value: String(finishedMatches.length), hint: "可直接做赛后内容", icon: <Goal size={18} /> },
    ],
    [finishedMatches.length, liveMatch, upcomingMatch, todaysMatches.length]
  );

  return (
    <div className="app-shell">
      <div className="stadium-backdrop" />
      <header className="hero">
        <div className="hero-topline">
          <div className="brand-badge"><Shield size={16} /> 公开展示 · Mock 数据模式</div>
          <div className="live-pill"><CircleDot size={12} /> World Cup Match Dashboard</div>
        </div>
        <div className="hero-copy">
          <h1>世界杯观赛看板</h1>
          <p className="subtitle">World Cup Match Dashboard</p>
          <p className="tagline">看懂赛程，追踪焦点，记录每一场高光时刻。</p>
        </div>
        <div className="hero-meta">
          <div>今天：{formatChineseDate(today)}</div>
          <div>模式：Mock 数据，可替换真实 API</div>
          <div>定位：赛事观察 + 内容素材库 + 观赛笔记</div>
        </div>
      </header>

      <NavTabs active={activePage} onChange={setActivePage} />

      {activePage === "首页总览" && (
        <main className="page-grid">
          <section className="section span-8">
            <SectionTitle title="首页总览 Dashboard" subtitle="今天有哪些比赛？哪些最值得看？哪些适合做内容？" />
            <div className="stats-grid">
              {dashboardStats.map((stat) => (
                <StatCard key={stat.label} {...stat} />
              ))}
            </div>
            <div className="focus-panel">
              <div>
                <div className="panel-kicker">今日焦点战</div>
                <h3>{focusMatch.homeTeam} vs {focusMatch.awayTeam}</h3>
                <p>{focusMatch.note}</p>
              </div>
              <div className="focus-tags">
                <span className="tag">关注度 {focusMatch.attention}</span>
                <span className="tag">{focusMatch.status}</span>
                <span className="tag">直播 {focusMatch.channel}</span>
              </div>
            </div>
          </section>

          <aside className="section span-4">
            <SectionTitle title="今日观赛提醒" subtitle="适合在开赛前看一眼" />
            <div className="bullet-list">
              <div><AlertCircle size={16} /> 先看焦点战，再看积分变化。</div>
              <div><Flame size={16} /> 内容优先抓逆转、黑马、争议和明星球员。</div>
              <div><Sparkles size={16} /> 适合公开展示，不含博彩、不含预测。</div>
              <div><Users size={16} /> 普通球迷、创作者、体育爱好者都能用。</div>
            </div>
            <div className="mini-card">
              <div className="mini-label">下一场倒计时</div>
              <div className="mini-value">{nextCountdown}</div>
              <div className="mini-hint">{upcomingMatch ? upcomingMatch.homeTeam + " vs " + upcomingMatch.awayTeam : "暂无下一场"}</div>
            </div>
          </aside>

          <section className="section span-8">
            <SectionTitle title="今日比赛" subtitle="按时间排序的现场中心" />
            <div className="matches-grid">
              {todaysMatches.map((match) => (
                <MatchCard key={match.id} match={match} active={match.id === activeMatch.id} onClick={() => { setActivePage("比赛详情页"); setActiveMatch(match); }} />
              ))}
            </div>
          </section>

          <section className="section span-4">
            <SectionTitle title="今日内容素材建议" subtitle="让观赛直接转成内容" />
            {contentPreview.map((item) => (
              <div className="content-idea" key={item.id}>
                <div className="content-title">{item.title}</div>
                <div className="content-meta">{item.match}</div>
                <div className="content-open">{item.opening}</div>
              </div>
            ))}
          </section>
        </main>
      )}

      {activePage === "赛程看板" && (
        <main className="page-grid table-page">
          <section className="section span-12">
            <SectionTitle title="赛程看板" subtitle="比赛日期、时间、阶段、状态、关注度一眼看懂" />
            <div className="table-wrap">
              <table className="data-table schedule">
                <thead>
                  <tr>
                    <th>比赛日期</th>
                    <th>开球时间</th>
                    <th>比赛阶段</th>
                    <th>小组/轮次</th>
                    <th>主队</th>
                    <th>客队</th>
                    <th>比分</th>
                    <th>比赛状态</th>
                    <th>比赛场馆</th>
                    <th>直播平台/观看渠道</th>
                    <th>关注度</th>
                    <th>是否焦点战</th>
                    <th>备注</th>
                  </tr>
                </thead>
                <tbody>
                  {matches.map((match) => (
                    <tr key={match.id} onClick={() => { setActivePage("比赛详情页"); setActiveMatch(match); }}>
                      <td>{match.date}</td>
                      <td>{match.kickoff}</td>
                      <td>{match.stage}</td>
                      <td>{match.round}</td>
                      <td>{match.homeTeam}</td>
                      <td>{match.awayTeam}</td>
                      <td>{match.score}</td>
                      <td><span className={`status-pill status-${match.status}`}>{match.status}</span></td>
                      <td>{match.venue}</td>
                      <td>{match.channel}</td>
                      <td>{match.attention}</td>
                      <td>{match.focal ? "是" : "否"}</td>
                      <td>{match.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      )}

      {activePage === "今日比赛" && (
        <main className="page-grid">
          <section className="section span-8">
            <SectionTitle title="今日比赛" subtitle="当前时间、全部比赛、直播、比分和话题建议" />
            <div className="timeline-card">
              <div>当前时间</div>
              <strong>{new Date().toLocaleString("zh-CN")}</strong>
            </div>
            <div className="matches-grid">
              {todaysMatches.map((match) => (
                <MatchCard key={match.id} match={match} active={match.id === activeMatch.id} onClick={() => setActiveMatch(match)} />
              ))}
            </div>
          </section>
          <aside className="section span-4">
            <SectionTitle title="今日焦点推荐" subtitle="适合朋友圈 / 小红书 / 视频号 / 公众号" />
            <div className="bullet-list">
              <div><ChevronRight size={16} /> 标题：今天的世界杯节奏，已经开始加速。</div>
              <div><ChevronRight size={16} /> 小红书：围绕“现场感 + 逆转/焦点”写感受。</div>
              <div><ChevronRight size={16} /> 视频号：讲一个比赛瞬间和情绪转折。</div>
              <div><ChevronRight size={16} /> 公众号：延展成赛程观察和内容复盘。</div>
            </div>
          </aside>
        </main>
      )}

      {activePage === "球队信息" && (
        <main className="page-grid">
          <section className="section span-12">
            <SectionTitle title="球队信息" subtitle="国家/球队、小组、排名、核心球员、教练、状态和关注理由" />
            <div className="team-grid">
              {teams.map((team) => (
                <div key={team.id} className={`team-card ${team.team === currentTeam.team ? "active" : ""}`} onClick={() => setActiveMatch(matches.find((m) => m.homeTeam === team.team) ?? activeMatch)}>
                  <div className="team-card-head">
                    <strong>{team.team}</strong>
                    <span className="status-pill soft">{team.group}</span>
                  </div>
                  <div>世界排名 {team.rank}</div>
                  <div>核心球员：{team.keyPlayers.join(" / ")}</div>
                  <div>教练：{team.coach}</div>
                  <div>最近状态：{team.recentForm}</div>
                  <div>历史成绩：{team.history}</div>
                  <div>关注理由：{team.reason}</div>
                  <div>热门程度：{team.popularity}</div>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      {activePage === "小组积分榜" && (
        <main className="page-grid">
          <section className="section span-12">
            <SectionTitle title="小组积分榜" subtitle="支持切换小组，按正式赛事逻辑展示" />
            <div className="segmented">
              {standings.map((group) => (
                <button key={group.group} className={group.group === activeGroup ? "segment active" : "segment"} onClick={() => setActiveGroup(group.group)}>
                  {group.group}
                </button>
              ))}
            </div>
            <div className="table-wrap">
              <table className="data-table standings">
                <thead>
                  <tr>
                    <th>小组</th>
                    <th>球队</th>
                    <th>场次</th>
                    <th>胜</th>
                    <th>平</th>
                    <th>负</th>
                    <th>进球</th>
                    <th>失球</th>
                    <th>净胜球</th>
                    <th>积分</th>
                    <th>排名</th>
                  </tr>
                </thead>
                <tbody>
                  {currentStanding.map((row) => (
                    <tr key={row.team}>
                      <td>{groupedStandings.group}</td>
                      <td>{row.team}</td>
                      <td>{row.played}</td>
                      <td>{row.won}</td>
                      <td>{row.drawn}</td>
                      <td>{row.lost}</td>
                      <td>{row.goalsFor}</td>
                      <td>{row.goalsAgainst}</td>
                      <td>{row.goalDiff}</td>
                      <td>{row.points}</td>
                      <td>{row.rank}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </main>
      )}

      {activePage === "淘汰赛对阵图" && (
        <main className="page-grid bracket-page">
          <section className="section span-12">
            <SectionTitle title="淘汰赛对阵图" subtitle="16强、8强、半决赛、决赛，保留大赛感" />
            <div className="bracket-grid">
              <BracketColumn title="16强" matches={bracketRound16} />
              <BracketColumn title="8强" matches={bracketQuarter} />
              <BracketColumn title="半决赛" matches={bracketSemi} />
              <BracketColumn title="决赛 / 冠军" matches={bracketFinal} />
            </div>
          </section>
        </main>
      )}

      {activePage === "比赛详情页" && (
        <main className="page-grid">
          <section className="section span-8">
            <SectionTitle title="比赛详情页" subtitle="点击任一比赛即可查看" />
            <div className="detail-hero">
              <div className="detail-teams">{activeMatch.homeTeam} <span>vs</span> {activeMatch.awayTeam}</div>
              <div className="detail-meta">{activeMatch.date} · {activeMatch.kickoff} · {activeMatch.venue}</div>
              <div className="detail-score">{activeMatch.score}</div>
              <div className="detail-chip-row">
                <span className="tag">{activeMatch.status}</span>
                <span className="tag">关注度 {activeMatch.attention}</span>
                <span className="tag">{activeMatch.channel}</span>
              </div>
            </div>
            <div className="dual-grid">
              <div className="mini-panel">
                <div className="panel-kicker">关键事件</div>
                {(activeMatch.events ?? []).length ? activeMatch.events?.map((event) => <div key={event.minute}>{event.minute} {event.label}</div>) : <div>暂无</div>}
              </div>
              <div className="mini-panel">
                <div className="panel-kicker">进球与牌</div>
                <div>{(activeMatch.goals ?? []).length ? activeMatch.goals?.map((goal) => <div key={goal.minute}>{goal.minute} {goal.team} {goal.player}</div>) : "暂无进球记录"}</div>
                <div className="divider" />
                <div>{(activeMatch.cards ?? []).length ? activeMatch.cards?.map((card) => <div key={card.minute}>{card.minute} {card.team} {card.player} {card.type}</div>) : "暂无牌记录"}</div>
              </div>
            </div>
            <div className="mini-panel">
              <div className="panel-kicker">赛前看点 / 赛后摘要 / 内容创作角度</div>
              <div className="text-columns">
                <div>
                  <strong>赛前看点</strong>
                  <p>{activeMatch.preMatch?.join(" · ") ?? "暂无"}</p>
                </div>
                <div>
                  <strong>赛后摘要</strong>
                  <p>{activeMatch.postSummary ?? "暂无"}</p>
                </div>
                <div>
                  <strong>内容创作角度</strong>
                  <p>{activeMatch.contentAngles?.join(" · ") ?? "暂无"}</p>
                </div>
              </div>
            </div>
          </section>
          <aside className="section span-4">
            <SectionTitle title="双方近期状态" subtitle="赛事观察，不做输赢预测" />
            <div className="mini-panel">
              <strong>{activeMatch.homeTeam}</strong>
              <p>{activeMatch.homeRecent ?? "暂无"}</p>
            </div>
            <div className="mini-panel">
              <strong>{activeMatch.awayTeam}</strong>
              <p>{activeMatch.awayRecent ?? "暂无"}</p>
            </div>
          </aside>
        </main>
      )}

      {activePage === "内容素材库" && (
        <main className="page-grid">
          <section className="section span-12">
            <SectionTitle title="内容素材库" subtitle="比赛/球队、热点标题、类型、平台和推荐开头" />
            <ContentTable rows={contentIdeas} />
          </section>
        </main>
      )}

      {activePage === "我的观赛笔记" && (
        <main className="page-grid">
          <section className="section span-8">
            <SectionTitle title="我的观赛笔记" subtitle="把比赛变成复盘与内容的原材料" />
            <div className="note-list">
              {notes.map((note) => (
                <div key={note.id} className="note-card">
                  <div className="note-head">{note.date} · {note.match}</div>
                  <div>我的观察：{note.observation}</div>
                  <div>高光时刻：{note.highlight}</div>
                  <div>值得复盘的点：{note.reviewPoint}</div>
                  <div>可转成内容的点：{note.contentPoint}</div>
                  <div>明天关注什么：{note.tomorrowFocus}</div>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      {activePage === "学习中心" && (
        <main className="page-grid">
          <section className="section span-12">
            <SectionTitle title="学习中心" subtitle="面向普通人，讲清世界杯基础概念与内容方法" />
            <div className="learning-grid">
              {learningTopics.map((topic) => (
                <div key={topic.title} className="learning-card">
                  <strong>{topic.title}</strong>
                  <p>{topic.summary}</p>
                </div>
              ))}
            </div>
          </section>
        </main>
      )}

      <footer className="footer">
        <div>不涉及博彩 · 不预测输赢 · 不连接博彩平台 · 不保存私人数据</div>
        <div>Mock 数据源字段已预留 source，后续可平滑接 API。</div>
      </footer>
    </div>
  );
}

export default App;
