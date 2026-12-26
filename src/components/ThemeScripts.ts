/**
 * Strip comments and collapse whitespace from static inline JS at module load
 * so SSR HTML stays compact while keeping the source readable.
 */
function compactInlineJs(source: string): string {
  let out = "";
  let i = 0;
  let pendingSpace = false;
  const isWord = (c: string) => /[A-Za-z0-9_$]/.test(c);

  while (i < source.length) {
    const ch = source.charAt(i);
    if (ch === '"' || ch === "'" || ch === "`") {
      pendingSpace = false;
      const quote = ch;
      out += source.charAt(i++);
      while (i < source.length) {
        const c = source.charAt(i++);
        out += c;
        if (c === "\\" && i < source.length) out += source.charAt(i++);
        else if (c === quote) break;
      }
      continue;
    }
    if (ch === "/" && source[i + 1] === "/") {
      i += 2;
      while (i < source.length && source[i] !== "\n") i++;
      pendingSpace = true;
      continue;
    }
    if (ch <= " ") {
      pendingSpace = true;
      i++;
      continue;
    }
    if (ch === "}" && out[out.length - 1] === ";") out = out.slice(0, -1);
    if (pendingSpace) {
      const prev = out[out.length - 1] ?? "";
      if ((isWord(prev) && isWord(ch)) || (prev === ch && (ch === "+" || ch === "-"))) {
        out += " ";
      }
      pendingSpace = false;
    }
    out += ch;
    i++;
  }
  return out;
}

export const HEAD_THEME_SCRIPT = compactInlineJs(`(() => {
  var r = document.documentElement;
  r.classList.add("theme-ziyou", "ziyou-js");
  try {
    var s = localStorage.getItem("rin-theme-mode"),
      p = s === "light" || s === "dark" || s === "auto" ? s : "auto",
      d = p === "dark" || (p === "auto" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    r.dataset.colorPreference = p;
    r.dataset.colorMode = d ? "dark" : "light";
    r.classList.toggle("dark", d);
    r.classList.toggle("light", !d);
  } catch {}
})();`);

