/* NEMA × BRAVIQ — shared navigation behaviour for all interior pages.
   More dropdown, mobile burger/drawer, Escape handling, the
   "glass condenses on scroll" state and the BRAVIQ reveal-on-scroll
   engine. No dependencies.

   Reveal safety: elements are only hidden while <html class="brv"> is
   present, and that class is added by this script — without JS every
   page renders fully visible. prefers-reduced-motion disables it. */
(function () {
  "use strict";

  function init() {
    /* More dropdown */
    var more = document.querySelector(".nav__more");
    var moreBtn = document.getElementById("moreBtn");
    function closeMore() {
      if (more) more.classList.remove("is-open");
      if (moreBtn) moreBtn.setAttribute("aria-expanded", "false");
    }
    if (moreBtn && more) {
      moreBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        var open = more.classList.toggle("is-open");
        moreBtn.setAttribute("aria-expanded", open ? "true" : "false");
      });
      document.addEventListener("click", function (e) {
        if (!more.contains(e.target)) closeMore();
      });
      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") closeMore();
      });
      more.querySelectorAll(".nav__menu a").forEach(function (a) {
        a.addEventListener("click", closeMore);
      });
    }

    /* Mobile burger + drawer */
    var nav = document.querySelector(".nav");
    var burger = document.getElementById("navBurger");
    if (burger && nav) {
      burger.addEventListener("click", function () {
        var open = nav.classList.toggle("is-open");
        burger.setAttribute("aria-expanded", open ? "true" : "false");
        burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
      });
      document.querySelectorAll("#navDrawer a").forEach(function (a) {
        a.addEventListener("click", function () {
          nav.classList.remove("is-open");
          burger.setAttribute("aria-expanded", "false");
        });
      });
    }

    /* Glass condenses once the page moves */
    if (nav) {
      var onScroll = function () {
        nav.classList.toggle("is-scrolled", window.scrollY > 10);
      };
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    initReveal();
  }

  /* --------------------------------------------------------------------
     BRAVIQ reveal-on-scroll — the homepage's .rv language, applied to
     the interior components. JS tags the targets (.brv-rv) so the CSS
     never hides content it did not observe. Stagger is per parent. */
  var REVEAL_SEL = [
    ".page-hero .container > *",
    ".section .section-head",
    ".section .eyebrow",
    ".section .section-title",
    ".section .section-lede",
    ".section .section-actions",
    ".card", ".mini-card", ".stat", ".zone-card", ".location-card",
    ".person-card", ".plugin-card", ".archive-entry", ".resource",
    ".action-card", ".alert-card", ".alert-item", ".related-item",
    ".aside-card", ".accordion__item", ".prep-phase__col",
    ".impact-stat", ".news-item", ".guide-card", ".format-card",
    ".media-item", ".media-card", ".stat-card", ".ticker", ".hero-sim-note"
  ].join(", ");

  function initReveal() {
    if (window.matchMedia &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    var els = Array.prototype.slice.call(
      document.querySelectorAll(REVEAL_SEL));
    if (!els.length) return;

    /* never hide anything inside the sticky chrome */
    els = els.filter(function (el) {
      return !el.closest(".nav") && !el.closest(".nav__drawer");
    });
    if (!els.length) return;

    document.documentElement.classList.add("brv");
    els.forEach(function (el) { el.classList.add("brv-rv"); });

    /* group by parent for the stagger */
    var groups = new Map();
    els.forEach(function (el) {
      var p = el.parentElement;
      if (!groups.has(p)) groups.set(p, []);
      groups.get(p).push(el);
    });

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        io.unobserve(e.target);
        e.target.classList.add("brv-in");
        /* clear the stagger delay once revealed so hover transitions
           (card lifts) are never delayed by the entrance */
        window.setTimeout(function () {
          e.target.style.transitionDelay = "";
        }, 1400);
      });
    }, { threshold: 0.08, rootMargin: "0px 0px -60px 0px" });

    groups.forEach(function (list) {
      list.forEach(function (el, i) {
        el.style.transitionDelay = (Math.min(i, 7) * 0.06).toFixed(2) + "s";
        io.observe(el);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
