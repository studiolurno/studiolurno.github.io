/* ==========================================================================
   LURNO STUDIO — GOOGLE ANALYTICS (GA4) + AVISO DE COOKIES (LGPD)
   Só carrega o script do Google Analytics após consentimento explícito.
   ========================================================================== */
(() => {
  // ID de métrica do Google Analytics 4
  const GA_MEASUREMENT_ID = 'G-4V3D4WN8XF';
  const CONSENT_KEY = 'lurno_cookie_consent';

  function loadGoogleAnalytics(measurementId) {
    if (!measurementId || document.getElementById('lurno-ga4-script')) return;

    window.dataLayer = window.dataLayer || [];
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
    window.gtag('js', new Date());
    window.gtag('config', measurementId, { anonymize_ip: true });

    const script = document.createElement('script');
    script.id = 'lurno-ga4-script';
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  }

  // Helper seguro: dispara eventos apenas quando o usuário aceitou cookies e o GA4 carregou.
  window.lurnoTrackEvent = function lurnoTrackEvent(eventName, params = {}) {
    if (!eventName || typeof window.gtag !== 'function') return;
    window.gtag('event', eventName, params);
  };

  // Rastreia cliques em links diretos de WhatsApp e portais demonstrativos sem poluir o HTML.
  document.addEventListener('click', (event) => {
    const link = event.target?.closest?.('a[href]');
    if (!link) return;

    const href = link.getAttribute('href') || '';
    if (href.includes('wa.me/')) {
      window.lurnoTrackEvent('whatsapp_floating_click', {
        location: link.classList.contains('floating-wa-btn') ? 'floating_button' : 'inline_link'
      });
      return;
    }

    if (href.includes('portal-demo.html')) {
      const brand = href.includes('aura-granola')
        ? 'aura'
        : href.includes('brisa-viva-kombucha')
          ? 'brisa'
          : href.includes('brasa-nobre-burger')
            ? 'brasa'
            : 'other';
      const mode = href.includes('modo=portal') ? 'portal' : 'narrativa';
      window.lurnoTrackEvent('demo_portal_click', { brand, mode });
    }
  });

  const savedConsent = (() => {
    try {
      return localStorage.getItem(CONSENT_KEY);
    } catch {
      return null;
    }
  })();

  if (savedConsent === 'accepted') {
    loadGoogleAnalytics(GA_MEASUREMENT_ID);
    return;
  }

  if (savedConsent === 'declined') {
    return;
  }

  const banner = document.getElementById('cookie-consent-banner');
  const acceptBtn = document.getElementById('cookie-accept-btn');
  const declineBtn = document.getElementById('cookie-decline-btn');

  if (!banner || !acceptBtn || !declineBtn) return;

  banner.hidden = false;
  document.body.classList.add('has-cookie-banner');

  function closeBanner(choice) {
    try {
      localStorage.setItem(CONSENT_KEY, choice);
    } catch {
      // Ignora erro caso armazenamento local esteja bloqueado
    }
    banner.hidden = true;
    document.body.classList.remove('has-cookie-banner');
    if (choice === 'accepted') {
      loadGoogleAnalytics(GA_MEASUREMENT_ID);
    }
  }

  acceptBtn.addEventListener('click', () => closeBanner('accepted'));
  declineBtn.addEventListener('click', () => closeBanner('declined'));
})();
