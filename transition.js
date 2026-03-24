/* ═══════════════════════════════════════════
   GEO × HP — のべさん  /  transition.js
   Shared JS for all pages
   ═══════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Page transition overlay ───────────── */
  const overlay = document.getElementById('t-overlay');
  if (overlay) {
    // Fade in (reveal page)
    requestAnimationFrame(() => requestAnimationFrame(() => overlay.classList.add('hidden')));

    // Intercept same-site page navigations
    document.querySelectorAll('a[href]').forEach(link => {
      const href = link.getAttribute('href');
      // Only relative .html links (not hash, mailto, tel, external)
      if (href && !href.startsWith('#') && !href.startsWith('mailto:')
          && !href.startsWith('tel:') && !href.startsWith('http')
          && (href.endsWith('.html') || href.includes('.html#'))) {
        link.addEventListener('click', e => {
          e.preventDefault();
          overlay.classList.remove('hidden');
          document.body.classList.add('leaving');
          setTimeout(() => { window.location.href = href; }, 380);
        });
      }
    });
  }

  /* ── Header scroll shadow ──────────────── */
  const sh = document.getElementById('sh');
  const sbar = document.getElementById('sbar');
  if (sh) {
    window.addEventListener('scroll', () => {
      sh.classList.toggle('scrolled', window.scrollY > 10);
      if (sbar) sbar.classList.toggle('on', window.scrollY > 500);
    }, { passive: true });
  }

  /* ── Intersection fade-in ──────────────── */
  const fadeIO = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });
  document.querySelectorAll('.fade').forEach(el => fadeIO.observe(el));

  /* ── Counter animation ─────────────────── */
  function animCount(el) {
    const to = +el.dataset.to;
    const dur = 1800;
    let start = null;
    const step = ts => {
      if (!start) start = ts;
      const p = Math.min((ts - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(ease * to).toLocaleString();
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }
  const heroStats = document.querySelector('.hero-stats');
  if (heroStats) {
    const cio = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          document.querySelectorAll('.count-num').forEach(animCount);
          cio.disconnect();
        }
      });
    }, { threshold: 0.5 });
    cio.observe(heroStats);
  }

  /* ── FAQ accordion ─────────────────────── */
  window.toggleFaq = function(el) {
    document.querySelectorAll('.faq').forEach(f => { if (f !== el) f.classList.remove('open'); });
    el.classList.toggle('open');
  };

  /* ── Service tabs ──────────────────────── */
  window.switchTab = function(id) {
    ['kouji', 'food'].forEach(k => {
      const panel = document.getElementById('panel-' + k);
      const tab   = document.getElementById('tab-' + k);
      if (panel) panel.classList.toggle('active', k === id);
      if (tab)   tab.classList.toggle('active', k === id);
    });
  };

  /* ── Contact form ──────────────────────── */
  window.doSubmit = function(e) {
    e.preventDefault();
    const fd  = new FormData(e.target);
    const sub = encodeURIComponent(`【無料AI診断依頼】${fd.get('co')} ${fd.get('name')}様`);
    const body = encodeURIComponent(
      `お名前: ${fd.get('name')}\n` +
      `店名・会社名: ${fd.get('co')}\n` +
      `メール: ${fd.get('email')}\n` +
      `電話: ${fd.get('tel')}\n` +
      `業種: ${fd.get('ind')}\n` +
      `HP URL: ${fd.get('url')}\n\n` +
      `お問い合わせ:\n${fd.get('msg')}`
    );
    window.location.href = `mailto:hpadviser11@gmail.com?subject=${sub}&body=${body}`;
    const cForm    = document.getElementById('cForm');
    const fSuccess = document.getElementById('fSuccess');
    if (cForm)    cForm.style.display    = 'none';
    if (fSuccess) fSuccess.style.display = 'block';
  };

  /* ── Mobile nav ────────────────────────── */
  let navOpen = false;
  window.toggleNav = function() {
    const nav = document.querySelector('.nav');
    navOpen = !navOpen;
    if (navOpen) {
      Object.assign(nav.style, {
        display: 'flex', flexDirection: 'column', position: 'absolute',
        top: '66px', left: '0', right: '0', background: '#fff',
        padding: '12px 20px 18px', borderTop: '1px solid #dde3ed',
        boxShadow: '0 8px 28px rgba(0,0,0,.08)', zIndex: '999', gap: '3px'
      });
      nav.querySelectorAll('a').forEach(a => a.style.display = 'block');
    } else {
      nav.removeAttribute('style');
    }
  };
  document.querySelectorAll('.nav a').forEach(a => {
    a.addEventListener('click', () => {
      if (window.innerWidth <= 980) {
        const nav = document.querySelector('.nav');
        nav.removeAttribute('style');
        navOpen = false;
      }
    });
  });

});
