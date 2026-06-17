import { Clock3, MapPin, PlayCircle, ShieldAlert, Trophy } from "lucide-react";
import { MatchRecord } from "../types";

export default function MatchCard({
  match,
  active,
  onClick,
}: {
  match: MatchRecord;
  active?: boolean;
  onClick?: () => void;
}) {
  return (
    <button className={`match-card ${active ? "active" : ""}`} onClick={onClick}>
      <div className="match-card-head">
        <div className="match-stage">{match.stage} · {match.round}</div>
        <div className={`status-pill status-${match.status}`}>{match.status}</div>
      </div>
      <div className="match-row teams">
        <div>
          <div className="team-name">{match.homeTeam}</div>
          <div className="team-meta">{match.group ?? match.round}</div>
        </div>
        <div className="score-box">{match.score}</div>
        <div className="team-right">
          <div className="team-name">{match.awayTeam}</div>
          <div className="team-meta">{match.venue}</div>
        </div>
      </div>
      <div className="match-row info">
        <span><Clock3 size={14} /> {match.kickoff}</span>
        <span><MapPin size={14} /> {match.channel}</span>
        <span><Trophy size={14} /> {match.attention}</span>
        {match.focal ? <span><PlayCircle size={14} /> 焦点战</span> : <span><ShieldAlert size={14} /> 常规关注</span>}
      </div>
      <div className="match-note">{match.note}</div>
    </button>
  );
}
