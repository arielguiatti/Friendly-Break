const WEBHOOK_URL = 'INCOLLA_QUI_L_INDIRIZZO_DI_PRODUZIONE_DEL_WEBHOOK';

// Friendly Break — Interazioni client-side

document.addEventListener('DOMContentLoaded', () => {
  initMobileNavigation();
  initSectionObserver();
  initDogServiceCustomization();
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
  const sections = ['come-funziona', 'perche-il-servizio', 'personalizza', 'prezzi', 'iscrizione']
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

function initDogServiceCustomization() {
  const routeRequest = document.getElementById('custom-route-request');
  const routePreview = document.getElementById('route-preview');
  const routeTitle = document.getElementById('route-preview-title');
  const routeDescription = document.getElementById('route-preview-description');
  const routeCharge = document.getElementById('route-preview-charge');
  const waitlistRoute = document.getElementById('waitlist-percorso');

  if (!routeRequest || !routePreview || !routeTitle || !routeDescription || !routeCharge) {
    return;
  }

  const updateRoutePreview = () => {
    const isRequested = routeRequest.checked;
    routePreview.classList.toggle('is-selected', isRequested);
    if (routeTitle) {
      routeTitle.textContent = isRequested
        ? 'Percorso personalizzato richiesto'
        : 'Percorso personalizzato per il tuo cane';
    }
    if (routeDescription) {
      routeDescription.textContent = isRequested
        ? 'La tua richiesta è stata aggiunta: il percorso verrà definito insieme al servizio prima dell’uscita.'
        : 'Seleziona il servizio per aggiungere alla tua richiesta un percorso creato sulle esigenze del tuo cane.';
    }
    routeCharge.textContent = isRequested
      ? 'Extra a pagamento richiesto · costo da concordare'
      : 'Extra a pagamento · costo da concordare';
    if (waitlistRoute) {
      waitlistRoute.value = isRequested ? routeRequest.value : 'Non richiesto';
    }
  };

  routeRequest.addEventListener('change', updateRoutePreview);
  updateRoutePreview();

  document.getElementById('waitlist-form')?.addEventListener('reset', () => {
    window.setTimeout(() => {
      updateRoutePreview();
    }, 0);
  });
}

function initCityTabs() {
  const tabs = Array.from(document.querySelectorAll('.city-tab[role="tab"]'));
  const mapMarkers = Array.from(document.querySelectorAll('.city-map-marker[data-city]'));
  const cityTitle = document.getElementById('city-summary-title');
  const cityDescription = document.getElementById('city-summary-description');

  if (!tabs.length || !cityTitle || !cityDescription) return;

  const cityNotes = {
    Milano:
      'Servizio in fase di test a Milano: passeggiate di 40 minuti dal lunedì al venerdì, tra le 7:30 e le 22:00, secondo disponibilità locale.',
    Firenze:
      'Servizio in fase di test a Firenze: passeggiate di 40 minuti dal lunedì al venerdì, tra le 7:30 e le 22:00, secondo disponibilità locale.',
    Roma:
      'Servizio in fase di test a Roma: passeggiate di 40 minuti dal lunedì al venerdì, tra le 7:30 e le 22:00, secondo disponibilità locale.',
  };

  const selectCity = (cityName) => {
    const selectedTab = tabs.find((tab) => tab.dataset.city === cityName);
    if (!selectedTab || !cityNotes[cityName]) return;

    tabs.forEach((tab) => {
      const isSelected = tab === selectedTab;
      tab.setAttribute('aria-selected', String(isSelected));
      tab.setAttribute('tabindex', isSelected ? '0' : '-1');
    });
    mapMarkers.forEach((marker) => {
      marker.setAttribute('aria-pressed', String(marker.dataset.city === cityName));
    });

    cityTitle.textContent = `Servizio a ${cityName}`;
    cityDescription.textContent = cityNotes[cityName];
  };

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => selectCity(tab.dataset.city));

    tab.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
        event.preventDefault();
        const direction = event.key === 'ArrowRight' ? 1 : -1;
        const nextIndex = (index + direction + tabs.length) % tabs.length;
        tabs[nextIndex].focus();
        selectCity(tabs[nextIndex].dataset.city);
      }
    });
  });

  mapMarkers.forEach((marker) => {
    marker.addEventListener('click', () => selectCity(marker.dataset.city));
    marker.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        selectCity(marker.dataset.city);
      }
    });
  });

  selectCity(tabs[0].dataset.city);
}

function initPricingSelector() {
  const cards = Array.from(document.querySelectorAll('.formula-card'));
  const detailsDialog = document.getElementById('plan-details-dialog');
  const dialogTitle = document.getElementById('plan-dialog-title');
  const dialogPrice = document.getElementById('plan-dialog-price');
  const dialogUnitPrice = document.getElementById('plan-dialog-unit-price');
  const dialogFrequency = document.getElementById('plan-dialog-frequency');
  const dialogSchedule = document.getElementById('plan-dialog-schedule');
  const closeButtons = [
    document.getElementById('plan-dialog-close'),
    document.getElementById('plan-dialog-confirm'),
  ].filter(Boolean);

  if (!cards.length) return;

  const applyPlan = (planKey, showDetails = true) => {
    cards.forEach((card) => {
      const isMatch = card.dataset.plan === planKey;
      card.classList.toggle('is-selected', isMatch);
      const btn = card.querySelector('.formula-select-btn');
      if (btn) {
        btn.setAttribute('aria-pressed', String(isMatch));
        btn.textContent = isMatch ? 'Formula selezionata' : 'Scegli questa formula';
      }
    });

    const selectedCard = cards.find((card) => card.dataset.plan === planKey);
    if (
      !showDetails ||
      !selectedCard ||
      !detailsDialog ||
      !dialogTitle ||
      !dialogPrice ||
      !dialogUnitPrice ||
      !dialogFrequency ||
      !dialogSchedule
    ) {
      return;
    }

    dialogTitle.textContent = selectedCard.querySelector('h3')?.textContent.trim() || '';
    dialogPrice.textContent = selectedCard.querySelector('p')?.textContent.trim() || '';
    dialogUnitPrice.textContent =
      selectedCard.querySelector('.formula-unit-price')?.textContent.trim() || '';
    const details = Array.from(selectedCard.querySelectorAll('dl dd'));
    dialogFrequency.textContent = details[0]?.textContent.trim() || '';
    dialogSchedule.textContent = details[1]?.textContent.trim() || '';
    detailsDialog.showModal();
  };

  cards.forEach((card) => {
    const btn = card.querySelector('.formula-select-btn');
    if (btn) {
      btn.addEventListener('click', () => applyPlan(card.dataset.plan));
    }
  });

  closeButtons.forEach((button) => {
    button.addEventListener('click', () => detailsDialog?.close());
  });

  detailsDialog?.addEventListener('click', (event) => {
    if (event.target === detailsDialog) {
      detailsDialog.close();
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
        'Invio non eseguito: sostituisci il segnaposto WEBHOOK_URL in cima a assets/js/script.js con l’indirizzo di produzione del webhook.'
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
