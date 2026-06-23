/* ─────────────────────────────────────────────────────
   Swati Porwal Portfolio — Scripts
   ───────────────────────────────────────────────────── */

(function () {
  'use strict';

  /* ── Mobile Navigation ──────────────────────────── */
  const hamburger = document.querySelector('.hamburger');
  const nav = document.querySelector('nav.primary');

  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('open');
      nav.classList.toggle('open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen);
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        nav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });

    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!hamburger.contains(e.target) && !nav.contains(e.target)) {
        hamburger.classList.remove('open');
        nav.classList.remove('open');
        hamburger.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ── Scroll Reveal (Intersection Observer) ──────── */
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -40px 0px'
  });

  document.querySelectorAll('.reveal').forEach(el => {
    revealObserver.observe(el);
  });

  /* ── Staggered Children Reveal ──────────────────── */
  // Adds reveal-d1, reveal-d2… delays to siblings inside .stagger
  document.querySelectorAll('.stagger').forEach(parent => {
    parent.querySelectorAll(':scope > *').forEach((child, i) => {
      child.classList.add('reveal', `reveal-d${Math.min(i + 1, 4)}`);
      revealObserver.observe(child);
    });
  });

  /* ── Subtle Parallax on Hero Phones ─────────────── */
  const hp1 = document.querySelector('.hp1');
  const hp2 = document.querySelector('.hp2');

  if (hp1 && hp2) {
    const heroSection = document.querySelector('.hero');
    let ticking = false;

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          if (scrollY < 800) {
            const offset1 = scrollY * 0.08;
            const offset2 = scrollY * 0.12;
            hp1.style.transform = `translateY(${offset1}px)`;
            hp2.style.transform = `translateY(${offset2}px)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  /* ── Animated Number Counter ────────────────────── */
  function animateCounter(el) {
    const target = parseFloat(el.dataset.target);
    const suffix = el.dataset.suffix || '';
    const duration = 1400;
    const start = performance.now();
    const isDecimal = String(target).includes('.');

    function step(now) {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      el.textContent = (isDecimal ? current.toFixed(1) : Math.floor(current)) + suffix;
      if (progress < 1) requestAnimationFrame(step);
      else el.textContent = (isDecimal ? target.toFixed(1) : target) + suffix;
    }
    requestAnimationFrame(step);
  }

  const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        counterObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  document.querySelectorAll('[data-target]').forEach(el => {
    counterObserver.observe(el);
  });

  /* ── Subtle aurora parallax (desktop) ───────────── */
  const auroraWrap = document.querySelector('.hero-aurora');
  const a1 = document.querySelector('.aurora.a1');
  const a2 = document.querySelector('.aurora.a2');
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ── Faint amber cursor glow (desktop) ───────────── */
  if (!prefersReduced && finePointer) {
    const glow = document.createElement('div');
    glow.className = 'cursor-glow';
    glow.setAttribute('aria-hidden', 'true');
    document.body.appendChild(glow);
    document.body.classList.add('is-cursor-glow');

    let tx = window.innerWidth / 2;
    let ty = window.innerHeight / 2;
    let cx = tx;
    let cy = ty;

    document.addEventListener('mousemove', (e) => {
      tx = e.clientX;
      ty = e.clientY;
      glow.style.opacity = '';
    }, { passive: true });

    document.addEventListener('mouseleave', () => {
      glow.style.opacity = '0';
    }, { passive: true });

    const followGlow = () => {
      cx += (tx - cx) * 0.14;
      cy += (ty - cy) * 0.14;
      glow.style.left = `${cx}px`;
      glow.style.top = `${cy}px`;
      requestAnimationFrame(followGlow);
    };
    requestAnimationFrame(followGlow);
  }

  if (auroraWrap && a1 && a2 && !prefersReduced && finePointer) {
    auroraWrap.closest('.hero')?.addEventListener('mousemove', (e) => {
      const rect = auroraWrap.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      a1.style.transform = `translate(${x * 18}px, ${y * 14}px)`;
      a2.style.transform = `translate(${x * -12}px, ${y * -10}px)`;
    }, { passive: true });
  }

  /* ── Rotating headline word ─────────────────────── */
  const rotator = document.getElementById('rotator');
  if (rotator) {
    const words = ['ship', 'scale', 'convert', 'last', 'delight'];
    let i = 0;
    setInterval(() => {
      rotator.classList.add('swap');
      setTimeout(() => {
        i = (i + 1) % words.length;
        rotator.textContent = words[i];
        rotator.classList.remove('swap');
      }, 350);
    }, 2400);
  }

  /* ── Project cards (expand on touch + cover video) ─ */
  const projectCards = document.querySelectorAll('.project-card');

  projectCards.forEach(card => {
    const video = card.querySelector('.cover-video');

    const playVideo = () => {
      if (!video) return;
      video.play().catch(() => {});
    };
    const pauseVideo = () => {
      if (!video) return;
      video.pause();
      video.currentTime = 0;
    };

    card.addEventListener('mouseenter', playVideo);

    card.addEventListener('mouseleave', () => {
      pauseVideo();
      if (window.matchMedia('(hover: hover)').matches) {
        card.classList.remove('is-expanded');
        card.setAttribute('aria-expanded', 'false');
      }
    });

    card.addEventListener('click', (e) => {
      if (e.target.closest('a')) return;
      const hasHover = window.matchMedia('(hover: hover)').matches;
      if (hasHover) return;

      const wasExpanded = card.classList.contains('is-expanded');
      projectCards.forEach(c => {
        c.classList.remove('is-expanded');
        c.setAttribute('aria-expanded', 'false');
        c.querySelector('.cover-video')?.pause();
      });
      if (!wasExpanded) {
        card.classList.add('is-expanded');
        card.setAttribute('aria-expanded', 'true');
        playVideo();
      }
    });

    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const nowExpanded = card.classList.toggle('is-expanded');
        card.setAttribute('aria-expanded', nowExpanded ? 'true' : 'false');
        if (nowExpanded) playVideo();
        else pauseVideo();
      }
      if (e.key === 'Escape') {
        card.classList.remove('is-expanded');
        card.setAttribute('aria-expanded', 'false');
        pauseVideo();
      }
    });

    card.setAttribute('aria-expanded', 'false');
  });

  /* Expand + scroll to project from URL hash */
  function openProjectFromHash() {
    const id = window.location.hash.replace('#', '');
    if (!id) return;
    const card = document.getElementById(id);
    if (!card?.classList.contains('project-card')) return;

    projectCards.forEach(c => {
      c.classList.remove('is-expanded');
      c.setAttribute('aria-expanded', 'false');
    });
    card.classList.add('is-expanded');
    card.setAttribute('aria-expanded', 'true');
    card.querySelector('.cover-video')?.play().catch(() => {});

    requestAnimationFrame(() => {
      card.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
    });
  }
  openProjectFromHash();
  window.addEventListener('hashchange', openProjectFromHash);

  /* ── Topbar shadow on scroll ────────────────────── */
  const topbar = document.querySelector('header.topbar');
  if (topbar) {
    const onScroll = () => {
      topbar.classList.toggle('scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ── Scroll progress bar ────────────────────────── */
  const progress = document.createElement('div');
  progress.className = 'scroll-progress';
  progress.setAttribute('aria-hidden', 'true');
  document.body.appendChild(progress);

  let progressTicking = false;
  const updateProgress = () => {
    const doc = document.documentElement;
    const max = doc.scrollHeight - doc.clientHeight || 1;
    const ratio = Math.min(Math.max(doc.scrollTop / max, 0), 1);
    progress.style.width = (ratio * 100).toFixed(2) + '%';
    progressTicking = false;
  };
  updateProgress();
  window.addEventListener('scroll', () => {
    if (!progressTicking) {
      requestAnimationFrame(updateProgress);
      progressTicking = true;
    }
  }, { passive: true });
  window.addEventListener('resize', updateProgress, { passive: true });

  /* ── 3D tilt on cards + magnetic buttons (desktop) ─ */
  if (!prefersReduced && finePointer) {
    document.querySelectorAll('.work-card, .pillar').forEach(card => {
      card.classList.add('tilt-card');
      let raf = null;
      card.addEventListener('mousemove', (e) => {
        const r = card.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        if (raf) cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          card.style.transform =
            `perspective(820px) rotateX(${(-py * 4).toFixed(2)}deg) rotateY(${(px * 5).toFixed(2)}deg) translateY(-4px)`;
        });
      }, { passive: true });
      card.addEventListener('mouseleave', () => {
        if (raf) cancelAnimationFrame(raf);
        card.style.transform = '';
      });
    });

    document.querySelectorAll('.btn-primary').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const mx = e.clientX - r.left - r.width / 2;
        const my = e.clientY - r.top - r.height / 2;
        btn.style.transform = `translate(${(mx * 0.18).toFixed(1)}px, ${(my * 0.32 - 3).toFixed(1)}px)`;
      }, { passive: true });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

})();
