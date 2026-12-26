/**
 * TimeCare & TimeCare Lite - Main JavaScript Controller
 * Light Theme Edition with Lead Capture Modal (FormSubmit), Scroll Reveal, Lightbox & Obfuscated Contacts
 */

// Immediate auto language detection for non-PT visitors on root pages
checkAutoLanguageRedirect();

document.addEventListener('DOMContentLoaded', () => {
  initObfuscatedContacts();
  initGalleryFilterAndLightbox();
  initFaqAccordion();
  initMobileMenu();
  initSmoothScroll();
  initScrollReveal();
  initLeadModalForm();
  initTrackingAndStickyCta();
  initLanguageSwitcher();
});

/* ==========================================================================
   1. Anti-Bot Obfuscated Contacts
   ========================================================================== */
function initObfuscatedContacts() {
  // Encoded payloads to prevent plain-text email/phone scraping by web crawlers
  const _ePayload = 'YXRlbmRpbWVudG8uaWF0ZWNoQGdtYWlsLmNvbQ==';
  const _pDisplay = 'KDMxKSA5ODc5NS01Njkw';
  const _pRaw = 'NTUzMTk4Nzk1NTY5MA==';

  const emailBtn = document.getElementById('btn-reveal-email');
  const emailDisplay = document.getElementById('display-email');
  const emailCopyBtn = document.getElementById('btn-copy-email');

  const waBtn = document.getElementById('btn-reveal-wa');
  const waDisplay = document.getElementById('display-wa');
  const waCopyBtn = document.getElementById('btn-copy-wa');

  if (emailBtn && emailDisplay) {
    emailBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const decodedEmail = atob(_ePayload);
      emailDisplay.textContent = decodedEmail;
      emailDisplay.classList.add('revealed');
      if (emailCopyBtn) emailCopyBtn.style.display = 'inline-flex';
      
      window.location.href = 'mailto:' + decodedEmail + '?subject=' + encodeURIComponent('Contato via Site TimeCare');
      showToast('E-mail pronto para envio!');
    });
  }

  if (emailCopyBtn) {
    emailCopyBtn.addEventListener('click', () => {
      const decodedEmail = atob(_ePayload);
      navigator.clipboard.writeText(decodedEmail).then(() => {
        showToast('E-mail copiado para a área de transferência!');
      });
    });
  }

  if (waBtn && waDisplay) {
    waBtn.addEventListener('click', (e) => {
      e.preventDefault();
      const decodedPhone = atob(_pDisplay);
      const rawDigits = atob(_pRaw);
      waDisplay.textContent = decodedPhone;
      waDisplay.classList.add('revealed');
      if (waCopyBtn) waCopyBtn.style.display = 'inline-flex';

      const defaultMsg = encodeURIComponent('Olá! Visitei o site do TimeCare e gostaria de tirar algumas dúvidas.');
      window.open(`https://wa.me/${rawDigits}?text=${defaultMsg}`, '_blank', 'noopener,noreferrer');
      showToast('Redirecionando para o WhatsApp...');
    });
  }

  if (waCopyBtn) {
    waCopyBtn.addEventListener('click', () => {
      const decodedPhone = atob(_pDisplay);
      navigator.clipboard.writeText(decodedPhone).then(() => {
        showToast('WhatsApp copiado para a área de transferência!');
      });
    });
  }
}

/* ==========================================================================
   2. Gallery Filters & Lightbox Modal
   ========================================================================== */
