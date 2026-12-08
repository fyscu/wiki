(function () {
  "use strict";

  var STORAGE_KEY = "fy-path-mode";
  var NAV_KEY = "fy-path-nav";
  var root = document.documentElement;

  function normalize(pathname) {
    var p = pathname;
    try { p = decodeURI(p); } catch (e) {}
    if (p.length > 1 && p.charAt(p.length - 1) !== "/") p += "/";
    return p;
  }

  function withMode(href) {
    var u = new URL(href, location.href);
    u.searchParams.set("path", "1");
    return u.href;
  }

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function siteRoot() {
    var logo = document.querySelector(".md-header__button.md-logo");
    if (logo && logo.href) return new URL(logo.href, location.href).href;
    return new URL("/", location.origin).href;
  }

  function headingText(node) {
    return (node.textContent || "").replace(/¶/g, "").trim();
  }

  function stageFromHeading(node) {
    var match = headingText(node).match(/^(\d+)[\s\u3000]*(.+)$/);
    if (!match) return null;
    return { num: match[1], title: match[2].trim(), items: [] };
  }

  function parseManifest(doc, baseUrl) {
    var article = doc.querySelector(".md-content__inner");
    if (!article) return null;

    var stages = [];
    var items = [];
    var stage = null;

    Array.prototype.forEach.call(article.children, function (child) {
      if (child.tagName === "H2") {
        stage = stageFromHeading(child);
        if (stage) stages.push(stage);
        return;
      }
      if (!stage || child.tagName !== "OL") return;

      Array.prototype.forEach.call(child.children, function (li) {
        if (li.tagName !== "LI") return;
        var link = li.querySelector("a");
        if (!link) return;
        var raw = link.getAttribute("href");
        if (!raw) return;
        var url = new URL(raw, baseUrl);
        if (url.origin !== location.origin) return;
        var path = normalize(url.pathname);
        if (items.some(function (x) { return x.path === path; })) return;
        var item = {
          title: (link.textContent || "").trim(),
          url: url.href,
          path: path,
          stage: stage
        };
        stage.items.push(item);
        items.push(item);
      });
    });

    if (!items.length) return null;
    items.forEach(function (item, index) { item.index = index + 1; });
    return {
      stages: stages.filter(function (s) { return s.items.length; }),
      items: items
    };
  }

  function buildTopBar(current, total, overviewUrl) {
    var bar = el("div", "fy-path-bar");
    var inner = el("div", "fy-path-bar__inner md-grid");

    var meta = el("div", "fy-path-bar__meta");
    meta.appendChild(el("span", "fy-path-bar__eyebrow", "阅读路径"));
    meta.appendChild(el("span", "fy-path-bar__stage", current.stage.num + "\u3000" + current.stage.title));

    var progress = el("div", "fy-path-bar__progress");
    progress.setAttribute("role", "progressbar");
    progress.setAttribute("aria-label", "阅读路径进度");
    progress.setAttribute("aria-valuemin", "1");
    progress.setAttribute("aria-valuemax", String(total));
    progress.setAttribute("aria-valuenow", String(current.index));
    var fill = el("span");
    fill.style.width = (current.index / total * 100).toFixed(2) + "%";
    progress.appendChild(fill);

    var actions = el("div", "fy-path-bar__actions");
    actions.appendChild(el("span", "fy-path-bar__count", "第 " + current.index + " / " + total + " 篇"));

    var toggle = el("button", "fy-path-bar__toggle");
    toggle.type = "button";
    toggle.setAttribute("aria-controls", "fy-path-nav");
    function syncToggle() {
      var collapsed = root.classList.contains("fy-path-collapsed");
      toggle.textContent = collapsed ? "显示目录" : "隐藏目录";
      toggle.setAttribute("aria-expanded", collapsed ? "false" : "true");
    }
    toggle.addEventListener("click", function () {
      var next = !root.classList.contains("fy-path-collapsed");
      root.classList.toggle("fy-path-collapsed", next);
      try { localStorage.setItem(NAV_KEY, next ? "0" : "1"); } catch (e) {}
      syncToggle();
    });
    syncToggle();
    actions.appendChild(toggle);

    var exit = el("a", "fy-path-bar__exit", "退出阅读路径");
    exit.href = overviewUrl + "?path=0";
    actions.appendChild(exit);

    inner.appendChild(meta);
    inner.appendChild(progress);
    inner.appendChild(actions);
    bar.appendChild(inner);

    var header = document.querySelector(".md-header");
    if (header && header.parentNode) header.parentNode.insertBefore(bar, header.nextSibling);
    return bar;
  }

  function buildSidebar(manifest, current, overviewUrl) {
    var sidebar = document.querySelector(".md-sidebar--primary .md-sidebar__inner");
    if (!sidebar) return null;

    var nav = el("nav", "fy-path-nav");
    nav.id = "fy-path-nav";
    nav.setAttribute("aria-label", "阅读路径目录");

    var head = el("div", "fy-path-nav__header");
    head.appendChild(el("span", "fy-path-nav__eyebrow", "READING PATH"));

    var titleRow = el("div", "fy-path-nav__title-row");
    titleRow.appendChild(el("strong", "fy-path-nav__title", "阅读路径"));
    titleRow.appendChild(el("span", "fy-path-nav__count", current.index + " / " + manifest.items.length));
    head.appendChild(titleRow);

    var progress = el("div", "fy-path-nav__progress");
    var fill = el("span");
    fill.style.width = (current.index / manifest.items.length * 100).toFixed(2) + "%";
    progress.appendChild(fill);
    head.appendChild(progress);

    nav.appendChild(head);

    var list = el("ol", "fy-path-nav__stages");
    manifest.stages.forEach(function (stage) {
      var stageItem = el("li", "fy-path-stage");
      if (stage.items.indexOf(current) !== -1) stageItem.classList.add("is-current");

      var stageTitle = el("div", "fy-path-stage__title");
      stageTitle.appendChild(el("span", "fy-path-stage__num", stage.num));
      stageTitle.appendChild(el("span", "fy-path-stage__name", stage.title));
      stageItem.appendChild(stageTitle);

      var stageList = el("ol", "fy-path-stage__items");
      stage.items.forEach(function (item) {
        var link = el("a", "fy-path-link");
        link.href = withMode(item.url);
        if (item === current) {
          link.classList.add("is-current");
          link.setAttribute("aria-current", "page");
        }
        link.appendChild(el("span", "fy-path-link__num", ("0" + item.index).slice(-2)));
        link.appendChild(el("span", "fy-path-link__title", item.title));
        var li = el("li");
        li.appendChild(link);
        stageList.appendChild(li);
      });
      stageItem.appendChild(stageList);
      list.appendChild(stageItem);
    });
    nav.appendChild(list);

    sidebar.innerHTML = "";
    sidebar.appendChild(nav);

    var wrap = document.querySelector(".md-sidebar--primary .md-sidebar__scrollwrap");
    function centerActive() {
      var active = nav.querySelector(".fy-path-link.is-current");
      if (!wrap || !active) return;
      var offset = active.offsetTop - wrap.clientHeight / 2 + active.offsetHeight / 2;
      wrap.scrollTop = Math.max(0, offset);
    }
    centerActive();
    window.requestAnimationFrame(centerActive);
    window.addEventListener("load", centerActive);
    return nav;
  }

  function buildContext(current, overviewUrl) {
    var article = document.querySelector("article.md-content__inner");
    if (!article) return;

    var context = el("div", "fy-path-context");
    var home = el("a", null, "阅读路径");
    home.href = overviewUrl;
    context.appendChild(home);
    context.appendChild(el("span", "fy-path-context__sep", "/"));
    context.appendChild(el("span", null, current.stage.num + "\u3000" + current.stage.title));
    context.appendChild(el("span", "fy-path-context__sep", "/"));
    context.appendChild(el("strong", null, "第 " + current.index + " 篇"));
    article.insertBefore(context, article.firstChild);
  }

  function buildPager(manifest, current, overviewUrl) {
    var article = document.querySelector("article.md-content__inner");
    if (!article) return;

    var total = manifest.items.length;
    var prev = manifest.items[current.index - 2] || null;
    var next = manifest.items[current.index] || null;

    var pager = el("nav", "fy-path-pager");
    pager.setAttribute("aria-label", "阅读路径翻页");

    function makeLink(item, direction) {
      var link = el("a", "fy-path-pager__item fy-path-pager__item--" + direction);
      if (item) {
        link.href = withMode(item.url);
        link.setAttribute("rel", direction === "prev" ? "prev" : "next");
        link.appendChild(el("span", "fy-path-pager__label", direction === "prev" ? "\u2190 上一篇" : "下一篇 \u2192"));
        link.appendChild(el("span", "fy-path-pager__title", item.title));
        link.appendChild(el("span", "fy-path-pager__stage", item.stage.num + "\u3000" + item.stage.title));
      } else {
        link.href = overviewUrl;
        if (direction === "prev") {
          link.appendChild(el("span", "fy-path-pager__label", "\u2190 返回"));
          link.appendChild(el("span", "fy-path-pager__title", "阅读路径目录"));
          link.appendChild(el("span", "fy-path-pager__stage", "从头开始或选择其他篇目"));
        } else {
          link.appendChild(el("span", "fy-path-pager__label", "完成 \u2192"));
          link.appendChild(el("span", "fy-path-pager__title", "返回阅读路径目录"));
          link.appendChild(el("span", "fy-path-pager__stage", "共 " + total + " 篇"));
        }
      }
      return link;
    }

    pager.appendChild(makeLink(prev, "prev"));
    pager.appendChild(makeLink(next, "next"));
    article.appendChild(pager);
  }

  function buildScrollProgress() {
    var bar = el("div", "fy-path-scroll");
    var fill = el("span");
    bar.appendChild(fill);
    document.body.appendChild(bar);

    var ticking = false;
    function update() {
      var max = document.documentElement.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      fill.style.width = (ratio * 100).toFixed(2) + "%";
      ticking = false;
    }
    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();
  }

  function render(manifest, current) {
    var overviewUrl = new URL("reading-path/", siteRoot()).href;
    buildTopBar(current, manifest.items.length, overviewUrl);
    buildSidebar(manifest, current, overviewUrl);
    buildContext(current, overviewUrl);
    buildPager(manifest, current, overviewUrl);
    buildScrollProgress();
    root.classList.add("fy-path-ready");
  }

  var overviewUrl = new URL("reading-path/", siteRoot()).href;
  var isOverview = normalize(location.pathname) === normalize(new URL(overviewUrl).pathname);

  if (isOverview) {
    root.classList.remove("fy-path-mode");
    var content = document.querySelector("article.md-typeset") || document.querySelector(".md-content__inner.md-typeset");
    if (content) {
      var active = false;
      var counter = 0;
      Array.prototype.forEach.call(content.children, function (child) {
        if (child.tagName === "H2") {
          active = /^\d+[\s\u3000]/.test(headingText(child));
          return;
        }
        if (!active || child.tagName !== "OL") return;
        child.start = counter + 1;
        counter += child.children.length;
        Array.prototype.forEach.call(child.querySelectorAll(":scope > li > a"), function (link) {
          try {
            var u = new URL(link.href, location.href);
            if (u.origin === location.origin) link.href = withMode(u.href);
          } catch (e) {}
        });
      });
    }
    return;
  }

  if (!root.classList.contains("fy-path-mode")) return;

  fetch(overviewUrl, { credentials: "same-origin" })
    .then(function (response) {
      if (!response.ok) throw new Error("HTTP " + response.status);
      return response.text();
    })
    .then(function (html) {
      var doc = new DOMParser().parseFromString(html, "text/html");
      var manifest = parseManifest(doc, overviewUrl);
      if (!manifest) throw new Error("empty manifest");
      var current = manifest.items.find(function (item) {
        return item.path === normalize(location.pathname);
      });
      if (!current) {
        root.classList.remove("fy-path-mode");
        try { sessionStorage.removeItem(STORAGE_KEY); } catch (e) {}
        return;
      }
      render(manifest, current);
    })
    .catch(function () {
      root.classList.remove("fy-path-mode");
      root.classList.add("fy-path-error");
    });
})();
