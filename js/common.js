/**
 * common.js — 核心复用函数库
 * 所有章节共用的功能集中在这里
 */

/* ================================================================
   DOM 加载后自动初始化
   ================================================================ */
document.addEventListener('DOMContentLoaded', function () {
  buildNav();
  initNav();
  initBackToTop();
  initLightbox();
  initSmoothScroll();
  initDropdown();
  loadChapterScripts();
});

/* ================================================================
   根据 CONFIG.chapters 自动生成导航标签
   ================================================================ */
function buildNav() {
  var nav = document.getElementById('mainNav');
  if (!nav) return;
  nav.innerHTML = '';
  CONFIG.chapters.forEach(function (ch) {
    var tab = document.createElement('button');
    tab.className = 'nav-tab';
    tab.dataset.target = ch.id;
    tab.innerHTML = '<span class="nav-tab-icon">' + ch.icon + '</span><span class="nav-tab-label">' + ch.label + '</span>';
    nav.appendChild(tab);
  });
}

/* ================================================================
   导航切换
   ================================================================ */
function initNav() {
  var tabs = document.querySelectorAll('.nav-tab');
  var sections = document.querySelectorAll('.chapter');

  // 从 URL hash 读取初始章节
  var hash = window.location.hash.replace('#', '');
  var validIds = CONFIG.chapters.map(function (c) { return c.id; });
  var activeId = (validIds.indexOf(hash) !== -1) ? hash : CONFIG.chapters[0].id;

  function switchTo(id) {
    sections.forEach(function (s) {
      s.classList.toggle('active', s.id === id);
    });
    tabs.forEach(function (t) {
      t.classList.toggle('active', t.dataset.target === id);
    });
    window.location.hash = id;
    document.querySelector('.main').scrollTop = 0;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      switchTo(this.dataset.target);
    });
  });

  // 初始激活
  if (activeId) switchTo(activeId);
}

/* ================================================================
   返回顶部
   ================================================================ */
