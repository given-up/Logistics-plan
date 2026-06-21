/**
 * ch04-equipment.js — 核心设备章节脚本
 */
(function () {
  function initEquipment() {
    initTabs('#ch-equipment .sub-tabs');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEquipment);
  } else {
    initEquipment();
  }
})();
