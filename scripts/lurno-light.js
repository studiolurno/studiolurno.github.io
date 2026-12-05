/* ==========================================================================
   LURNO STUDIO — MOTOR DE LUZ ATMOSFÉRICA, CHIAROSCURO & ROLAGEM ORGÂNICA
   Respeita prefers-reduced-motion e usa fallbacks limpos sem dependências
   ========================================================================== */

(() => {
  const root = document.documentElement;
  const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  let motionPausedByUser = false;

  /* ------------------------------------------------------------------------
     1. FEIXE LUMINOSO MARSALA COM INÉRCIA SUAVE NOS ATOS ESCUROS
     ------------------------------------------------------------------------ */
  const beamState = { targetX: 74, targetY: 26, currentX: 74, currentY: 26, rafId: null };

  function tickBeam() {
    beamState.currentX += (beamState.targetX - beamState.currentX) * 0.07;
    beamState.currentY += (beamState.targetY - beamState.currentY) * 0.07;
    root.style.setProperty('--beam-x', `${beamState.currentX.toFixed(2)}%`);
    root.style.setProperty('--beam-y', `${beamState.currentY.toFixed(2)}%`);

    const dx = Math.abs(beamState.targetX - beamState.currentX);
    const dy = Math.abs(beamState.targetY - beamState.currentY);
    if (dx > 0.05 || dy > 0.05) {
      beamState.rafId = requestAnimationFrame(tickBeam);
    } else {
      beamState.rafId = null;
    }
  }

  function scheduleBeam(xPct, yPct) {
    if (!prefersMotion.matches || motionPausedByUser) return;
    beamState.targetX = Math.max(12, Math.min(88, xPct));
    beamState.targetY = Math.max(10, Math.min(84, yPct));
    if (!beamState.rafId) {
      beamState.rafId = requestAnimationFrame(tickBeam);
    }
  }

  window.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    scheduleBeam((e.clientX / window.innerWidth) * 100, (e.clientY / window.innerHeight) * 100);
  }, { passive: true });

  /* ------------------------------------------------------------------------
     2. CONTROLE ACESSÍVEL DE PAUSAR/RETOMAR MOVIMENTO CONTÍNUO (WCAG 2.2.2)
     Nota: sem aria-pressed quando o rótulo alterna entre Pausar e Retomar
     ------------------------------------------------------------------------ */
  const motionToggleBtn = document.getElementById('motion-toggle-btn');
  if (motionToggleBtn) {
    motionToggleBtn.addEventListener('click', () => {
      motionPausedByUser = !motionPausedByUser;
      document.body.classList.toggle('is-motion-paused', motionPausedByUser);
      motionToggleBtn.textContent = motionPausedByUser ? '▶' : '⏸';
      motionToggleBtn.setAttribute(
        'aria-label',
        motionPausedByUser ? 'Retomar animações contínuas' : 'Pausar animações contínuas'
      );
      motionToggleBtn.title = motionPausedByUser ? 'Retomar movimento' : 'Pausar movimento';
    });
  }

  /* ------------------------------------------------------------------------
     3. CABEÇALHO & ÍNDICE LATERAL ADAPTATIVOS (ESCURO ↔ CLARO)
     ------------------------------------------------------------------------ */
  const header = document.getElementById('site-header');
  const rail = document.getElementById('editorial-rail');
  const navLinks = Array.from(document.querySelectorAll('.header-nav a[data-act-link]'));
  const railLinks = Array.from(document.querySelectorAll('.editorial-rail a[data-act-link]'));
  const acts = Array.from(document.querySelectorAll('section[data-act]'));

  function syncThemeAndActiveAct() {
    const probeY = 90;
    let activeAct = acts[0];

    for (const act of acts) {
      const rect = act.getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        activeAct = act;
        break;
      }
    }

    if (!activeAct) return;
    const isLight = activeAct.dataset.theme === 'light';
    const actId = activeAct.id;

    header?.classList.toggle('is-light-mode', isLight);
    rail?.classList.toggle('is-light', isLight);

    navLinks.forEach((link) => {
      const match = link.getAttribute('href') === `#${actId}`;
      if (match) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });

    railLinks.forEach((link) => {
      const match = link.getAttribute('href') === `#${actId}`;
      link.classList.toggle('is-active', match);
    });
  }

  let scrollTick = false;
  window.addEventListener('scroll', () => {
    if (scrollTick) return;
    scrollTick = true;
    requestAnimationFrame(() => {
      syncThemeAndActiveAct();
      scrollTick = false;
    });
  }, { passive: true });

  window.addEventListener('resize', syncThemeAndActiveAct, { passive: true });
  syncThemeAndActiveAct();

  /* ------------------------------------------------------------------------
     4. FALLBACK DE REVELAÇÃO NA ROLAGEM (QUANDO view() NÃO É SUPORTADO)
     ------------------------------------------------------------------------ */
  const supportsScrollTimeline = CSS.supports('(animation-timeline: view()) and (animation-range: entry)');
  if (!supportsScrollTimeline && prefersMotion.matches) {
    document.documentElement.classList.add('js-reveal-fallback');
    const targets = document.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          observer.unobserve(entry.target);
        }
      }
    }, { threshold: 0.14 });

    targets.forEach((el) => observer.observe(el));
  }
})();
