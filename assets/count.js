/* HR 行业观察 · 文章计数（骨架版）
   模型：追加式日志（Log 行），每次 PV / 外链点击各记一行，聚合在统计读取端完成。
   端点：LeanCloud 国内版 REST（配置 appId/server 后生效；未配置时整段静默跳过，页面零影响）。
   隐私：不收集任何个人身份信息，仅记录文章标识、事件类型与外链目标。 */
(function () {
  var CFG = {
    appId:  "",   // TODO: LeanCloud App ID（统计端点配置后填入）
    appKey: "",   // TODO: LeanCloud REST API Key（前端可见，数据安全依赖 Class 权限设计）
    server: "",   // TODO: LeanCloud REST API Base，如 https://xxxx.lc-cn-n1-shared.com
    klass:  "ClickLog"
  };

  var script = document.currentScript;
  var article = (script && script.getAttribute("data-article")) || location.pathname;

  function send(payload) {
    if (!CFG.appId || !CFG.server) return; // 未配置端点：静默跳过
    try {
      fetch(CFG.server.replace(/\/+$/, "") + "/1.1/classes/" + CFG.klass, {
        method: "POST",
        keepalive: true,
        headers: {
          "Content-Type": "application/json",
          "X-AVOSCloud-Application-Id": CFG.appId,
          "X-AVOSCloud-Application-Key": CFG.appKey
        },
        body: JSON.stringify(payload)
      }).catch(function () {});
    } catch (e) { /* 统计失败不影响阅读 */ }
  }

  // 1) 文章 PV：页面打开记一行
  send({ article: article, kind: "pv", ts: new Date().toISOString() });

  // 2) 外链点击事件：文内"原文"出处链接，先记一行再放行跳转（捕获阶段 + keepalive）
  document.addEventListener("click", function (ev) {
    var t = ev.target;
    var a = t && t.closest ? t.closest(".src a") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    if (!/^https?:/i.test(href) || a.host === location.host) return;
    send({ article: article, kind: "outbound", target: href, ts: new Date().toISOString() });
  }, true);
})();