export const BODY_ENHANCE_SCRIPT = compactInlineJs(`(() => {
  var d = document, w = window, r = d.documentElement,
    on = (t, e, f, o) => t.addEventListener(e, f, o),
    mq = (q) => w.matchMedia(q),
    K = "rin-theme-mode", A = "auto", D = "dark", L = "light",
    darkMq = mq("(prefers-color-scheme: dark)"),
    readPref = () => { try { return localStorage.getItem(K) || A; } catch { return A; } },
    savePref = (p) => { try { localStorage.setItem(K, p); } catch {} },
    apply = (p) => {
      var v = p === L || p === D || p === A ? p : A,
        dk = v === D || (v === A && darkMq.matches);
      r.dataset.colorPreference = v;
      r.dataset.colorMode = dk ? D : L;
      r.classList.toggle(D, dk);
      r.classList.toggle(L, !dk);
      d.querySelectorAll("[data-ziyou-mode-label]").forEach((el) => {
        el.textContent = v === D ? "深色" : v === L ? "浅色" : "自动";
      });
      d.querySelectorAll("[data-ziyou-theme-toggle]").forEach((btn) => {
        var label = dk ? btn.dataset.labelLight || "浅色模式" : btn.dataset.labelDark || "深色模式";
        btn.setAttribute("aria-label", label);
        btn.setAttribute("title", label);
      });
    };

  apply(readPref());
  on(darkMq, "change", () => { if (readPref() === A) apply(A); });
  on(w, "storage", (e) => { if (e.key === K || e.key === null) apply(readPref()); });
  on(d, "click", (e) => {
    if (!(e.target instanceof Element)) return;
    var btn = e.target.closest("[data-ziyou-theme-toggle]");
    if (!btn) return;
    e.preventDefault();
    var next = r.dataset.colorMode === D ? L : D;
    savePref(next);
    apply(next);
  });

  // Header navigation: mobile drawer + desktop dropdowns
  var hdr = d.querySelector(".zy-header"),
    btn = hdr && hdr.querySelector(".zy-nav-toggle"),
    nav = hdr && hdr.querySelector(".zy-nav");
  if (hdr && btn && nav) {
    var mob = mq("(max-width: 768px)"), AE = "aria-expanded", MA = "is-menu-animated",
      cl = hdr.classList,
      drops = Array.from(nav.querySelectorAll(".zy-nav-dropdown")),
      closeDrops = (except) => {
        drops.forEach((dd) => {
          if (dd !== except) {
            dd.classList.remove("is-open");
            var t = dd.querySelector(".zy-nav-trigger");
            if (t) t.setAttribute(AE, "false");
          }
        });
      },
      setDrop = (dd, open) => {
        dd.classList.toggle("is-open", open);
        var t = dd.querySelector(".zy-nav-trigger");
        if (t) t.setAttribute(AE, String(open));
      },
      setOpen = (o) => {
        var a = mob.matches && o;
        btn.setAttribute(AE, String(a));
        btn.setAttribute("aria-label", a ? btn.dataset.closeLabel || "关闭导航菜单" : btn.dataset.openLabel || "打开导航菜单");
        nav.inert = mob.matches && !a;
        nav.setAttribute("aria-hidden", String(nav.inert));
        if (!a) closeDrops(null);
      };
    btn.hidden = false;
    cl.add("is-menu-ready");
    setOpen(false);
    on(btn, "click", () => { cl.add(MA); setOpen(btn.getAttribute(AE) !== "true"); });
    on(nav, "click", (e) => {
      if (!(e.target instanceof Element)) return;
      var trg = e.target.closest(".zy-nav-trigger");
      if (trg && nav.contains(trg)) {
        if (mob.matches) return;
        var dd = trg.closest(".zy-nav-dropdown");
        if (!dd) return;
        var next = trg.getAttribute(AE) !== "true";
        closeDrops(next ? dd : null);
        setDrop(dd, next);
        return;
      }
      if (e.target.closest("a")) { closeDrops(null); setOpen(false); }
    });
    on(d, "click", (e) => {
      drops.forEach((dd) => { if (!dd.contains(e.target)) setDrop(dd, false); });
      if (!btn.contains(e.target) && !nav.contains(e.target)) setOpen(false);
    });
    on(d, "keydown", (e) => {
      if (e.key !== "Escape") return;
      var openTrg = nav.querySelector('.zy-nav-trigger[aria-expanded="true"]');
      if (openTrg) { closeDrops(null); openTrg.focus(); return; }
      if (btn.getAttribute(AE) === "true") { setOpen(false); btn.focus(); }
    });
    on(mob, "change", () => { cl.remove(MA); setOpen(false); });
  }

  // Loading progress bar
  var prog = d.getElementById("ziyou-loading-progress"),
    bar = d.getElementById("ziyou-loading-progress-bar");
  if (prog && bar) {
    if (d.readyState === "complete") { prog.remove(); }
    else {
      var t = 10;
      bar.style.width = t + "%";
      var iv = w.setInterval(() => { t += (90 - t) * 0.15; bar.style.width = t + "%"; }, 300);
      on(w, "load", () => {
        w.clearInterval(iv); bar.style.width = "100%";
        w.setTimeout(() => prog.classList.remove("is-loading"), 200);
        w.setTimeout(() => prog.remove(), 500);
      }, { once: true });
    }
  }

  // Back to top
  var topBtn = d.querySelector("[data-ziyou-totop]");
  if (topBtn) {
    var sync = () => topBtn.classList.toggle("is-visible", w.scrollY > 360);
    on(w, "scroll", sync, { passive: true });
    sync();
    on(topBtn, "click", (e) => {
      e.preventDefault();
      w.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Typing bio (author hero)
  var bio = d.querySelector("[data-ziyou-typing]");
  if (bio) {
    var zh = bio.getAttribute("data-text-zh") || "",
      en = bio.getAttribute("data-text-en") || "",
      texts = en ? [zh, en] : [zh],
      idx = 0, pos = 0, del = false,
      span = bio.querySelector(".zy-bio-text");
    if (!span) {
      span = d.createElement("span");
      span.className = "zy-bio-text";
      bio.appendChild(span);
    }
    var tick = () => {
      if (!texts.length || !texts[idx]) return;
      var cur = texts[idx];
      if (!del) {
        pos++;
        span.textContent = cur.slice(0, pos);
        if (pos >= cur.length) { del = true; w.setTimeout(tick, 2600); return; }
        w.setTimeout(tick, 95);
      } else {
        pos--;
        span.textContent = cur.slice(0, pos);
        if (pos <= 0) { del = false; idx = (idx + 1) % texts.length; w.setTimeout(tick, 260); return; }
        w.setTimeout(tick, 42);
      }
    };
    if (texts[0]) tick();
  }

  // Floating TOC drawer open/close (viewport below 1450px)
  var tocAside = d.querySelector("[data-ziyou-toc-aside]"),
    tocMask = d.querySelector("[data-ziyou-toc-mask]"),
    tocOpenBtns = d.querySelectorAll("[data-ziyou-toc-open]"),
    tocCloseBtn = d.querySelector("[data-ziyou-toc-close]"),
    setTocOpen = (o) => {
      if (!tocAside) return;
      tocAside.classList.toggle("is-open", o);
      if (tocMask) tocMask.classList.toggle("is-open", o);
      r.classList.toggle("zy-toc-open", o);
      tocOpenBtns.forEach((b) => b.setAttribute("aria-expanded", String(o)));
    };
  if (tocAside) {
    tocOpenBtns.forEach((b) => on(b, "click", () => setTocOpen(true)));
    if (tocCloseBtn) on(tocCloseBtn, "click", () => setTocOpen(false));
    if (tocMask) on(tocMask, "click", () => setTocOpen(false));
    tocAside.querySelectorAll("a[href^='#']").forEach((a) => on(a, "click", () => setTocOpen(false)));
    on(d, "keydown", (e) => {
      if (e.key === "Escape" && tocAside.classList.contains("is-open")) setTocOpen(false);
    });
    var wideMq = mq("(min-width: 1450px)");
    on(wideMq, "change", () => { if (wideMq.matches) setTocOpen(false); });
  }

  // TOC active item
  var tocLists = d.querySelectorAll("[data-ziyou-toc-list]");
  if (tocLists.length && "IntersectionObserver" in w) {
    var links = new Map();
    tocLists.forEach((ul) => {
      ul.querySelectorAll("a[href^='#']").forEach((a) => {
        var id = a.getAttribute("href").slice(1);
        if (!links.has(id)) links.set(id, []);
        links.get(id).push(a);
      });
    });
    var headings = Array.from(links.keys()).map((id) => d.getElementById(id)).filter(Boolean);
    var io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (!en.isIntersecting) return;
        var arr = links.get(en.target.id) || [];
        tocLists.forEach((ul) => ul.querySelectorAll("a").forEach((a) => a.removeAttribute("aria-current")));
        arr.forEach((a) => a.setAttribute("aria-current", "location"));
      });
    }, { rootMargin: "-80px 0px -70% 0px", threshold: 0 });
    headings.forEach((h) => io.observe(h));
  }

  // Friends feed (friend-circle plugin API) below 友圈
  var fFeed = d.querySelector("[data-ziyou-friend-feed]");
  if (fFeed) {
    var fApi = fFeed.getAttribute("data-api") || "/api/v1/friend-circle/channels/circle/items",
      fSize = parseInt(fFeed.getAttribute("data-page-size") || "10", 10) || 10,
      fLoading = fFeed.querySelector("[data-ziyou-friends-feed-loading]"),
      fError = fFeed.querySelector("[data-ziyou-friends-feed-error]"),
      fGrid = fFeed.querySelector("[data-ziyou-friends-feed-grid]"),
      fMore = fFeed.querySelector("[data-ziyou-friends-feed-more]"),
      fMoreBtn = fFeed.querySelector("[data-ziyou-friends-feed-more-btn]"),
      fUpdated = fFeed.querySelector("[data-ziyou-friends-feed-updated]"),
      fRetry = fFeed.querySelector("[data-ziyou-friends-feed-retry]"),
      fPage = 0, fBusy = false,
      fPad = (n) => (n < 10 ? "0" + n : "" + n),
      fTime = (v) => {
        var t = new Date(v);
        return isNaN(t.getTime()) ? "" : t.getFullYear() + "年" + fPad(t.getMonth() + 1) + "月" + fPad(t.getDate()) + "日 " + fPad(t.getHours()) + ":" + fPad(t.getMinutes());
      },
      fSafe = (u) => {
        if (typeof u !== "string") return "";
        var v = u.trim(), low = v.toLowerCase();
        if (low.indexOf("http://") === 0 || low.indexOf("https://") === 0) return v;
        return v.charAt(0) === "/" && v.charAt(1) !== "/" ? v : "";
      },
      fState = (st) => {
        if (fLoading) fLoading.classList.toggle("is-hidden", st !== "loading");
        if (fError) fError.classList.toggle("is-hidden", st !== "error");
      },
      fCard = (it) => {
        var art = d.createElement("article"), content = d.createElement("div"),
          head = d.createElement("div"), info = d.createElement("div"),
          name = d.createElement("div"), nameLink = d.createElement("a"),
          date = d.createElement("div"), title = d.createElement("div"),
          titleLink = d.createElement("a"), nameText = String(it.sourceName || ""),
          avatar = fSafe(it.sourceAvatarUrl),
          initial = (nameText.trim().charAt(0) || "?").toUpperCase(),
          makePh = () => {
            var ph = d.createElement("span");
            ph.className = "zy-friend-author-avatar zy-friend-author-avatar--fallback";
            ph.setAttribute("aria-hidden", "true");
            ph.textContent = initial;
            return ph;
          };
        art.className = "zy-friend-article-card";
        content.className = "zy-friend-article-content";
        head.className = "zy-friend-article-header";
        if (avatar) {
          var img = d.createElement("img");
          img.className = "zy-friend-author-avatar";
          img.src = avatar;
          img.alt = nameText;
          img.loading = "lazy";
          img.decoding = "async";
          img.referrerPolicy = "no-referrer";
          on(img, "error", () => { img.replaceWith(makePh()); });
          head.appendChild(img);
        } else {
          head.appendChild(makePh());
        }
        info.className = "zy-friend-author-info";
        name.className = "zy-friend-author-name";
        nameLink.href = fSafe(it.sourceSiteUrl) || fSafe(it.link) || "#";
        nameLink.target = "_blank";
        nameLink.rel = "noopener noreferrer";
        nameLink.textContent = nameText;
        name.appendChild(nameLink);
        info.appendChild(name);
        date.className = "zy-friend-article-date";
        date.textContent = fTime(it.publishedAt || it.fetchedAt);
        info.appendChild(date);
        head.appendChild(info);
        content.appendChild(head);
        title.className = "zy-friend-article-title";
        titleLink.href = fSafe(it.link) || "#";
        titleLink.target = "_blank";
        titleLink.rel = "noopener noreferrer";
        var titleText = String(it.title || "");
        if (titleText.length > 50) titleText = titleText.slice(0, 50) + "...";
        titleLink.textContent = titleText;
        title.appendChild(titleLink);
        content.appendChild(title);
        art.appendChild(content);
        if (avatar) {
          var wm = d.createElement("div");
          wm.className = "zy-friend-article-watermark";
          wm.style.backgroundImage = 'url("' + avatar.replace(/["\\\\]/g, "\\\\$&") + '")';
          art.appendChild(wm);
        }
        return art;
      },
      fLoad = (page) => {
        if (fBusy) return;
        fBusy = true;
        if (fMoreBtn) fMoreBtn.disabled = true;
        fetch(fApi + "?page=" + page + "&pageSize=" + fSize, { headers: { Accept: "application/json" } })
          .then((res) => {
            if (res.status === 404 || res.status === 403) {
              fFeed.hidden = true;
              throw new Error("unavailable");
            }
            if (!res.ok) throw new Error("http " + res.status);
            return res.json();
          })
          .then((data) => {
            var items = Array.isArray(data && data.items) ? data.items : [],
              total = data && typeof data.total === "number" ? data.total : items.length;
            if (page === 1 && (!items.length || total === 0)) { fFeed.hidden = true; return; }
            fPage = page;
            fState("ready");
            var frag = d.createDocumentFragment();
            items.forEach((it) => frag.appendChild(fCard(it)));
            if (fGrid) fGrid.appendChild(frag);
            var loaded = fGrid ? fGrid.children.length : 0;
            if (fMore) fMore.classList.toggle("is-hidden", loaded >= total);
            if (fUpdated) {
              var latest = "";
              items.forEach((it) => { var ts = it.fetchedAt || it.publishedAt; if (ts && ts > latest) latest = ts; });
              var tmpl = fFeed.getAttribute("data-updated-template") || "";
              fUpdated.textContent = latest ? tmpl.replace("{time}", fTime(latest)) : "";
            }
          })
          .catch((err) => {
            if (String(err && err.message) === "unavailable") return;
            fState("error");
          })
          .then(() => { fBusy = false; if (fMoreBtn) fMoreBtn.disabled = false; });
      };
    if (fRetry) on(fRetry, "click", () => {
      if (!fGrid) return;
      fGrid.textContent = "";
      fPage = 0;
      fState("loading");
      fLoad(1);
    });
    if (fMoreBtn) on(fMoreBtn, "click", () => { if (fPage > 0) fLoad(fPage + 1); });
    fLoad(1);
  }

  // Moments gallery filter (only posts with images)
  var gBtn = d.querySelector("[data-ziyou-gallery-filter]"),
    feed = d.querySelector(".zy-moments-feed");
  if (gBtn && feed) {
    on(gBtn, "click", () => {
      var onOnly = gBtn.getAttribute("aria-pressed") !== "true";
      gBtn.setAttribute("aria-pressed", String(onOnly));
      feed.classList.toggle("is-images-only", onOnly);
      gBtn.textContent = onOnly ? "全部" : "只看有图";
    });
  }
})();`);

