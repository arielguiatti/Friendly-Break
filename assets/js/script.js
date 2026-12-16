const WEBHOOK_URL = 'INCOLLA_QUI_L_INDIRIZZO_DI_PRODUZIONE_DEL_WEBHOOK';

// Friendly Break — Interazioni client-side

document.addEventListener('DOMContentLoaded', () => {
  initMobileNavigation();
  initSectionObserver();
  initDogPhrasePreview();
  initCityTabs();
  initPricingSelector();
  initWaitlistForm();
});

function initMobileNavigation() {
  const toggleBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-menu');

  if (!toggleBtn || !drawer) return;

  const setMenuOpen = (isOpen) => {
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    drawer.setAttribute('aria-hidden', String(!isOpen));

    if (isOpen) {
      drawer.classList.remove('hidden', 'is-hidden');
    } else {
      drawer.classList.add('is-hidden');
      drawer.classList.add('hidden');
    }
  };

  toggleBtn.addEventListener('click', () => {
    const currentlyOpen = toggleBtn.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!currentlyOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggleBtn.getAttribute('aria-expanded') === 'true') {
      setMenuOpen(false);
      toggleBtn.focus();
    }
  });
}

function initSectionObserver() {
  const navLinks = Array.from(document.querySelectorAll('header nav a.nav-link'));
  const sections = ['come-funziona', 'perche-il-servizio', 'prezzi', 'iscrizione']
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  if (!navLinks.length || !sections.length || !('IntersectionObserver' in window)) {
    return;
  }

  const updateCurrentLink = (activeId) => {
    navLinks.forEach((link) => {
      const targetId = link.getAttribute('href')?.replace('#', '');
      if (targetId === activeId) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          updateCurrentLink(entry.target.id);
        }
      });
    },
    {
      rootMargin: '-35% 0px -50% 0px',
      threshold: 0,
    }
  );

  sections.forEach((section) => observer.observe(section));
}

function initDogPhrasePreview() {
  const input = document.getElementById('dog-name-input');
  const resetBtn = document.getElementById('reset-dog-name');
  const phraseOneEl = document.getElementById('phrase-one-text');
  const phraseTwoEl = document.getElementById('phrase-two-text');

  if (!input || !phraseOneEl || !phraseTwoEl) return;

  const updatePhrases = () => {
    const rawValue = input.value.trim();
    const dogLabel = rawValue.length > 0 ? rawValue : '[nome del cane]';

    phraseOneEl.textContent = `“È ora di fare una bella passeggiata, ${dogLabel}.”`;
    phraseTwoEl.textContent = `“Se ti comporti bene avrai una bella ricompensa, ${dogLabel}.”`;

    if (resetBtn) {
      resetBtn.classList.toggle('hidden', rawValue.length === 0);
    }
  };

  input.addEventListener('input', updatePhrases);

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      input.value = '';
      updatePhrases();
      input.focus();
    });
  }

  updatePhrases();
}

function initCityTabs() {
  const tabs = Array.from(document.querySelectorAll('.city-tab[role="tab"]'));
  const cityTitle = document.getElementById('city-summary-title');
  const cityDescription = document.getElementById('city-summary-description');

  if (!tabs.length || !cityTitle || !cityDescription) return;

  const cityNotes = {
    Milano:
      'Area iniziale attiva nella fase di test: passeggiate di 40 minuti dal lunedì al venerdì, tra le 11:30 e le 14:30, dedicate ai cani di chi lavora in ufficio.',
    Torino:
      'Area iniziale attiva nella fase di test: passeggiate di 40 minuti dal lunedì al venerdì, nella pausa pranzo dalle 11:30 alle 14:30, con puntualità e rispetto.',
    Firenze:
      'Area iniziale attiva nella fase di test: passeggiate di 40 minuti dal lunedì al venerdì, dalle 11:30 alle 14:30, per il benessere del cane durante la giornata lavorativa.',
  };

  const selectCity = (selectedTab) => {
    const cityName = selectedTab.dataset.city;
    if (!cityName) return;

    tabs.forEach((tab) => {
      const isSelected = tab === selectedTab;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
    });

    cityTitle.textContent = `Area iniziale: ${cityName}`;
    cityDescription.textContent = cityNotes[cityName] || cityNotes.Milano;
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectCity(tab));

    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        const direction = event.key === 'ArrowRight' ? 1 : -1;
        const nextIndex = (index + direction + tabs.length) % tabs.length;
        tabs[nextIndex].focus();
        selectCity(tabs[nextIndex]);
      }
    });
  });
}

