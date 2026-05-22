/* ================================================
   FUTURESOFT — PRODUCTION JAVASCRIPT
   Author: FutureSoft Dev Team
   ================================================ */

'use strict';

/* =============================================
   UTILITY HELPERS
   ============================================= */
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const raf = requestAnimationFrame;

/* =============================================
   LOADER
   ============================================= */
function initLoader() {
  const loader = $('#loader');
  if (!loader) return;

  // Hide loader after fill animation + small delay
  setTimeout(() => {
    loader.classList.add('hidden');
    document.body.style.overflow = '';
    // Trigger hero entrance
    heroEntrance();
  }, 2400);

  // Prevent scroll while loading
  document.body.style.overflow = 'hidden';
}

/* =============================================
   CUSTOM CURSOR
   ============================================= */
function initCursor() {
  const dot = $('#cursor-dot');
  const outline = $('#cursor-outline');
  if (!dot || !outline) return;

  let mx = 0, my = 0;
  let ox = 0, oy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
    // Dot follows immediately
    dot.style.left = mx + 'px';
    dot.style.top = my + 'px';
  });

  // Outline follows with lag
  function animateOutline() {
    ox += (mx - ox) * 0.18;
    oy += (my - oy) * 0.18;
    outline.style.left = ox + 'px';
    outline.style.top = oy + 'px';
    raf(animateOutline);
  }
  animateOutline();

  document.addEventListener('mouseleave', () => {
    dot.style.opacity = '0';
    outline.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    dot.style.opacity = '1';
    outline.style.opacity = '1';
  });
}

/* =============================================
   SCROLL PROGRESS BAR
   ============================================= */
function initScrollProgress() {
  const bar = $('#scroll-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (scrollTop / docHeight * 100) + '%';
  }, { passive: true });
}

/* =============================================
   NAVBAR
   ============================================= */
function initNavbar() {
  const nav = $('#navbar');
  const hamburger = $('#hamburger');
  const mobileNav = $('#mobile-nav');
  const mobileClose = $('#mobile-nav-close');
  const mobileLinks = $$('.mobile-link');
  const navLinks = $$('.nav-link');

  // Scroll effect
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
    updateActiveLink();
  }, { passive: true });

  // Hamburger toggle
  function openMobile() {
    mobileNav.classList.add('open');
    hamburger.classList.add('open');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeMobile() {
    mobileNav.classList.remove('open');
    hamburger.classList.remove('open');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger?.addEventListener('click', () => {
    mobileNav.classList.contains('open') ? closeMobile() : openMobile();
  });
  mobileClose?.addEventListener('click', closeMobile);
  mobileLinks.forEach(l => l.addEventListener('click', closeMobile));

  // ESC key closes mobile nav
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeMobile();
  });

  // Active link on scroll
  const sections = $$('section[id]');
  function updateActiveLink() {
    const scrollY = window.scrollY + 120;
    sections.forEach(section => {
      if (
        scrollY >= section.offsetTop &&
        scrollY < section.offsetTop + section.offsetHeight
      ) {
        navLinks.forEach(l => l.classList.remove('active'));
        const link = $(`a[href="#${section.id}"]`, nav);
        link?.classList.add('active');
      }
    });
  }

  // Smooth click
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const href = a.getAttribute('href');
      if (href === '#') return;
      const target = $(href);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* =============================================
   HERO TYPING ANIMATION
   ============================================= */
function initTyping() {
  const el = $('#typed-text');
  if (!el) return;

  const words = ['Games,', 'Websites', 'Mobile Apps,'];
  let wordIdx = 0, charIdx = 0, deleting = false;

  function type() {
    const word = words[wordIdx];
    if (deleting) {
      el.textContent = word.substring(0, charIdx--);
    } else {
      el.textContent = word.substring(0, charIdx++);
    }

    let speed = deleting ? 60 : 100;

    if (!deleting && charIdx > word.length) {
      speed = 1800;
      deleting = true;
    } else if (deleting && charIdx < 0) {
      deleting = false;
      wordIdx = (wordIdx + 1) % words.length;
      speed = 400;
    }

    setTimeout(type, speed);
  }

  setTimeout(type, 800);
}

