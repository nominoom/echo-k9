(() => {
  'use strict';

  // Header scroll state
  const header = document.getElementById('site-header');
  const updateHeader = () => {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 36);
  };
  window.addEventListener('scroll', updateHeader, { passive: true });
  updateHeader();

  // Mobile navigation drawer
  const menuToggle = document.getElementById('menu-toggle');
  const mobileNav = document.getElementById('mobile-nav');
  if (menuToggle && mobileNav) {
    const closeMenu = () => {
      menuToggle.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
      mobileNav.classList.remove('is-open');
      document.body.style.overflow = '';
    };

    menuToggle.addEventListener('click', () => {
      const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
      if (isOpen) {
        closeMenu();
      } else {
        menuToggle.setAttribute('aria-expanded', 'true');
        mobileNav.setAttribute('aria-hidden', 'false');
        mobileNav.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      }
    });

    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', closeMenu);
    });
  }

  // Programs editorial ledger accordion
  const ledgerTriggers = document.querySelectorAll('.ledger-trigger');
  ledgerTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const panel = trigger.nextElementSibling;

      // Collapse other items for a calm, uncluttered reading rhythm
      ledgerTriggers.forEach((other) => {
        if (other !== trigger) {
          other.setAttribute('aria-expanded', 'false');
          if (other.nextElementSibling) {
            other.nextElementSibling.hidden = true;
          }
        }
      });

      trigger.setAttribute('aria-expanded', String(!expanded));
      if (panel) {
        panel.hidden = expanded;
      }
    });
  });

  // Pre-select program when clicking "Inquire about this program"
  const programSelect = document.getElementById('program-select');
  document.querySelectorAll('.program-inquire').forEach((link) => {
    link.addEventListener('click', () => {
      const targetProgram = link.getAttribute('data-program');
      if (programSelect && targetProgram) {
        programSelect.value = targetProgram;
      }
    });
  });

  // Client reflections switcher (pure editorial typography, no speech bubbles)
  const reflections = [
    {
      quote:
        '“Before Echo Protocol K9, taking our Malinois onto forest trails felt like managing a constant emergency. Within six weeks, he was heeling calmly off-leash past hikers and deer. The change wasn’t just in him—it was in how clearly we learned to communicate.”',
      author: 'Marcus H.',
      detail: 'Belgian Malinois · Off-Leash & Field Reliability',
    },
    {
      quote:
        '“There is zero hype and zero gimmicks here—just steady, thoughtful coaching. Our rescue Shepherd went from lunging at every passing dog to settling quietly at our feet in town. We finally have the partnership we hoped for.”',
      author: 'Claire & Daniel R.',
      detail: 'German Shepherd · Behavioral Rehabilitation',
    },
    {
      quote:
        '“The residency program gave our young Labrador a foundation I could never have built alone. The hand-off sessions were just as thorough as the training itself, and the calm structure has held effortlessly at home.”',
      author: 'Hannah K.',
      detail: 'Black Labrador Retriever · Board & Train Residency',
    },
  ];

  let currentReflection = 0;
  const quoteEl = document.getElementById('reflection-quote');
  const authorEl = document.getElementById('reflection-author');
  const detailEl = document.getElementById('reflection-detail');
  const counterEl = document.getElementById('reflection-counter');
  const prevBtn = document.getElementById('prev-reflection');
  const nextBtn = document.getElementById('next-reflection');

  const renderReflection = (index) => {
    if (!quoteEl || !authorEl || !detailEl || !counterEl) return;
    quoteEl.classList.add('is-fading');
    window.setTimeout(() => {
      const item = reflections[index];
      quoteEl.textContent = item.quote;
      authorEl.textContent = item.author;
      detailEl.textContent = item.detail;
      counterEl.textContent = `0${index + 1} / 0${reflections.length}`;
      quoteEl.classList.remove('is-fading');
    }, 180);
  };

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener('click', () => {
      currentReflection = (currentReflection - 1 + reflections.length) % reflections.length;
      renderReflection(currentReflection);
    });
    nextBtn.addEventListener('click', () => {
      currentReflection = (currentReflection + 1) % reflections.length;
      renderReflection(currentReflection);
    });
  }

  // Inquiry form handling
  const form = document.getElementById('inquiry-form');
  const statusEl = document.getElementById('form-status');
  if (form && statusEl) {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = form.ownerName.value.trim();
      const email = form.ownerEmail.value.trim();
      const dog = form.dogInfo.value.trim();

      if (!name || !email || !dog) {
        statusEl.textContent = 'Please complete your name, email address, and dog’s details.';
        return;
      }

      statusEl.textContent = `Thank you, ${name}. Your evaluation request for ${dog} has been received—we respond within one business day.`;
      form.reset();
    });
  }
})();
