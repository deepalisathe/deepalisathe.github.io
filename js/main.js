/* =========================================================
   Deepali Sathe – Portfolio behaviour
   Language switch · theme · menu · tabs · typing · counters
   scroll reveal · active nav · lightbox · copy email
   ========================================================= */
(function () {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const store = {
    get: (k) => { try { return localStorage.getItem(k); } catch (e) { return null; } },
    set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) { /* ignore */ } }
  };
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- Language ---------- */
  const EN = {};
  $$("[data-i18n]").forEach((el) => { const k = el.getAttribute("data-i18n"); if (!(k in EN)) EN[k] = el.innerHTML; });
  const DE = window.I18N_DE || {};
  const urlLang = new URLSearchParams(location.search).get("lang");
  let lang = urlLang === "de" || urlLang === "en" ? urlLang : (store.get("lang") || "en");

  function applyLang(l) {
    lang = l;
    const dict = l === "de" ? DE : EN;
    $$("[data-i18n]").forEach((el) => {
      const k = el.getAttribute("data-i18n");
      el.innerHTML = dict[k] !== undefined ? dict[k] : EN[k];
    });
    document.documentElement.lang = l;
    if (window.META && window.META[l]) document.title = window.META[l].title;
    $$(".lang-opt").forEach((o) => o.classList.toggle("on", o.dataset.lang === l));
    store.set("lang", l);
    restartTyping();
  }
  $("#langToggle").addEventListener("click", () => applyLang(lang === "en" ? "de" : "en"));

  /* ---------- Theme ---------- */
  const root = document.documentElement;
  root.setAttribute("data-theme", store.get("theme") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
  $("#themeToggle").addEventListener("click", () => {
    const t = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", t); store.set("theme", t);
  });

  /* ---------- Mobile menu ---------- */
  const menuBtn = $("#menuBtn"), navLinks = $("#navLinks");
  menuBtn.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  $$("a", navLinks).forEach((a) => a.addEventListener("click", () => {
    navLinks.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false");
  }));

  /* ---------- Nav border + active section ---------- */
  const nav = $(".nav");
  const onScroll = () => nav.classList.toggle("scrolled", scrollY > 10);
  addEventListener("scroll", onScroll, { passive: true }); onScroll();
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting) $$(".nav-links a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  $$("main section[id]").forEach((s) => spy.observe(s));

  /* ---------- Tabs ---------- */
  const tabs = $$(".tab");
  function selectTab(tab) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.classList.toggle("active", on); t.setAttribute("aria-selected", String(on)); t.tabIndex = on ? 0 : -1;
      const p = document.getElementById(t.getAttribute("aria-controls"));
      p.hidden = !on; p.classList.toggle("active", on);
    });
  }
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => selectTab(t));
    t.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        const n = tabs[(i + (e.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length];
        selectTab(n); n.focus();
      }
    });
  });

  /* ---------- Typing animation ---------- */
  const typedEl = $("#typed");
  let typeTimer = null;
  function restartTyping() {
    clearTimeout(typeTimer);
    const phrases = (window.TYPED && window.TYPED[lang]) || [];
    if (!phrases.length) return;
    if (reduceMotion) { typedEl.textContent = phrases[0]; return; }
    let p = 0, c = 0, del = false;
    (function tick() {
      const word = phrases[p];
      c += del ? -1 : 1;
      typedEl.textContent = word.slice(0, c);
      let wait = del ? 28 : 55;
      if (!del && c === word.length) { del = true; wait = 1700; }
      else if (del && c === 0) { del = false; p = (p + 1) % phrases.length; wait = 350; }
      typeTimer = setTimeout(tick, wait);
    })();
  }

  /* ---------- Counters ---------- */
  function animateCount(el) {
    const to = parseFloat(el.dataset.to), dec = parseInt(el.dataset.decimals || "0", 10);
    const suf = el.dataset.suffix || "", pre = el.dataset.prefix || "";
    if (reduceMotion) { el.textContent = pre + to.toFixed(dec) + suf; return; }
    const t0 = performance.now(), dur = 1400;
    (function step(now) {
      const k = Math.min((now - t0) / dur, 1), eased = 1 - Math.pow(1 - k, 3);
      el.textContent = pre + (to * eased).toFixed(dec) + suf;
      if (k < 1) requestAnimationFrame(step);
    })(t0);
  }

  /* ---------- Reveal on scroll ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("in");
      $$(".count", e.target).forEach(animateCount);
      io.unobserve(e.target);
    });
  }, { threshold: 0.12 });
  $$(".reveal").forEach((el, i) => { el.style.transitionDelay = (i % 4) * 60 + "ms"; io.observe(el); });

  /* ---------- Lightbox ---------- */
  const lb = $("#lightbox"), lbImg = $("#lbImg");
  let lastFocus = null;
  function openLb(src, alt) { lastFocus = document.activeElement; lbImg.src = src; lbImg.alt = alt || ""; lb.hidden = false; $("#lbClose").focus(); document.body.style.overflow = "hidden"; }
  function closeLb() { lb.hidden = true; lbImg.src = ""; document.body.style.overflow = ""; if (lastFocus) lastFocus.focus(); }
  $$(".zoomable").forEach((f) => {
    if (f.tagName !== "BUTTON") { f.tabIndex = 0; f.setAttribute("role", "button"); }
    const img = $("img", f);
    const open = () => openLb(f.dataset.full, img ? img.alt : f.textContent.trim());
    f.addEventListener("click", open);
    if (f.tagName !== "BUTTON") f.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); } });
  });
  $("#lbClose").addEventListener("click", closeLb);
  lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) closeLb(); });

  /* ---------- Copy email ---------- */
  const toast = $("#toast");
  $("#copyEmail").addEventListener("click", async () => {
    const email = "deepalisathe2210@gmail.com";
    try { await navigator.clipboard.writeText(email); }
    catch (e) {
      const t = document.createElement("textarea"); t.value = email; document.body.appendChild(t); t.select();
      try { document.execCommand("copy"); } catch (_) { /* ignore */ } t.remove();
    }
    toast.textContent = (window.META && window.META[lang] && window.META[lang].copied) || "Copied";
    setTimeout(() => (toast.textContent = ""), 2500);
  });

  $("#year").textContent = new Date().getFullYear();
  applyLang(lang);
})();
