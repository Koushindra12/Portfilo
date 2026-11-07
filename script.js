/* ============================================
   Koushindra Kumar — Portfolio JS
   Premium Full Stack Developer Portfolio
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ──────────────────────────────────────────
     1. LOADER
  ────────────────────────────────────────── */
  const loader = document.getElementById('loader');
  window.addEventListener('load', () => {
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
      // trigger hero reveal after load
      document.querySelectorAll('.hero .reveal, .hero .reveal-right').forEach(el => {
        el.style.transitionDelay = '0.2s';
        el.classList.add('revealed');
      });
    }, 1800);
  });

  /* ──────────────────────────────────────────
     2. PARTICLES CANVAS
  ────────────────────────────────────────── */
  const canvas = document.getElementById('particlesCanvas');
  const ctx    = canvas.getContext('2d');
  let particles = [];
  let animId;

  function resizeCanvas() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  class Particle {
    constructor() { this.reset(); }
    reset() {
      this.x     = Math.random() * canvas.width;
      this.y     = Math.random() * canvas.height;
      this.r     = Math.random() * 1.5 + 0.3;
      this.dx    = (Math.random() - 0.5) * 0.35;
      this.dy    = (Math.random() - 0.5) * 0.35;
      this.alpha = Math.random() * 0.5 + 0.1;
      this.color = ['#6c63ff','#a855f7','#06b6d4','#f472b6'][Math.floor(Math.random() * 4)];
    }
    update() {
      this.x += this.dx;
      this.y += this.dy;
      if (this.x < 0 || this.x > canvas.width)  this.dx *= -1;
      if (this.y < 0 || this.y > canvas.height)  this.dy *= -1;
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color;
      ctx.globalAlpha = this.alpha;
      ctx.fill();
      ctx.globalAlpha = 1;
    }
  }

  function initParticles() {
    particles = [];
    const count = Math.min(80, Math.floor((canvas.width * canvas.height) / 12000));
    for (let i = 0; i < count; i++) particles.push(new Particle());
  }

  function drawConnections() {
    const maxDist = 120;
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d  = Math.sqrt(dx * dx + dy * dy);
        if (d < maxDist) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(108,99,255,${0.12 * (1 - d / maxDist)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
  }

  function animateParticles() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawConnections();
    particles.forEach(p => { p.update(); p.draw(); });
    animId = requestAnimationFrame(animateParticles);
  }

  initParticles();
  animateParticles();
  window.addEventListener('resize', initParticles);

  /* ──────────────────────────────────────────
     3. CUSTOM CURSOR
  ────────────────────────────────────────── */
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  let mouseX = 0, mouseY = 0;
  let followerX = 0, followerY = 0;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  (function animateCursor() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    requestAnimationFrame(animateCursor);
  })();

  document.querySelectorAll('a, button, .skill-card, .project-card, .cert-card, .contact-item').forEach(el => {
    el.addEventListener('mouseenter', () => follower.classList.add('hovered'));
    el.addEventListener('mouseleave', () => follower.classList.remove('hovered'));
  });

  /* ──────────────────────────────────────────
     4. NAVBAR — SCROLL + HAMBURGER
  ────────────────────────────────────────── */
  const navbar    = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navMenu   = document.getElementById('navMenu');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 40);
  });

  hamburger.addEventListener('click', () => {
    const open = navMenu.classList.toggle('open');
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', open);
  });

  // Close menu on link click
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      navMenu.classList.remove('open');
      hamburger.classList.remove('active');
      hamburger.setAttribute('aria-expanded', false);
    });
  });

  /* ──────────────────────────────────────────
     5. ACTIVE NAV HIGHLIGHTING
  ────────────────────────────────────────── */
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  const activateLink = () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
    });
    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === current);
    });
  };

  window.addEventListener('scroll', activateLink, { passive: true });

  /* ──────────────────────────────────────────
<<<<<<< HEAD
     6. LIGHT THEME — PERMANENT DEFAULT
  ────────────────────────────────────────── */
  // Light theme is permanently set. No toggle functionality needed.
  document.documentElement.setAttribute('data-theme', 'light');
  localStorage.removeItem('kk-theme');
