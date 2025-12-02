document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const scrollButtons = document.querySelectorAll('[data-scroll]');
    const faqQuestions = document.querySelectorAll('.faq-question');
    const metricValues = document.querySelectorAll('.metric-value');
    const form = document.querySelector('.cta-form');
    const dashboardTabs = document.querySelectorAll('.dashboard-tab');
    const rangeLabel = document.getElementById('rangeLabel');
    const rangeBadge = document.querySelector('[data-dashboard-range]');
    const chartCanvas = document.getElementById('volumeChart');
    const laneList = document.getElementById('laneList');
    const statShipments = document.getElementById('statShipments');
    const statShipmentsDelta = document.getElementById('statShipmentsDelta');
    const statOnTime = document.getElementById('statOnTime');
    const statDistance = document.getElementById('statDistance');
    const statEmissions = document.getElementById('statEmissions');

    const toggleNav = () => {
        hamburger?.classList.toggle('is-open');
        hamburger?.classList.toggle('active'); // legacy support
        navMenu?.classList.toggle('is-open');
        navMenu?.classList.toggle('active'); // legacy support
        document.body.classList.toggle('nav-open');
    };

    const closeNav = () => {
        hamburger?.classList.remove('is-open', 'active');
        navMenu?.classList.remove('is-open', 'active');
        document.body.classList.remove('nav-open');
    };

    hamburger?.addEventListener('click', (event) => {
        event.stopPropagation();
        toggleNav();
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => closeNav());
    });

    document.addEventListener('click', (event) => {
        if (!navMenu || !hamburger) return;
        const clickedInsideMenu = navMenu.contains(event.target);
        const clickedHamburger = hamburger.contains(event.target);
        if (!clickedInsideMenu && !clickedHamburger && navMenu.classList.contains('is-open')) {
            closeNav();
        }
    });

    const smoothScroll = (target) => {
        if (!target) return;
        const el = document.querySelector(target);
        if (!el) return;
        const navHeight = document.querySelector('.navbar')?.offsetHeight ?? 0;
        const top = el.getBoundingClientRect().top + window.scrollY - navHeight - 20;
        window.scrollTo({
            top,
            behavior: 'smooth'
        });
    };

});
//index js file starts
// Scroll-in animation for .animate-on-scroll
const animatedEls = document.querySelectorAll(".animate-on-scroll");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  animatedEls.forEach((el) => observer.observe(el));
} else {
  animatedEls.forEach((el) => el.classList.add("visible"));
}
//home2
// Mobile menu toggle
const mobileMenuToggle = document.getElementById("mobileMenuToggle");
const mobileMenu = document.getElementById("mobileMenu");
const mobileMenuIcon = document.getElementById("mobileMenuIcon");

if (mobileMenuToggle && mobileMenu) {
  mobileMenuToggle.addEventListener("click", () => {
    const isOpen = mobileMenu.classList.toggle("open");
    if (isOpen) {
      mobileMenuIcon.textContent = "✕";
    } else {
      mobileMenuIcon.textContent = "☰";
    }
  });

  // Close menu when clicking a link
  document.querySelectorAll(".mobile-link").forEach((link) => {
    link.addEventListener("click", () => {
      mobileMenu.classList.remove("open");
      mobileMenuIcon.textContent = "☰";
    });
  });
}

// Scroll-in animation for .fade-in-up
const fadeEls = document.querySelectorAll(".fade-in-up");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  fadeEls.forEach((el) => observer.observe(el));
} else {
  // Fallback: show all if IntersectionObserver not supported
  fadeEls.forEach((el) => el.classList.add("visible"));
}
//about us js file starts

// Scroll reveal animation for .fade-in-up elements

