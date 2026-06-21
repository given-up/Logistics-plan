/**
 * ch06-qualification.js — 公司资质章节脚本
 */
(function () {
  function initQualification() {
    initTabs('#ch-qualification .sub-tabs');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initQualification);
  } else {
    initQualification();
  }
})();