=======
     6. DARK / LIGHT MODE TOGGLE
  ────────────────────────────────────────── */
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon   = document.getElementById('themeIcon');
  const html        = document.documentElement;

  const savedTheme = localStorage.getItem('kk-theme') || 'dark';
  html.setAttribute('data-theme', savedTheme);
  themeIcon.className = savedTheme === 'dark' ? 'fas fa-moon' : 'fas fa-sun';

  themeToggle.addEventListener('click', () => {
    const isDark = html.getAttribute('data-theme') === 'dark';
    const next   = isDark ? 'light' : 'dark';
    html.setAttribute('data-theme', next);
    localStorage.setItem('kk-theme', next);
    themeIcon.className = next === 'dark' ? 'fas fa-moon' : 'fas fa-sun';
  });
>>>>>>> 51adaa254985e4533926d5fc2f8357313cf399a7

  /* ──────────────────────────────────────────
     7. TYPING ANIMATION
  ────────────────────────────────────────── */
  const typedEl = document.getElementById('typedText');
  const roles   = [
    'Full Stack Developer',
    'Python Developer',
    'Frontend Engineer',
    'Problem Solver',
    'Open Source Enthusiast'
  ];
  let roleIdx   = 0;
  let charIdx   = 0;
  let isDeleting = false;
  let typeDelay  = 100;

  function type() {
    const current = roles[roleIdx];
    if (isDeleting) {
      typedEl.textContent = current.slice(0, --charIdx);
      typeDelay = 50;
    } else {
      typedEl.textContent = current.slice(0, ++charIdx);
      typeDelay = 100;
    }

    if (!isDeleting && charIdx === current.length) {
      isDeleting = true;
      typeDelay  = 1800;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      roleIdx    = (roleIdx + 1) % roles.length;
      typeDelay  = 400;
    }
    setTimeout(type, typeDelay);
  }

  setTimeout(type, 2200);

  /* ──────────────────────────────────────────
     8. SCROLL REVEAL
  ────────────────────────────────────────── */
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right').forEach(el => {
    revealObserver.observe(el);
  });

  /* ──────────────────────────────────────────
     9. ANIMATED COUNTERS
  ────────────────────────────────────────── */
  const counters = document.querySelectorAll('.stat-number[data-target]');

  const counterObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el     = entry.target;
        const target = parseInt(el.dataset.target);
        const step   = Math.ceil(target / 60);
        let current  = 0;
        const tick   = () => {
          current = Math.min(current + step, target);
          el.textContent = current;
          if (current < target) requestAnimationFrame(tick);
        };
        tick();
        counterObserver.unobserve(el);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => counterObserver.observe(c));

  /* ──────────────────────────────────────────
     10. SKILLS TABS
  ────────────────────────────────────────── */
  const skillTabs  = document.querySelectorAll('.skill-tab');
  const skillCards = document.querySelectorAll('.skill-card');

  function activateTab(tab) {
    const target = tab.dataset.tab;
    skillTabs.forEach(t  => t.classList.toggle('active', t === tab));
    skillCards.forEach(card => {
      const match = target === 'all' || card.dataset.category === target;
      card.classList.toggle('active', match);
    });
    // Animate skill bars
    setTimeout(() => animateSkillBars(), 100);
  }

  skillTabs.forEach(tab => tab.addEventListener('click', () => activateTab(tab)));

  function animateSkillBars() {
    document.querySelectorAll('.skill-card.active .skill-bar-fill').forEach(bar => {
      bar.style.width = (bar.dataset.width || 0) + '%';
    });
  }

  // Init bars for active (frontend) tab
  setTimeout(animateSkillBars, 2200);

  /* ──────────────────────────────────────────
     11. PROJECT FILTER
  ────────────────────────────────────────── */
  const filterBtns    = document.querySelectorAll('.filter-btn');
  const projectCards  = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;
      projectCards.forEach(card => {
        const cats = card.dataset.filter || '';
        const show = filter === 'all' || cats.includes(filter);
        card.style.display = show ? '' : 'none';
      });
    });
  });

  /* ──────────────────────────────────────────
     12. PROJECT CARD 3D TILT
  ────────────────────────────────────────── */
  projectCards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect    = card.getBoundingClientRect();
      const x       = e.clientX - rect.left;
      const y       = e.clientY - rect.top;
      const cx      = rect.width / 2;
      const cy      = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -6;
      const rotateY = ((x - cx) / cx) * 6;
      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ──────────────────────────────────────────