function initPricingSelector() {
  const cards = Array.from(document.querySelectorAll('.formula-card'));

  if (!cards.length) return;

  const applyPlan = (planKey, shouldScrollToForm = false) => {
    cards.forEach((card) => {
      const isMatch = card.dataset.plan === planKey;
      card.classList.toggle('is-selected', isMatch);
      const btn = card.querySelector('.formula-select-btn');
      if (btn) {
        btn.setAttribute('aria-pressed', String(isMatch));
        btn.textContent = isMatch ? 'Formula selezionata' : 'Scegli questa formula';
      }
    });

    if (shouldScrollToForm) {
      const formSection = document.getElementById('iscrizione');
      if (formSection) {
        formSection.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  cards.forEach((card) => {
    const btn = card.querySelector('.formula-select-btn');
    if (btn) {
      btn.addEventListener('click', () => applyPlan(card.dataset.plan, true));
    }
  });

  applyPlan('settimanale', false);
}

function initWaitlistForm() {
  const form = document.getElementById('waitlist-form');
  const nomeInput = document.getElementById('waitlist-nome');
  const emailInput = document.getElementById('waitlist-email');
  const zonaSelect = document.getElementById('waitlist-zona');
  const messaggioInput = document.getElementById('waitlist-messaggio');
  const messaggioCounter = document.getElementById('messaggio-counter');
  const consensoCheck = document.getElementById('waitlist-consenso');
  const submitBtn = document.getElementById('waitlist-submit-btn');

  const nomeError = document.getElementById('nome-error');
  const emailError = document.getElementById('email-error');
  const zonaError = document.getElementById('zona-error');
  const messaggioError = document.getElementById('messaggio-error');
  const consensoError = document.getElementById('consenso-error');
  const submitError = document.getElementById('form-submit-error');

  const formFeedback = document.getElementById('waitlist-feedback');
  const feedbackTitle = document.getElementById('waitlist-feedback-title');
  const feedbackText = document.getElementById('waitlist-feedback-text');
  const resetFormBtn = document.getElementById('waitlist-reset-btn');

  if (!form || !nomeInput || !emailInput || !zonaSelect || !consensoCheck || !submitBtn) {
    return;
  }

  const clearFieldError = (inputEl, errorEl) => {
    if (inputEl) inputEl.classList.remove('input-error');
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.classList.add('hidden');
    }
  };

  const showFieldError = (inputEl, errorEl, message) => {
    if (inputEl) inputEl.classList.add('input-error');
    if (errorEl) {
      errorEl.textContent = message;
      errorEl.classList.remove('hidden');
    }
  };

  const hideSubmitError = () => {
    if (submitError) {
      submitError.textContent = '';
      submitError.classList.add('hidden');
    }
  };

  const showSubmitError = (message) => {
    if (submitError) {
      submitError.textContent = message;
      submitError.classList.remove('hidden');
    }
  };

  if (messaggioInput && messaggioCounter) {
    const updateCounter = () => {
      messaggioCounter.textContent = `${messaggioInput.value.length} / 300`;
    };
    messaggioInput.addEventListener('input', () => {
      updateCounter();
      clearFieldError(messaggioInput, messaggioError);
      hideSubmitError();
    });
    updateCounter();
  }

  nomeInput.addEventListener('input', () => {
    clearFieldError(nomeInput, nomeError);
    hideSubmitError();
  });

  emailInput.addEventListener('input', () => {
    clearFieldError(emailInput, emailError);
    hideSubmitError();
  });

  zonaSelect.addEventListener('change', () => {
    clearFieldError(zonaSelect, zonaError);
    hideSubmitError();
  });

  consensoCheck.addEventListener('change', () => {
    clearFieldError(null, consensoError);
    hideSubmitError();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    hideSubmitError();

    let hasErrors = false;

    if (!nomeInput.value.trim()) {
      showFieldError(nomeInput, nomeError, 'Inserisci il tuo nome.');
      hasErrors = true;
    } else {
      clearFieldError(nomeInput, nomeError);
    }

    const emailVal = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailVal || !emailPattern.test(emailVal)) {
      showFieldError(emailInput, emailError, 'Inserisci un indirizzo email valido.');
      hasErrors = true;
    } else {
      clearFieldError(emailInput, emailError);
    }

    if (!zonaSelect.value) {
      showFieldError(zonaSelect, zonaError, 'Seleziona la zona in cui lavori.');
      hasErrors = true;
    } else {
      clearFieldError(zonaSelect, zonaError);
    }

    if (messaggioInput && messaggioInput.value.length > 300) {
      showFieldError(messaggioInput, messaggioError, 'Il suggerimento non può superare 300 caratteri.');
      hasErrors = true;
    } else {
      clearFieldError(messaggioInput, messaggioError);
    }

    if (!consensoCheck.checked) {
      showFieldError(null, consensoError, 'Il consenso è obbligatorio per proseguire.');
      hasErrors = true;
    } else {
      clearFieldError(null, consensoError);
    }

    if (hasErrors) {
      return;
    }

    if (
      !WEBHOOK_URL ||
      WEBHOOK_URL === 'INCOLLA_QUI_L_INDIRIZZO_DI_PRODUZIONE_DEL_WEBHOOK'
    ) {
      showSubmitError(
        'Invio non eseguito: sostituisci il segnaposto WEBHOOK_URL in cima a script.js con l’indirizzo di produzione del webhook.'
      );
      return;
    }

    const defaultBtnLabel = 'Entra in lista d’attesa';
    submitBtn.disabled = true;
    submitBtn.textContent = 'Invio in corso...';

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: 'POST',
        body: new URLSearchParams(new FormData(form)),
      });

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      if (formFeedback && feedbackTitle && feedbackText) {
        feedbackTitle.textContent = 'Iscrizione inviata con successo';
        feedbackText.textContent = `Grazie ${nomeInput.value.trim()}, abbiamo registrato la tua richiesta per la zona di ${zonaSelect.value}. Il servizio è attualmente in fase di test.`;
        form.classList.add('hidden');
        formFeedback.classList.remove('hidden');
      }
    } catch {
      showSubmitError(
        'Si è verificato un errore durante l’invio dei dati. Riprova tra qualche istante.'
      );
      submitBtn.disabled = false;
      submitBtn.textContent = defaultBtnLabel;
    }
  });

  if (resetFormBtn && formFeedback) {
    resetFormBtn.addEventListener('click', () => {
      form.reset();
      if (messaggioCounter) {
        messaggioCounter.textContent = '0 / 300';
      }
      clearFieldError(nomeInput, nomeError);
      clearFieldError(emailInput, emailError);
      clearFieldError(zonaSelect, zonaError);
      clearFieldError(messaggioInput, messaggioError);
      clearFieldError(null, consensoError);
      hideSubmitError();
      submitBtn.disabled = false;
      submitBtn.textContent = 'Entra in lista d’attesa';
      formFeedback.classList.add('hidden');
      form.classList.remove('hidden');
      nomeInput.focus();
    });
  }
}
