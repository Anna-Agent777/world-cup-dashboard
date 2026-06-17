import { ContentIdea } from "../types";

export default function ContentTable({ rows }: { rows: ContentIdea[] }) {
  return (
    <div className="table-wrap">
      <table className="data-table">
        <thead>
          <tr>
            <th>比赛/球队</th>
            <th>热点标题</th>
            <th>热点类型</th>
            <th>适合平台</th>
            <th>内容角度</th>
            <th>推荐开头</th>
            <th>适合配图</th>
            <th>发布状态</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              <td>{row.match}</td>
              <td>{row.title}</td>
              <td>{row.type}</td>
              <td>{row.platforms.join(" / ")}</td>
              <td>{row.angle}</td>
              <td>{row.opening}</td>
              <td>{row.image}</td>
              <td><span className="status-pill soft">{row.status}</span></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
