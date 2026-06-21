/**
 * ch05-service.js — 实施服务章节脚本
 */
(function () {
  function initService() {
    initTabs('#ch-service .sub-tabs');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initService);
  } else {
    initService();
  }
})();
