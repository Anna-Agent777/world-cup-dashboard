import { BracketMatch } from "../types";

export default function BracketColumn({
  title,
  matches,
}: {
  title: string;
  matches: BracketMatch[];
}) {
  return (
    <div className="bracket-column">
      <div className="bracket-title">{title}</div>
      {matches.map((match) => (
        <div key={match.id} className="bracket-card">
          <div className="bracket-date">{match.date}</div>
          <div className="bracket-team">{match.home.team}</div>
          <div className="bracket-team">{match.away.team}</div>
          <div className="bracket-foot">{match.winner ? `当前胜者：${match.winner}` : "待定"}</div>
        </div>
      ))}
    </div>
  );
}
