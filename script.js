/* ============================================================
   VOID — Premium Hoodie Brand
   script.js
   ============================================================ */

'use strict';

/* ── Custom Cursor ── */
(function initCursor() {
  const cursor   = document.getElementById('cursor');
  const follower = document.getElementById('cursorFollower');
  if (!cursor || !follower) return;

  let mouseX = -100, mouseY = -100;
  let followerX = -100, followerY = -100;
  let rafId;

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    cursor.style.left = mouseX + 'px';
    cursor.style.top  = mouseY + 'px';
  });

  function animateFollower() {
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = followerX + 'px';
    follower.style.top  = followerY + 'px';
    rafId = requestAnimationFrame(animateFollower);
  }
  animateFollower();

  document.addEventListener('mouseleave', () => {
    cursor.style.opacity = '0';
    follower.style.opacity = '0';
  });
  document.addEventListener('mouseenter', () => {
    cursor.style.opacity = '1';
    follower.style.opacity = '1';
  });
})();


/* ── Navbar: scroll effect + active link ── */
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const links  = document.querySelectorAll('.nav-link');
  const sections = document.querySelectorAll('section[id]');

  window.addEventListener('scroll', () => {
    // Scrolled style
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }

    // Active link highlight
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }, { passive: true });
})();


/* ── Mobile Hamburger ── */
(function initHamburger() {
  const btn      = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  if (!btn || !navLinks) return;

  btn.addEventListener('click', () => {
    const open = navLinks.classList.toggle('open');
    btn.classList.toggle('active', open);
    btn.setAttribute('aria-expanded', open);
  });

  // Close on link click
  navLinks.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      btn.classList.remove('active');
    });
  });
})();


/* ── Smooth scroll for all anchor links ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', (e) => {
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ── Intersection Observer: card reveal ── */
(function initCardReveal() {
  const cards = document.querySelectorAll('.product-card');
  if (!cards.length) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = parseInt(entry.target.dataset.delay || 0);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  cards.forEach((card, i) => {
    card.dataset.delay = i * 80;
    observer.observe(card);
  });
})();


/* ── Filter Bar ── */
(function initFilters() {
  const btns  = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.product-card');
  if (!btns.length) return;

  btns.forEach(btn => {
    btn.addEventListener('click', () => {
      btns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      cards.forEach(card => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
        if (match) {
          card.style.opacity  = '1';
          card.style.transform = 'scale(1)';
          card.style.pointerEvents = 'auto';
          card.style.display = '';
        } else {
          card.style.opacity  = '0';
          card.style.transform = 'scale(0.97)';
          card.style.pointerEvents = 'none';
          setTimeout(() => {
            if (card.style.opacity === '0') card.style.display = 'none';
          }, 400);
        }
      });
    });
  });
})();


/* ── Cart ── */
(function initCart() {
  const cartCount = document.getElementById('cartCount');
  let count = 0;

  function showToast(name) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = `✓ ${name} added to cart`;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2800);
  }

  function bumpCount() {
    if (!cartCount) return;
    cartCount.textContent = count;
    cartCount.classList.add('bump');
    setTimeout(() => cartCount.classList.remove('bump'), 300);
  }

  document.querySelectorAll('.quick-add:not(.disabled)').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      count++;
      bumpCount();
      showToast(btn.dataset.name);

      // Button micro-animation
      btn.textContent = '✓ Added';
      btn.style.background = '#4ade80';
      btn.style.color = '#000';
      setTimeout(() => {
        btn.textContent = 'Quick Add';
        btn.style.background = '';
        btn.style.color = '';
      }, 1600);
    });
  });
})();


/* ── Contact Form ── */
(function initForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn  = form.querySelector('.form-submit');
    const span = btn.querySelector('span');

    btn.style.background = '#4ade80';
    btn.style.color = '#000';
    span.textContent = 'Message Sent ✓';

    setTimeout(() => {
      btn.style.background = '';
      btn.style.color = '';
      span.textContent = 'Send Message';
      form.reset();
    }, 3000);
  });
})();


/* ── Parallax: hero title on scroll ── */
(function initParallax() {
  const hero = document.querySelector('.hero');
  const lines = document.querySelectorAll('.title-line');
  if (!hero || !lines.length) return;

  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const heroH    = hero.offsetHeight;
    if (scrolled > heroH) return;

    const progress = scrolled / heroH;
    lines.forEach((line, i) => {
      const dir   = i % 2 === 0 ? -1 : 1;
      const shift = progress * dir * 40;
      line.style.transform = `translateX(${shift}px)`;
    });
  }, { passive: true });
})();


/* ── Tilt effect on product cards ── */
(function initTilt() {
  const cards = document.querySelectorAll('.product-card');

  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const cx = rect.width  / 2;
      const cy = rect.height / 2;
      const tiltX = ((y - cy) / cy) * 4;
      const tiltY = ((x - cx) / cx) * -4;

      card.style.transform = `perspective(800px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();


/* ── Scroll-triggered section animations ── */
(function initSectionReveal() {
  const targets = document.querySelectorAll(
    '.section-header, .about-text, .about-visual, .contact-inner, .feature-item, .about-stat'
  );

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  targets.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = 'opacity 0.8s cubic-bezier(0.16,1,0.3,1), transform 0.8s cubic-bezier(0.16,1,0.3,1)';
    observer.observe(el);
  });
})();


/* ── Orb: follow mouse subtly on hero ── */
(function initOrbFollow() {
  const orb3 = document.querySelector('.orb-3');
  if (!orb3) return;
  let tx = 0, ty = 0, cx = 0, cy = 0;

  document.addEventListener('mousemove', (e) => {
    const nx = (e.clientX / window.innerWidth  - 0.5) * 80;
    const ny = (e.clientY / window.innerHeight - 0.5) * 80;
    tx = nx; ty = ny;
  }, { passive: true });

  function loop() {
    cx += (tx - cx) * 0.04;
    cy += (ty - cy) * 0.04;
    orb3.style.transform = `translate(calc(-50% + ${cx}px), calc(-50% + ${cy}px))`;
    requestAnimationFrame(loop);
  }
  loop();
})();