function initGalleryFilterAndLightbox() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const modal = document.getElementById('lightbox-modal');
  const modalImg = document.getElementById('lightbox-img');
  const modalCaption = document.getElementById('lightbox-caption');
  const modalClose = document.getElementById('lightbox-close');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');

      galleryItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        if (filterValue === 'all' || filterValue === itemCategory) {
          item.style.display = 'flex';
          setTimeout(() => item.classList.add('visible'), 50);
        } else {
          item.style.display = 'none';
        }
      });
    });
  });

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const fullSrc = item.getAttribute('data-fullsrc') || item.querySelector('img').src;
      const title = item.querySelector('.gallery-item-title') ? item.querySelector('.gallery-item-title').textContent : '';
      const tag = item.querySelector('.gallery-item-tag') ? item.querySelector('.gallery-item-tag').textContent : '';

      if (modal && modalImg && modalCaption) {
        modalImg.src = fullSrc;
        modalImg.alt = title;
        modalCaption.textContent = tag ? `${tag} — ${title}` : title;
        modal.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeModal() {
    if (modal) {
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (modalClose) {
    modalClose.addEventListener('click', closeModal);
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

/* ==========================================================================
   3. Lead Capture Modal & FormSubmit AJAX Handler
   ========================================================================== */
function initLeadModalForm() {
  const leadModal = document.getElementById('lead-modal');
  const modalCloseBtn = document.getElementById('lead-modal-close');
  const openModalBtns = document.querySelectorAll('.btn-open-lead-modal');
  const form = document.getElementById('lead-capture-form');
  const formSuccessMsg = document.getElementById('form-success-message');
  const closeSuccessBtn = document.getElementById('btn-close-success');
  const submitBtn = document.getElementById('lead-submit-btn');

  function openModal() {
    if (leadModal) {
      leadModal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }
  }

  function closeModal() {
    if (leadModal) {
      leadModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  openModalBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
  if (closeSuccessBtn) {
    closeSuccessBtn.addEventListener('click', () => {
      closeModal();
      // Reset form state after closing
      setTimeout(() => {
        if (form) form.style.display = 'block';
        if (formSuccessMsg) formSuccessMsg.style.display = 'none';
      }, 300);
    });
  }

  if (leadModal) {
    leadModal.addEventListener('click', (e) => {
      if (e.target === leadModal) {
        closeModal();
      }
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && leadModal && leadModal.classList.contains('active')) {
      closeModal();
    }
  });

  // FormSubmit AJAX handling
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <span>Enviando solicitação...</span>
          <svg class="spinner" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"/></svg>
        `;
      }

      const formData = new FormData(form);

      fetch('https://formsubmit.co/ajax/atendimento.iatech@gmail.com', {
        method: 'POST',
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      })
      .then(response => response.json())
      .then(data => {
        if (submitBtn) {
          submitBtn.disabled = false;
          submitBtn.innerHTML = `
            <span>Enviar Solicitação</span>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg>
          `;
        }

        form.reset();
        form.style.display = 'none';
        if (formSuccessMsg) formSuccessMsg.style.display = 'block';
        showToast('Solicitação enviada com sucesso!');
      })
      .catch(err => {
        console.error('Erro na requisição AJAX do FormSubmit:', err);
        // Fallback to standard submit
        form.submit();
      });
    });
  }
}

/* ==========================================================================
   4. FAQ Accordion
   ========================================================================== */
function initFaqAccordion() {
  const faqQuestions = document.querySelectorAll('.faq-question');

  faqQuestions.forEach(question => {
    question.addEventListener('click', () => {
      const item = question.parentElement;
      const isActive = item.classList.contains('active');

      document.querySelectorAll('.faq-item').forEach(otherItem => {
        if (otherItem !== item) {
          otherItem.classList.remove('active');
          const btn = otherItem.querySelector('.faq-question');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }
      });

      if (isActive) {
        item.classList.remove('active');
        question.setAttribute('aria-expanded', 'false');
      } else {
        item.classList.add('active');
        question.setAttribute('aria-expanded', 'true');
      }
    });
  });
}

/* ==========================================================================
   5. Mobile Menu
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const navMenu = document.querySelector('.navbar-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  if (toggleBtn && navMenu) {
    toggleBtn.addEventListener('click', () => {
      navMenu.classList.toggle('open');
      const expanded = navMenu.classList.contains('open');
      toggleBtn.setAttribute('aria-expanded', expanded);
    });

    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('open');
        toggleBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }
}

/* ==========================================================================
   6. Smooth Scroll & Navbar Dynamic Shadow
   ========================================================================== */
function initSmoothScroll() {
  const navbar = document.querySelector('.navbar');

  window.addEventListener('scroll', () => {
    if (navbar) {
      if (window.scrollY > 40) {
        navbar.style.boxShadow = '0 10px 25px -5px rgba(15, 23, 42, 0.08)';
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.96)';
      } else {
        navbar.style.boxShadow = 'none';
        navbar.style.backgroundColor = 'rgba(255, 255, 255, 0.92)';
      }
    }
  }, { passive: true });
}

/* ==========================================================================
   7. Scroll Reveal Animations (Intersection Observer)
   ========================================================================== */
function initScrollReveal() {
  const revealElements = document.querySelectorAll('.scroll-reveal');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.15,
      rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => observer.observe(el));
  } else {
    revealElements.forEach(el => el.classList.add('visible'));
  }
}

/* ==========================================================================
   8. Toast Utility
   ========================================================================== */
let toastTimeout;
function showToast(message) {
  let toast = document.getElementById('toast-notice');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'toast-notice';
    toast.className = 'toast-notice';
    document.body.appendChild(toast);
  }

  toast.innerHTML = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#059669" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
      <polyline points="22 4 12 14.01 9 11.01"></polyline>
    </svg>
    <span>${message}</span>
  `;

  toast.style.display = 'flex';

  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.style.display = 'none';
  }, 4000);
}

/* ==========================================================================
   9. GA4 Event Tracking & Sticky Mobile CTA Controller
   ========================================================================== */
function initTrackingAndStickyCta() {
  // GA4 Event Trigger Helper
  function trackGaEvent(eventName, params = {}) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', eventName, params);
    }
  }

  // Track Segment Clicks
  const salaoTriggers = document.querySelectorAll('.track-salao-click');
  salaoTriggers.forEach(el => {
    el.addEventListener('click', () => {
      trackGaEvent('select_content', {
        content_type: 'segment_selection',
        item_id: 'segment_salao_beleza'
      });
      trackGaEvent('segment_selected_salao', {
        origin_page: window.location.pathname
      });
    });
  });

  const clinicaTriggers = document.querySelectorAll('.track-clinica-click');
  clinicaTriggers.forEach(el => {
    el.addEventListener('click', () => {
      trackGaEvent('select_content', {
        content_type: 'segment_selection',
        item_id: 'segment_clinica_saude'
      });
      trackGaEvent('segment_selected_clinica', {
        origin_page: window.location.pathname
      });
    });
  });

  // Track Play Store Download Clicks
  const playstoreTriggers = document.querySelectorAll('.track-playstore-download, a[href*="play.google.com"]');
  playstoreTriggers.forEach(el => {
    el.addEventListener('click', () => {
      const source = el.getAttribute('data-download-source') || 'direct_link';
      trackGaEvent('conversion', {
        send_to: 'GT-W6NLGSJX',
        event_category: 'download',
        event_label: 'google_play_timecare_lite',
        source: source
      });
      trackGaEvent('playstore_download_click', {
        page: window.location.pathname,
        source: source
      });
    });
  });

  // Track Hotmart Checkout Clicks (TimeCare Pro Desktop)
  const checkoutTriggers = document.querySelectorAll('[data-checkout-hotmart]');
  checkoutTriggers.forEach(el => {
    el.addEventListener('click', () => {
      const source = el.getAttribute('data-checkout-source') || 'direct_link';
      trackGaEvent('begin_checkout', {
        currency: 'BRL',
        value: 899,
        items: [{
          item_id: 'timecare_pro_desktop',
          item_name: 'TimeCare Pro Desktop - Licença Vitalícia',
          price: 899
        }],
        source
      });
    });
  });

  // Sticky Mobile CTA Visibility (Supports ID and Class)
  const stickyCta = document.getElementById('sticky-mobile-cta') || document.querySelector('.sticky-mobile-cta');
  if (stickyCta) {
    window.addEventListener('scroll', () => {
      const currentScrollY = window.scrollY;
      // Show sticky CTA once scrolled past 220px
      if (currentScrollY > 220) {
        stickyCta.classList.add('visible');
      } else {
        stickyCta.classList.remove('visible');
      }
    }, { passive: true });
  }

  // iOS Device Detection Helper (shows friendly notice/waitlist link)
  try {
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream;
    if (isIOS) {
      document.querySelectorAll('.ios-friendly-notice').forEach(el => {
        el.style.display = 'block';
      });
    }
  } catch (e) {
    // Fail silently
  }
}

/* ==========================================================================
   10. Language Switcher & Automatic Detection
   ========================================================================== */
function checkAutoLanguageRedirect() {
  try {
    const htmlLang = (document.documentElement.lang || 'pt-BR').toLowerCase();
    // Only attempt auto-redirect if we are on the root Portuguese pages
    if (!htmlLang.startsWith('pt')) return;

    // Check if user has explicitly chosen Portuguese or another language
    const savedLang = localStorage.getItem('timecare_user_lang');
    if (savedLang === 'pt') return; // User wants Portuguese explicitly

    // Check if session redirect already fired once to prevent loops
    if (sessionStorage.getItem('timecare_lang_redirected')) return;

    // Determine target language
    let targetLang = savedLang;
    if (!targetLang) {
      const browserLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
      if (browserLang.startsWith('en')) {
        targetLang = 'en';
      } else if (browserLang.startsWith('es')) {
        targetLang = 'es';
      }
    }

    if (targetLang === 'en' || targetLang === 'es') {
      sessionStorage.setItem('timecare_lang_redirected', 'true');
      const currentPath = window.location.pathname;
      let filename = currentPath.substring(currentPath.lastIndexOf('/') + 1) || 'index.html';
      
      // Determine relative redirect path
      let targetUrl = targetLang + '/' + filename;
      if (currentPath.endsWith('/') || filename === '' || filename === 'index.html') {
        targetUrl = targetLang + '/index.html';
      }

      window.location.replace(targetUrl);
    }
  } catch (e) {
    // Fail silently on storage restrictions or older browsers
  }
}

function initLanguageSwitcher() {
  const langSelectors = document.querySelectorAll('.lang-selector');
  langSelectors.forEach(selector => {
    const btn = selector.querySelector('.lang-btn');
    if (btn) {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        selector.classList.toggle('open');
      });
    }
  });

  // Close dropdown on outside click
  document.addEventListener('click', () => {
    langSelectors.forEach(selector => selector.classList.remove('open'));
  });

  // Save language preference on user selection
  const langItems = document.querySelectorAll('.lang-item');
  langItems.forEach(item => {
    item.addEventListener('click', () => {
      const chosenLang = item.getAttribute('data-lang');
      if (chosenLang) {
        localStorage.setItem('timecare_user_lang', chosenLang);
      }
    });
  });
}