function initBackToTop() {
  var btn = document.getElementById('backToTop');
  if (!btn) return;

  window.addEventListener('scroll', throttle(function () {
    btn.classList.toggle('visible', window.scrollY > 400);
  }, 200));

  btn.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

/* ================================================================
   图片灯箱（点击放大）
   ================================================================ */
function initLightbox() {
  var lightbox = document.createElement('div');
  lightbox.className = 'lightbox';
  lightbox.innerHTML = '<span class="lightbox-close">&times;</span><img src="" alt="">';
  document.body.appendChild(lightbox);

  var img = lightbox.querySelector('img');
  var close = lightbox.querySelector('.lightbox-close');

  close.addEventListener('click', function () {
    lightbox.classList.remove('active');
  });
  lightbox.addEventListener('click', function (e) {
    if (e.target !== img) lightbox.classList.remove('active');
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') lightbox.classList.remove('active');
  });

  // 绑定到所有带 data-lightbox 属性的图片
  document.addEventListener('click', function (e) {
    if (e.target.tagName === 'IMG' && e.target.dataset.lightbox !== undefined) {
      img.src = e.target.src;
      img.alt = e.target.alt;
      lightbox.classList.add('active');
    }
  });
}

/* ================================================================
   平滑滚动
   ================================================================ */
function initSmoothScroll() {
  document.addEventListener('click', function (e) {
    var link = e.target.closest('[data-scroll-to]');
    if (!link) return;
    e.preventDefault();
    var target = document.querySelector(link.dataset.scrollTo);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
}

/* ================================================================
   加载章节脚本
   ================================================================ */
function loadChapterScripts() {
  CONFIG.chapters.forEach(function (ch) {
    if (ch.js) {
      var script = document.createElement('script');
      script.src = ch.js;
      script.async = true;
      document.body.appendChild(script);
    }
  });
}

/* ================================================================
   创建卡片 DOM（复用于设备卡片、资质卡片等）
   ================================================================ */
function createCard(data) {
  // data: { image, title, subtitle, tags: [], description }
  var card = document.createElement('div');
  card.className = 'card';

  var html = '';
  if (data.image) {
    html += '<div class="card-image"><img src="' + data.image + '" alt="' + data.title + '" data-lightbox></div>';
  }
  html += '<div class="card-body">';
  html += '<h3 class="card-title">' + data.title + '</h3>';
  if (data.subtitle) {
    html += '<p class="card-subtitle">' + data.subtitle + '</p>';
  }
  if (data.tags && data.tags.length) {
    html += '<div class="card-tags">';
    data.tags.forEach(function (t) {
      html += '<span class="tag">' + t + '</span>';
    });
    html += '</div>';
  }
  if (data.description) {
    html += '<p class="card-desc">' + data.description + '</p>';
  }
  html += '</div>';
  card.innerHTML = html;
  return card;
}

/* ================================================================
   创建参数表格
   ================================================================ */
function createParamTable(data) {
  // data: { title, rows: [{param, value}] }
  var container = document.createElement('div');
  container.className = 'param-table-wrap';

  var html = '<h4 class="param-table-title">' + data.title + '</h4>';
  html += '<table class="param-table"><tbody>';
  data.rows.forEach(function (row) {
    html += '<tr><td class="param-label">' + row.param + '</td><td>' + row.value + '</td></tr>';
  });
  html += '</tbody></table>';
  container.innerHTML = html;
  return container;
}

/* ================================================================
   数字滚动动画
   ================================================================ */
function initCounter(el, target, duration) {
  if (!el) return;
  duration = duration || 2000;
  var range = target;
  var startTime = null;

  function animate(now) {
    if (!startTime) startTime = now;
    var progress = Math.min((now - startTime) / duration, 1);
    // easeOutExpo
    var eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
    el.textContent = Math.floor(eased * range);
    if (progress < 1) {
      requestAnimationFrame(animate);
    } else {
      el.textContent = target;
    }
  }
  requestAnimationFrame(animate);
}

/* ================================================================
   标签切换（章节内的子标签，如软件系统的 WMS/WCS/孪生）
   ================================================================ */
function initTabs(containerSelector) {
  var container = document.querySelector(containerSelector);
  if (!container) return;

  var tabBtns = container.querySelectorAll('.tab-btn');
  // .tab-panel 是 .sub-tabs 的兄弟元素，不在容器内部，从父级查找
  var parent = container.parentNode;
  var tabPanels = parent.querySelectorAll(':scope > .tab-panel');
  // Fallback for browsers without :scope support
  if (tabPanels.length === 0) {
    tabPanels = parent.querySelectorAll('.tab-panel');
    // Filter to only direct children
    tabPanels = Array.prototype.filter.call(tabPanels, function (p) {
      return p.parentNode === parent;
    });
  }

  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var target = this.dataset.tab;
      tabBtns.forEach(function (b) { b.classList.remove('active'); });
      this.classList.add('active');
      tabPanels.forEach(function (p) {
        p.classList.toggle('active', p.dataset.tab === target);
      });
    });
  });
}

/* ================================================================
   下拉菜单（其他方案）
   ================================================================ */
function initDropdown() {
  var dropdown = document.querySelector('.header-dropdown');
  if (!dropdown) return;
  var btn = dropdown.querySelector('.header-dropdown-btn');
  if (!btn) return;

  btn.addEventListener('click', function (e) {
    e.preventDefault();
    e.stopPropagation();
    dropdown.classList.toggle('open');
  });

  // 点击页面其他区域关闭下拉
  document.addEventListener('click', function (e) {
    if (!dropdown.contains(e.target)) {
      dropdown.classList.remove('open');
    }
  });

  // ESC 关闭
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      dropdown.classList.remove('open');
    }
  });
}

/* ================================================================
   工具函数
   ================================================================ */
function debounce(fn, ms) {
  var timer;
  return function () {
    var ctx = this, args = arguments;
    clearTimeout(timer);
    timer = setTimeout(function () { fn.apply(ctx, args); }, ms);
  };
}

function throttle(fn, ms) {
  var last = 0;
  return function () {
    var now = Date.now();
    if (now - last >= ms) {
      last = now;
      fn.apply(this, arguments);
    }
  };
}
