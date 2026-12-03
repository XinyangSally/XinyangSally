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

  /* =====================================================================
     首页动态版（规范 §5 / §6 / §8.5）：只在首页专属 DOM 存在时执行。
     其余 12 页没有 .px-loader / .px-bot / #site-name.type-wrap，
     守卫命中即 return，零 DOM 操作、零定时器、零监听器。
     不改动上面的 apply() / applyTheme() 逻辑，只在按钮上追加首页专属监听器。
     ===================================================================== */
  (function homeDynamic() {
    var loader = document.querySelector('.px-loader');
    var botWrap = document.querySelector('.px-bot-wrap');
    var bot = botWrap ? botWrap.querySelector('.px-bot') : null;
    var nameEl = document.querySelector('#site-name.type-wrap');
    if (!loader && !botWrap && !nameEl) return;

    var reduceMQ = window.matchMedia
      ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    function reduced() { return !!(reduceMQ && reduceMQ.matches); }
    function langNow() { return root.dataset.lang === 'en' ? 'en' : 'zh'; }
    function fullName(lang) {
      return nameEl
        ? (nameEl.getAttribute(lang === 'en' ? 'data-full-en' : 'data-full-zh') || '')
        : '';
    }

    var sizer = nameEl ? nameEl.querySelector('.type-sizer') : null;
    var target = nameEl ? nameEl.querySelector('.type-target') : null;
    var sr = nameEl ? nameEl.querySelector('.sr-only') : null;
    var cursor = null;
    var typing = false;
    var typeTimer = null;
    var introDone = false;
    var fill = loader ? loader.querySelector('.px-loader-fill') : null;
    var pct = loader ? loader.querySelector('.px-loader-pct') : null;

    function removeCursor() {
      if (cursor && cursor.parentNode) cursor.parentNode.removeChild(cursor);
      cursor = null;
    }
    function addCursor() {
      if (!target || cursor) return;
      cursor = document.createElement('span');
      cursor.className = 'px-cursor';
      cursor.setAttribute('aria-hidden', 'true');
      target.appendChild(cursor);
    }
    function stopTyping() {
      typing = false;
      if (typeTimer) { clearTimeout(typeTimer); typeTimer = null; }
    }
    function setFullName(lang) {
      var full = fullName(lang);
      if (sizer) sizer.textContent = full;
      if (sr) sr.textContent = full;
      if (target) target.textContent = full;
      removeCursor();
    }

    /* 打字机：只打姓名，90ms/字（用户拍板覆盖规范 §6.1 的 role 行）。
       sizer 常驻完整文本、visibility:hidden，盒子尺寸恒定 → y 零位移。 */
    function typeName(lang) {
      var full = fullName(lang);
      if (!target || !full || reduced()) { setFullName(lang); return; }
      if (sizer) sizer.textContent = full;
      if (sr) sr.textContent = full;
      target.textContent = '';
      addCursor();
      typing = true;
      var i = 0;
      function step() {
        if (!typing) return;
        i += 1;
        target.textContent = full.slice(0, i);
        addCursor();
        if (i < full.length) {
          typeTimer = setTimeout(step, 90);
        } else {
          typing = false;
          typeTimer = setTimeout(removeCursor, 600);
        }
      }
      typeTimer = setTimeout(step, 90);
    }

    /* LOADING：1500ms ease-out quad + 100ms 停顿 + 200ms 淡出 = 1800ms。 */
    function startIntro() {
      if (!loader) return;
      /* 锚定脚本启动时刻而非首帧时间戳：headless / 后台标签页首帧可能被延迟，
         用 performance.now() 保证 1500+100+200=1800ms 恒定，不随帧调度漂移。 */
      var began = performance.now();
      function frame() {
        var t = Math.min((performance.now() - began) / 1500, 1);
        var p = 1 - Math.pow(1 - t, 2);
        var n = Math.round(p * 100);
        if (fill) fill.style.width = n + '%';
        if (pct) pct.textContent = n + '%';
        if (t < 1) {
          requestAnimationFrame(frame);
        } else {
          setTimeout(fadeOut, 100);
        }
      }
      function fadeOut() {
        loader.style.transition = 'opacity 200ms ease';
        loader.style.opacity = '0';
        setTimeout(removeLoader, 200);
      }
      function removeLoader() {
        loader.style.display = 'none';
        if (loader.parentNode) loader.parentNode.removeChild(loader);
        try { sessionStorage.setItem('homeIntroDone', '1'); } catch (e) {}
        introDone = true;
        typeName(langNow());
      }
      requestAnimationFrame(frame);
    }

    /* 语言切换协同（规范 §6.4）：打字中切语言 → 立即中止并一次性写全文；
       打字已结束 → apply() 已切好其它文案，这里只同步姓名的三层文本。 */
    function onLang(lang) {
      if (!nameEl) return;
      if (typing) { stopTyping(); setFullName(lang); return; }
      if (sizer) sizer.textContent = fullName(lang);
      if (sr) sr.textContent = fullName(lang);
      if (introDone || !loader) { if (target) target.textContent = fullName(lang); }
    }
    Array.prototype.forEach.call(buttons, function (b) {
      b.addEventListener('click', function () {
        onLang(b.getAttribute('data-lang') === 'en' ? 'en' : 'zh');
      });
    });

    /* 常驻机器人：静止浮动 / 自动眨眼 / hover / 滚动倾斜 / 点击气泡。
       Enter / Space 由 <button> 原生语义转成 click，不重复绑定 keydown。 */
    if (bot && botWrap) {
      var bubble = botWrap.querySelector('.px-bubble');
      var bubbleTpl = bubble ? bubble.innerHTML : '';
      var bubbleTimer = null;
      var scrollTimer = null;
      var lastY = window.pageYOffset || 0;

      function blink() {
        if (reduced()) return;
        bot.classList.add('is-blink');
        setTimeout(function () { bot.classList.remove('is-blink'); }, 120);
      }
      setInterval(function () { blink(); }, 4500);
      bot.addEventListener('mouseenter', blink);

      window.addEventListener('scroll', function () {
        if (reduced()) return;
        var y = window.pageYOffset || 0;
        var dir = y > lastY ? 'down' : (y < lastY ? 'up' : '');
        lastY = y;
        if (!dir) return;
        bot.classList.remove('is-scrolling', 'is-scrolling-up');
        bot.classList.add(dir === 'down' ? 'is-scrolling' : 'is-scrolling-up');
        if (scrollTimer) clearTimeout(scrollTimer);
        scrollTimer = setTimeout(function () {
          bot.classList.remove('is-scrolling', 'is-scrolling-up');
        }, 160);
      }, { passive: true });

      function showBubble() {
        /* 窄屏：点一下临时放大恢复不透明，气泡 2s 显示 + 200ms 淡出后
           缩回半透明小图标。桌面档 CSS 没有 .is-open 规则，此操作零影响。 */
        if (botWrap) botWrap.classList.add('is-open');
        if (!bubble) return;
        if (bubbleTimer) clearTimeout(bubbleTimer);
        /* 重新插入内容，确保 role=status 的 live region 产生一次播报 */
        bubble.innerHTML = '';
        bubble.innerHTML = bubbleTpl;
        bubble.classList.add('show');
        bubbleTimer = setTimeout(function () {
          bubble.classList.remove('show');
          if (botWrap) botWrap.classList.remove('is-open');
        }, 2200);
      }
      bot.addEventListener('click', function () {
        if (!reduced()) {
          bot.classList.remove('is-waving');
          void bot.offsetWidth;
          bot.classList.add('is-waving');
          setTimeout(function () { bot.classList.remove('is-waving'); }, 650);
        }
        showBubble();
      });
    }

    /* reduced-motion 运行时切换：立即降级，不等待刷新（规范 §8.2.8） */
    function onMotionChange() {
      if (!reduced()) return;
      stopTyping();
      if (loader && loader.parentNode) loader.parentNode.removeChild(loader);
      setFullName(langNow());
      introDone = true;
      if (bot) bot.classList.remove('is-blink', 'is-scrolling', 'is-scrolling-up', 'is-waving');
      try { sessionStorage.setItem('homeIntroDone', '1'); } catch (e) {}
    }
    if (reduceMQ) {
      if (reduceMQ.addEventListener) reduceMQ.addEventListener('change', onMotionChange);
      else if (reduceMQ.addListener) reduceMQ.addListener(onMotionChange);
    }

    /* 初始化：先把姓名三层同步到当前语言（JS 未执行时退回中文全文）。 */
    setFullName(langNow());
    var seen = false;
    try { seen = sessionStorage.getItem('homeIntroDone') === '1'; } catch (e) {}
    if (seen || reduced()) {
      if (loader && loader.parentNode) loader.parentNode.removeChild(loader);
      introDone = true;
      try { sessionStorage.setItem('homeIntroDone', '1'); } catch (e) {}
    } else {
      startIntro();
    }
  })();
})();