/* ==========================================================================
   11. TimeCare Pro Desktop — Calculadora de Economia, Releases & Modal/Lightbox
   ========================================================================== */
document.addEventListener('DOMContentLoaded', () => {
  initProEconomyCalculator();
  initProModalAndLightboxTriggers();
  initTimeCareReleases();
});

function initProEconomyCalculator() {
  const slider = document.getElementById('calc-pros');
  if (!slider) return;

  const pcsSlider = document.getElementById('calc-pcs');
  const prosDisplay = document.getElementById('calc-pros-display');
  const pcsDisplay = document.getElementById('calc-pcs-display');
  const monthlyEl = document.getElementById('calc-saas-monthly');
  const paybackEl = document.getElementById('calc-payback');
  const save1yEl = document.getElementById('calc-save-1y');
  const save3yEl = document.getElementById('calc-save-3y');
  const save5yEl = document.getElementById('calc-save-5y');
  const detail1yEl = document.getElementById('calc-detail-1y');
  const detail3yEl = document.getElementById('calc-detail-3y');
  const detail5yEl = document.getElementById('calc-detail-5y');
  const tierButtons = document.querySelectorAll('.tier-btn');

  const TIMECARE_PRICE = 899;
  const TIMECARE_EXTRA_PC_PRICE = 149;
  let baseCost = 219;
  let extraPerPro = 55;

  const fmtBRL = (val) =>
    'R$ ' + Math.round(val).toLocaleString('pt-BR');

  function updateCalc() {
    const pros = parseInt(slider.value, 10) || 1;
    prosDisplay.textContent = pros === 1 ? '1 profissional' : `${pros} profissionais`;

    const pcs = pcsSlider ? Math.max(1, parseInt(pcsSlider.value, 10) || 1) : 1;
    const extraPcs = Math.max(0, pcs - 1);
    const timecareTotal = TIMECARE_PRICE + extraPcs * TIMECARE_EXTRA_PC_PRICE;

    if (pcsDisplay) {
      pcsDisplay.textContent =
        pcs === 1
          ? `1 computador (${fmtBRL(timecareTotal)})`
          : `${pcs} computadores (${fmtBRL(timecareTotal)} único)`;
    }

    // 1st professional included in base plan; additional pros pay extraPerPro
    const monthlySaas = baseCost + Math.max(0, pros - 1) * extraPerPro;
    const total1y = monthlySaas * 12;
    const total3y = monthlySaas * 36;
    const total5y = monthlySaas * 60;

    const save1y = Math.max(0, total1y - timecareTotal);
    const save3y = Math.max(0, total3y - timecareTotal);
    const save5y = Math.max(0, total5y - timecareTotal);

    const paybackMonths = Math.max(1, Math.ceil(timecareTotal / monthlySaas));

    monthlyEl.textContent = `${fmtBRL(monthlySaas)}/mês`;
    paybackEl.textContent =
      paybackMonths === 1
        ? 'O TimeCare Pro se paga no 1º mês!'
        : `O TimeCare Pro se paga em ${paybackMonths} meses!`;

    save1yEl.textContent = fmtBRL(save1y);
    save3yEl.textContent = fmtBRL(save3y);
    save5yEl.textContent = fmtBRL(save5y);

    const tcLabel = extraPcs > 0 ? `${fmtBRL(timecareTotal)} (${pcs} PCs)` : fmtBRL(timecareTotal);
    detail1yEl.textContent = `SaaS: ${fmtBRL(total1y)} vs TimeCare: ${tcLabel}`;
    detail3yEl.textContent = `SaaS: ${fmtBRL(total3y)} vs TimeCare: ${tcLabel}`;
    detail5yEl.textContent = `SaaS: ${fmtBRL(total5y)} vs TimeCare: ${tcLabel}`;
  }

  slider.addEventListener('input', updateCalc);
  if (pcsSlider) pcsSlider.addEventListener('input', updateCalc);

  tierButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      tierButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      baseCost = parseFloat(btn.dataset.base) || 219;
      extraPerPro = parseFloat(btn.dataset.extra) || 55;
      updateCalc();
    });
  });

  updateCalc();
}

