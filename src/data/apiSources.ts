export const apiSourcePlan = [
  {
    name: "API-Football",
    url: "https://www.api-football.com/",
    keyRequired: true,
    useCase: "赛程、比分、球队、积分榜",
    note: "商业 API，需确认套餐、世界杯覆盖范围与展示授权。",
  },
  {
    name: "SportMonks Football API",
    url: "https://www.sportmonks.com/football-api/",
    keyRequired: true,
    useCase: "赛程、球队、积分、球员资料",
    note: "适合后续做结构化数据接入。",
  },
  {
    name: "SportsData.io Soccer API",
    url: "https://sportsdata.io/",
    keyRequired: true,
    useCase: "比分、赛程、球队和赛事数据",
    note: "需确认世界杯数据权限与公开展示条款。",
  },
  {
    name: "FIFA 官方来源",
    url: "https://www.fifa.com/",
    keyRequired: false,
    useCase: "官方赛程与赛事说明参考",
    note: "仅作为官方信息核验来源，不做未授权抓取。",
  },
  {
    name: "ESPN Soccer",
    url: "https://www.espn.com/soccer/",
    keyRequired: false,
    useCase: "公开资讯与赛程参考",
    note: "遵守网站条款，不做违规爬取。",
  },
];
