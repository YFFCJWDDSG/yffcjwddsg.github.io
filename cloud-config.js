/* 云服务配置 —— 公开仓库脱敏副本：真实值不入库，由本地私有配置在发布前回填。
   留空时 aiInit() 不会创建云端客户端，内置 AI 走「未就绪」兜底，其余功能一切正常。 */
window.NOVEL_CLOUD_CONFIG = {
  endpoint: "",
  oauthRelayBaseUrl: "https://www.workbuddy.cn/v2/as/genie-baas/oauth",
  publishableKey: "",
  /* 发布时的完整链接参数：网关要求每个请求带有效 __wb_rsc cookie 或此 sharecode */
  shareCode: ""
};

/* 把分享码补进地址栏：复制、刷新、收藏后都不会退化成裸域名的「链接不完整」 */
(function () {
  var cfg = window.NOVEL_CLOUD_CONFIG;
  try {
    var p = new URLSearchParams(location.search);
    if (!p.get('sharecode') && cfg.shareCode) {
      p.set('sharecode', cfg.shareCode);
      history.replaceState(null, '', location.pathname + '?' + p.toString() + location.hash);
    }
    window.NOVEL_SHARE_CODE = p.get('sharecode') || cfg.shareCode;
  } catch (e) {
    window.NOVEL_SHARE_CODE = cfg.shareCode;
  }
})();