export const BODY_MOMENT_COMMENTS_SCRIPT = compactInlineJs(`(() => {
  var d = document;
  var sections = Array.prototype.slice.call(d.querySelectorAll("[data-zy-moment-comments]"));
  if (!sections.length) return;
  var GUEST_KEY = "zy-mc-guest";
  var readGuest = () => { try { return JSON.parse(localStorage.getItem(GUEST_KEY) || "{}") || {}; } catch { return {}; } };
  var saveGuest = (v) => { try { localStorage.setItem(GUEST_KEY, JSON.stringify(v)); } catch {} };
  var safeUrl = (u) => {
    var t = String(u || "").trim();
    if (!/^https?:/i.test(t)) return "";
    try { var parsed = new URL(t); return parsed.protocol === "http:" || parsed.protocol === "https:" ? parsed.href : ""; }
    catch { return ""; }
  };
  var formatTime = (iso) => {
    try { var dt = new Date(iso); return Number.isNaN(dt.getTime()) ? String(iso || "") : dt.toLocaleString(); }
    catch { return String(iso || ""); }
  };
  var makeItem = (c) => {
    var li = d.createElement("li");
    li.className = "zy-mc-item";
    var av = d.createElement("span");
    av.className = "zy-mc-avatar";
    av.setAttribute("aria-hidden", "true");
    av.textContent = (c.authorName || "?").charAt(0).toUpperCase();
    var body = d.createElement("div");
    body.className = "zy-mc-body";
    var head = d.createElement("div");
    head.className = "zy-mc-head";
    var name = d.createElement("span");
    name.className = "zy-mc-author";
    var site = safeUrl(c.authorWebsite);
    if (site) {
      var a = d.createElement("a");
      a.href = site; a.target = "_blank"; a.rel = "noopener noreferrer";
      a.textContent = c.authorName || "Guest";
      name.appendChild(a);
    } else {
      name.textContent = c.authorName || "Guest";
    }
    var time = d.createElement("time");
    time.className = "zy-mc-time";
    time.dateTime = c.createdAt || "";
    time.textContent = formatTime(c.createdAt);
    head.appendChild(name);
    head.appendChild(time);
    var text = d.createElement("p");
    text.className = "zy-mc-text";
    text.textContent = c.content || "";
    body.appendChild(head);
    body.appendChild(text);
    li.appendChild(av);
    li.appendChild(body);
    return li;
  };
  var renderList = (sec, items) => {
    var list = sec.querySelector("[data-zy-mc-list]");
    var count = sec.querySelector("[data-zy-mc-count]");
    var label = sec.getAttribute("data-label-comments") || "Comments";
    if (!list) return;
    list.textContent = "";
    count.textContent = items.length > 0 ? String(items.length) + " " + label : label;
    if (!items.length) {
      var empty = d.createElement("li");
      empty.className = "zy-mc-empty";
      empty.textContent = sec.getAttribute("data-label-empty") || "";
      list.appendChild(empty);
      return;
    }
    items.forEach((c) => list.appendChild(makeItem(c)));
  };
  var guest = readGuest();
  sections.forEach((sec) => {
    var btn = sec.querySelector("[data-zy-mc-toggle]");
    var panel = sec.querySelector("[data-zy-mc-panel]");
    var form = sec.querySelector("[data-zy-mc-form]");
    if (btn && panel) btn.addEventListener("click", () => {
      var open = btn.getAttribute("aria-expanded") !== "true";
      btn.setAttribute("aria-expanded", String(open));
      panel.hidden = !open;
    });
    if (!form) return;
    var nameEl = form.querySelector("[name=guestName]");
    var emailEl = form.querySelector("[name=guestEmail]");
    var webEl = form.querySelector("[name=guestWebsite]");
    if (nameEl) nameEl.value = guest.guestName || "";
    if (emailEl) emailEl.value = guest.guestEmail || "";
    if (webEl) webEl.value = guest.guestWebsite || "";
    form.addEventListener("submit", (ev) => {
      ev.preventDefault();
      var ta = form.querySelector("textarea[name=content]");
      var status = sec.querySelector("[data-zy-mc-status]");
      var submitBtn = sec.querySelector("[data-zy-mc-submit]");
      var content = ta ? ta.value.trim() : "";
      var guestName = nameEl ? nameEl.value.trim() : "";
      if (!content) { ta && ta.focus(); return; }
      if (!guestName) { nameEl && nameEl.focus(); return; }
      if (status) status.textContent = "";
      if (submitBtn) submitBtn.disabled = true;
      var payload = {
        momentId: Number(sec.getAttribute("data-moment-id")),
        content: content,
        guestName: guestName,
        guestEmail: emailEl ? emailEl.value.trim() : "",
        guestWebsite: webEl ? webEl.value.trim() : ""
      };
      saveGuest({ guestName: guestName, guestEmail: payload.guestEmail, guestWebsite: payload.guestWebsite });
      fetch("/api/v1/moment-comments", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(payload)
      }).then((res) => res.json().then((j) => ({ ok: res.ok, data: j })))
        .then((out) => {
          if (!out.ok) throw new Error((out.data && out.data.error && out.data.error.message) || "error");
          if (out.data.pending) {
            if (status) status.textContent = sec.getAttribute("data-label-pending") || "";
            return;
          }
          var c = out.data.comment;
          if (c) {
            var items = sec._mcItems || [];
            items.push(c);
            sec._mcItems = items;
            renderList(sec, items);
          }
          if (ta) ta.value = "";
          if (status) status.textContent = sec.getAttribute("data-label-sent") || "";
        })
        .catch((err) => {
          if (status) status.textContent = (sec.getAttribute("data-label-failed") || "Error") + " (" + (err && err.message ? err.message : "error") + ")";
        })
        .then(() => { if (submitBtn) submitBtn.disabled = false; });
    });
  });
  var ids = sections.map((s) => s.getAttribute("data-moment-id")).filter(Boolean);
  fetch("/api/v1/moment-comments?momentIds=" + encodeURIComponent(ids.join(",")), {
    headers: { Accept: "application/json" }
  }).then((res) => { if (!res.ok) throw new Error("http " + res.status); return res.json(); })
    .then((data) => {
      var map = (data && data.byMoment) || {};
      sections.forEach((sec) => {
        var items = Array.isArray(map[sec.getAttribute("data-moment-id")]) ? map[sec.getAttribute("data-moment-id")] : [];
        sec._mcItems = items;
        renderList(sec, items);
      });
    }).catch(() => {});
})();`);
