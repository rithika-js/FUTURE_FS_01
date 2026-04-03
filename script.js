/* ============================================
   RUBY PORTFOLIO — script.js
   Full Stack Web Developer Portfolio
   ============================================ */

'use strict';

/* ─────────────────────────────────────────────
   1. LOADER
───────────────────────────────────────────── */
(function initLoader() {
  const loader = document.getElementById('loader');
  const fill = document.getElementById('loaderFill');
  document.body.classList.add('loading');

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 18;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      fill.style.width = '100%';
      setTimeout(() => {
        loader.classList.add('hidden');
        document.body.classList.remove('loading');
        triggerHeroAnimations();
      }, 400);
    }
    fill.style.width = progress + '%';
  }, 60);
})();


/* ─────────────────────────────────────────────
   2. CUSTOM CURSOR
───────────────────────────────────────────── */
(function initCursor() {
  const cursor = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  if (!cursor || !ring) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX;
    my = e.clientY;
    cursor.style.left = mx + 'px';
    cursor.style.top = my + 'px';
  });

  // Smooth trailing ring
  function animateRing() {
    rx += (mx - rx) * 0.18;
    ry += (my - ry) * 0.18;
    ring.style.left = rx + 'px';
    ring.style.top = ry + 'px';
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effect on interactive elements
  const hoverTargets = 'a, button, input, textarea, .skill-card, .project-card, .social-icon, .proj-btn, .btn';
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest(hoverTargets)) {
      cursor.classList.add('hovered');
      ring.classList.add('hovered');
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest(hoverTargets)) {
      cursor.classList.remove('hovered');
      ring.classList.remove('hovered');
    }
  });
})();


/* ─────────────────────────────────────────────
   3. NAVIGATION
───────────────────────────────────────────── */
(function initNav() {
  const nav = document.getElementById('nav');
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  // Scroll behavior
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveLink();
  });

  // Hamburger toggle
  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      navMenu.classList.toggle('open');
      document.body.style.overflow = navMenu.classList.contains('open') ? 'hidden' : '';
    });
    // Close on link click
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
    // Close on outside click
    document.addEventListener('click', (e) => {
      if (!nav.contains(e.target) && navMenu.classList.contains('open')) {
        hamburger.classList.remove('open');
        navMenu.classList.remove('open');
        document.body.style.overflow = '';
      }
    });
  }

  // Active link tracking
  function updateActiveLink() {
    const sections = document.querySelectorAll('section[id]');
    let current = '';
    sections.forEach(section => {
      if (window.scrollY >= section.offsetTop - 120) {
        current = section.getAttribute('id');
      }
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.getAttribute('href') === '#' + current);
    });
  }
})();


/* ─────────────────────────────────────────────
   4. HERO ANIMATIONS
───────────────────────────────────────────── */
function triggerHeroAnimations() {
  const reveals = document.querySelectorAll('.hero .reveal');
  reveals.forEach((el, i) => {
    const delay = parseInt(el.dataset.delay) || i * 100;
    setTimeout(() => el.classList.add('visible'), delay);
  });
}


/* ─────────────────────────────────────────────
   5. TYPING EFFECT
───────────────────────────────────────────── */
(function initTyping() {
  const el = document.getElementById('dynamicText');
  if (!el) return;

  const phrases = [
    'amazing websites.',
    'full-stack apps.',
    'REST APIs.',
    'React UIs.',
    'fast experiences.',
    'clean code.',
  ];

  let phraseIdx = 0;
  let charIdx = 0;
  let isDeleting = false;
  let delay = 120;

  function type() {
    const current = phrases[phraseIdx];
    if (isDeleting) {
      el.textContent = current.substring(0, charIdx - 1);
      charIdx--;
      delay = 60;
    } else {
      el.textContent = current.substring(0, charIdx + 1);
      charIdx++;
      delay = 120;
    }

    if (!isDeleting && charIdx === current.length) {
      delay = 1800;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
      delay = 400;
    }
    setTimeout(type, delay);
  }
  setTimeout(type, 2000); // start after loader
})();


/* ─────────────────────────────────────────────
   6. PARTICLE CANVAS
───────────────────────────────────────────── */
(function initParticles() {
  const canvas = document.getElementById('particleCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let particles = [];
  let W = canvas.width = window.innerWidth;
  let H = canvas.height = window.innerHeight;
  let mouse = { x: W / 2, y: H / 2 };

  window.addEventListener('resize', () => {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    init();
  });
  document.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
  });

  function Particle() {
    this.x = Math.random() * W;
    this.y = Math.random() * H;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.r = Math.random() * 1.8 + 0.3;
    this.alpha = Math.random() * 0.5 + 0.15;
    this.color = Math.random() > 0.6 ? '#ff6b9d' : '#ffd166';
  }

  Particle.prototype.update = function () {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0) this.x = W;
    if (this.x > W) this.x = 0;
    if (this.y < 0) this.y = H;
    if (this.y > H) this.y = 0;
  };

  Particle.prototype.draw = function () {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.globalAlpha = this.alpha;
    ctx.fill();
    ctx.globalAlpha = 1;
  };

  function init() {
    particles = [];
    const count = Math.min(80, Math.floor((W * H) / 12000));
    for (let i = 0; i < count; i++) particles.push(new Particle());
  }

  function drawConnections() {
    const maxDist = 110;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < maxDist) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = '#ff6b9d';
          ctx.globalAlpha = (1 - dist / maxDist) * 0.12;
          ctx.lineWidth = 0.5;
          ctx.stroke();
          ctx.globalAlpha = 1;
        }
      }
    }
  }

  function loop() {
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
    drawConnections();
    requestAnimationFrame(loop);
  }

  init();
  loop();
})();