function initProModalAndLightboxTriggers() {
  const modal = document.getElementById('platforms-modal');
  const modalClose = document.getElementById('platforms-modal-close');
  const openTriggers = document.querySelectorAll('[data-open-modal="platforms"]');
  const mobileNav = document.getElementById('mobile-nav');
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');

  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('active');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  if (modal && openTriggers.length) {
    openTriggers.forEach((btn) => {
      btn.addEventListener('click', () => {
        if (mobileNav && mobileNav.classList.contains('active')) {
          mobileNav.classList.remove('active');
          if (mobileMenuBtn) mobileMenuBtn.setAttribute('aria-expanded', 'false');
        }
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
      });
    });

    if (modalClose) modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
  }

  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const triggers = document.querySelectorAll('.lightbox-trigger');

  const closeLb = () => {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  if (lightbox && lightboxImg && triggers.length) {
    triggers.forEach((img) => {
      img.addEventListener('click', () => {
        lightboxImg.src = img.getAttribute('src');
        lightboxImg.alt = img.getAttribute('alt') || '';
        if (lightboxCaption) {
          lightboxCaption.textContent = img.getAttribute('data-caption') || img.getAttribute('alt') || '';
        }
        lightbox.classList.add('active');
        lightbox.setAttribute('aria-hidden', 'false');
      });
    });

    if (lightboxClose) lightboxClose.addEventListener('click', closeLb);
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLb();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (modal && modal.classList.contains('active')) closeModal();
    if (lightbox && lightbox.classList.contains('active')) closeLb();
  });
}

