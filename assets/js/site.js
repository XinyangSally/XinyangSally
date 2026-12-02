(function () {
  'use strict';
  var root = document.documentElement;
  var buttons = document.querySelectorAll('.lang-switch button');
  var title = document.querySelector('title');
  var desc = document.querySelector('meta[name="description"]');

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

  apply(read());
})();
