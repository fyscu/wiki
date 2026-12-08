/* 标签索引:Windows 开始菜单式字母导航(仅 tags 页生效) */
(function () {
  var rail = document.querySelector(".fy-tag-rail");
  var overlay = document.querySelector(".fy-tag-overlay");
  var grid = overlay && overlay.querySelector(".fy-tag-overlay__grid");
  if (!rail || !overlay || !grid) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var closeTimer = null;

  function openOverlay() {
    if (closeTimer) { window.clearTimeout(closeTimer); closeTimer = null; }
    overlay.hidden = false;
    /* 双 rAF 保证过渡从初始帧开始 */
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        overlay.classList.add("fy-tag-overlay--open");
      });
    });
  }

  function closeOverlay() {
    overlay.classList.remove("fy-tag-overlay--open");
    closeTimer = window.setTimeout(function () {
      overlay.hidden = true;
      closeTimer = null;
    }, reduceMotion ? 0 : 220);
  }

  function toggleOverlay() {
    if (overlay.hidden) openOverlay(); else closeOverlay();
  }

  function jumpTo(letter) {
    var target = document.getElementById("fy-letter-" + letter);
    if (!target) return;
    closeOverlay();
    window.setTimeout(function () {
      target.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
      target.classList.add("fy-tag-flash");
      window.setTimeout(function () {
        target.classList.remove("fy-tag-flash");
      }, 1500);
    }, reduceMotion ? 0 : 180);
  }

  /* 字母条:点击具体字母直接滑动过去 */
  rail.addEventListener("click", function (ev) {
    var btn = ev.target.closest("button[data-letter]");
    if (btn) jumpTo(btn.getAttribute("data-letter"));
  });

  /* 正文字母标题同样弹出字母选择 */
  document.querySelectorAll(".fy-tag-group .fy-letter-heading").forEach(function (h) {
    h.addEventListener("click", openOverlay);
  });

  /* 字母选择网格:点击字母跳转并关闭 */
  grid.addEventListener("click", function (ev) {
    var btn = ev.target.closest("button[data-letter]");
    if (!btn || btn.disabled) return;
    jumpTo(btn.getAttribute("data-letter"));
  });

  /* 点背板空白处或按 Esc 关闭 */
  overlay.addEventListener("click", function (ev) {
    if (!ev.target.closest(".fy-tag-overlay__grid")) closeOverlay();
  });
  document.addEventListener("keydown", function (ev) {
    if (ev.key === "Escape" && !overlay.hidden) closeOverlay();
  });
})();
