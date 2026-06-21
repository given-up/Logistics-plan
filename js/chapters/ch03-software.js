/**
 * ch03-software.js — 软件系统章节脚本
 */
(function () {
  function initSoftware() {
    // 初始化 WMS/WCS/数字孪生/服务器 子标签
    initTabs('#ch-software .sub-tabs');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSoftware);
  } else {
    initSoftware();
  }
})();
