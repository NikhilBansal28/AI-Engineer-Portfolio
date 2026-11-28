/* Portfolio interactions: sticky nav state, mobile menu, section highlight,
   scroll reveal, and copy-email. No dependencies. */
(function () {
  'use strict';

  var nav = document.getElementById('nav');
  var links = document.getElementById('navLinks');
  var burger = document.getElementById('burger');

  // Nav border once the page has scrolled
  function onScroll() {
    if (nav) { nav.classList.toggle('is-stuck', window.scrollY > 8); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile menu
  function closeMenu() {
    if (!links || !burger) { return; }
    links.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
  }
  if (burger && links) {
    burger.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
      burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    links.addEventListener('click', function (e) {
      if (e.target && e.target.tagName === 'A') { closeMenu(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeMenu(); }
    });
  }

  // Reveal on scroll
  var revealables = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(revealables, function (el) { el.classList.add('is-in'); });
  } else {
    var revealObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    Array.prototype.forEach.call(revealables, function (el) { revealObserver.observe(el); });

    // Highlight the section in view
    var linkFor = {};
    Array.prototype.forEach.call(document.querySelectorAll('.nav__links a'), function (a) {
      linkFor[a.getAttribute('href').slice(1)] = a;
    });
    var sections = document.querySelectorAll('main section[id]');
    var visible = {};
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { visible[entry.target.id] = entry.isIntersecting ? entry.intersectionRatio : 0; });
      var best = null, bestRatio = 0;
      Object.keys(visible).forEach(function (id) {
        if (visible[id] > bestRatio) { bestRatio = visible[id]; best = id; }
      });
      Object.keys(linkFor).forEach(function (id) { linkFor[id].classList.toggle('is-active', id === best); });
    }, { rootMargin: '-30% 0px -50% 0px', threshold: [0, 0.1, 0.3, 0.6] });
    Array.prototype.forEach.call(sections, function (s) { spy.observe(s); });
  }

  // Copy email
  var copyBtn = document.getElementById('copyEmail');
  var copyLabel = document.getElementById('copyEmailLabel');
  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', function () {
      var email = copyBtn.getAttribute('data-email');
      function done(ok) {
        copyLabel.textContent = ok ? 'Email copied' : email;
        window.setTimeout(function () { copyLabel.textContent = 'Copy email'; }, 2200);
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(email).then(function () { done(true); }, function () { done(false); });
      } else {
        done(false);
      }
    });
  }

  // Theme toggle: light by default, the choice is remembered
  var themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    var root = document.documentElement;
    var label = function () {
      var dark = root.getAttribute('data-theme') === 'dark';
      themeBtn.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    };
    label();
    themeBtn.addEventListener('click', function () {
      var dark = root.getAttribute('data-theme') === 'dark';
      if (dark) { root.removeAttribute('data-theme'); } else { root.setAttribute('data-theme', 'dark'); }
      try { localStorage.setItem('theme', dark ? 'light' : 'dark'); } catch (e) {}
      label();
    });
  }

  var year = document.getElementById('year');
  if (year) { year.textContent = String(new Date().getFullYear()); }
})();
