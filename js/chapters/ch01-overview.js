/**
 * ch01-overview.js — 项目概览章节脚本
 * 处理 Hero 区数字滚动动画
 */
(function () {
  function initOverview() {
    var counters = document.querySelectorAll('#ch-overview [data-counter]');
    var animated = false;

    function checkAndAnimate() {
      var section = document.getElementById('ch-overview');
      if (section && section.classList.contains('active') && !animated) {
        animated = true;
        counters.forEach(function (el) {
          var target = parseInt(el.dataset.counter, 10);
          initCounter(el, target, 2000);
        });
      }
      if (section && !section.classList.contains('active')) {
        animated = false;
        counters.forEach(function (el) { el.textContent = '0'; });
      }
    }

    var section = document.getElementById('ch-overview');
    if (section) {
      var observer = new MutationObserver(checkAndAnimate);
      observer.observe(section, { attributes: true, attributeFilter: ['class'] });
    }
    checkAndAnimate();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initOverview);
  } else {
    initOverview();
  }
})();