/* ─────────────────────────────────────────────
   7. SCROLL REVEAL
───────────────────────────────────────────── */
(function initScrollReveal() {
  const targets = document.querySelectorAll(
    '.about-grid, .about-text p, .skill-card, .project-card, .cinfo-item, .contact-form, .stat, .float-badge'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, entry.target.dataset.revealDelay || 0);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  targets.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = 'opacity 0.65s ease, transform 0.65s ease';
    // Stagger siblings
    const siblings = el.parentElement ? [...el.parentElement.children] : [];
    const siblingsIdx = siblings.indexOf(el);
    el.style.transitionDelay = (siblingsIdx * 0.08) + 's';
    observer.observe(el);
  });
})();


/* ─────────────────────────────────────────────
   8. COUNTING ANIMATION (STATS)
───────────────────────────────────────────── */
(function initCounters() {
  const counters = document.querySelectorAll('.count[data-target]');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target);
        let current = 0;
        const duration = 1500;
        const step = target / (duration / 16);

        const timer = setInterval(() => {
          current += step;
          if (current >= target) {
            current = target;
            clearInterval(timer);
          }
          el.textContent = Math.floor(current);
        }, 16);

        observer.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
})();


/* ─────────────────────────────────────────────
   9. CONTACT FORM VALIDATION
───────────────────────────────────────────── */
(function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  const fields = [
    { id: 'fname', errId: 'fnameErr', validate: (v) => v.trim().length >= 2 },
    { id: 'femail', errId: 'femailErr', validate: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) },
    { id: 'fsubject', errId: 'fsubjectErr', validate: (v) => v.trim().length >= 3 },
    { id: 'fmessage', errId: 'fmessageErr', validate: (v) => v.trim().length >= 10 },
  ];

  // Live validation feedback
  fields.forEach(({ id, errId, validate }) => {
    const input = document.getElementById(id);
    const err = document.getElementById(errId);
    if (!input || !err) return;
    input.addEventListener('blur', () => {
      if (!validate(input.value)) {
        input.classList.add('error');
        err.classList.add('show');
      } else {
        input.classList.remove('error');
        err.classList.remove('show');
      }
    });
    input.addEventListener('input', () => {
      if (validate(input.value)) {
        input.classList.remove('error');
        err.classList.remove('show');
      }
    });
  });

  // Submit
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    let valid = true;

    fields.forEach(({ id, errId, validate }) => {
      const input = document.getElementById(id);
      const err = document.getElementById(errId);
      if (!input || !err) return;
      if (!validate(input.value)) {
        input.classList.add('error');
        err.classList.add('show');
        valid = false;
      } else {
        input.classList.remove('error');
        err.classList.remove('show');
      }
    });

    if (!valid) return;

    const btn = document.getElementById('submitBtn');
    btn.disabled = true;
    btn.textContent = 'Sending...';
    btn.style.opacity = '0.7';

    // Simulate sending
    setTimeout(() => {
      btn.textContent = 'Send Message ✉️';
      btn.disabled = false;
      btn.style.opacity = '1';
      form.reset();
      const success = document.getElementById('formSuccess');
      if (success) {
        success.classList.add('show');
        setTimeout(() => success.classList.remove('show'), 5000);
      }
    }, 1800);
  });
})();


/* ─────────────────────────────────────────────
   10. SMOOTH SCROLL FOR NAV LINKS
───────────────────────────────────────────── */
(function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
})();


/* ─────────────────────────────────────────────
   11. BACK TO TOP
───────────────────────────────────────────── */
(function initBackToTop() {
  const btn = document.getElementById('backTop');
  if (!btn) return;
  window.addEventListener('scroll', () => {
    btn.style.opacity = window.scrollY > 500 ? '1' : '0.3';
  });
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
})();


/* ─────────────────────────────────────────────
   12. PROJECT CARD TILT EFFECT
───────────────────────────────────────────── */
(function initTilt() {
  const cards = document.querySelectorAll('.project-card, .skill-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      const rotX = -(y / rect.height) * 6;
      const rotY = (x / rect.width) * 6;
      card.style.transform = `translateY(-5px) perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();


/* ─────────────────────────────────────────────
   13. SECTION HIGHLIGHT GLOW ON SCROLL
───────────────────────────────────────────── */
(function initSectionGlow() {
  const sections = document.querySelectorAll('section');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.outline = 'none';
      }
    });
  }, { threshold: 0.2 });
  sections.forEach(s => observer.observe(s));
})();


/* ─────────────────────────────────────────────
   END OF SCRIPT.JS
───────────────────────────────────────────── */
console.log('%c✨ Ruby Portfolio', 'color:#ff6b9d;font-size:20px;font-weight:bold;font-family:Georgia,serif');
console.log('%cBuilt with HTML · CSS · JavaScript', 'color:#ffd166;font-size:13px');