/* =============================================
   ANIMATED COUNTERS
   ============================================= */
function initCounters() {
  const counters = $$('.counter');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = parseInt(el.dataset.target, 10);
      let current = 0;
      const step = Math.ceil(target / 60);

      const timer = setInterval(() => {
        current = Math.min(current + step, target);
        el.textContent = current;
        if (current >= target) clearInterval(timer);
      }, 25);

      observer.unobserve(el);
    });
  }, { threshold: 0.4 });

  counters.forEach(c => observer.observe(c));
}

/* =============================================
   PARTICLES CANVAS
   ============================================= */
function initParticles() {
  const canvas = $('#particles-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let W, H, particles = [];

  function resize() {
    W = canvas.width = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
  }
  window.addEventListener('resize', resize, { passive: true });
  resize();

  // Create particles
  for (let i = 0; i < 100; i++) {
    particles.push({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 1.5 + 0.3,
      dx: (Math.random() - 0.5) * 0.4,
      dy: (Math.random() - 0.5) * 0.4,
      alpha: Math.random() * 0.5 + 0.1,
    });
  }

  let mouseX = -9999, mouseY = -9999;
  canvas.addEventListener('mousemove', e => {
    const rect = canvas.getBoundingClientRect();
    mouseX = e.clientX - rect.left;
    mouseY = e.clientY - rect.top;
  });

  function draw() {
    ctx.clearRect(0, 0, W, H);

    particles.forEach((p, i) => {
      p.x += p.dx;
      p.y += p.dy;
      if (p.x < 0 || p.x > W) p.dx *= -1;
      if (p.y < 0 || p.y > H) p.dy *= -1;

      // Mouse repel
      const dist = Math.hypot(p.x - mouseX, p.y - mouseY);
      if (dist < 80) {
        const angle = Math.atan2(p.y - mouseY, p.x - mouseX);
        p.x += Math.cos(angle) * 1.5;
        p.y += Math.sin(angle) * 1.5;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 229, 255, ${p.alpha})`;
      ctx.fill();

      // Draw lines to nearby particles
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 100) {
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.strokeStyle = `rgba(0, 229, 255, ${0.06 * (1 - d / 100)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    });

    raf(draw);
  }
  draw();
}

/* =============================================
   HERO ENTRANCE GSAP
   ============================================= */
function heroEntrance() {
  if (typeof gsap === 'undefined') return;

  gsap.from('.hero-badge', { opacity: 0, y: 30, duration: 0.6, ease: 'power3.out' });
  gsap.from('.hero-title', { opacity: 0, y: 40, duration: 0.8, delay: 0.2, ease: 'power3.out' });
  gsap.from('.hero-sub', { opacity: 0, y: 30, duration: 0.7, delay: 0.4, ease: 'power3.out' });
  gsap.from('.hero-ctas', { opacity: 0, y: 20, duration: 0.6, delay: 0.6, ease: 'power3.out' });
  gsap.from('.hero-stats', { opacity: 0, y: 20, duration: 0.6, delay: 0.8, ease: 'power3.out' });
  gsap.from('.scroll-indicator', { opacity: 0, y: -20, duration: 0.6, delay: 1.2, ease: 'power3.out' });
}

/* =============================================
   MOUSE PARALLAX
   ============================================= */
function initParallax() {
  const illustration = $('.hero-illustration');
  if (!illustration) return;

  document.addEventListener('mousemove', e => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;

    illustration.style.transform = `translate(${dx * -12}px, ${dy * -8}px)`;
  });
}

/* =============================================
   MAGNETIC BUTTONS
   ============================================= */
function initMagnetic() {
  const magnets = $$('.magnetic');

  magnets.forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const rect = btn.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) * 0.25;
      const dy = (e.clientY - cy) * 0.25;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

/* =============================================
   VANILLA TILT
   ============================================= */
function initTilt() {
  if (typeof VanillaTilt === 'undefined') return;

  VanillaTilt.init($$('[data-tilt]'), {
    max: 8,
    speed: 400,
    glare: false,
    scale: 1.02,
  });
}

/* =============================================
   PORTFOLIO FILTER
   ============================================= */
function initPortfolioFilter() {
  const buttons = $$('.filter-btn');
  const cards = $$('.bento-card');

  buttons.forEach(btn => {
    btn.addEventListener('click', () => {
      buttons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        if (match) {
          card.style.opacity = '1';
          card.style.transform = '';
          card.style.pointerEvents = '';
          card.style.display = '';
        } else {
          card.style.opacity = '0';
          card.style.transform = 'scale(0.95)';
          card.style.pointerEvents = 'none';
        }
      });
    });
  });
}