function initTimeCareReleases() {
  const winButtons = document.querySelectorAll('[data-download-windows]');
  const platformsList = document.getElementById('platforms-list');
  if (!winButtons.length && !platformsList) return;

  const API_URL = 'https://api.github.com/repos/sandrohsilva/timecare_releases/releases/latest';
  const FALLBACK_LATEST_URL = 'https://github.com/sandrohsilva/timecare_releases/releases/latest';
  const CACHE_KEY = 'timecare_latest_release_v1';
  const CACHE_TTL_MS = 15 * 60 * 1000;

  const IGNORED_EXTENSIONS = ['.blockmap', '.yml', '.yaml', '.sha256', '.sig', '.asc', '.nupkg', '.json'];

  const PLATFORM_ICONS = {
    windows: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 5.5L10.5 4.4V11.6H3V5.5ZM11.5 4.3L21 3V11.6H11.5V4.3ZM3 12.6H10.5V19.6L3 18.5V12.6ZM11.5 12.6H21V21L11.5 19.7V12.6Z"/></svg>',
    linux: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"></rect><polyline points="7 9 10 12 7 15"></polyline><line x1="12" y1="15" x2="16" y2="15"></line></svg>',
    macos: '<svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z"/></svg>',
    package: '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>'
  };

  function formatBytes(bytes) {
    if (!bytes || bytes <= 0) return '';
    const mb = bytes / (1024 * 1024);
    if (mb >= 1) return `${mb >= 100 ? Math.round(mb) : mb.toFixed(1)} MB`;
    return `${Math.round(bytes / 1024)} KB`;
  }

  function trackDownload(platform, source, fileName, version) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'timecare_pro_download_click', {
        platform,
        source,
        file_name: fileName || '',
        version: version || 'latest'
      });
    }
  }

  function classifyAsset(asset) {
    const name = String(asset.name || '');
    const lower = name.toLowerCase();
    const downloadUrl = String(asset.browser_download_url || asset.downloadUrl || '');
    if (!name || !downloadUrl) return null;
    if (IGNORED_EXTENSIONS.some((ext) => lower.endsWith(ext))) return null;

    const base = {
      name,
      size: Number(asset.size || 0),
      downloadUrl
    };

    if (lower.endsWith('.exe') || lower.endsWith('.msi')) {
      return {
        ...base,
        platform: 'windows',
        title: 'Windows',
        subtitle: 'Instalador Windows 10/11 (64-bit)',
        badge: 'Recomendado',
        recommended: true,
        order: 1,
        icon: 'windows'
      };
    }
    if (lower.endsWith('.deb')) {
      return {
        ...base,
        platform: 'linux-deb',
        title: 'Linux (Debian / Ubuntu)',
        subtitle: 'Pacote .deb — Ubuntu, Debian, Mint (64-bit)',
        badge: 'Linux',
        recommended: false,
        order: 2,
        icon: 'linux'
      };
    }
    if (lower.endsWith('.rpm')) {
      return {
        ...base,
        platform: 'linux-rpm',
        title: 'Linux (Fedora / RPM)',
        subtitle: 'Pacote .rpm — Fedora, RHEL, openSUSE (x86_64)',
        badge: 'Linux',
        recommended: false,
        order: 3,
        icon: 'linux'
      };
    }
    if (lower.endsWith('.appimage')) {
      return {
        ...base,
        platform: 'linux-appimage',
        title: 'Linux (AppImage)',
        subtitle: 'Executável universal Linux (64-bit)',
        badge: 'Linux',
        recommended: false,
        order: 4,
        icon: 'linux'
      };
    }
    if (lower.endsWith('.dmg') || lower.endsWith('.pkg')) {
      return {
        ...base,
        platform: 'macos',
        title: 'macOS',
        subtitle: 'Instalador macOS',
        badge: 'macOS',
        recommended: false,
        order: 5,
        icon: 'macos'
      };
    }
    if (lower.endsWith('.zip') || lower.endsWith('.tar.gz')) {
      return {
        ...base,
        platform: 'other',
        title: 'Outro pacote',
        subtitle: 'Pacote compactado',
        badge: 'Arquivo',
        recommended: false,
        order: 9,
        icon: 'package'
      };
    }
    return null;
  }

  function readCachedRelease() {
    try {
      const raw = sessionStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.timestamp || !parsed.data) return null;
      if (Date.now() - parsed.timestamp > CACHE_TTL_MS) return null;
      if (!Array.isArray(parsed.data.assets) || !parsed.data.assets.length) return null;
      return parsed.data;
    } catch {
      return null;
    }
  }

  function writeCachedRelease(data) {
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify({ timestamp: Date.now(), data }));
    } catch {
      // sessionStorage indisponível
    }
  }

  async function fetchLatestRelease() {
    const cached = readCachedRelease();
    if (cached) return cached;

    try {
      const response = await fetch(API_URL, {
        headers: { Accept: 'application/vnd.github+json' }
      });
      if (!response.ok) return null;
      const raw = await response.json();
      const assets = Array.isArray(raw.assets)
        ? raw.assets.map((a) => ({
            name: a.name,
            size: a.size,
            downloadUrl: a.browser_download_url
          }))
        : [];
      const data = {
        tagName: raw.tag_name || 'latest',
        releaseName: raw.name || '',
        htmlUrl: raw.html_url || FALLBACK_LATEST_URL,
        publishedAt: raw.published_at || '',
        assets
      };
      writeCachedRelease(data);
      return data;
    } catch {
      return null;
    }
  }

  function renderFallback(container, message) {
    container.textContent = '';
    const box = document.createElement('div');
    box.className = 'platforms-fallback';

    const p = document.createElement('p');
    p.textContent = message;

    const link = document.createElement('a');
    link.href = FALLBACK_LATEST_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.className = 'btn btn-primary btn-sm';
    link.textContent = 'Abrir página de downloads no GitHub';

    box.appendChild(p);
    box.appendChild(link);
    container.appendChild(box);
  }

  function renderPlatformsList(release, classifiedAssets) {
    if (!platformsList) return;
    if (!release || !classifiedAssets.length) {
      renderFallback(
        platformsList,
        'Os instaladores mais recentes (Windows .exe, Linux .deb e .rpm) estão disponíveis diretamente na página de releases do GitHub.'
      );
      return;
    }

    platformsList.textContent = '';
    classifiedAssets.forEach((item) => {
      const card = document.createElement('div');
      card.className = `platform-card${item.recommended ? ' recommended' : ''}`;

      const iconWrap = document.createElement('div');
      iconWrap.className = `platform-icon platform-icon-${item.icon}`;
      iconWrap.innerHTML = PLATFORM_ICONS[item.icon] || PLATFORM_ICONS.package;

      const info = document.createElement('div');
      info.className = 'platform-info';

      const titleRow = document.createElement('div');
      titleRow.className = 'platform-title-row';

      const titleEl = document.createElement('strong');
      titleEl.textContent = item.title;
      titleRow.appendChild(titleEl);

      if (item.badge) {
        const badgeEl = document.createElement('span');
        badgeEl.className = `platform-badge${item.recommended ? ' is-recommended' : ''}`;
        badgeEl.textContent = item.badge;
        titleRow.appendChild(badgeEl);
      }

      const subtitleEl = document.createElement('div');
      subtitleEl.className = 'platform-subtitle';
      subtitleEl.textContent = item.subtitle;

      const metaEl = document.createElement('div');
      metaEl.className = 'platform-meta';
      const formattedSize = formatBytes(item.size);
      metaEl.textContent = formattedSize ? `${item.name} • ${formattedSize}` : item.name;

      info.appendChild(titleRow);
      info.appendChild(subtitleEl);
      info.appendChild(metaEl);

      const dlBtn = document.createElement('a');
      dlBtn.href = item.downloadUrl;
      dlBtn.className = `btn btn-sm platform-download-btn${item.recommended ? ' btn-primary' : ' btn-secondary'}`;
      dlBtn.textContent = 'Baixar';
      dlBtn.setAttribute('rel', 'noopener noreferrer');
      dlBtn.addEventListener('click', () => {
        trackDownload(item.platform, 'platforms_modal', item.name, release.tagName);
        if (typeof showToast === 'function') {
          showToast(`Download iniciado para ${item.title}!`);
        }
      });

      card.appendChild(iconWrap);
      card.appendChild(info);
      card.appendChild(dlBtn);
      platformsList.appendChild(card);
    });
  }

  function updateVersionLabels(tagName) {
    if (!tagName) return;
    const modalTag = document.getElementById('platforms-release-tag');
    if (modalTag) modalTag.textContent = tagName;
    document.querySelectorAll('[data-release-version]').forEach((el) => {
      el.textContent = tagName;
    });
  }

  let resolvedRelease = null;
  let resolvedWinAsset = null;
  let fetchFinished = false;

  const fetchPromise = fetchLatestRelease().then((release) => {
    resolvedRelease = release;
    const classified = release && Array.isArray(release.assets)
      ? release.assets.map(classifyAsset).filter(Boolean).sort((a, b) => a.order - b.order)
      : [];

    resolvedWinAsset = classified.find((item) => item.platform === 'windows') || null;
    fetchFinished = true;

    if (release) {
      updateVersionLabels(release.tagName);
    }

    if (resolvedWinAsset) {
      winButtons.forEach((btn) => {
        btn.href = resolvedWinAsset.downloadUrl;
        btn.removeAttribute('target');
        btn.dataset.resolvedFile = resolvedWinAsset.name;
      });
    }

    renderPlatformsList(release, classified);
    return release;
  });

  winButtons.forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      const source = btn.getAttribute('data-download-source') || 'unknown';

      if (fetchFinished) {
        trackDownload(
          'windows',
          source,
          resolvedWinAsset ? resolvedWinAsset.name : '',
          resolvedRelease ? resolvedRelease.tagName : 'latest'
        );
        if (typeof showToast === 'function') {
          showToast('Iniciando download da avaliação de 7 dias para Windows...');
        }
        return;
      }

      e.preventDefault();
      await Promise.race([
        fetchPromise,
        new Promise((resolve) => setTimeout(resolve, 2500))
      ]);

      trackDownload(
        'windows',
        source,
        resolvedWinAsset ? resolvedWinAsset.name : '',
        resolvedRelease ? resolvedRelease.tagName : 'latest'
      );

      if (resolvedWinAsset && resolvedWinAsset.downloadUrl) {
        if (typeof showToast === 'function') {
          showToast('Iniciando download da avaliação de 7 dias para Windows...');
        }
        window.location.href = resolvedWinAsset.downloadUrl;
      } else {
        window.open(FALLBACK_LATEST_URL, '_blank', 'noopener,noreferrer');
      }
    });
  });
}
