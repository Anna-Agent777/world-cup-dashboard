const pages = [
  "首页总览",
  "赛程看板",
  "今日比赛",
  "球队信息",
  "小组积分榜",
  "淘汰赛对阵图",
  "比赛详情页",
  "内容素材库",
  "我的观赛笔记",
  "学习中心",
];

export default function NavTabs({
  active,
  onChange,
}: {
  active: string;
  onChange: (value: string) => void;
}) {
  return (
    <div className="nav-tabs">
      {pages.map((page) => (
        <button
          key={page}
          className={page === active ? "tab active" : "tab"}
          onClick={() => onChange(page)}
        >
          {page}
        </button>
      ))}
    </div>
  );
}