/* =============================================
   PROJECT MODAL
   ============================================= */
const modalData = {
  fps: {
    title: 'FPS Game',
    category: 'Game Development',
    desc: 'A next-generation multiplayer first-person shooter built in Unreal Engine 5 with hyper-realistic graphics, procedural environments, and real-time multiplayer architecture supporting up to 64 players.',
    tags: ['Unreal Engine 5', 'C++', 'Multiplayer', 'Netcode', 'Physics'],
  },
  ecom: {
    title: 'Ecommerce Website',
    category: 'Web Development',
    desc: 'A high-performance ecommerce platform built with Next.js and headless CMS architecture. Features AI-powered recommendations, real-time inventory, and advanced payment flows — resulting in +120% sales increase.',
    tags: ['Next.js', 'TypeScript', 'Stripe', 'Headless CMS', 'Redis'],
  },
  chat: {
    title: 'Mobile Chat App',
    category: 'Mobile Apps',
    desc: 'A real-time messaging app built with React Native and Firebase, featuring end-to-end encryption, voice & video calls, file sharing, and AI-powered smart replies across iOS and Android.',
    tags: ['React Native', 'Firebase', 'WebRTC', 'E2E Encryption', 'Push Notifications'],
  },
  ai: {
    title: 'AI Dashboard',
    category: 'AI Solutions',
    desc: 'A smart analytics dashboard powered by ML models for predictive insights. Reduced manual reporting by 60% and achieved 90% forecast accuracy across business KPIs and operational metrics.',
    tags: ['Python', 'TensorFlow', 'D3.js', 'FastAPI', 'PostgreSQL'],
  },
};

function openModal(key) {
  const data = modalData[key];
  if (!data) return;

  const overlay = $('#project-modal');
  const content = $('#modal-content');

  content.innerHTML = `
    <span class="section-tag">${data.category}</span>
    <h2>${data.title}</h2>
    <p>${data.desc}</p>
    <div class="modal-tags">
      ${data.tags.map(t => `<span>${t}</span>`).join('')}
    </div>
    <div style="margin-top:28px;">
      <a href="#contact" class="btn-primary" onclick="closeModal()">Start Similar Project <i class="fa-solid fa-arrow-right"></i></a>
    </div>
  `;

  overlay.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  const overlay = $('#project-modal');
  overlay.classList.remove('open');
  document.body.style.overflow = '';
}

// Make globally accessible
window.openModal = openModal;
window.closeModal = closeModal;

function initModal() {
  const overlay = $('#project-modal');
  const closeBtn = $('#modal-close');

  closeBtn?.addEventListener('click', closeModal);
  overlay?.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });
}

/* =============================================
   SWIPER TESTIMONIALS
   ============================================= */