<<<<<<< HEAD
     12b. HERO IMAGE 3D TILT
  ────────────────────────────────────────── */
  const heroImgWrapper = document.getElementById('heroImgWrapper');
  if (heroImgWrapper && window.matchMedia('(hover: hover)').matches) {
    heroImgWrapper.addEventListener('mousemove', e => {
      const rect    = heroImgWrapper.getBoundingClientRect();
      const x       = e.clientX - rect.left;
      const y       = e.clientY - rect.top;
      const cx      = rect.width / 2;
      const cy      = rect.height / 2;
      const rotX    = ((y - cy) / cy) * -10;
      const rotY    = ((x - cx) / cx) * 10;
      heroImgWrapper.style.transform =
        `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) scale(1.02)`;
    });
    heroImgWrapper.addEventListener('mouseleave', () => {
      heroImgWrapper.style.transform = '';
    });
  }

  /* ──────────────────────────────────────────
     12c. SKILL CARD 3D TILT
  ────────────────────────────────────────── */
  document.querySelectorAll('.skill-card').forEach(card => {
    if (!window.matchMedia('(hover: hover)').matches) return;
    card.addEventListener('mousemove', e => {
      const rect  = card.getBoundingClientRect();
      const x     = e.clientX - rect.left;
      const y     = e.clientY - rect.top;
      const cx    = rect.width / 2;
      const cy    = rect.height / 2;
      const rotX  = ((y - cy) / cy) * -5;
      const rotY  = ((x - cx) / cx) * 5;
      card.style.transform =
        `perspective(600px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-6px) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ──────────────────────────────────────────
     12d. RE-APPLY 3D TILT TO NEW PROJECT CARDS
  ────────────────────────────────────────── */
  // Re-query all project cards (including the newly added SUG-Exam card)
  document.querySelectorAll('.project-card').forEach(card => {
    if (card._tiltBound) return; // prevent duplicate listeners
    card._tiltBound = true;
    if (!window.matchMedia('(hover: hover)').matches) return;
    card.addEventListener('mousemove', e => {
      const rect    = card.getBoundingClientRect();
      const x       = e.clientX - rect.left;
      const y       = e.clientY - rect.top;
      const cx      = rect.width / 2;
      const cy      = rect.height / 2;
      const rotateX = ((y - cy) / cy) * -6;
      const rotateY = ((x - cx) / cx) * 6;
      card.style.transform =
        `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  /* ──────────────────────────────────────────
=======
>>>>>>> 51adaa254985e4533926d5fc2f8357313cf399a7
     13. CONTACT FORM
  ────────────────────────────────────────── */
  const contactForm = document.getElementById('contactForm');
  const submitBtn   = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');

  contactForm.addEventListener('submit', e => {
    e.preventDefault();
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    submitBtn.disabled  = true;

    setTimeout(() => {
      submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
      submitBtn.disabled  = false;
      formSuccess.classList.add('show');
      contactForm.reset();
      setTimeout(() => formSuccess.classList.remove('show'), 5000);
    }, 1500);
  });

  /* ──────────────────────────────────────────
     14. BACK TO TOP
  ────────────────────────────────────────── */
  const backToTop = document.getElementById('backToTop');

  window.addEventListener('scroll', () => {
    backToTop.classList.toggle('visible', window.scrollY > 500);
  }, { passive: true });

  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* ──────────────────────────────────────────
     15. SKILL BAR ON SECTION ENTER
  ────────────────────────────────────────── */
  const skillSection = document.getElementById('skills');
  let skillsAnimated = false;

  const skillSectionObserver = new IntersectionObserver(entries => {
    if (entries[0].isIntersecting && !skillsAnimated) {
      skillsAnimated = true;
      animateSkillBars();
    }
  }, { threshold: 0.2 });

  if (skillSection) skillSectionObserver.observe(skillSection);

}); // end DOMContentLoaded