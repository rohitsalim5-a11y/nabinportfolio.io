(function () {
  'use strict';

  // ─────────────────────────────────────────────
  // Smooth scroll for internal anchors
  // ─────────────────────────────────────────────
  document.addEventListener('click', function (e) {
    const a = e.target.closest('a[href^="#"]');

    if (!a) return;

    const href = a.getAttribute('href');

    if (href === '#' || href === '') return;

    const target = document.querySelector(href);

    if (target) {
      e.preventDefault();

      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  });

  // ─────────────────────────────────────────────
  // Navbar scroll effect
  // ─────────────────────────────────────────────
  const nav = document.getElementById('site-nav');

  function handleNavScroll() {
    if (window.scrollY > 60) {
      nav.classList.add('nav-scrolled');
    } else {
      nav.classList.remove('nav-scrolled');
    }
  }

  window.addEventListener('scroll', handleNavScroll, {
    passive: true,
  });

  handleNavScroll();

  // ─────────────────────────────────────────────
  // Active nav link highlight
  // ─────────────────────────────────────────────
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll(
    '.nav-right a[href^="#"]'
  );

  function highlightNavLink() {
    const scrollPosition = window.scrollY + 200;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (
        scrollPosition >= top &&
        scrollPosition < top + height
      ) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');

          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', highlightNavLink, {
    passive: true,
  });

  highlightNavLink();

  // ─────────────────────────────────────────────
  // Scroll reveal animation
  // ─────────────────────────────────────────────
  const revealElements = document.querySelectorAll('.reveal');

  if ('IntersectionObserver' in window) {
    const revealObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: '0px 0px -60px 0px',
      }
    );

    revealElements.forEach(function (element) {
      revealObserver.observe(element);
    });
  } else {
    revealElements.forEach(function (element) {
      element.classList.add('visible');
    });
  }

  // ─────────────────────────────────────────────
  // Hero image parallax effect
  // ─────────────────────────────────────────────
  const heroPortrait = document.querySelector('.hero-portrait');

  if (heroPortrait) {
    window.addEventListener(
      'scroll',
      function () {
        const scrollY = window.scrollY;

        if (scrollY < window.innerHeight) {
          heroPortrait.style.transform =
            'translateY(' + scrollY * 0.08 + 'px)';
        }
      },
      {
        passive: true,
      }
    );
  }

  // ─────────────────────────────────────────────
  // Magnetic card hover effect
  // ─────────────────────────────────────────────
  const cards = document.querySelectorAll(
    '.card, .teaching-card, .project'
  );

  cards.forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      const rect = card.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX =
        ((y - centerY) / centerY) * -3;

      const rotateY =
        ((x - centerX) / centerX) * 3;

      card.style.transform =
        'perspective(800px) rotateX(' +
        rotateX +
        'deg) rotateY(' +
        rotateY +
        'deg) translateY(-4px)';
    });

    card.addEventListener('mouseleave', function () {
      card.style.transform = '';
    });
  });

  // ─────────────────────────────────────────────
  // Contact section glow effect
  // ─────────────────────────────────────────────
  const contactHero = document.querySelector(
    '.contact-hero'
  );

  if (contactHero) {
    contactHero.addEventListener('mousemove', function (e) {
      const rect = contactHero.getBoundingClientRect();

      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      contactHero.style.setProperty(
        '--glow-x',
        x + 'px'
      );

      contactHero.style.setProperty(
        '--glow-y',
        y + 'px'
      );
    });
  }

  // ─────────────────────────────────────────────
  // Language switcher demo
  // ─────────────────────────────────────────────
  const languageButtons =
    document.querySelectorAll('.lang');

  languageButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      languageButtons.forEach(function (btn) {
        btn.classList.remove('active');
      });

      button.classList.add('active');
    });
  });

})();