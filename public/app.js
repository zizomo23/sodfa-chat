(() => {
  // Views
  const views = {
    onboarding: document.getElementById('onboarding-view'),
    lobby: document.getElementById('lobby-view'),
    searching: document.getElementById('searching-view'),
    chat: document.getElementById('chat-view')
  };

  // Onboarding Elements
  const obProgressFill = document.getElementById('onboarding-progress-fill');
  const obStepLabel = document.getElementById('onboarding-step-label');
  const obSteps = document.querySelectorAll('.onboarding-step');
  const obAliasInput = document.getElementById('ob-alias-input');
  const obHideNameBtn = document.getElementById('ob-hide-name-btn');
  const obCountrySelect = document.getElementById('ob-country-select');
  const obHideCountryBtn = document.getElementById('ob-hide-country-btn');
  const obGenderPills = document.querySelectorAll('#ob-gender-pills .gender-pill');
  const obAvatarPreview = document.getElementById('ob-avatar-preview');
  const obAvatarInput = document.getElementById('ob-avatar-input');
  const obAvatarBtn = document.getElementById('ob-avatar-btn');
  const obAvatarClear = document.getElementById('ob-avatar-clear');
  const obPrevBtn = document.getElementById('ob-prev-btn');
  const obSkipAllBtn = document.getElementById('ob-skip-all-btn');
  const obNextBtn = document.getElementById('ob-next-btn');

  // Header & Controls
  const brandHome = document.getElementById('brand-home');
  const openProfileBtn = document.getElementById('open-profile-btn');
  const headerProfileSummary = document.getElementById('header-profile-summary');
  const onlineCountEl = document.getElementById('online-count');
  const soundToggleBtn = document.getElementById('sound-toggle');
  const soundIconOn = document.getElementById('sound-icon-on');
  const soundIconOff = document.getElementById('sound-icon-off');
  const themeToggleBtn = document.getElementById('theme-toggle');
  const themeIconSun = document.getElementById('theme-icon-sun');
  const themeIconMoon = document.getElementById('theme-icon-moon');

  // Lobby Profile & Interests Elements
  const aliasInput = document.getElementById('alias-input');
  const hideNameBtn = document.getElementById('hide-name-btn');
  const countrySelect = document.getElementById('country-select');
  const hideCountryBtn = document.getElementById('hide-country-btn');
  const lobbyGenderPills = document.querySelectorAll('#lobby-gender-pills .gender-pill');
  const lobbyAvatarPreview = document.getElementById('lobby-avatar-preview');
  const lobbyAvatarInput = document.getElementById('lobby-avatar-input');
  const lobbyAvatarBtn = document.getElementById('lobby-avatar-btn');
  const lobbyAvatarClear = document.getElementById('lobby-avatar-clear');
  const interestInput = document.getElementById('interest-input');
  const addInterestBtn = document.getElementById('add-interest-btn');
  const selectedInterestsEl = document.getElementById('selected-interests');
  const suggestBtns = document.querySelectorAll('.chip-suggest');
  const startChatBtn = document.getElementById('start-chat-btn');
  const demoChatBtn = document.getElementById('demo-chat-btn');

  // Profile Modal Elements
  const profileModal = document.getElementById('profile-modal');
  const closeProfileModalBtn = document.getElementById('close-profile-modal');
  const modalAliasInput = document.getElementById('modal-alias-input');
  const modalHideNameBtn = document.getElementById('modal-hide-name-btn');
  const modalCountrySelect = document.getElementById('modal-country-select');
  const modalHideCountryBtn = document.getElementById('modal-hide-country-btn');
  const modalGenderPills = document.querySelectorAll('#modal-gender-pills .gender-pill');
  const modalAvatarPreview = document.getElementById('modal-avatar-preview');
  const modalAvatarInput = document.getElementById('modal-avatar-input');
  const modalAvatarBtn = document.getElementById('modal-avatar-btn');
  const modalAvatarClear = document.getElementById('modal-avatar-clear');
  const saveProfileModalBtn = document.getElementById('save-profile-modal-btn');

  // Image Lightbox
  const imageLightbox = document.getElementById('image-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');

  // Searching Elements
  const searchingTagsEl = document.getElementById('searching-tags');
  const cancelSearchBtn = document.getElementById('cancel-search-btn');
  const switchDemoBtn = document.getElementById('switch-demo-btn');

  // Chat Elements
  const partnerAvatarEl = document.getElementById('partner-avatar');
  const partnerAliasEl = document.getElementById('partner-alias');
  const partnerMetaBadges = document.getElementById('partner-meta-badges');
  const chatStatusBadge = document.getElementById('chat-status-badge');
  const commonInterestsBar = document.getElementById('common-interests-bar');
  const gamesToggleBtn = document.getElementById('games-toggle-btn');
  const gamesPanel = document.getElementById('games-panel');
  const closeGamesBtn = document.getElementById('close-games-btn');
  const gameTabs = document.querySelectorAll('.game-tab');
  const gamePanes = {
    xo: document.getElementById('game-xo'),
    rps: document.getElementById('game-rps'),
    tod: document.getElementById('game-tod')
  };
  const icebreakerBtn = document.getElementById('icebreaker-btn');
  const saveChatBtn = document.getElementById('save-chat-btn');
  const reportBtn = document.getElementById('report-btn');
  const nextBtn = document.getElementById('next-btn');
  const nextBtnText = document.getElementById('next-btn-text');
  const messagesArea = document.getElementById('messages-area');
  const typingIndicator = document.getElementById('typing-indicator');
  const typingName = document.getElementById('typing-name');
  const composerWrap = document.getElementById('composer-wrap');
  const chatForm = document.getElementById('chat-form');
  const attachImageBtn = document.getElementById('attach-image-btn');
  const chatImageInput = document.getElementById('chat-image-input');
  const messageInput = document.getElementById('message-input');
  const endedBar = document.getElementById('ended-bar');
  const findAnotherBtn = document.getElementById('find-another-btn');
  const backLobbyBtn = document.getElementById('back-lobby-btn');

  // Game Elements
  const xoCells = document.querySelectorAll('.xo-cell');
  const xoStatusEl = document.getElementById('xo-status');
  const xoSymbolInfoEl = document.getElementById('xo-symbol-info');
  const xoResetBtn = document.getElementById('xo-reset-btn');
  const rpsBtns = document.querySelectorAll('.rps-btn');
  const rpsStatusEl = document.getElementById('rps-status');
  const rpsResultEl = document.getElementById('rps-result');
  const todTruthBtn = document.getElementById('tod-truth-btn');
  const todDareBtn = document.getElementById('tod-dare-btn');

  // State
  let ws = null;
  let currentView = 'lobby';
  let interests = [];
  let profile = loadSavedProfile();
  let partnerAlias = 'مجهول';
  let isChatActive = false;
  let isDemoMode = false;
  let soundEnabled = localStorage.getItem('sodfa-sound') !== 'off';
  let nextConfirmTimer = null;
  let isConfirmingNext = false;
  let typingTimer = null;
  let isTypingSent = false;
  let chatTranscript = [];
  let audioCtx = null;

  // Game State
  let xoBoard = Array(9).fill('');
  let xoTurn = 'X';
  let myXoSymbol = 'X';
  let xoOver = false;
  let rpsLocked = false;

  const DEMO_REPLIES = [
    'أهلاً بيك! الصدفة جمعتنا هنا، عامل إيه النهاردة؟',
    'تحب نلعب جولة إكس أو أو حجر ورقة مقص من زر الألعاب فوق؟',
    'تحب نتكلم في إيه؟ أفلام، سفر، ولا فضفضة سريعة؟',
    'والله يومي كان طويل شوية، فحبيت أغير جو وأتكلم مع حد جديد.',
    'جميل جداً! عندك هواية بتعملها لما تحب تفصل من الدنيا؟'
  ];
  let demoReplyIndex = 0;

  const DEMO_TRUTHS = [
    'صراحة: إيه أكتر موقف محرج حصلك ومبتنساهوش؟',
    'صراحة: لو تقدر تغير قرار واحد خدته السنة اللي فاتت، هيكون إيه؟',
    'صراحة: إيه الحاجة اللي بتخليك تبتسم حتى لو يومك صعب؟'
  ];
  const DEMO_DARES = [
    'تحدي: أوصف مودك دلوقتي باستخدام 3 إيموجيز بس!',
    'تحدي: رشح أغنية أو فيلم للطرف التاني وقوله ليه يتابعه!',
    'تحدي: احكي نكتة أو موقف مضحك في سطرين!'
  ];

  // Profile Helpers
  function loadSavedProfile() {
    try {
      const saved = JSON.parse(localStorage.getItem('sodfa-profile') || '{}');
      return {
        alias: typeof saved.alias === 'string' ? saved.alias : '',
        hideName: Boolean(saved.hideName),
        country: typeof saved.country === 'string' ? saved.country : '',
        hideCountry: saved.hideCountry !== undefined ? Boolean(saved.hideCountry) : !saved.country,
        gender: saved.gender === 'male' || saved.gender === 'female' ? saved.gender : '',
        avatar: typeof saved.avatar === 'string' && saved.avatar.startsWith('data:image/') ? saved.avatar : ''
      };
    } catch {
      return { alias: '', hideName: false, country: '', hideCountry: true, gender: '', avatar: '' };
    }
  }

  function saveProfileToStorage() {
    localStorage.setItem('sodfa-profile', JSON.stringify(profile));
  }

  function renderAvatarPreview(container, clearBtn, avatarUrl) {
    container.innerHTML = '';
    if (avatarUrl) {
      const img = document.createElement('img');
      img.src = avatarUrl;
      img.alt = 'صورة شخصية';
      container.appendChild(img);
      clearBtn.classList.remove('hidden');
    } else {
      container.textContent = '👤';
      clearBtn.classList.add('hidden');
    }
  }

  function compressImageFile(file, maxDim = 900, quality = 0.82) {
    return new Promise((resolve, reject) => {
      if (!file || !file.type.startsWith('image/')) {
        reject(new Error('Invalid image'));
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          let { width, height } = img;
          if (width > maxDim || height > maxDim) {
            const ratio = Math.min(maxDim / width, maxDim / height);
            width = Math.round(width * ratio);
            height = Math.round(height * ratio);
          }
          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          resolve(canvas.toDataURL('image/jpeg', quality));
        };
        img.onerror = reject;
        img.src = reader.result;
      };
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  }

  function syncProfileUI() {
    // Name: the saved alias is kept even while "no name" is on, so toggling back restores it.
    const nameShown = profile.hideName ? '' : profile.alias;
    [aliasInput, modalAliasInput, obAliasInput].forEach((input) => {
      if (input.value !== nameShown) input.value = nameShown;
      input.disabled = false;
      input.placeholder = profile.hideName ? 'هتظهر باسم «مجهول» — اكتب هنا لو عايز اسم' : 'اكتب اسمك هنا...';
      input.classList.toggle('is-muted', profile.hideName);
    });
    [hideNameBtn, modalHideNameBtn, obHideNameBtn].forEach((btn) => {
      btn.classList.toggle('active', profile.hideName);
      btn.textContent = profile.hideName ? '✓ بدون اسم' : '🙈 بدون اسم';
    });

    // Country: the list is always usable. Picking a country switches "no country" off by itself.
    const countryShown = profile.hideCountry ? '' : profile.country;
    [countrySelect, modalCountrySelect, obCountrySelect].forEach((select) => {
      if (select.value !== countryShown) select.value = countryShown;
      select.disabled = false;
      select.classList.toggle('is-muted', profile.hideCountry);
    });
    [hideCountryBtn, modalHideCountryBtn, obHideCountryBtn].forEach((btn) => {
      btn.classList.toggle('active', profile.hideCountry);
      btn.textContent = profile.hideCountry ? '✓ بدون بلد' : '🌍 بدون بلد';
    });

    [lobbyGenderPills, modalGenderPills, obGenderPills].forEach((pills) => {
      pills.forEach((pill) => {
        pill.classList.toggle('active', pill.dataset.gender === profile.gender);
      });
    });
    renderAvatarPreview(lobbyAvatarPreview, lobbyAvatarClear, profile.avatar);
    renderAvatarPreview(modalAvatarPreview, modalAvatarClear, profile.avatar);
    renderAvatarPreview(obAvatarPreview, obAvatarClear, profile.avatar);

    // Header summary
    const displayName = profile.hideName || !profile.alias.trim() ? 'مجهول' : profile.alias.trim();
    const parts = [displayName];
    if (!profile.hideCountry && profile.country) parts.push(profile.country);
    if (profile.gender === 'male') parts.push('ذكر');
    if (profile.gender === 'female') parts.push('أنثى');
    headerProfileSummary.textContent = parts.join(' • ');
  }

  syncProfileUI();

  // Phones: shorter placeholder + app height that follows the on-screen keyboard
  if (window.matchMedia('(pointer: coarse)').matches) {
    messageInput.placeholder = 'اكتب رسالتك...';
  }
  if (window.visualViewport) {
    const applyViewportHeight = () => {
      document.documentElement.style.setProperty('--app-h', `${Math.round(window.visualViewport.height)}px`);
      window.scrollTo(0, 0);
    };
    window.visualViewport.addEventListener('resize', applyViewportHeight);
    applyViewportHeight();
  }

  // Onboarding Wizard Logic
  let obCurrentStep = 0;
  const OB_TOTAL_STEPS = obSteps.length;

  function renderOnboardingStep(idx) {
    const prevStep = obCurrentStep;
    obCurrentStep = Math.max(0, Math.min(OB_TOTAL_STEPS - 1, idx));
    const goingBack = obCurrentStep < prevStep;
    obSteps.forEach((el, i) => {
      el.classList.remove('dir-next', 'dir-prev');
      el.classList.toggle('active', i === obCurrentStep);
      if (i === obCurrentStep) el.classList.add(goingBack ? 'dir-prev' : 'dir-next');
    });
    const pct = ((obCurrentStep + 1) / OB_TOTAL_STEPS) * 100;
    obProgressFill.style.width = `${pct}%`;
    obStepLabel.textContent = `${obCurrentStep + 1} من ${OB_TOTAL_STEPS}`;
    obPrevBtn.classList.toggle('hidden', obCurrentStep === 0);
    obNextBtn.textContent = obCurrentStep === OB_TOTAL_STEPS - 1 ? 'ابدأ الآن ✨' : 'التالي ←';

    // focus the main control of each step so the person can just type + Enter
    setTimeout(() => {
      if (obCurrentStep === 0 && !obAliasInput.disabled) obAliasInput.focus();
      else if (obCurrentStep === 1 && !obCountrySelect.disabled) obCountrySelect.focus();
    }, 60);
  }

  function finishOnboarding(withGreeting = true) {
    localStorage.setItem('sodfa-onboarded-v2', 'true');
    syncProfileUI();
    if (!withGreeting) {
      showView('lobby');
      return;
    }
    const name = profile.hideName || !profile.alias.trim() ? 'يا مجهول' : profile.alias.trim();
    const card = document.querySelector('#onboarding-view .onboarding-card');
    card.classList.add('finishing');
    const greet = document.createElement('div');
    greet.className = 'ob-greeting';
    const emoji = document.createElement('div');
    emoji.className = 'ob-greeting-emoji';
    emoji.textContent = '🐚';
    const title = document.createElement('h2');
    title.textContent = `أهلاً ${name}!`;
    const sub = document.createElement('p');
    sub.textContent = 'كل حاجة جاهزة.. يلا نلاقيلك حد تتكلم معاه';
    greet.append(emoji, title, sub);
    card.appendChild(greet);
    setTimeout(() => {
      greet.remove();
      card.classList.remove('finishing');
      showView('lobby');
    }, 1300);
  }

  obAliasInput.addEventListener('input', () => {
    profile.alias = obAliasInput.value.slice(0, 24);
    if (obAliasInput.value.trim()) profile.hideName = false;
    saveProfileToStorage();
    syncProfileUI();
  });

  obHideNameBtn.addEventListener('click', () => {
    profile.hideName = !profile.hideName;
    saveProfileToStorage();
    syncProfileUI();
  });

  obCountrySelect.addEventListener('change', () => {
    profile.country = obCountrySelect.value;
    profile.hideCountry = !obCountrySelect.value;
    saveProfileToStorage();
    syncProfileUI();
  });

  obHideCountryBtn.addEventListener('click', () => {
    profile.hideCountry = !profile.hideCountry;
    saveProfileToStorage();
    syncProfileUI();
  });

  obGenderPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      profile.gender = pill.dataset.gender || '';
      saveProfileToStorage();
      syncProfileUI();
    });
  });

  obAvatarBtn.addEventListener('click', () => obAvatarInput.click());
  obAvatarInput.addEventListener('change', async () => {
    const file = obAvatarInput.files && obAvatarInput.files[0];
    if (!file) return;
    try {
      profile.avatar = await compressImageFile(file, 140, 0.8);
      saveProfileToStorage();
      syncProfileUI();
    } catch {
      // Ignore
    }
    obAvatarInput.value = '';
  });
  obAvatarClear.addEventListener('click', () => {
    profile.avatar = '';
    saveProfileToStorage();
    syncProfileUI();
  });

  obPrevBtn.addEventListener('click', () => {
    renderOnboardingStep(obCurrentStep - 1);
  });

  obNextBtn.addEventListener('click', () => {
    if (obCurrentStep < OB_TOTAL_STEPS - 1) {
      renderOnboardingStep(obCurrentStep + 1);
    } else {
      finishOnboarding(true);
    }
  });

  // Enter = next on every step (like a professional wizard)
  document.addEventListener('keydown', (e) => {
    if (currentView !== 'onboarding' || e.key !== 'Enter' || e.target === obNextBtn) return;
    if (e.target && e.target.tagName === 'BUTTON') return;
    e.preventDefault();
    obNextBtn.click();
  });

  obSkipAllBtn.addEventListener('click', () => finishOnboarding(false));

  const redoOnboardingBtn = document.getElementById('redo-onboarding-btn');
  redoOnboardingBtn.addEventListener('click', () => {
    profileModal.classList.add('hidden');
    renderOnboardingStep(0);
    showView('onboarding');
  });

  if (localStorage.getItem('sodfa-onboarded-v2') === 'true') {
    showView('lobby');
  } else {
    renderOnboardingStep(0);
    showView('onboarding');
  }

  // Lobby profile listeners
  aliasInput.addEventListener('input', () => {
    profile.alias = aliasInput.value.slice(0, 24);
    if (aliasInput.value.trim()) profile.hideName = false;
    saveProfileToStorage();
    syncProfileUI();
  });

  hideNameBtn.addEventListener('click', () => {
    profile.hideName = !profile.hideName;
    saveProfileToStorage();
    syncProfileUI();
  });

  countrySelect.addEventListener('change', () => {
    profile.country = countrySelect.value;
    profile.hideCountry = !countrySelect.value;
    saveProfileToStorage();
    syncProfileUI();
  });

  hideCountryBtn.addEventListener('click', () => {
    profile.hideCountry = !profile.hideCountry;
    saveProfileToStorage();
    syncProfileUI();
  });

  lobbyGenderPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      profile.gender = pill.dataset.gender || '';
      saveProfileToStorage();
      syncProfileUI();
    });
  });

  lobbyAvatarBtn.addEventListener('click', () => lobbyAvatarInput.click());
  lobbyAvatarInput.addEventListener('change', async () => {
    const file = lobbyAvatarInput.files && lobbyAvatarInput.files[0];
    if (!file) return;
    try {
      profile.avatar = await compressImageFile(file, 140, 0.8);
      saveProfileToStorage();
      syncProfileUI();

    } catch {
      // Ignore invalid image
    }
    lobbyAvatarInput.value = '';
  });
  lobbyAvatarClear.addEventListener('click', () => {
    profile.avatar = '';
    saveProfileToStorage();
    syncProfileUI();
  });

  // Modal listeners (Edit anytime!)
  openProfileBtn.addEventListener('click', () => {
    syncProfileUI();

    profileModal.classList.remove('hidden');
  });

  closeProfileModalBtn.addEventListener('click', () => {
    profileModal.classList.add('hidden');
  });

  profileModal.addEventListener('click', (e) => {
    if (e.target === profileModal) {
      profileModal.classList.add('hidden');
    }
  });

  let modalStashedAlias = '';
  let modalStashedCountry = '';

  function setModalHideName(on) {
    modalHideNameBtn.classList.toggle('active', on);
    modalHideNameBtn.textContent = on ? '✓ بدون اسم' : '🙈 بدون اسم';
    modalAliasInput.classList.toggle('is-muted', on);
    if (on) {
      if (modalAliasInput.value.trim()) modalStashedAlias = modalAliasInput.value;
      modalAliasInput.value = '';
    } else if (!modalAliasInput.value && modalStashedAlias) {
      modalAliasInput.value = modalStashedAlias;
    }
  }

  function setModalHideCountry(on) {
    modalHideCountryBtn.classList.toggle('active', on);
    modalHideCountryBtn.textContent = on ? '✓ بدون بلد' : '🌍 بدون بلد';
    modalCountrySelect.classList.toggle('is-muted', on);
    if (on) {
      if (modalCountrySelect.value) modalStashedCountry = modalCountrySelect.value;
      modalCountrySelect.value = '';
    } else if (!modalCountrySelect.value && modalStashedCountry) {
      modalCountrySelect.value = modalStashedCountry;
    }
  }

  openProfileBtn.addEventListener('click', () => {
    modalStashedAlias = profile.alias;
    modalStashedCountry = profile.country;
  });

  modalHideNameBtn.addEventListener('click', () => {
    setModalHideName(!modalHideNameBtn.classList.contains('active'));
  });

  modalAliasInput.addEventListener('input', () => {
    if (modalAliasInput.value.trim() && modalHideNameBtn.classList.contains('active')) {
      setModalHideName(false);
    }
  });

  modalHideCountryBtn.addEventListener('click', () => {
    setModalHideCountry(!modalHideCountryBtn.classList.contains('active'));
  });

  modalCountrySelect.addEventListener('change', () => {
    setModalHideCountry(!modalCountrySelect.value);
  });

  modalGenderPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      modalGenderPills.forEach((p) => p.classList.remove('active'));
      pill.classList.add('active');
    });
  });

  let modalPendingAvatar = null;
  modalAvatarBtn.addEventListener('click', () => modalAvatarInput.click());
  modalAvatarInput.addEventListener('change', async () => {
    const file = modalAvatarInput.files && modalAvatarInput.files[0];
    if (!file) return;
    try {
      modalPendingAvatar = await compressImageFile(file, 140, 0.8);
      renderAvatarPreview(modalAvatarPreview, modalAvatarClear, modalPendingAvatar);
    } catch {
      // Ignore
    }
    modalAvatarInput.value = '';
  });
  modalAvatarClear.addEventListener('click', () => {
    modalPendingAvatar = '';
    renderAvatarPreview(modalAvatarPreview, modalAvatarClear, '');
  });

  saveProfileModalBtn.addEventListener('click', () => {
    const activeGenderPill = document.querySelector('#modal-gender-pills .gender-pill.active');
    profile.hideName = modalHideNameBtn.classList.contains('active');
    if (!profile.hideName) profile.alias = modalAliasInput.value.trim().slice(0, 24);
    profile.hideCountry = modalHideCountryBtn.classList.contains('active') || !modalCountrySelect.value;
    if (!profile.hideCountry) profile.country = modalCountrySelect.value;
    profile.gender = activeGenderPill ? activeGenderPill.dataset.gender || '' : '';
    if (modalPendingAvatar !== null) {
      profile.avatar = modalPendingAvatar;
      modalPendingAvatar = null;
    }

    saveProfileToStorage();
    syncProfileUI();

    profileModal.classList.add('hidden');

    sendWs({
      type: 'update_profile',
      alias: profile.alias,
      hideName: profile.hideName,
      country: profile.country,
      hideCountry: profile.hideCountry,
      gender: profile.gender,
      avatar: profile.avatar
    });

    if (isChatActive) {
      appendSystemMessage('تم تحديث بياناتك وإظهارها للطرف الآخر.');
    }
  });

  // Theme Initialization
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('sodfa-theme', theme);
    if (theme === 'light') {
      themeIconSun.classList.add('hidden');
      themeIconMoon.classList.remove('hidden');
    } else {
      themeIconSun.classList.remove('hidden');
      themeIconMoon.classList.add('hidden');
    }
  }
  applyTheme(localStorage.getItem('sodfa-theme') || 'dark');

  themeToggleBtn.addEventListener('click', () => {
    const current = document.documentElement.getAttribute('data-theme');
    applyTheme(current === 'dark' ? 'light' : 'dark');
  });

  // Sound Initialization
  function updateSoundUI() {
    if (soundEnabled) {
      soundIconOn.classList.remove('hidden');
      soundIconOff.classList.add('hidden');
    } else {
      soundIconOn.classList.add('hidden');
      soundIconOff.classList.remove('hidden');
    }
  }
  updateSoundUI();

  soundToggleBtn.addEventListener('click', () => {
    soundEnabled = !soundEnabled;
    localStorage.setItem('sodfa-sound', soundEnabled ? 'on' : 'off');
    updateSoundUI();
  });

  function ensureAudioUnlocked() {
    if (!soundEnabled) return;
    try {
      if (!audioCtx) {
        audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
    } catch {
      // Ignore audio errors
    }
  }

  document.addEventListener('pointerdown', ensureAudioUnlocked, { passive: true });
  document.addEventListener('keydown', ensureAudioUnlocked, { passive: true });

  function playTone(freq = 580, duration = 0.12, volume = 0.16) {
    if (!soundEnabled) return;
    try {
      ensureAudioUnlocked();
      if (!audioCtx) return;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
      gain.gain.setValueAtTime(volume, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + duration);
    } catch {
      // Ignore audio errors
    }
  }

  function playMessageNotification() {
    if (!soundEnabled) return;
    playTone(587.33, 0.12, 0.18); // D5
    setTimeout(() => playTone(880, 0.18, 0.18), 95); // A5
  }

  const defaultTitle = document.title;
  let titleFlashTimer = null;
  function flashTabTitle() {
    if (!document.hidden) return;
    clearInterval(titleFlashTimer);
    let toggle = false;
    titleFlashTimer = setInterval(() => {
      document.title = toggle ? defaultTitle : '💬 رسالة جديدة من غريب! | صدفة';
      toggle = !toggle;
    }, 900);
  }

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      clearInterval(titleFlashTimer);
      document.title = defaultTitle;
    }
  });

  // View Navigation
  function showView(name) {
    currentView = name;
    document.body.classList.toggle('is-onboarding', name === 'onboarding');
    Object.entries(views).forEach(([key, el]) => {
      el.classList.toggle('active', key === name);
    });
  }

  // Interests Management
  function renderInterests() {
    selectedInterestsEl.innerHTML = '';
    interests.forEach((tag) => {
      const chip = document.createElement('span');
      chip.className = 'chip-selected';
      chip.textContent = tag;

      const removeBtn = document.createElement('button');
      removeBtn.type = 'button';
      removeBtn.setAttribute('aria-label', `إزالة ${tag}`);
      removeBtn.textContent = '×';
      removeBtn.addEventListener('click', () => {
        interests = interests.filter((t) => t !== tag);
        renderInterests();
      });

      chip.appendChild(removeBtn);
      selectedInterestsEl.appendChild(chip);
    });
  }

  function addInterest(raw) {
    const tag = raw.trim().slice(0, 24);
    if (!tag) return;
    if (interests.length >= 6) return;
    if (interests.some((t) => t.toLowerCase() === tag.toLowerCase())) return;
    interests.push(tag);
    renderInterests();
  }

  addInterestBtn.addEventListener('click', () => {
    addInterest(interestInput.value);
    interestInput.value = '';
    interestInput.focus();
  });

  interestInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addInterest(interestInput.value);
      interestInput.value = '';
    }
  });

  suggestBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      addInterest(btn.dataset.tag || '');
    });
  });

  // WebSocket Connection
  function getClientId() {
    try {
      let id = localStorage.getItem('sodfa-client-id');
      if (!id || !/^[A-Za-z0-9_-]{8,64}$/.test(id)) {
        const bytes = new Uint8Array(16);
        crypto.getRandomValues(bytes);
        id = Array.from(bytes, (b) => b.toString(16).padStart(2, '0')).join('');
        localStorage.setItem('sodfa-client-id', id);
      }
      return id;
    } catch {
      return '';
    }
  }

  let reconnectDelay = 1000;
  let pendingMatchmaking = false;

  // Small status banner shown while the server is waking up / reconnecting
  const connBanner = document.createElement('div');
  connBanner.className = 'conn-banner hidden';
  connBanner.setAttribute('role', 'status');
  document.body.appendChild(connBanner);
  let connBannerTimer = null;

  function showConnBanner(text, delay = 0) {
    clearTimeout(connBannerTimer);
    connBannerTimer = setTimeout(() => {
      connBanner.textContent = text;
      connBanner.classList.remove('hidden');
    }, delay);
  }

  function hideConnBanner() {
    clearTimeout(connBannerTimer);
    connBanner.classList.add('hidden');
  }

  function connectWebSocket() {
    const protocol = location.protocol === 'https:' ? 'wss:' : 'ws:';
    ws = new WebSocket(`${protocol}//${location.host}`);
    showConnBanner('جاري الاتصال بالخادم… أول مرة ممكن ياخد حوالي دقيقة ⏳', 2500);

    ws.addEventListener('open', () => {
      reconnectDelay = 1000;
      hideConnBanner();
      sendWs({ type: 'hello', clientId: getClientId() });
      if (pendingMatchmaking) {
        pendingMatchmaking = false;
        startRealMatchmaking();
      }
    });

    ws.addEventListener('message', (event) => {
      let data;
      try {
        data = JSON.parse(event.data);
      } catch {
        return;
      }
      handleServerEvent(data);
    });

    ws.addEventListener('close', () => {
      if (isChatActive && !isDemoMode) {
        endChatUI('انقطع الاتصال بالخادم.');
      } else if (currentView === 'searching' && !isDemoMode && !pendingMatchmaking) {
        showView('lobby');
      }
      showConnBanner('انقطع الاتصال.. بنحاول نرجّعه ⏳', 800);
      setTimeout(connectWebSocket, reconnectDelay);
      reconnectDelay = Math.min(reconnectDelay * 2, 15000);
    });
  }

  function sendWs(payload) {
    if (ws && ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(payload));
    }
  }

  function updatePartnerHeader(alias, country, gender, avatar) {
    partnerAlias = alias || 'مجهول';
    partnerAliasEl.textContent = partnerAlias;
    partnerAvatarEl.innerHTML = '';
    if (avatar) {
      const img = document.createElement('img');
      img.src = avatar;
      img.alt = partnerAlias;
      partnerAvatarEl.appendChild(img);
    } else {
      partnerAvatarEl.textContent = partnerAlias.trim().charAt(0) || 'غ';
    }

    partnerMetaBadges.innerHTML = '';
    if (country) {
      const badge = document.createElement('span');
      badge.className = 'meta-badge';
      badge.textContent = country;
      partnerMetaBadges.appendChild(badge);
    }
    if (gender === 'male' || gender === 'female') {
      const badge = document.createElement('span');
      badge.className = 'meta-badge';
      badge.textContent = gender === 'male' ? 'ذكر' : 'أنثى';
      partnerMetaBadges.appendChild(badge);
    }
  }

  function handleServerEvent(data) {
    switch (data.type) {
      case 'welcome':
      case 'stats':
        if (typeof data.online === 'number') {
          onlineCountEl.textContent = data.online;
        }
        break;

      case 'searching':
        renderSearchingTags();
        showView('searching');
        break;

      case 'search_cancelled':
        showView('lobby');
        break;

      case 'matched':
        isDemoMode = false;
        myXoSymbol = data.xoSymbol || 'X';
        startChatSession(
          data.partnerAlias,
          data.partnerCountry,
          data.partnerGender,
          data.partnerAvatar || '',
          data.commonInterests || [],
          data.icebreaker
        );
        break;

      case 'partner_profile_updated':
        updatePartnerHeader(
          data.partnerAlias,
          data.partnerCountry,
          data.partnerGender,
          data.partnerAvatar || ''
        );
        appendSystemMessage(`قام الطرف الآخر بتحديث بياناته إلى "${partnerAlias}".`);
        break;

      case 'message':
        hideTyping();
        appendMessage('stranger', data.text || '', data.timestamp, data.image || '');
        playMessageNotification();
        flashTabTitle();
        break;

      case 'typing':
        if (data.isTyping) {
          typingName.textContent = partnerAlias;
          typingIndicator.classList.remove('hidden');
          scrollToBottom();
        } else {
          hideTyping();
        }
        break;

      case 'icebreaker':
        appendIcebreaker(data.text);
        playTone(520, 0.1);
        break;

      case 'xo_move':
        applyXoMove(data.index, myXoSymbol === 'X' ? 'O' : 'X', false);
        openGamesPanel('xo');
        break;

      case 'xo_reset':
        resetXoBoard(false);
        break;

      case 'rps_partner_ready':
        rpsStatusEl.textContent = 'الطرف الآخر اختار حركته! دورك الآن:';
        openGamesPanel('rps');
        break;

      case 'rps_result':
        showRpsResult(data.yourChoice, data.partnerChoice, data.outcome);
        break;

      case 'game_prompt':
        appendGameCard(data.mode === 'dare' ? '🔥 تحدي سريع' : '💬 سؤال صراحة', data.text);
        playTone(540, 0.1);
        break;

      case 'system_notice':
        appendSystemMessage(data.text);
        break;

      case 'partner_left': {
        const msg =
          data.reason === 'skipped'
            ? `أنهى ${partnerAlias} المحادثة وانتقل لغريب آخر.`
            : `غادر ${partnerAlias} المحادثة.`;
        endChatUI(msg);
        break;
      }

      case 'chat_ended':
        endChatUI('لقد أنهيت المحادثة.');
        break;

      case 'reported':
        endChatUI('تم الإبلاغ وحظر هذا المستخدم من مطابقتك مجدداً.');
        break;

      default:
        break;
    }
  }

  function renderSearchingTags() {
    searchingTagsEl.innerHTML = '';
    interests.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'chip-selected';
      span.textContent = tag;
      searchingTagsEl.appendChild(span);
    });
  }

  // Chat UI Helpers
  function startChatSession(strangerName, strangerCountry, strangerGender, strangerAvatar, commonInterests, initialIcebreaker) {
    isChatActive = true;
    chatTranscript = [];
    resetNextConfirm();
    updatePartnerHeader(strangerName, strangerCountry, strangerGender, strangerAvatar);

    chatStatusBadge.textContent = isDemoMode ? 'محاكاة' : 'متصل';
    chatStatusBadge.className = 'status-badge live';

    commonInterestsBar.innerHTML = '';
    if (commonInterests.length > 0) {
      const label = document.createElement('span');
      label.textContent = 'اهتمامات مشتركة:';
      commonInterestsBar.appendChild(label);
      commonInterests.forEach((tag) => {
        const badge = document.createElement('span');
        badge.className = 'common-tag';
        badge.textContent = tag;
        commonInterestsBar.appendChild(badge);
      });
    }

    messagesArea.innerHTML = '';
    hideTyping();
    gamesPanel.classList.add('hidden');
    gamesToggleBtn.classList.remove('active');
    resetXoBoard(false);
    resetRpsUI();

    composerWrap.classList.remove('hidden');
    endedBar.classList.add('hidden');
    showView('chat');

    appendSystemMessage(
      isDemoMode
        ? `تم بدء وضع المحاكاة مع "${partnerAlias}". يمكنك تجربة الدردشة والألعاب الآن.`
        : `تم توصيلك مع "${partnerAlias}"! محادثتكما لا تُحفظ وتُمسح فور المغادرة.`
    );

    if (initialIcebreaker) {
      appendIcebreaker(initialIcebreaker);
    }

    playTone(740, 0.12);
    messageInput.focus();
  }

  function endChatUI(reasonText) {
    isChatActive = false;
    hideTyping();
    resetNextConfirm();
    chatStatusBadge.textContent = 'انتهت';
    chatStatusBadge.className = 'status-badge ended';
    appendSystemMessage(reasonText);
    composerWrap.classList.add('hidden');
    endedBar.classList.remove('hidden');
  }

  function formatTime(ts) {
    const date = ts ? new Date(ts) : new Date();
    return date.toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit' });
  }

  function appendSystemMessage(text) {
    const div = document.createElement('div');
    div.className = 'system-msg';
    div.textContent = text;
    messagesArea.appendChild(div);
    chatTranscript.push(`[نظام]: ${text}`);
    scrollToBottom();
  }

  function appendIcebreaker(text) {
    appendGameCard('🎲 سؤال لكسر الجليد', text);
  }

  function appendGameCard(titleText, bodyText) {
    const card = document.createElement('div');
    card.className = 'icebreaker-card';
    const title = document.createElement('strong');
    title.textContent = titleText;
    const body = document.createElement('span');
    body.textContent = bodyText;
    card.appendChild(title);
    card.appendChild(body);
    messagesArea.appendChild(card);
    chatTranscript.push(`[${titleText}]: ${bodyText}`);
    scrollToBottom();
  }

  function appendMessage(sender, text, ts, imageUrl = '') {
    const row = document.createElement('div');
    row.className = `msg-row ${sender}`;

    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';

    if (imageUrl) {
      const img = document.createElement('img');
      img.src = imageUrl;
      img.alt = 'صورة مرسلة';
      img.className = 'chat-img';
      img.addEventListener('click', () => {
        lightboxImg.src = imageUrl;
        imageLightbox.classList.remove('hidden');
      });
      bubble.appendChild(img);
    }

    if (text) {
      const span = document.createElement('span');
      if (imageUrl) span.className = 'chat-img-caption';
      span.textContent = text;
      bubble.appendChild(span);
    }

    const time = document.createElement('span');
    time.className = 'msg-time';
    time.textContent = formatTime(ts);

    row.appendChild(bubble);
    row.appendChild(time);
    messagesArea.appendChild(row);

    const who = sender === 'me' ? 'أنت' : partnerAlias;
    chatTranscript.push(`[${formatTime(ts)}] ${who}: ${imageUrl ? '[صورة] ' : ''}${text}`);
    scrollToBottom();
  }

  function hideTyping() {
    typingIndicator.classList.add('hidden');
  }

  function scrollToBottom() {
    messagesArea.scrollTop = messagesArea.scrollHeight;
  }

  // Games Logic
  function openGamesPanel(tabName) {
    gamesPanel.classList.remove('hidden');
    gamesToggleBtn.classList.add('active');
    if (tabName) {
      switchGameTab(tabName);
    }
  }

  function switchGameTab(tabName) {
    gameTabs.forEach((t) => t.classList.toggle('active', t.dataset.game === tabName));
    Object.entries(gamePanes).forEach(([k, pane]) => {
      pane.classList.toggle('active', k === tabName);
    });
  }

  gamesToggleBtn.addEventListener('click', () => {
    const isHidden = gamesPanel.classList.contains('hidden');
    if (isHidden) {
      openGamesPanel();
    } else {
      gamesPanel.classList.add('hidden');
      gamesToggleBtn.classList.remove('active');
    }
  });

  closeGamesBtn.addEventListener('click', () => {
    gamesPanel.classList.add('hidden');
    gamesToggleBtn.classList.remove('active');
  });

  gameTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      switchGameTab(tab.dataset.game);
    });
  });

  // 1. XO (Tic-Tac-Toe)
  const WIN_LINES = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];

  function checkXoWinner(board) {
    for (const [a, b, c] of WIN_LINES) {
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    return board.every((cell) => cell !== '') ? 'draw' : null;
  }

  function renderXo() {
    xoCells.forEach((cell, idx) => {
      const val = xoBoard[idx];
      cell.textContent = val;
      cell.className = `xo-cell ${val.toLowerCase()}`;
      cell.disabled = xoOver || val !== '' || xoTurn !== myXoSymbol;
    });

    xoSymbolInfoEl.textContent = `أنت تلعب بـ ${myXoSymbol}`;
    const result = checkXoWinner(xoBoard);
    if (result === 'draw') {
      xoStatusEl.textContent = 'تعادل! 🤝';
    } else if (result) {
      xoStatusEl.textContent = result === myXoSymbol ? 'فزت! 🎉' : 'فاز الطرف الآخر! 🏆';
    } else {
      xoStatusEl.textContent = xoTurn === myXoSymbol ? `دورك (${myXoSymbol})` : `دور ${partnerAlias}...`;
    }
  }

  function applyXoMove(index, symbol, isLocal) {
    if (xoOver || xoBoard[index] !== '') return;
    xoBoard[index] = symbol;
    const result = checkXoWinner(xoBoard);
    if (result) {
      xoOver = true;
    } else {
      xoTurn = symbol === 'X' ? 'O' : 'X';
    }
    renderXo();

    if (isLocal && !isDemoMode) {
      sendWs({ type: 'xo_move', index });
    }

    if (isLocal && isDemoMode && !xoOver) {
      setTimeout(() => {
        if (xoOver || !isDemoMode) return;
        const emptyIndices = xoBoard
          .map((v, i) => (v === '' ? i : -1))
          .filter((i) => i !== -1);
        if (emptyIndices.length > 0) {
          const pick = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
          applyXoMove(pick, myXoSymbol === 'X' ? 'O' : 'X', false);
        }
      }, 450);
    }
  }

  function resetXoBoard(notifyPartner) {
    xoBoard = Array(9).fill('');
    xoTurn = 'X';
    xoOver = false;
    renderXo();
    if (notifyPartner && !isDemoMode) {
      sendWs({ type: 'xo_reset' });
    }
  }

  xoCells.forEach((cell) => {
    cell.addEventListener('click', () => {
      if (!isChatActive) return;
      const idx = Number(cell.dataset.index);
      if (xoTurn !== myXoSymbol) return;
      applyXoMove(idx, myXoSymbol, true);
    });
  });

  xoResetBtn.addEventListener('click', () => resetXoBoard(true));

  // 2. Rock Paper Scissors
  const RPS_LABELS = { rock: '🪨 حجر', paper: '📄 ورقة', scissors: '✂️ مقص' };

  function resetRpsUI() {
    rpsLocked = false;
    rpsStatusEl.textContent = 'اختر حركتك السرية الآن:';
    rpsResultEl.classList.add('hidden');
    rpsBtns.forEach((b) => b.classList.remove('selected'));
  }

  function showRpsResult(yours, theirs, outcome) {
    rpsLocked = false;
    const msg =
      outcome === 'win' ? 'فزت في الجولة! 🎉' : outcome === 'lose' ? 'فاز الطرف الآخر!' : 'تعادل! 🤝';
    rpsResultEl.textContent = `أنت: ${RPS_LABELS[yours]} | ${partnerAlias}: ${RPS_LABELS[theirs]} ← ${msg}`;
    rpsResultEl.classList.remove('hidden');
    rpsStatusEl.textContent = 'اختر لجولة جديدة:';
    rpsBtns.forEach((b) => b.classList.remove('selected'));
    playTone(outcome === 'win' ? 760 : 500, 0.1);
  }

  rpsBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!isChatActive || rpsLocked) return;
      const choice = btn.dataset.choice;
      rpsLocked = true;
      rpsBtns.forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      rpsResultEl.classList.add('hidden');
      rpsStatusEl.textContent = `اخترت ${RPS_LABELS[choice]} — في انتظار الطرف الآخر...`;

      if (isDemoMode) {
        setTimeout(() => {
          const choices = ['rock', 'paper', 'scissors'];
          const bot = choices[Math.floor(Math.random() * choices.length)];
          let outcome = 'draw';
          if (choice !== bot) {
            const win =
              (choice === 'rock' && bot === 'scissors') ||
              (choice === 'paper' && bot === 'rock') ||
              (choice === 'scissors' && bot === 'paper');
            outcome = win ? 'win' : 'lose';
          }
          showRpsResult(choice, bot, outcome);
        }, 650);
        return;
      }

      sendWs({ type: 'rps_choice', choice });
    });
  });

  // 3. Truth or Dare
  todTruthBtn.addEventListener('click', () => {
    if (!isChatActive) return;
    if (isDemoMode) {
      const prompt = DEMO_TRUTHS[Math.floor(Math.random() * DEMO_TRUTHS.length)];
      appendGameCard('💬 سؤال صراحة', prompt);
      return;
    }
    sendWs({ type: 'truth_or_dare', mode: 'truth' });
  });

  todDareBtn.addEventListener('click', () => {
    if (!isChatActive) return;
    if (isDemoMode) {
      const prompt = DEMO_DARES[Math.floor(Math.random() * DEMO_DARES.length)];
      appendGameCard('🔥 تحدي سريع', prompt);
      return;
    }
    sendWs({ type: 'truth_or_dare', mode: 'dare' });
  });

  // Actions
  function startRealMatchmaking() {
    isDemoMode = false;
    if (!ws || ws.readyState !== WebSocket.OPEN) {
      // Server still waking up: show the searching screen and start as soon as we're connected.
      pendingMatchmaking = true;
      renderSearchingTags();
      showView('searching');
      showConnBanner('بنصحّي السيرفر.. ثواني ونبدأ البحث ⏳', 0);
      return;
    }
    sendWs({
      type: 'find_match',
      alias: profile.alias,
      hideName: profile.hideName,
      country: profile.country,
      hideCountry: profile.hideCountry,
      gender: profile.gender,
      avatar: profile.avatar,
      interests
    });
    renderSearchingTags();
    showView('searching');
  }

  function startDemoSession() {
    isDemoMode = true;
    myXoSymbol = 'X';
    demoReplyIndex = 0;
    const demoCommon = interests.length > 0 ? [interests[0]] : ['قهوة', 'سفر'];
    startChatSession(
      'مسافر افتراضي',
      'مصر 🇪🇬',
      'male',
      '',
      demoCommon,
      'لو تقدر تسافر أي مكان في العالم دلوقتي حالاً، هتختار تروح فين وليه؟'
    );
  }

  startChatBtn.addEventListener('click', startRealMatchmaking);
  demoChatBtn.addEventListener('click', startDemoSession);
  switchDemoBtn.addEventListener('click', () => {
    sendWs({ type: 'cancel_search' });
    startDemoSession();
  });

  cancelSearchBtn.addEventListener('click', () => {
    pendingMatchmaking = false;
    sendWs({ type: 'cancel_search' });
    showView('lobby');
  });

  brandHome.addEventListener('click', () => {
    if (currentView === 'searching') {
      sendWs({ type: 'cancel_search' });
    } else if (currentView === 'chat' && isChatActive && !isDemoMode) {
      sendWs({ type: 'disconnect_chat' });
    }
    isChatActive = false;
    showView('lobby');
  });

  // Sending Messages & Images
  function sendImageDataUrl(imageUrl) {
    if (!isChatActive || !imageUrl) return;
    appendMessage('me', '', Date.now(), imageUrl);

    if (isDemoMode) {
      typingName.textContent = partnerAlias;
      typingIndicator.classList.remove('hidden');
      scrollToBottom();
      setTimeout(() => {
        if (!isChatActive || !isDemoMode) return;
        hideTyping();
        appendMessage('stranger', 'صورة جميلة جداً! 😄', Date.now());
        playMessageNotification();
        flashTabTitle();
      }, 900);
      return;
    }

    sendWs({ type: 'message', text: '', image: imageUrl });
  }

  attachImageBtn.addEventListener('click', () => {
    if (!isChatActive) return;
    chatImageInput.click();
  });

  chatImageInput.addEventListener('change', async () => {
    const file = chatImageInput.files && chatImageInput.files[0];
    if (!file) return;
    try {
      const dataUrl = await compressImageFile(file, 900, 0.82);
      sendImageDataUrl(dataUrl);
    } catch {
      appendSystemMessage('تعذر إرسال الصورة، تأكد من اختيار ملف صورة صالح.');
    }
    chatImageInput.value = '';
  });

  messageInput.addEventListener('paste', async (e) => {
    if (!isChatActive) return;
    const items = e.clipboardData && e.clipboardData.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith('image/')) {
        e.preventDefault();
        const file = item.getAsFile();
        if (!file) return;
        try {
          const dataUrl = await compressImageFile(file, 900, 0.82);
          sendImageDataUrl(dataUrl);
        } catch {
          // Ignore
        }
        break;
      }
    }
  });

  imageLightbox.addEventListener('click', () => {
    imageLightbox.classList.add('hidden');
    lightboxImg.src = '';
  });

  function sendMessage() {
    if (!isChatActive) return;
    const text = messageInput.value.trim();
    if (!text) return;

    appendMessage('me', text, Date.now());
    messageInput.value = '';
    messageInput.style.height = 'auto';

    if (isDemoMode) {
      typingName.textContent = partnerAlias;
      typingIndicator.classList.remove('hidden');
      scrollToBottom();
      setTimeout(() => {
        if (!isChatActive || !isDemoMode) return;
        hideTyping();
        const reply = DEMO_REPLIES[demoReplyIndex % DEMO_REPLIES.length];
        demoReplyIndex += 1;
        appendMessage('stranger', reply, Date.now());
        playMessageNotification();
        flashTabTitle();
      }, 950);
      return;
    }

    if (isTypingSent) {
      isTypingSent = false;
      sendWs({ type: 'typing', isTyping: false });
    }
    sendWs({ type: 'message', text });
  }

  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    sendMessage();
  });

  messageInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  });

  messageInput.addEventListener('input', () => {
    messageInput.style.height = 'auto';
    messageInput.style.height = `${Math.min(messageInput.scrollHeight, 120)}px`;

    if (!isChatActive || isDemoMode) return;
    if (!isTypingSent) {
      isTypingSent = true;
      sendWs({ type: 'typing', isTyping: true });
    }
    clearTimeout(typingTimer);
    typingTimer = setTimeout(() => {
      isTypingSent = false;
      sendWs({ type: 'typing', isTyping: false });
    }, 1500);
  });

  const DEMO_ICEBREAKERS = [
    'لو حياتك كانت فيلم، عنوانه هيكون إيه ومين الممثل اللي هيعمل دورك؟',
    'لو صحيت بكره لقيت معاك قدرة خارقة واحدة بس، هتختار إيه وهتستخدمها إزاي؟',
    'لو معاك تذكرة سفر ذهاب وعودة لأي زمن في الماضي أو المستقبل، هتروح سنة كام؟',
    'لو تقدر تبعت رسالة لنفسك وأنت عندك 15 سنة من 5 كلمات بس، هتقوله إيه؟',
    'إيه أكتر صدفة حلوة حصلتلك في حياتك ومكنتش متوقعها خالص؟',
    'لو الكهربا قطعت عن العالم كله يومين، هتقضي وقتك إزاي؟'
  ];

  // Icebreaker
  icebreakerBtn.addEventListener('click', () => {
    if (!isChatActive) return;
    if (isDemoMode) {
      const q = DEMO_ICEBREAKERS[Math.floor(Math.random() * DEMO_ICEBREAKERS.length)];
      appendIcebreaker(q);
      return;
    }
    sendWs({ type: 'icebreaker_request' });
  });

  // Save Chat Locally
  saveChatBtn.addEventListener('click', () => {
    if (chatTranscript.length === 0) return;
    const content = `محادثة صدفة\n-------------------\n${chatTranscript.join('\n')}\n`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `sodfa-chat-${Date.now()}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  // Report
  reportBtn.addEventListener('click', () => {
    if (!isChatActive) return;
    if (isDemoMode) {
      endChatUI('تم إنهاء وضع المحاكاة.');
      return;
    }
    sendWs({ type: 'report' });
  });

  // Next / Esc Logic
  function resetNextConfirm() {
    isConfirmingNext = false;
    clearTimeout(nextConfirmTimer);
    nextBtn.classList.remove('confirming');
    nextBtnText.textContent = 'التالي';
  }

  function handleNextAction() {
    if (!isChatActive) {
      if (isDemoMode) {
        startDemoSession();
      } else {
        startRealMatchmaking();
      }
      return;
    }

    if (!isConfirmingNext) {
      isConfirmingNext = true;
      nextBtn.classList.add('confirming');
      nextBtnText.textContent = 'متأكد؟';
      nextConfirmTimer = setTimeout(resetNextConfirm, 3000);
      return;
    }

    resetNextConfirm();
    if (isDemoMode) {
      startDemoSession();
    } else {
      isChatActive = false;
      sendWs({ type: 'next' });
      showView('searching');
    }
  }

  nextBtn.addEventListener('click', handleNextAction);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && currentView === 'chat') {
      e.preventDefault();
      handleNextAction();
    }
  });

  findAnotherBtn.addEventListener('click', () => {
    if (isDemoMode) {
      startDemoSession();
    } else {
      startRealMatchmaking();
    }
  });

  backLobbyBtn.addEventListener('click', () => {
    showView('lobby');
  });

  // Initialize WebSocket
  connectWebSocket();
})();
