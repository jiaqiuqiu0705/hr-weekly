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

- 端点：LeanCloud 国内版免费开发版（REST 直连，前端可见 Key，安全依赖 Class 权限设计）；
- 模型：追加式日志（`ClickLog`），每次 PV / 外链点击各记一行，聚合在统计读取端完成；
- 用途：匿名的内容反馈统计，不收集个人身份信息；统计复盘不进入公开内容。
