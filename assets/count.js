/* HR 行业观察 · 点击统计（百度统计版）
   PV：由百度统计基础代码自动采集——每个文章页 URL 独立计 PV，无需自建计数模型。
   本脚本职责：① 注入百度统计基础代码（配置站点 ID 后生效，未配置时静默跳过）；
             ② 文内"原文"外链点击转 _trackEvent 事件上报（先记后跳，捕获阶段）。
   隐私：百度统计仅采集匿名浏览行为，不涉及个人身份信息；统计复盘不进入公开内容。 */
(function () {
  var SITE_ID = ""; // TODO: 百度统计站点 ID（hm.baidu.com/hm.js? 后面那串，后台添加网站后获得）
  // 文章标识须在脚本加载时捕获（点击发生时 currentScript 已为 null）
  var ARTICLE = (document.currentScript && document.currentScript.getAttribute("data-article")) || location.pathname;

  // 1) 注入百度统计基础代码（未配置则整段静默跳过，页面零影响）
  if (SITE_ID) {
    window._hmt = window._hmt || [];
    var hm = document.createElement("script");
    hm.async = true;
    hm.src = "https://hm.baidu.com/hm.js?" + SITE_ID;
    var s = document.getElementsByTagName("script")[0];
    s.parentNode.insertBefore(hm, s);
  }

  // 2) 外链点击事件：文内"原文"出处链接，先记事件再放行跳转
  document.addEventListener("click", function (ev) {
    var t = ev.target;
    var a = t && t.closest ? t.closest(".src a") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (!/^https?:/i.test(href) || a.host === location.host) return;
    if (!window._hmt) return;
    // category=article_outbound, action=click, label=文章标识@外链目标
    window._hmt.push(["_trackEvent", "article_outbound", "click", ARTICLE + "@" + href, 1]);
  }, true);
})();
