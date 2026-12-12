# HR 行业观察

公开博客：每周 HR 行业动态（周报）与每个工作日的行业日报，公开信源精选、AI 辅助编制、脱敏后发布。

- **站点**：<https://jiaqiuqiu0705.github.io/hr-weekly/>
- **订阅**：<https://jiaqiuqiu0705.github.io/hr-weekly/rss.xml>

## 结构

| 路径 | 内容 |
| --- | --- |
| `index.html` | 博客首页（文章列表） |
| `weekly/YYYY-Wnn.html` | 周报各期（每周六出刊） |
| `daily/YYYY-MM-DD.html` | 日报各期（每个工作日出刊） |
| `assets/count.js` | 点击计数脚本（PV + 外链事件） |
| `rss.xml` | RSS 订阅源 |

## 点击统计

- 端点：百度统计（老牌核心产品，面板 + 开放 API 现成，国内可达）；
- 模型：PV 由百度统计基础代码按页面 URL 自动采集；文内"原文"外链点击经 `assets/count.js` 转 `_trackEvent` 事件（category=`article_outbound`，label=`文章标识@外链目标`）；
- 读取：每期出刊前经百度统计开放 API 拉过去 7 天数据做周度复盘；匿名的内容反馈统计，不收集个人身份信息，不进入公开内容。
