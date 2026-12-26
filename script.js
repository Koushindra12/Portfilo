/* ============================================================
   Koushindra Kumar — Portfolio Interactive Logic
   Clean, Lightweight & Accessible ES6+
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(pointer: fine)').matches;

  /* ──────────────────────────────────────────
     1. SCROLL PROGRESS & STICKY NAVBAR
  ────────────────────────────────────────── */
  const progressBar = document.getElementById('scrollProgress');
  const navbar = document.getElementById('navbar');
  const backToTop = document.getElementById('backToTop');
  const navLinks = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('main section[id]');

  function handleScroll() {
    const scrollY = window.scrollY;

    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    }

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollY > 24);
    }

    if (backToTop) {
      backToTop.classList.toggle('visible', scrollY > 450);
    }

    // Active section detection
    let currentId = 'home';
    const navOffset = (navbar ? navbar.offsetHeight : 72) + 80;
    sections.forEach(sec => {
      if (scrollY >= sec.offsetTop - navOffset) {
        currentId = sec.id;
      }
    });

    navLinks.forEach(link => {
      link.classList.toggle('active', link.dataset.section === currentId);
    });
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  if (backToTop) {
    backToTop.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  }

  /* ──────────────────────────────────────────
     2. MOBILE NAVIGATION MENU
  ────────────────────────────────────────── */
  const hamburger = document.getElementById('hamburger');
  const navMenu = document.getElementById('navMenu');

  function setMenuState(open) {
    if (!hamburger || !navMenu) return;
    navMenu.classList.toggle('open', open);
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', String(open));
    hamburger.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (hamburger && navMenu) {
    hamburger.addEventListener('click', () => {
      const isOpen = navMenu.classList.contains('open');
      setMenuState(!isOpen);
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => setMenuState(false));
    });

    document.addEventListener('click', e => {
      if (
        navMenu.classList.contains('open') &&
        !navMenu.contains(e.target) &&
        !hamburger.contains(e.target)
      ) {
        setMenuState(false);
      }
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && navMenu.classList.contains('open')) {
        setMenuState(false);
        hamburger.focus();
      }
    });

    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (window.innerWidth > 1024 && navMenu.classList.contains('open')) {
          setMenuState(false);
        }
      }, 120);
    }, { passive: true });
  }

  /* ──────────────────────────────────────────
     3. SMOOTH ANCHOR SCROLLING
  ────────────────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;

      e.preventDefault();
      const navH = navbar ? navbar.offsetHeight : 72;
      const top = target.getBoundingClientRect().top + window.scrollY - navH - 12;
      window.scrollTo({
        top: Math.max(0, top),
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  });

  /* ──────────────────────────────────────────
     4. DARK / LIGHT THEME TOGGLE
  ────────────────────────────────────────── */
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = document.getElementById('themeIcon');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const html = document.documentElement;

  function syncThemeUI(theme) {
    if (themeIcon) {
      themeIcon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
    }
    if (themeMeta) {
      themeMeta.setAttribute('content', theme === 'dark' ? '#09090b' : '#fafafa');
    }
  }

  const initialTheme = html.getAttribute('data-theme') || 'dark';
  syncThemeUI(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const current = html.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      syncThemeUI(next);
      try {
        localStorage.setItem('kk-theme', next);
      } catch (err) {}
    });
  }

  /* ──────────────────────────────────────────
     5. HERO TYPING ANIMATION
  ────────────────────────────────────────── */
  const typedEl = document.getElementById('typedText');
  if (typedEl && !prefersReducedMotion) {
    const roles = [
      'Full Stack Applications',
      'Python & Flask Backends',
      'React & Next.js Interfaces',
      'Scalable REST APIs',
      'Digital Experiences'
    ];
    let roleIdx = 0;
    let charIdx = roles[0].length;
    let isDeleting = true;

    function tickTyping() {
      const current = roles[roleIdx];
      let delay = isDeleting ? 48 : 90;

      if (isDeleting) {
        charIdx--;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
          isDeleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          delay = 360;
        }
      } else {
        charIdx++;
        typedEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
          isDeleting = true;
          delay = 2200;
        }
      }

      setTimeout(tickTyping, delay);
    }

    setTimeout(tickTyping, 1800);
  }

  /* ──────────────────────────────────────────
     6. SCROLL REVEAL & COUNTERS
  ────────────────────────────────────────── */
  const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (prefersReducedMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach(el => el.classList.add('revealed'));
  } else {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -36px 0px' });

    revealEls.forEach(el => {
      if (!el.classList.contains('revealed')) {
        revealObserver.observe(el);
      }
    });
  }

  const counters = document.querySelectorAll('.stat-number[data-target]');
  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    const counterObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const duration = 900;
        const start = performance.now();

        function animateCount(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = String(Math.round(eased * target));
          if (progress < 1) {
            requestAnimationFrame(animateCount);
          }
        }

        el.textContent = '0';
        requestAnimationFrame(animateCount);
        counterObserver.unobserve(el);
      });
    }, { threshold: 0.4 });

    counters.forEach(c => counterObserver.observe(c));
  }

  /* ──────────────────────────────────────────
     7. SKILLS CATEGORY TABS & BARS
  ────────────────────────────────────────── */
  const skillTabs = document.querySelectorAll('.skill-tab');
  const skillCards = document.querySelectorAll('.skill-card');
  const skillsSection = document.getElementById('skills');
  let skillsVisible = false;

  function animateActiveBars() {
    document.querySelectorAll('.skill-card.active .skill-bar-fill').forEach(bar => {
      bar.style.width = `${bar.dataset.width || 0}%`;
    });
  }

  function activateSkillTab(selectedTab) {
    const target = selectedTab.dataset.tab;

    skillTabs.forEach(tab => {
      const isSelected = tab === selectedTab;
      tab.classList.toggle('active', isSelected);
      tab.setAttribute('aria-selected', String(isSelected));
    });

    skillCards.forEach(card => {
      const match = target === 'all' || card.dataset.category === target;
      card.classList.toggle('active', match);
      card.querySelectorAll('.skill-bar-fill').forEach(bar => {
        bar.style.width = '0%';
      });
    });

    requestAnimationFrame(() => {
      requestAnimationFrame(animateActiveBars);
    });
  }

  skillTabs.forEach(tab => {
    tab.addEventListener('click', () => activateSkillTab(tab));
  });

  if (skillsSection && 'IntersectionObserver' in window) {
    const skillsObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting && !skillsVisible) {
        skillsVisible = true;
        animateActiveBars();
        skillsObserver.disconnect();
      }
    }, { threshold: 0.12 });
    skillsObserver.observe(skillsSection);
  } else {
    animateActiveBars();
  }

  /* ──────────────────────────────────────────
     8. PROJECT CATEGORY FILTER
  ────────────────────────────────────────── */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach(b => b.classList.toggle('active', b === btn));

      projectCards.forEach(card => {
        const categories = (card.dataset.filter || '').split(/\s+/);
        const show = filter === 'all' || categories.includes(filter);
        card.style.display = show ? '' : 'none';
      });
    });
  });

  /* ──────────────────────────────────────────
     9. SUBTLE 3D INTERACTION (DESKTOP FINE POINTER)
  ────────────────────────────────────────── */
  if (isFinePointer && !prefersReducedMotion) {
    const heroCard = document.getElementById('heroImgWrapper');
    if (heroCard) {
      heroCard.addEventListener('mousemove', e => {
        const rect = heroCard.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        heroCard.style.transform = `perspective(900px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 6).toFixed(2)}deg)`;
      });
      heroCard.addEventListener('mouseleave', () => {
        heroCard.style.transform = '';
      });
    }
  }

  /* ──────────────────────────────────────────
     10. COPY EMAIL & CONTACT FORM VALIDATION
  ────────────────────────────────────────── */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      const email = 'koushindarkumar728@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch (err) {
        const temp = document.createElement('textarea');
        temp.value = email;
        temp.setAttribute('readonly', '');
        temp.style.position = 'absolute';
        temp.style.left = '-9999px';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }

      copyEmailBtn.classList.add('copied');
      copyEmailBtn.innerHTML = '<i class="fas fa-check" aria-hidden="true"></i>';
      copyEmailBtn.setAttribute('aria-label', 'Email copied to clipboard');

      setTimeout(() => {
        copyEmailBtn.classList.remove('copied');
        copyEmailBtn.innerHTML = '<i class="far fa-copy" aria-hidden="true"></i>';
        copyEmailBtn.setAttribute('aria-label', 'Copy email address');
      }, 2200);
    });
  }

  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn');
  const formSuccess = document.getElementById('formSuccess');
  const formErrorBanner = document.getElementById('formErrorBanner');

  if (contactForm) {
    const validators = {
      contactName: {
        el: document.getElementById('contactName'),
        err: document.getElementById('nameError'),
        check: val => val.trim().length >= 2
      },
      contactEmail: {
        el: document.getElementById('contactEmail'),
        err: document.getElementById('emailError'),
        check: val => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val.trim())
      },
      contactMessage: {
        el: document.getElementById('contactMessage'),
        err: document.getElementById('messageError'),
        check: val => val.trim().length >= 10
      }
    };

    function validateField(field) {
      if (!field.el) return true;
      const valid = field.check(field.el.value);
      field.el.classList.toggle('error', !valid);
      field.el.setAttribute('aria-invalid', String(!valid));
      if (field.err) field.err.classList.toggle('visible', !valid);
      return valid;
    }

    Object.values(validators).forEach(field => {
      if (!field.el) return;
      field.el.addEventListener('blur', () => validateField(field));
      field.el.addEventListener('input', () => {
        if (field.el.classList.contains('error')) {
          validateField(field);
        }
        if (formErrorBanner) formErrorBanner.classList.remove('show');
      });
    });

    contactForm.addEventListener('submit', e => {
      e.preventDefault();
      if (formSuccess) formSuccess.classList.remove('show');
      if (formErrorBanner) formErrorBanner.classList.remove('show');

      let allValid = true;
      let firstInvalid = null;
      Object.values(validators).forEach(field => {
        const ok = validateField(field);
        if (!ok) {
          allValid = false;
          if (!firstInvalid && field.el) firstInvalid = field.el;
        }
      });

      if (!allValid) {
        if (formErrorBanner) formErrorBanner.classList.add('show');
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const nameVal = validators.contactName.el.value.trim();
      const emailVal = validators.contactEmail.el.value.trim();
      const subjectInput = document.getElementById('contactSubject');
      const subjectVal = subjectInput && subjectInput.value.trim()
        ? subjectInput.value.trim()
        : `Portfolio Inquiry from ${nameVal}`;
      const messageVal = validators.contactMessage.el.value.trim();

      const bodyText = `Name: ${nameVal}\nEmail: ${emailVal}\n\n${messageVal}`;
      const mailtoUrl = `mailto:koushindarkumar728@gmail.com?subject=${encodeURIComponent(subjectVal)}&body=${encodeURIComponent(bodyText)}`;

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin" aria-hidden="true"></i><span>Opening Email...</span>';
      }

      window.location.href = mailtoUrl;

      setTimeout(() => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = '<i class="fas fa-paper-plane" aria-hidden="true"></i><span>Send Message</span>';
        }
        if (formSuccess) formSuccess.classList.add('show');
        contactForm.reset();
        Object.values(validators).forEach(field => {
          if (field.el) {
            field.el.classList.remove('error');
            field.el.removeAttribute('aria-invalid');
          }
          if (field.err) field.err.classList.remove('visible');
        });
      }, 400);
    });
  }
});
