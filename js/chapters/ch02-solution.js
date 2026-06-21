/**
 * ch02-solution.js — 方案展示章节脚本
 */
(function () {
  function initSolution() {
    // 初始化工艺流程子标签
    initTabs('#ch-solution .sub-tabs');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initSolution);
  } else {
    initSolution();
  }
})();