document.addEventListener("DOMContentLoaded", () => {
  const fadeEls = document.querySelectorAll(".fade-in-up");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    fadeEls.forEach((el) => observer.observe(el));
  } else {
    // Fallback: show all if IntersectionObserver not supported
    fadeEls.forEach((el) => el.classList.add("visible"));
  }
});
//dashboard js file starts
// Lucide Icons load
// Initialize Lucide icons after DOM load
document.addEventListener("DOMContentLoaded", () => {
  if (window.lucide) {
    lucide.createIcons();
  }

  // Sidebar toggle (mobile)
  const sidebar = document.getElementById("sidebar");
  const sidebarOverlay = document.getElementById("sidebarOverlay");
  const openSidebar = document.getElementById("openSidebar");
  const closeSidebar = document.getElementById("closeSidebar");

  const openSidebarFn = () => {
    sidebar.classList.add("show");
    sidebarOverlay.classList.add("show");
  };

  const closeSidebarFn = () => {
    sidebar.classList.remove("show");
    sidebarOverlay.classList.remove("show");
  };

  if (openSidebar) openSidebar.addEventListener("click", openSidebarFn);
  if (closeSidebar) closeSidebar.addEventListener("click", closeSidebarFn);
  if (sidebarOverlay) sidebarOverlay.addEventListener("click", closeSidebarFn);

  // Profile dropdown
  const profileBtn = document.getElementById("profileBtn");
  const profileDropdown = document.getElementById("profileDropdown");

  if (profileBtn && profileDropdown) {
    profileBtn.addEventListener("click", () => {
      profileDropdown.classList.toggle("show");
    });

    document.addEventListener("click", (e) => {
      if (!profileBtn.contains(e.target) && !profileDropdown.contains(e.target)) {
        profileDropdown.classList.remove("show");
      }
    });
  }

  // Money visibility toggle
  const toggleBalanceBtn = document.getElementById("toggleBalance");
  const moneyEls = document.querySelectorAll(".js-money");
  let moneyVisible = true;

  function renderMoney() {
    moneyEls.forEach((el) => {
      const value = parseFloat(el.dataset.value);
      const prefix = el.dataset.prefix || "";
      const sign = el.dataset.sign || "";
      if (!moneyVisible) {
        el.textContent = "••••••";
      } else if (!isNaN(value)) {
        const formatted = value.toLocaleString("en-US", {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        });
        el.textContent = `${sign}${prefix}${formatted}`;
      }
    });
  }

  if (toggleBalanceBtn) {
    toggleBalanceBtn.addEventListener("click", () => {
      moneyVisible = !moneyVisible;
      renderMoney();
      // swap icon
      toggleBalanceBtn.innerHTML = moneyVisible
        ? `<i data-lucide="eye"></i>`
        : `<i data-lucide="eye-off"></i>`;
      lucide.createIcons();
    });
  }

  // Initial money formatting
  renderMoney();

  // Tabs for cards
  const tabButtons = document.querySelectorAll(".tab-btn");
  const tabPanels = document.querySelectorAll(".tab-panel");

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const tab = btn.dataset.tab;

      tabButtons.forEach((b) => b.classList.remove("active"));
      tabPanels.forEach((panel) => panel.classList.remove("active"));

      btn.classList.add("active");
      const activePanel = document.getElementById(`tab-${tab}`);
      if (activePanel) activePanel.classList.add("active");
    });
  });

  // Sidebar link page switching
  const sidebarLinks = document.querySelectorAll(".sidebar-link[data-page]");
  const pages = document.querySelectorAll(".page");

  sidebarLinks.forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const pageName = link.dataset.page;
      if (!pageName) return;

      // Active state for menu
      sidebarLinks.forEach((l) => l.classList.remove("active"));
      link.classList.add("active");

      // Switch pages
      pages.forEach((p) => p.classList.remove("active"));
      const pageEl = document.getElementById(`page-${pageName}`);
      if (pageEl) pageEl.classList.add("active");

      // Close sidebar on mobile
      if (window.innerWidth <= 900) {
        closeSidebarFn();
      }
    });
  });
});

//contact page js file starts
// contact.js

