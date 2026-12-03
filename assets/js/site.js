(function () {
  'use strict';
  var root = document.documentElement;
  var buttons = document.querySelectorAll('.lang-switch button');
  var themeBtn = document.querySelector('.theme-toggle');
  var title = document.querySelector('title');
  var desc = document.querySelector('meta[name="description"]');

  /* 明暗主题：默认浅色；月亮按钮点击切到深色并变太阳，再点回月亮。
     状态存 localStorage，跨页保持。aria-pressed 表示「深色是否已开启」。 */
  function applyTheme(dark) {
    root.dataset.theme = dark ? 'dark' : 'light';
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', dark ? 'true' : 'false');
      var label = dark
        ? (root.dataset.lang === 'en' ? 'Switch to light mode' : '切换到浅色模式')
        : (root.dataset.lang === 'en' ? 'Switch to dark mode' : '切换到深色模式');
      themeBtn.setAttribute('aria-label', label);
    }
  }
  function readTheme() {
    try { return localStorage.getItem('theme') === 'dark'; }
    catch (e) { return false; }
  }
  function writeTheme(dark) {
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
  }
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var dark = root.dataset.theme !== 'dark';
      applyTheme(dark);
      writeTheme(dark);
    });
  }

  function apply(lang) {
    root.dataset.lang = lang;
    root.lang = lang === 'en' ? 'en' : 'zh-CN';
    Array.prototype.forEach.call(buttons, function (b) {
      var on = b.getAttribute('data-lang') === lang;
      b.classList.toggle('on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    if (title && title.dataset[lang]) title.textContent = title.dataset[lang];
    if (desc && desc.dataset[lang]) desc.setAttribute('content', desc.dataset[lang]);
    // 详情页返回按钮的可见文字（返回 / Back）由 bi() 切换，
    // 但读屏器用的是 aria-label，必须跟着语言走：
    // data-label-zh / data-label-en 两版轮流写回。
    Array.prototype.forEach.call(document.querySelectorAll('[data-label-zh]'), function (e) {
      var v = e.getAttribute(lang === 'en' ? 'data-label-en' : 'data-label-zh');
      if (v) e.setAttribute('aria-label', v);
    });
    // 主题按钮的可访问名同时受语言与当前明暗状态影响，语言切换后重算一次。
    if (themeBtn) applyTheme(root.dataset.theme === 'dark');
  }

  function read() {
    try { return localStorage.getItem('lang') === 'en' ? 'en' : 'zh'; }
    catch (e) { return 'zh'; }
  }

  function write(lang) {
    try { localStorage.setItem('lang', lang); } catch (e) { /* storage unavailable */ }
  }

  Array.prototype.forEach.call(buttons, function (b) {
    b.addEventListener('click', function () {
      var lang = b.getAttribute('data-lang') === 'en' ? 'en' : 'zh';
      apply(lang);
      write(lang);
    });
  });

  applyTheme(readTheme());
  apply(read());
})();