function initSwiper() {
  if (typeof Swiper === 'undefined') return;

  new Swiper('.testimonials-swiper', {
    slidesPerView: 1,
    spaceBetween: 24,
    loop: true,
    autoplay: { delay: 4500, disableOnInteraction: false },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
    breakpoints: {
      640: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
    },
  });
}

/* =============================================
   AOS INIT
   ============================================= */
function initAOS() {
  if (typeof AOS === 'undefined') return;

  AOS.init({
    duration: 700,
    easing: 'ease-out-cubic',
    once: true,
    offset: 60,
  });
}

/* =============================================
   CONTACT FORM VALIDATION
   ============================================= */
function initContactForm() {
  const form = $('#contact-form');
  if (!form) return;

  const successEl = $('#form-success');

  function validate(name, value) {
    if (!value.trim()) return `${name} is required.`;
    if (name === 'Email' && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Please enter a valid email.';
    if (name === 'Message' && value.trim().length < 20) return 'Message must be at least 20 characters.';
    return '';
  }

  function showError(input, msg) {
    input.classList.add('error');
    const errEl = input.parentElement.querySelector('.field-error');
    if (errEl) errEl.textContent = msg;
  }

  function clearError(input) {
    input.classList.remove('error');
    const errEl = input.parentElement.querySelector('.field-error');
    if (errEl) errEl.textContent = '';
  }

  // Live validation
  $$('input, textarea', form).forEach(input => {
    input.addEventListener('blur', () => {
      const label = input.previousElementSibling?.previousElementSibling?.textContent
        || input.getAttribute('placeholder')
        || input.name;
      const err = validate(label, input.value);
      err ? showError(input, err) : clearError(input);
    });
    input.addEventListener('input', () => clearError(input));
  });

  form.addEventListener('submit', async e => {
    e.preventDefault();

    let valid = true;
    const fields = [
      { el: $('#fname'), name: 'Name' },
      { el: $('#femail'), name: 'Email' },
      { el: $('#fsubject'), name: 'Subject' },
      { el: $('#fmessage'), name: 'Message' },
    ];

    fields.forEach(({ el, name }) => {
      const err = validate(name, el.value);
      if (err) { showError(el, err); valid = false; }
      else clearError(el);
    });

    if (!valid) return;

    // Show loading state
    const btnText = $('.btn-text', form);
    const btnLoading = $('.btn-loading', form);
    btnText.style.display = 'none';
    btnLoading.style.display = 'flex';

    // Simulate network request
    await new Promise(r => setTimeout(r, 1800));

    btnText.style.display = '';
    btnLoading.style.display = 'none';
    form.reset();
    $$('input, textarea', form).forEach(el => clearError(el));

    successEl.style.display = 'flex';
    setTimeout(() => { successEl.style.display = 'none'; }, 5000);
  });
}

/* =============================================
   SCROLL-TRIGGERED GSAP ANIMATIONS
   ============================================= */
function initScrollAnimations() {
  if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  // Services header
  gsap.from('.services .section-header', {
    opacity: 0, y: 40, duration: 0.8,
    scrollTrigger: { trigger: '.services', start: 'top 80%' }
  });

  // CTA band
  gsap.from('.cta-band', {
    opacity: 0, y: 40, duration: 0.7,
    scrollTrigger: { trigger: '.cta-band', start: 'top 85%' }
  });

  // Footer brand
  gsap.from('.footer-brand', {
    opacity: 0, x: -30, duration: 0.7,
    scrollTrigger: { trigger: '.footer', start: 'top 90%' }
  });
}

/* =============================================
   MOUSE GLOW EFFECT
   ============================================= */
function initMouseGlow() {
  const glow = document.createElement('div');
  glow.style.cssText = `
    position: fixed;
    width: 300px; height: 300px;
    border-radius: 50%;
    background: radial-gradient(circle, rgba(0,229,255,0.04) 0%, transparent 70%);
    pointer-events: none;
    z-index: 1;
    transform: translate(-50%, -50%);
    transition: left 0.15s ease, top 0.15s ease;
  `;
  document.body.appendChild(glow);

  document.addEventListener('mousemove', e => {
    glow.style.left = e.clientX + 'px';
    glow.style.top = e.clientY + 'px';
  });
}

/* =============================================
   NEWSLETTER FORM
   ============================================= */
function initNewsletter() {
  const btn = $('.newsletter-btn');
  const input = $('.newsletter-form input');
  if (!btn || !input) return;

  btn.addEventListener('click', () => {
    if (!input.value.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value)) {
      input.style.borderColor = '#f87171';
      setTimeout(() => input.style.borderColor = '', 2000);
      return;
    }
    btn.innerHTML = '<i class="fa-solid fa-check"></i>';
    btn.style.background = '#34d399';
    input.value = '';
    setTimeout(() => {
      btn.innerHTML = '<i class="fa-solid fa-paper-plane"></i>';
      btn.style.background = '';
    }, 3000);
  });
}