document.addEventListener('DOMContentLoaded', () => {
  /* =========================
   * CONTACT FORM LOGIC (fixed selectors)
   * ========================= */
  const contactForm = document.getElementById('contactForm');
  const submitBtn = document.getElementById('submitBtn'); // matches contact.html
  const successBox = document.getElementById('successMessage');
  const sendAnotherBtn = document.getElementById('sendAgainBtn');

  // Ensure the form is visible on load (remove hidden if present)
  if (contactForm && contactForm.classList.contains('hidden')) {
    contactForm.classList.remove('hidden');
  }

  if (contactForm && submitBtn && successBox) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Disable button & show loading state
      submitBtn.disabled = true;
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = 'Processing...';

      // Simulate API call
      setTimeout(() => {
        // Hide form, show success box
        contactForm.classList.add('hidden');
        successBox.classList.remove('hidden');

        // Reset button
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;

        // Optional: clear form fields
        try { contactForm.reset(); } catch (err) { /* ignore */ }
      }, 900);
    });
  }

  // "Send another message" button inside success box
  if (sendAnotherBtn && contactForm && successBox) {
    sendAnotherBtn.addEventListener('click', () => {
      successBox.classList.add('hidden');
      contactForm.classList.remove('hidden');
    });
  }

  /* =========================
   * FAQ ACCORDION LOGIC
   * ========================= */
  const faqListEl = document.getElementById('faqList');

  // If no FAQ items are in the DOM, populate a few helpful defaults
  if (faqListEl && faqListEl.children.length === 0) {
    const sampleFaqs = [
      { q: 'How long until I get a reply?', a: 'We typically respond within 24 business hours.' },
      { q: 'Can I open an account online?', a: 'Yes — you can open checking or savings accounts through our online application form.' },
      { q: 'How do I report a lost card?', a: 'Use the Dashboard > Cards section or call our 24/7 support line immediately.' }
    ];

    sampleFaqs.forEach(({ q, a }) => {
      const item = document.createElement('div');
      item.className = 'faq-item';
      item.innerHTML = `
        <button class="faq-question" type="button">
          <span class="faq-question-text">${q}</span>
          <span class="faq-toggle-icon">+</span>
        </button>
        <div class="faq-answer"><p>${a}</p></div>
      `;
      faqListEl.appendChild(item);
    });
  }

  // Attach accordion handlers
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const trigger = item.querySelector('.faq-question');
    if (!trigger) return;

    trigger.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');

      // Close all items first (single open at a time)
      faqItems.forEach((i) => i.classList.remove('open'));

      // Toggle current
      if (!isOpen) {
        item.classList.add('open');
      }
    });
  });

  // Ensure faq toggle icons update when sections open/close
  const updateFaqIcons = () => {
    document.querySelectorAll('.faq-item').forEach((it) => {
      const icon = it.querySelector('.faq-toggle-icon');
      if (!icon) return;
      icon.textContent = it.classList.contains('open') ? '−' : '+';
    });
  };
  // observe changes
  const faqObserver = new MutationObserver(updateFaqIcons);
  faqItems.forEach((it) => faqObserver.observe(it, { attributes: true, attributeFilter: ['class'] }));
  updateFaqIcons();

  /* =========================
   * INFO CARDS (top contact boxes)
   * populate if empty
   * ========================= */
  const infoCardsEl = document.getElementById('infoCards');
  if (infoCardsEl && infoCardsEl.children.length === 0) {
    const cards = [
      { icon: 'phone', title: 'Call Us', line: '24/7 Support', sub: '+1 (800) 555-0199' },
      { icon: 'mail', title: 'Email', line: 'General Inquiries', sub: 'support@stacklybank.com' },
      { icon: 'map-pin', title: 'Visit', line: 'Find a branch', sub: 'Use the map to locate us' },
      { icon: 'help-circle', title: 'Help Center', line: 'FAQs & Guides', sub: 'Get answers fast' }
    ];

    cards.forEach((c) => {
      const card = document.createElement('div');
      card.className = 'info-card';
      card.innerHTML = `
        <div class="info-card-icon"><i data-lucide="${c.icon}"></i></div>
        <h4 class="info-card-title">${c.title}</h4>
        <p class="info-card-line">${c.line}</p>
        <p class="info-card-sub">${c.sub}</p>
      `;
      infoCardsEl.appendChild(card);
    });
    if (window.lucide) lucide.createIcons();
  }
});
