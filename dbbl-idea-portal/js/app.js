/* ═══════════════════════════════════════════════════════════════
   DBBL Idea Portal — Core Application & SBU Branded Interaction Engine
   ═══════════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
  const BRANDS = window.BRAND_CONFIG || {};

  // ── Session & Header Setup ──
  const currentUser = JSON.parse(localStorage.getItem('dbbl_user') || 'null');
  if (currentUser) {
    const avatarEl = document.querySelector('.avatar');
    if (avatarEl) avatarEl.textContent = currentUser.initials || 'MR';

    const menuName = document.getElementById('menuUserName');
    const menuEmail = document.getElementById('menuUserEmail');
    if (menuName) menuName.textContent = currentUser.name;
    if (menuEmail) menuEmail.textContent = currentUser.email;

    const welcomeHeading = document.getElementById('welcomeHeading');
    if (welcomeHeading && currentUser.name) {
      const firstName = currentUser.name.split(' ')[0];
      welcomeHeading.textContent = `Welcome, ${firstName}`;
    }

    // Show Admin Portal tab for Superusers
    if (currentUser.role === 'org_admin') {
      const headerNav = document.querySelector('.header-nav');
      if (headerNav && !headerNav.querySelector('a[href="admin.html"]')) {
        const adminTab = document.createElement('a');
        adminTab.href = 'admin.html';
        adminTab.className = 'nav-tab' + (window.location.pathname.includes('admin.html') ? ' active' : '');
        adminTab.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>
          Admin Portal
        `;
        headerNav.appendChild(adminTab);
      }
    }
  }

  const signOutBtn = document.getElementById('signOutBtn');
  if (signOutBtn) {
    signOutBtn.addEventListener('click', () => {
      localStorage.removeItem('dbbl_user');
      window.location.href = 'index.html';
    });
  }

  // ═══════════════ 1. LOGIN PAGE (CINEMATIC SKY) ═══════════════
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    const emailInput = document.getElementById('email');
    const passwordInput = document.getElementById('password');
    const togglePassBtn = document.getElementById('togglePasswordBtn');
    const quickAdminBtn = document.getElementById('quickLoginAdmin');
    const quickMemberBtn = document.getElementById('quickLoginMember');

    // Bilingual Login Dictionary (EN / BN)
    const i18nLogin = {
      en: {
        eyebrow: 'Dutch-Bangla Bank · Internal Innovation Platform',
        heroHeading: 'Ideas That Move Us Forward.',
        heroSub: 'A platform for turning your ideas into meaningful improvements.',
        signInTitle: 'Sign in to DBBL Idea Portal',
        signInSubtitle: 'Use your invited work email and password to continue.',
        emailLabel: 'Email address',
        passwordLabel: 'Password',
        rememberMe: 'Keep me signed in',
        forgotPassword: 'Forgot password?',
        signInBtn: 'Sign In',
        inviteNote: 'Invitation-only platform for Dutch-Bangla Bank employees. Need access? Contact your superuser for an invitation link.'
      },
      bn: {
        eyebrow: 'ডাচ্-বাংলা ব্যাংক · অভ্যন্তরীণ উদ্ভাবন প্ল্যাটফর্ম',
        heroHeading: 'যে ধারণাগুলো আমাদের এগিয়ে নিয়ে যায়।',
        heroSub: 'আপনার ধারণাগুলোকে অর্থবহ উন্নতিতে রূপান্তর করার একটি প্ল্যাটফর্ম।',
        signInTitle: 'ডিবিবিএল আইডিয়া পোর্টালে সাইন ইন করুন',
        signInSubtitle: 'চালিয়ে যেতে আপনার আমন্ত্রিত কাজের ইমেইল ও পাসওয়ার্ড ব্যবহার করুন।',
        emailLabel: 'ইমেইল ঠিকানা',
        passwordLabel: 'পাসওয়ার্ড',
        rememberMe: 'সাইন ইন করে রাখুন',
        forgotPassword: 'পাসওয়ার্ড ভুলে গেছেন?',
        signInBtn: 'সাইন ইন',
        inviteNote: 'ডাচ্-বাংলা ব্যাংক কর্মীদের জন্য শুধুমাত্র আমন্ত্রণ-ভিত্তিক প্ল্যাটফর্ম। অ্যাক্সেসের জন্য সুপারইউজারের সাথে যোগাযোগ করুন।'
      }
    };

    document.querySelectorAll('.login-lang-pill button').forEach(btn => {
      btn.addEventListener('click', () => {
        const lang = btn.getAttribute('data-lang') || 'en';
        const dict = i18nLogin[lang] || i18nLogin.en;
        document.querySelectorAll('[data-i18n]').forEach(el => {
          const key = el.getAttribute('data-i18n');
          if (dict[key]) el.textContent = dict[key];
        });
      });
    });

    if (togglePassBtn && passwordInput) {
      togglePassBtn.addEventListener('click', () => {
        const isPass = passwordInput.getAttribute('type') === 'password';
        passwordInput.setAttribute('type', isPass ? 'text' : 'password');
        togglePassBtn.setAttribute('aria-label', isPass ? 'Hide password' : 'Show password');
      });
    }

    // Forgot Password Modal
    const forgotModal = document.getElementById('forgotModal');
    const forgotBtn = document.getElementById('forgotPasswordBtn');
    const closeForgot = document.getElementById('closeForgotModal');
    const cancelForgot = document.getElementById('cancelForgotModal');
    const sendResetBtn = document.getElementById('sendResetBtn');
    const resetConfirmMsg = document.getElementById('resetConfirmMsg');

    if (forgotBtn && forgotModal) {
      forgotBtn.addEventListener('click', () => {
        forgotModal.style.display = 'flex';
        if (resetConfirmMsg) resetConfirmMsg.style.display = 'none';
      });
      [closeForgot, cancelForgot].forEach(el => {
        if (el) el.addEventListener('click', () => { forgotModal.style.display = 'none'; });
      });
      if (sendResetBtn) {
        sendResetBtn.addEventListener('click', () => {
          if (resetConfirmMsg) resetConfirmMsg.style.display = 'block';
        });
      }
    }

    function performLogin(email) {
      const cleanEmail = (email || '').trim().toLowerCase();
      const isAdmin = cleanEmail === 'member@demo.example' || cleanEmail.includes('admin');
      const userObj = isAdmin
        ? { email: 'member@demo.example', name: 'Sadia Ahmed', initials: 'SA', role: 'org_admin' }
        : { email: cleanEmail || 'employee@demo.example', name: 'Mahir Rahman', initials: 'MR', role: 'member' };

      localStorage.setItem('dbbl_user', JSON.stringify(userObj));
      const destination = isAdmin ? 'admin.html' : 'home.html';

      const submitBtn = document.getElementById('submitLoginBtn');
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = '<div class="spinner" style="border-top-color:var(--white); width:16px; height:16px;"></div> Signing in...';
      }

      const transitionOverlay = document.getElementById('loginTransitionOverlay');
      const transitionTitle = document.getElementById('loginTransitionTitle');
      const transitionSub = document.getElementById('loginTransitionSub');
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reducedMotion || !transitionOverlay) {
        window.location.href = destination;
        return;
      }

      if (transitionTitle) transitionTitle.textContent = `Welcome, ${userObj.name.split(' ')[0]}`;
      if (transitionSub) {
        transitionSub.textContent = isAdmin
          ? 'Opening DBBL Admin Portal...'
          : 'Entering DBBL Idea Portal...';
      }

      setTimeout(() => {
        transitionOverlay.classList.add('is-active');
      }, 140);

      setTimeout(() => {
        window.location.href = destination;
      }, 1050);
    }

    if (quickAdminBtn) {
      quickAdminBtn.addEventListener('click', () => {
        emailInput.value = 'member@demo.example';
        passwordInput.value = 'Sparx-Demo-Admin-2026!';
        performLogin('member@demo.example');
      });
    }

    if (quickMemberBtn) {
      quickMemberBtn.addEventListener('click', () => {
        emailInput.value = 'employee@demo.example';
        passwordInput.value = 'Sparx-Demo-Member-2026!';
        performLogin('employee@demo.example');
      });
    }

    loginForm.addEventListener('submit', (e) => {
      e.preventDefault();
      performLogin(emailInput.value);
    });
  }

  // ═══════════════ 2. MEMBER HOME + SBU SELECTION + 4-STEP FORM ═══════════════
  const homeOverviewView = document.getElementById('homeOverviewView');
  const sbuSelectionView = document.getElementById('sbuSelectionView');
  const submissionWorkspace = document.getElementById('submissionWorkspace');

  if (homeOverviewView && sbuSelectionView && submissionWorkspace) {
    const DRAFT_KEY = 'dbbl_idea_draft_v2';
    let selectedSbu = null;
    let currentStep = 1;
    let activePreviewSlide = 0;

    const formFieldIds = [
      'ideaTitle', 'ideaSummary', 'probSolve', 'probAffected', 'probProof',
      'solIdea', 'solWork', 'solBenefits', 'solWhyNow', 'solProcess',
      'expImpact', 'testPlan', 'measureSuccess', 'whatNeed', 'whatWrong', 'whoWork'
    ];

    const homeHeroEl = document.querySelector('.home-hero');
    const heroGreetingEl = document.querySelector('.hero-greeting');
    const heroSubtitleEl = document.querySelector('.hero-subtitle');
    const firstName = currentUser && currentUser.name ? currentUser.name.split(' ')[0] : 'Mahir';

    function resetHeroToParent() {
      if (homeHeroEl) homeHeroEl.classList.remove('is-sbu-dbbl', 'is-sbu-rocket');
      if (heroGreetingEl) heroGreetingEl.textContent = 'Dutch-Bangla Bank · Internal Innovation Platform';
      const w = document.getElementById('welcomeHeading');
      if (w) w.textContent = `Welcome, ${firstName}`;
      if (heroSubtitleEl) heroSubtitleEl.textContent = 'Submit ideas to improve Dutch-Bangla Bank or Rocket, and track every decision in one place.';
    }

    function showHomeOverview() {
      resetHeroToParent();
      sbuSelectionView.style.display = 'none';
      submissionWorkspace.style.display = 'none';
      homeOverviewView.style.display = 'grid';
    }

    function showSbuSelection() {
      resetHeroToParent();
      homeOverviewView.style.display = 'none';
      submissionWorkspace.style.display = 'none';
      sbuSelectionView.style.display = 'block';
      document.querySelectorAll('.sbu-card').forEach(c => {
        c.classList.remove('is-selected', 'is-dimmed');
      });
      sbuSelectionView.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function applySbuTheme(sbuKey, animate = true) {
      const cfg = BRANDS[sbuKey] || BRANDS.dbbl;
      selectedSbu = cfg.id;

      submissionWorkspace.setAttribute('data-sbu', cfg.id);
      submissionWorkspace.classList.remove('sbu-enter-dbbl', 'sbu-enter-rocket');
      if (animate) {
        void submissionWorkspace.offsetWidth;
        submissionWorkspace.classList.add(cfg.animationClass);
      }

      if (homeHeroEl) {
        homeHeroEl.classList.remove('is-sbu-dbbl', 'is-sbu-rocket');
        homeHeroEl.classList.add(cfg.id === 'rocket' ? 'is-sbu-rocket' : 'is-sbu-dbbl');
      }
      const w = document.getElementById('welcomeHeading');
      if (cfg.id === 'rocket') {
        if (heroGreetingEl) heroGreetingEl.textContent = 'Rocket · Mobile Banking — A Product of Dutch-Bangla Bank';
        if (w) w.textContent = `Welcome to Rocket Ideas, ${firstName}`;
        if (heroSubtitleEl) heroSubtitleEl.textContent = 'Build the next breakthrough in digital financial services and mobile banking with Rocket.';
      } else {
        if (heroGreetingEl) heroGreetingEl.textContent = 'Dutch-Bangla Bank · Banking & Operations Innovation';
        if (w) w.textContent = `Welcome to DBBL Ideas, ${firstName}`;
        if (heroSubtitleEl) heroSubtitleEl.textContent = 'Shape better banking services, operations, and customer experiences across Dutch-Bangla Bank.';
      }

      const ctxLogo = document.getElementById('sbuContextLogo');
      const ctxName = document.getElementById('sbuContextName');
      const ctxLabel = document.querySelector('.sbu-context-label');
      if (ctxLogo) {
        ctxLogo.src = cfg.logo;
        ctxLogo.alt = cfg.name;
      }
      if (ctxName) ctxName.textContent = cfg.name;
      if (ctxLabel) {
        ctxLabel.textContent = cfg.id === 'rocket'
          ? 'Rocket Product Innovation · By DBBL'
          : 'Dutch-Bangla Bank · Idea Submission Workspace';
      }

      homeOverviewView.style.display = 'none';
      sbuSelectionView.style.display = 'none';
      submissionWorkspace.style.display = 'flex';

      renderLiveDeckPreview();
      saveDraft();
    }

    // Entry point buttons
    ['heroSubmitBtn', 'startSubmitBtn'].forEach(id => {
      const btn = document.getElementById(id);
      if (btn) btn.addEventListener('click', showSbuSelection);
    });

    const backToHomeBtn = document.getElementById('backToHomeFromSbu');
    if (backToHomeBtn) backToHomeBtn.addEventListener('click', showHomeOverview);

    const changeSbuBtn = document.getElementById('changeSbuBtn');
    if (changeSbuBtn) changeSbuBtn.addEventListener('click', showSbuSelection);

    // SBU Card Selection with Pop + Full-Screen Color Blast Transition
    const overlay = document.getElementById('sbuTransitionOverlay');
    const blastCircle = document.getElementById('sbuBlastCircle');
    const blastLogo = document.getElementById('sbuBlastLogo');
    const blastTitle = document.getElementById('sbuBlastTitle');
    const blastSubtitle = document.getElementById('sbuBlastSubtitle');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    document.querySelectorAll('[data-select-sbu]').forEach(card => {
      card.addEventListener('click', (e) => {
        const targetSbu = card.getAttribute('data-select-sbu');
        const cfg = BRANDS[targetSbu] || BRANDS.dbbl;

        document.querySelectorAll('[data-select-sbu]').forEach(other => {
          if (other === card) {
            other.classList.add('is-selected');
            other.classList.remove('is-dimmed');
          } else {
            other.classList.add('is-dimmed');
            other.classList.remove('is-selected');
          }
        });

        if (reducedMotion || !overlay || !blastCircle) {
          applySbuTheme(targetSbu, false);
          submissionWorkspace.scrollIntoView({ behavior: 'smooth', block: 'start' });
          return;
        }

        // Position blast origin at the center of the clicked card (or click point)
        const rect = card.getBoundingClientRect();
        const originX = e.clientX || (rect.left + rect.width / 2);
        const originY = e.clientY || (rect.top + rect.height / 2);

        blastCircle.style.left = `${originX}px`;
        blastCircle.style.top = `${originY}px`;

        if (blastLogo) blastLogo.src = cfg.logo;
        if (blastTitle) blastTitle.textContent = cfg.name;
        if (blastSubtitle) {
          blastSubtitle.textContent = targetSbu === 'rocket'
            ? 'Launching your Rocket idea workspace...'
            : 'Entering your Dutch-Bangla Bank idea workspace...';
        }

        overlay.className = `sbu-transition-overlay theme-${cfg.id} is-active`;
        overlay.style.opacity = '1';

        // Brief card pop (120ms) -> trigger full-screen color blast
        setTimeout(() => {
          overlay.classList.add('is-expanding');
        }, 120);

        // At peak of full-screen color flood, switch underlying workspace & fade out overlay
        setTimeout(() => {
          applySbuTheme(targetSbu, true);
          window.scrollTo({ top: 180, behavior: 'instant' });
          overlay.classList.add('is-fading-out');

          setTimeout(() => {
            overlay.className = 'sbu-transition-overlay';
            overlay.style.opacity = '';
          }, 360);
        }, 760);
      });
    });

    // Step Navigation & Validation
    function goToStep(step) {
      currentStep = Math.max(1, Math.min(4, step));
      const counter = document.getElementById('stepCounterLabel');
      if (counter) counter.textContent = `Step ${currentStep} of 4`;

      document.querySelectorAll('.step-item').forEach((el, idx) => {
        el.classList.remove('active', 'completed');
        if (idx + 1 === currentStep) el.classList.add('active');
        if (idx + 1 < currentStep) el.classList.add('completed');
      });
      document.querySelectorAll('.step-line').forEach((line, idx) => {
        line.classList.toggle('completed', idx + 1 < currentStep);
      });

      document.querySelectorAll('.form-step-content').forEach((el, idx) => {
        el.style.display = (idx + 1 === currentStep) ? 'flex' : 'none';
      });

      // Sync live preview slide to match step context
      activePreviewSlide = currentStep - 1;
      updatePreviewThumbActive();
      renderLiveDeckPreview();
      saveDraft();
    }

    function validateStep(step) {
      const banner = document.getElementById('formValidationBanner');
      if (banner) banner.style.display = 'none';
      document.querySelectorAll('.form-error').forEach(e => { e.style.display = 'none'; });

      const showFieldError = (id, msg) => {
        const err = document.getElementById(id + 'Error');
        if (err) {
          err.textContent = msg;
          err.style.display = 'flex';
        }
        if (banner) {
          banner.textContent = 'Please check the highlighted fields before continuing.';
          banner.style.display = 'block';
        }
      };

      if (step === 1) {
        const title = (document.getElementById('ideaTitle')?.value || '').trim();
        const summary = (document.getElementById('ideaSummary')?.value || '').trim();
        if (!title) { showFieldError('ideaTitle', 'Please enter an idea title.'); return false; }
        if (title.length > 160) { showFieldError('ideaTitle', 'Title must be 160 characters or fewer.'); return false; }
        if (!summary) { showFieldError('ideaSummary', 'Please summarize your idea in one sentence.'); return false; }
        if (summary.length > 2000) { showFieldError('ideaSummary', 'Must be 2,000 characters or fewer.'); return false; }
      }

      if (step === 2) {
        const prob = (document.getElementById('probSolve')?.value || '').trim();
        if (!prob) { showFieldError('probSolve', 'Please describe what problem this solves.'); return false; }
        if (prob.length > 2000) { showFieldError('probSolve', 'Must be 2,000 characters or fewer.'); return false; }
      }

      if (step === 3) {
        const sol = (document.getElementById('solIdea')?.value || '').trim();
        if (!sol) { showFieldError('solIdea', 'Please describe your idea.'); return false; }
        if (sol.length > 2000) { showFieldError('solIdea', 'Must be 2,000 characters or fewer.'); return false; }
      }

      return true;
    }

    submissionWorkspace.addEventListener('click', (e) => {
      if (e.target.closest('.btn-next-step')) {
        if (validateStep(currentStep) && currentStep < 4) {
          goToStep(currentStep + 1);
        }
      } else if (e.target.closest('.btn-back-step')) {
        if (currentStep > 1) goToStep(currentStep - 1);
      } else if (e.target.closest('.btn-submit-idea')) {
        for (let s = 1; s <= 3; s++) {
          if (!validateStep(s)) {
            goToStep(s);
            return;
          }
        }
        const anonymity = document.querySelector('input[name="anonymity"]:checked')?.value || 'show';
        localStorage.setItem('dbbl_last_submission', JSON.stringify({
          sbu: selectedSbu || 'dbbl',
          title: document.getElementById('ideaTitle')?.value.trim(),
          anonymity
        }));
        localStorage.removeItem(DRAFT_KEY);
        window.location.href = 'thankyou.html';
      }
    });

    document.querySelectorAll('.step-item').forEach((el, idx) => {
      el.style.cursor = 'pointer';
      el.addEventListener('click', () => {
        const target = idx + 1;
        if (target < currentStep || validateStep(currentStep)) {
          goToStep(target);
        }
      });
    });

    // Anonymity summary live update
    document.querySelectorAll('input[name="anonymity"]').forEach(r => {
      r.addEventListener('change', () => {
        const el = document.getElementById('anonymitySummaryText');
        if (el) el.textContent = r.value === 'anon' ? 'Your name is hidden (Anonymous)' : 'Your name is shown';
        saveDraft();
      });
    });

    // Live Pitch Deck Preview Renderer
    function updatePreviewThumbActive() {
      document.querySelectorAll('#liveDeckOutline .deck-outline-thumb').forEach((t, idx) => {
        t.classList.toggle('active', idx === activePreviewSlide);
      });
    }

    function escapeHtml(str) {
      return (str || '').replace(/[&<>"']/g, m => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
      }[m]));
    }

    function renderLiveDeckPreview() {
      const frame = document.getElementById('liveSlideFrame');
      const notice = document.getElementById('deckTemplateNotice');
      if (!frame) return;

      const cfg = BRANDS[selectedSbu] || BRANDS.dbbl;
      const title = escapeHtml(document.getElementById('ideaTitle')?.value.trim()) || 'Your Idea Title';
      const summary = escapeHtml(document.getElementById('ideaSummary')?.value.trim()) || 'Your one-sentence summary will appear here.';
      const problem = escapeHtml(document.getElementById('probSolve')?.value.trim()) || 'Describe the problem your idea solves in Step 2.';
      const solution = escapeHtml(document.getElementById('solIdea')?.value.trim()) || 'Describe your proposed solution in Step 3.';
      const impactType = document.querySelector('input[name="impactType"]:checked')?.value || 'Saves money';
      const expImpact = escapeHtml(document.getElementById('expImpact')?.value.trim()) || 'Describe expected impact and pilot steps in Step 4.';

      frame.className = `live-slide-frame theme-${cfg.id}`;

      if (notice) {
        if (cfg.deckNotice) {
          notice.style.display = 'flex';
          notice.innerHTML = `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="flex-shrink:0; margin-top:1px;"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg><span>${cfg.deckNotice}</span>`;
        } else {
          notice.style.display = 'none';
        }
      }

      if (activePreviewSlide === 0) {
        if (cfg.id === 'rocket') {
          frame.innerHTML = `
            <div class="rocket-slide-topbar"></div>
            <div style="height:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; padding:var(--space-6); text-align:center;">
              <span class="preview-rocket-pill">Rocket Innovation Pitch</span>
              <div class="preview-rocket-title">${title}</div>
              <p class="preview-rocket-summary">${summary}</p>
            </div>
            <img src="${cfg.logo}" alt="Rocket" class="rocket-slide-logo">
          `;
        } else {
          frame.innerHTML = `
            <div style="height:100%; display:flex; align-items:center; justify-content:center;">
              <div class="preview-cover-box">
                <div class="preview-red-banner">${title}</div>
                <div class="preview-for-text">${cfg.deckSubtitle}</div>
                <div class="preview-summary-text">${summary}</div>
              </div>
            </div>
          `;
        }
      } else if (activePreviewSlide === 1) {
        frame.innerHTML = `
          ${cfg.id === 'rocket' ? '<div class="rocket-slide-topbar"></div>' : ''}
          <div class="preview-content-slide">
            <div class="preview-content-heading">The Problem</div>
            <div class="preview-content-body">${problem}</div>
          </div>
          ${cfg.id === 'rocket' ? `<img src="${cfg.logo}" alt="Rocket" class="rocket-slide-logo">` : ''}
        `;
      } else if (activePreviewSlide === 2) {
        frame.innerHTML = `
          ${cfg.id === 'rocket' ? '<div class="rocket-slide-topbar"></div>' : ''}
          <div class="preview-content-slide">
            <div class="preview-content-heading">Your Idea</div>
            <div class="preview-content-body">${solution}</div>
          </div>
          ${cfg.id === 'rocket' ? `<img src="${cfg.logo}" alt="Rocket" class="rocket-slide-logo">` : ''}
        `;
      } else {
        frame.innerHTML = `
          ${cfg.id === 'rocket' ? '<div class="rocket-slide-topbar"></div>' : ''}
          <div class="preview-content-slide">
            <div class="preview-content-heading">Expected Impact · ${escapeHtml(impactType)}</div>
            <div class="preview-content-body">${expImpact}</div>
          </div>
          ${cfg.id === 'rocket' ? `<img src="${cfg.logo}" alt="Rocket" class="rocket-slide-logo">` : ''}
        `;
      }
    }

    document.querySelectorAll('#liveDeckOutline .deck-outline-thumb').forEach((thumb, idx) => {
      thumb.addEventListener('click', () => {
        activePreviewSlide = idx;
        updatePreviewThumbActive();
        renderLiveDeckPreview();
      });
    });

    const toggleMobilePreviewBtn = document.getElementById('toggleMobilePreviewBtn');
    const liveDeckBody = document.getElementById('liveDeckBody');
    if (toggleMobilePreviewBtn && liveDeckBody) {
      toggleMobilePreviewBtn.addEventListener('click', () => {
        const collapsed = liveDeckBody.classList.toggle('is-collapsed-mobile');
        toggleMobilePreviewBtn.textContent = collapsed ? 'Expand' : 'Collapse';
      });
    }

    // Autosave Draft
    function saveDraft() {
      const data = { sbu: selectedSbu, step: currentStep, fields: {} };
      formFieldIds.forEach(id => {
        const el = document.getElementById(id);
        if (el) data.fields[id] = el.value;
      });
      localStorage.setItem(DRAFT_KEY, JSON.stringify(data));
    }

    formFieldIds.forEach(id => {
      const el = document.getElementById(id);
      if (el) {
        el.addEventListener('input', () => {
          renderLiveDeckPreview();
          saveDraft();
        });
      }
    });

    document.querySelectorAll('input[name="impactType"]').forEach(r => {
      r.addEventListener('change', () => {
        renderLiveDeckPreview();
        saveDraft();
      });
    });

    // Restore draft if present
    const savedDraft = JSON.parse(localStorage.getItem(DRAFT_KEY) || 'null');
    if (savedDraft && savedDraft.fields) {
      formFieldIds.forEach(id => {
        const el = document.getElementById(id);
        if (el && savedDraft.fields[id]) el.value = savedDraft.fields[id];
      });
    }
  }

  // ═══════════════ 3. IDEA DETAIL SBU LABEL (idea.html) ═══════════════
  const params = new URLSearchParams(window.location.search);
  const ideaSbuParam = params.get('sbu');
  if (ideaSbuParam && document.querySelector('.idea-header-top')) {
    const targetBadge = document.querySelector('.idea-header-top .idea-card-target');
    if (targetBadge) {
      if (ideaSbuParam === 'rocket') {
        targetBadge.className = 'idea-card-target rocket';
        targetBadge.textContent = 'Rocket';
      } else {
        targetBadge.className = 'idea-card-target dbbl';
        targetBadge.textContent = 'DBBL';
      }
    }
  }

  // ═══════════════ 4. DUAL-BRAND PITCH DECK VIEWER (deck.html) ═══════════════
  const deckPage = document.getElementById('deckPage');
  const deckSlideEl = document.getElementById('deckSlide');
  if (deckPage && deckSlideEl) {
    const deckParams = new URLSearchParams(window.location.search);
    const lastSub = JSON.parse(localStorage.getItem('dbbl_last_submission') || 'null');
    let deckSbu = deckParams.get('sbu') || (lastSub && lastSub.sbu) || 'dbbl';
    if (deckSbu !== 'rocket') deckSbu = 'dbbl';

    const defaultIdeaTitle = (lastSub && lastSub.title)
      ? lastSub.title
      : (deckSbu === 'rocket' ? 'QR Code Cash Withdrawal at ATMs' : 'Mobile Salary Advance Notification');

    const headerTitleEl = document.getElementById('deckHeaderTitle');
    if (headerTitleEl) headerTitleEl.textContent = defaultIdeaTitle;

    const getSlidesForSbu = (sbu) => {
      if (sbu === 'rocket') {
        return [
          { type: 'cover', label: 'Cover', title: defaultIdeaTitle, target: '— An idea for Rocket —', summary: 'Allow Rocket users to generate a secure one-time QR code for cardless ATM cash withdrawals.' },
          { type: 'content', label: 'The Problem', section: '1. The Problem', title: 'Cardless Access Friction', body: 'Customers who forget their debit card or only carry their phone cannot withdraw cash quickly at DBBL ATMs.' },
          { type: 'content', label: 'Evidence', section: '2. Why We Know It\'s Real', title: 'Customer Demand', body: 'High volume of mobile wallet users request faster ATM cash-out options without physical card dependency.' },
          { type: 'content', label: 'Your Idea', section: '3. Your Idea', title: 'One-Time Rocket QR Cash-Out', body: 'Generate a 90-second encrypted QR token inside the Rocket app and scan it at any DBBL Fast Track or ATM.' },
          { type: 'content', label: 'Who Benefits', section: '4. Who Benefits', title: 'Rocket Users & ATM Network', body: 'Millions of Rocket mobile banking customers gain instant 24/7 cash access while reducing agent queue congestion.' },
          { type: 'content', label: 'Why Now', section: '5. Why Now', title: 'Digital-First Momentum', body: 'Smartphone adoption and QR payment familiarity make cardless ATM transactions intuitive right now.' },
          { type: 'content', label: 'Process', section: '6. Current vs. Proposed', title: 'Seamless 2-Step Flow', body: 'Today: Visit agent or carry physical card. Proposed: Tap QR Cash-Out in Rocket → Scan at ATM → Collect cash.' },
          { type: 'content', label: 'Impact', section: '7. Expected Impact', title: 'Growth & Experience', body: 'Faster ATM throughput, higher Rocket daily active engagement, and stronger digital brand leadership.' },
          { type: 'content', label: 'Pilot', section: '8. Pilot & Next Steps', title: 'Rollout Plan', body: '4-week pilot across 25 high-traffic Dhaka ATMs followed by nationwide Rocket app release.' }
        ];
      }
      return [
        { type: 'cover', label: 'Cover', title: defaultIdeaTitle, target: '— An idea for DBBL —', summary: 'Send push notifications to employees when salary advance is processed, reducing branch visits by 60%.' },
        { type: 'content', label: 'The Problem', section: '1. The Problem', title: 'Current Challenge', body: 'Employees have no instant visibility when their salary advance is processed and must visit branches or call 16216.' },
        { type: 'content', label: 'Evidence', section: '2. Why We Know It\'s Real', title: 'Evidence on the Ground', body: 'Over 15,000 inquiries occur across 200+ branches monthly during salary advance cycles.' },
        { type: 'content', label: 'Your Idea', section: '3. Your Idea', title: 'Proposed Solution', body: 'Integrate automated push notifications and real-time status tracking into DBBL Mobile Banking.' },
        { type: 'content', label: 'Who Benefits', section: '4. Who Benefits', title: 'Target Audience', body: '8,000+ DBBL employees get instant updates; branch officers save 9,000 person-hours monthly.' },
        { type: 'content', label: 'Why Now', section: '5. Why Now', title: 'Strategic Timing', body: 'Aligns with Dutch-Bangla Bank digital transformation and growing mobile adoption among staff.' },
        { type: 'content', label: 'Process', section: '6. Current vs. Proposed', title: 'Process Comparison', body: 'Today: Call hotline or visit branch. Proposed: Instant push notification upon disbursement.' },
        { type: 'content', label: 'Impact', section: '7. Expected Impact', title: 'Measurable Outcomes', body: '60% reduction in branch inquiries and zero manual follow-up overhead.' },
        { type: 'content', label: 'Pilot', section: '8. Pilot & Next Steps', title: 'Implementation Roadmap', body: '4-week pilot in Dhaka branches followed by bank-wide rollout.' }
      ];
    };

    let currentSlideIdx = 0;
    const thumbsWrap = document.getElementById('deckThumbnails');
    const slideNumberHeader = document.getElementById('deckSlideNum');
    const flagEl = document.getElementById('deckTemplateFlag');

    function renderThumbnails(slides) {
      if (!thumbsWrap) return;
      thumbsWrap.innerHTML = slides.map((s, i) => `
        <div class="deck-thumb ${i === currentSlideIdx ? 'active' : ''}" data-thumb-idx="${i}">
          <div class="deck-thumb-label">${s.label}</div>
          <span class="deck-thumb-number">${i + 1}</span>
        </div>
      `).join('');
      thumbsWrap.querySelectorAll('.deck-thumb').forEach(t => {
        t.addEventListener('click', () => {
          currentSlideIdx = parseInt(t.getAttribute('data-thumb-idx'), 10);
          renderDeck();
        });
      });
    }

    function renderDeck() {
      const slides = getSlidesForSbu(deckSbu);
      currentSlideIdx = Math.max(0, Math.min(slides.length - 1, currentSlideIdx));
      const slide = slides[currentSlideIdx];
      const isRocket = deckSbu === 'rocket';

      deckPage.className = `deck-page theme-${deckSbu}`;
      deckSlideEl.className = `deck-slide theme-${deckSbu} slide-enter`;

      document.querySelectorAll('[data-deck-sbu]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-deck-sbu') === deckSbu);
      });

      if (flagEl) flagEl.style.display = isRocket ? 'block' : 'none';
      if (slideNumberHeader) slideNumberHeader.textContent = `Slide ${currentSlideIdx + 1} of ${slides.length}`;

      renderThumbnails(slides);

      if (isRocket) {
        const innerHtml = slide.type === 'cover'
          ? `
            <div class="rocket-cover-card">
              <span class="rocket-cover-pill">Rocket Innovation Pitch</span>
              <h2 class="rocket-cover-title">${slide.title}</h2>
              <p class="rocket-cover-summary">${slide.summary}</p>
            </div>
          `
          : `
            <div class="slide-card-surface">
              <div class="slide-section-title">
                <span class="section-number">${currentSlideIdx + 1}</span>
                ${slide.section}
              </div>
              <h3 style="font-family:var(--font-brand); color:#4a124e; font-size:var(--text-2xl); margin-bottom:var(--space-4);">${slide.title}</h3>
              <div class="slide-body-text">${slide.body}</div>
            </div>
          `;

        deckSlideEl.innerHTML = `
          <div class="slide-inner">
            <div class="slide-bg-layer"></div>
            <div class="rocket-corner-arc"></div>
            <div class="slide-content-panel">${innerHtml}</div>
            <div class="slide-bottom-bar"></div>
            <div class="slide-logo-watermark">
              <img src="assets/logos/rocket-logo.jpg" alt="Rocket">
              <span>Mobile Banking · By DBBL</span>
            </div>
          </div>
        `;
      } else {
        const innerHtml = slide.type === 'cover'
          ? `
            <div class="slide-cover-frame">
              <div class="slide-title-banner">${slide.title}</div>
              <p class="slide-for-line">${slide.target}</p>
              <p class="slide-summary">${slide.summary}</p>
            </div>
          `
          : `
            <div class="slide-card-surface">
              <div class="slide-section-title">
                <span class="section-number">${currentSlideIdx + 1}</span>
                ${slide.section}
              </div>
              <h3 style="font-family:var(--font-brand); color:#0f172a; font-size:var(--text-2xl); margin-bottom:var(--space-4);">${slide.title}</h3>
              <div class="slide-body-text">${slide.body}</div>
            </div>
          `;

        deckSlideEl.innerHTML = `
          <div class="slide-inner">
            <div class="slide-bg-layer"></div>
            <div class="dbbl-arcs-layer"></div>
            <div class="slide-content-panel">${innerHtml}</div>
            <div class="slide-bottom-bar"><span></span><span></span><span></span></div>
            <div class="slide-logo-watermark">
              <img src="assets/logos/dbbl-logo.svg" alt="DBBL">
              <span>Your Trusted Partner</span>
            </div>
          </div>
        `;
      }
    }

    document.querySelectorAll('[data-deck-sbu]').forEach(btn => {
      btn.addEventListener('click', () => {
        deckSbu = btn.getAttribute('data-deck-sbu');
        renderDeck();
      });
    });

    const prevBtn = document.getElementById('deckPrevBtn');
    const nextBtn = document.getElementById('deckNextBtn');
    if (prevBtn) prevBtn.addEventListener('click', () => { currentSlideIdx--; renderDeck(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { currentSlideIdx++; renderDeck(); });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight' || e.key === ' ') { currentSlideIdx++; renderDeck(); }
      if (e.key === 'ArrowLeft') { currentSlideIdx--; renderDeck(); }
    });

    const presentBtn = document.getElementById('deckPresentBtn');
    if (presentBtn) {
      presentBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
          deckSlideEl.requestFullscreen?.().catch(() => { });
        } else {
          document.exitFullscreen?.();
        }
      });
    }

    const printBtn = document.getElementById('deckPrintBtn');
    if (printBtn) printBtn.addEventListener('click', () => window.print());

    renderDeck();
  }

  // ═══════════════ 5. ADMIN PORTAL (admin.html) ═══════════════
  const adminTabs = document.querySelectorAll('.admin-tab');
  if (adminTabs.length > 0) {
    const downloadSec = document.querySelector('.download-section');
    const superusersSec = document.querySelector('.superusers-section');
    const activitySec = document.querySelector('.activity-log-card');

    adminTabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        adminTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        if (index === 0) {
          if (downloadSec) downloadSec.style.display = 'grid';
          if (superusersSec) superusersSec.style.display = 'block';
          if (activitySec) activitySec.style.display = 'block';
        } else if (index === 1) {
          if (downloadSec) downloadSec.style.display = 'none';
          if (superusersSec) superusersSec.style.display = 'block';
          if (activitySec) activitySec.style.display = 'none';
        } else if (index === 2) {
          if (downloadSec) downloadSec.style.display = 'none';
          if (superusersSec) superusersSec.style.display = 'none';
          if (activitySec) activitySec.style.display = 'block';
        }
      });
    });

    const downloadBtn = document.querySelector('.download-card .btn-primary');
    if (downloadBtn) {
      downloadBtn.addEventListener('click', () => {
        const originalText = downloadBtn.innerHTML;
        downloadBtn.innerHTML = `<div class="spinner" style="border-top-color:var(--white);"></div> Generating DBBL-ideas.csv...`;
        setTimeout(() => {
          downloadBtn.innerHTML = `Download Started`;
          downloadBtn.style.background = 'var(--dbbl-green)';
          const dummyContent = 'ID,Date,Title,SBU,Author,Status,Impact\nIP-0042,2026-11-15,Mobile Salary Advance Notification,DBBL,Mahir Rahman,Accepted,Saves time\nIP-0043,2026-11-20,QR Code Cash Withdrawal,Rocket,Anonymous,In review,Better experience';
          const blob = new Blob([dummyContent], { type: 'text/csv;charset=utf-8;' });
          const link = document.createElement('a');
          link.href = URL.createObjectURL(blob);
          link.setAttribute('download', 'DBBL-ideas-2026-11-28.csv');
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);

          setTimeout(() => {
            downloadBtn.innerHTML = originalText;
            downloadBtn.style.background = '';
          }, 2200);
        }, 650);
      });
    }
  }

  // ═══════════════ 6. COMMON CONTROLS (THEME + BANGLA i18n) ═══════════════
  const savedTheme = localStorage.getItem('dbbl_theme');
  if (savedTheme === 'dark' || savedTheme === 'light') {
    document.documentElement.setAttribute('data-theme', savedTheme);
  }

  const themeBtn = document.querySelector('[aria-label="Toggle appearance"]');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const html = document.documentElement;
      const next = html.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      html.setAttribute('data-theme', next);
      localStorage.setItem('dbbl_theme', next);
    });
  }

  // Global English / Bangla translation helper for Home & Shared UI
  const globalBnDict = {
    'Idea Portal': 'আইডিয়া পোর্টাল',
    'Home': 'হোম',
    'Admin Portal': 'অ্যাডমিন পোর্টাল',
    'Submit an Idea': 'আইডিয়া জমা দিন',
    'Your ideas': 'আপনার আইডিয়া',
    'Your Ideas': 'আপনার আইডিয়া',
    'Accepted': 'গৃহীত',
    'Ideas at DBBL': 'ডিবিবিএল-এ মোট আইডিয়া',
    'Where does your idea belong?': 'আপনার আইডিয়াটি কোন ইউনিটের জন্য?',
    'Choose the business unit your idea is intended to improve.': 'আপনার আইডিয়াটি যে বিজনেস ইউনিটের উন্নতির জন্য তা নির্বাচন করুন।',
    'Ideas for improving banking services, operations, customer experiences, and organizational processes.': 'ব্যাংকিং সেবা, অপারেশন, গ্রাহক অভিজ্ঞতা এবং প্রাতিষ্ঠানিক প্রক্রিয়া উন্নতির জন্য আইডিয়া।',
    'Ideas for improving digital financial services, mobile banking experiences, operations, and innovation.': 'ডিজিটাল আর্থিক সেবা, মোবাইল ব্যাংকিং অভিজ্ঞতা, অপারেশন এবং উদ্ভাবনের জন্য আইডিয়া।',
    'Live Pitch Deck Preview': 'লাইভ পিচ ডেক প্রিভিউ',
    'Ideas from the people closest to the work': 'কাজের সবচেয়ে কাছের মানুষদের কাছ থেকে আসা আইডিয়া'
  };
  const globalEnDict = Object.fromEntries(Object.entries(globalBnDict).map(([en, bn]) => [bn, en]));

  function applyGlobalLanguage(lang) {
    localStorage.setItem('dbbl_lang', lang);
    document.documentElement.setAttribute('lang', lang === 'bn' ? 'bn' : 'en');
    const dict = lang === 'bn' ? globalBnDict : globalEnDict;

    document.querySelectorAll('.lang-switch button').forEach(b => {
      const text = b.textContent.trim();
      const isBnBtn = text === 'বাং' || text === 'বাংলা' || b.getAttribute('data-lang') === 'bn';
      b.classList.toggle('active', lang === 'bn' ? isBnBtn : !isBnBtn);
    });

    const selectors = '.header-brand-text, .nav-tab, #heroSubmitBtn, #startSubmitBtn, .stat-label, .ideas-section-title, .sbu-stage-header h2, .sbu-stage-header p, .sbu-card-desc, .live-deck-title, .footer-tagline';
    document.querySelectorAll(selectors).forEach(el => {
      const txt = el.textContent.trim();
      if (dict[txt]) {
        // Preserve child SVGs if present
        if (el.children.length === 0) {
          el.textContent = dict[txt];
        } else {
          el.childNodes.forEach(node => {
            if (node.nodeType === Node.TEXT_NODE && node.textContent.trim()) {
              const t = node.textContent.trim();
              if (dict[t]) node.textContent = ' ' + dict[t] + ' ';
            }
          });
        }
      }
    });
  }

  const savedLang = localStorage.getItem('dbbl_lang');
  if (savedLang === 'bn') {
    applyGlobalLanguage('bn');
  }

  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.addEventListener('click', () => {
      const text = btn.textContent.trim();
      const lang = (text === 'বাং' || text === 'বাংলা' || btn.getAttribute('data-lang') === 'bn') ? 'bn' : 'en';
      applyGlobalLanguage(lang);
    });
  });

  document.addEventListener('change', (e) => {
    if (e.target.matches('.radio-option input[type="radio"]')) {
      const group = e.target.closest('.radio-group');
      if (group) {
        group.querySelectorAll('.radio-option').forEach(opt => opt.classList.remove('selected'));
        e.target.closest('.radio-option').classList.add('selected');
      }
    }
  });

  const avatar = document.querySelector('.avatar');
  if (avatar) {
    avatar.addEventListener('click', (e) => {
      e.stopPropagation();
      const menu = avatar.nextElementSibling;
      if (menu && menu.classList.contains('dropdown-menu')) {
        const isHidden = menu.style.display === 'none' || !menu.style.display;
        menu.style.display = isHidden ? 'block' : 'none';
      }
    });
    document.addEventListener('click', () => {
      const menu = avatar.nextElementSibling;
      if (menu && menu.classList.contains('dropdown-menu')) {
        menu.style.display = 'none';
      }
    });
  }

  document.querySelectorAll('.decision-option').forEach(opt => {
    opt.addEventListener('click', () => {
      opt.closest('.decision-options').querySelectorAll('.decision-option').forEach(o => {
        o.style.borderColor = '';
        o.style.background = '';
      });
      opt.style.borderColor = 'var(--dbbl-navy)';
      opt.style.background = 'rgba(30,66,150,0.04)';
    });
  });
});