/* =============================================
   SECTION TAG STAGGER (GSAP scroll)
   ============================================= */
function initSectionReveal() {
  if (typeof gsap === 'undefined') return;

  $$('.section-tag').forEach(tag => {
    gsap.from(tag, {
      opacity: 0, x: -20, duration: 0.6,
      scrollTrigger: { trigger: tag, start: 'top 90%' }
    });
  });
}

/* =============================================
   BENTO CARD HOVER PARALLAX
   ============================================= */
function initBentoHover() {
  $$('.bento-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
      card.style.transform = `perspective(1000px) rotateX(${-y}deg) rotateY(${x}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

/* =============================================
   TECH ITEM GLOW ON HOVER
   ============================================= */
function initTechHover() {
  $$('.tech-item').forEach(item => {
    item.addEventListener('mouseenter', () => {
      item.querySelectorAll('i').forEach(icon => {
        icon.style.filter = 'drop-shadow(0 0 10px #00e5ff)';
      });
    });
    item.addEventListener('mouseleave', () => {
      item.querySelectorAll('i').forEach(icon => {
        icon.style.filter = '';
      });
    });
  });
}

/* =============================================
   TIMELINE STAGGER
   ============================================= */
function initTimeline() {
  const items = $$('.timeline-item');
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateX(0)';
        }, i * 120);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  items.forEach(item => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-20px)';
    item.style.transition = 'all 0.5s ease';
    observer.observe(item);
  });
}

/* =============================================
   SERVICE CARD ICON ANIMATION ON HOVER
   ============================================= */
function initServiceCardAnim() {
  $$('.service-card').forEach(card => {
    const icon = card.querySelector('.card-icon i');
    if (!icon) return;
    card.addEventListener('mouseenter', () => {
      icon.style.transform = 'rotateY(360deg)';
      icon.style.transition = 'transform 0.6s ease';
    });
    card.addEventListener('mouseleave', () => {
      icon.style.transform = '';
    });
  });
}

/* =============================================
   MAIN INIT
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
  initLoader();
  initCursor();
  initScrollProgress();
  initNavbar();
  initTyping();
  initCounters();
  initParticles();
  initParallax();
  initMagnetic();
  initTilt();
  initPortfolioFilter();
  initModal();
  initSwiper();
  initAOS();
  initContactForm();
  initMouseGlow();
  initNewsletter();
  initBentoHover();
  initTechHover();
  initTimeline();
  initServiceCardAnim();

  // Defer GSAP scroll animations
  window.addEventListener('load', () => {
    initScrollAnimations();
    initSectionReveal();
  });
});

/* =============================================
   PERFORMANCE: PAUSE ANIMATIONS WHEN HIDDEN
   ============================================= */
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    document.querySelectorAll('[style*="animation"]').forEach(el => {
      el.style.animationPlayState = 'paused';
    });
  } else {
    document.querySelectorAll('[style*="animation"]').forEach(el => {
      el.style.animationPlayState = '';
    });
  }
});
