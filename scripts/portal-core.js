/* ==========================================================================
   LURNO STUDIO — MOTOR JAVASCRIPT COMPARTILHADO DOS PORTAIS DUAIS
   Dual-Mode (Site Narrativo ⇄ Portal da Marca) • Tabs Acessíveis •
   Provador Tipográfico • Lightbox Nativo <dialog> • Guardião Editorial
   ========================================================================== */

window.LurnoPortal = (() => {
  let toastTimer = null;

  function showToast(msg) {
    const toast = document.getElementById('portal-toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-visible'), 2300);
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
      throw new Error('Clipboard API indisponível');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;inset-block-start:-9999px;opacity:0';
      document.body.appendChild(ta);
      ta.select();
      try {
        return document.execCommand('copy');
      } finally {
        ta.remove();
      }
    }
  }

  function initDualMode() {
    const modeBtns = Array.from(document.querySelectorAll('[data-mode-switch]'));
    const vitrineStage = document.getElementById('stage-vitrine');
    const portalStage = document.getElementById('stage-portal');
    if (!vitrineStage || !portalStage || !modeBtns.length) return;

    function setMode(mode, shouldScroll = false) {
      const target = mode === 'portal' ? 'portal' : 'vitrine';
      modeBtns.forEach((btn) => {
        btn.setAttribute('aria-pressed', String(btn.dataset.modeSwitch === target));
      });

      const showEl = target === 'portal' ? portalStage : vitrineStage;
      const hideEl = target === 'portal' ? vitrineStage : portalStage;

      hideEl.hidden = true;
      showEl.hidden = false;
      showEl.classList.remove('is-entering');
      void showEl.offsetWidth;
      showEl.classList.add('is-entering');

      const url = new URL(window.location.href);
      url.searchParams.set('modo', target);
      try {
        window.history.replaceState({}, '', url.toString());
      } catch {
        // Ignora em contextos file:// restritos
      }

      if (shouldScroll) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    modeBtns.forEach((btn) => {
      btn.addEventListener('click', () => setMode(btn.dataset.modeSwitch, true));
    });

    document.querySelectorAll('[data-jump-mode]').forEach((trigger) => {
      trigger.addEventListener('click', (e) => {
        e.preventDefault();
        setMode(trigger.dataset.jumpMode, true);
      });
    });

    const initialParam = new URLSearchParams(window.location.search).get('modo');
    setMode(initialParam === 'portal' ? 'portal' : 'vitrine', false);
  }

  function initPortalTabs() {
    const tabs = Array.from(document.querySelectorAll('.portal-tab[role="tab"]'));
    const panels = Array.from(document.querySelectorAll('.portal-panel[role="tabpanel"]'));
    if (!tabs.length) return;

    function activate(targetTab, focus = false) {
      const id = targetTab.id;
      tabs.forEach((t) => {
        const on = t === targetTab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
      });
      panels.forEach((p) => {
        if (p.getAttribute('aria-labelledby') === id) p.hidden = false;
        else p.hidden = 'until-found';
      });
      targetTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (focus) targetTab.focus();
    }

    tabs.forEach((tab, idx) => {
      tab.addEventListener('click', () => activate(tab, false));
      tab.addEventListener('keydown', (e) => {
        let next = idx;
        if (e.key === 'ArrowRight') next = (idx + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') next = (idx - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = tabs.length - 1;
        else return;
        e.preventDefault();
        activate(tabs[next], true);
      });
    });

    panels.forEach((panel) => {
      panel.addEventListener('beforematch', () => {
        const owner = tabs.find((t) => t.id === panel.getAttribute('aria-labelledby'));
        if (owner) activate(owner, false);
      });
    });

    const tabParam = new URLSearchParams(window.location.search).get('aba');
    if (tabParam) {
      const target = tabs.find((t) => t.id === tabParam || t.id.endsWith(`-${tabParam}`));
      if (target) activate(target, false);
    }
  }

  function flashCopied(triggerEl, label = 'Copiado ✓') {
    if (!triggerEl) return;
    const pill = triggerEl.querySelector('.swatch-copy-pill');
    const target = pill || triggerEl;
    if (!target.dataset.origCopyLabel) {
      target.dataset.origCopyLabel = target.textContent;
    }
    target.textContent = label;
    triggerEl.classList.add('is-copied');
    clearTimeout(triggerEl._copyTimer);
    triggerEl._copyTimer = setTimeout(() => {
      target.textContent = target.dataset.origCopyLabel;
      triggerEl.classList.remove('is-copied');
    }, 1800);
  }

  function initCopyHandlers() {
    document.addEventListener('click', async (e) => {
      const literalBtn = e.target.closest('[data-copy-value]');
      if (literalBtn) {
        const val = literalBtn.dataset.copyValue;
        await copyText(val);
        flashCopied(literalBtn);
        return;
      }

      const targetBtn = e.target.closest('[data-copy-target]');
      if (targetBtn) {
        const rawTarget = (targetBtn.dataset.copyTarget || '').trim();
        if (!rawTarget) return;
        const el = document.getElementById(rawTarget.replace(/^#/, '')) || document.querySelector(rawTarget);
        if (!el) return;
        const txt = (el.value !== undefined ? el.value : el.innerText).trim();
        await copyText(txt);
        flashCopied(targetBtn);
      }
    });
  }

  function initTypeTester() {
    const sizeRange = document.getElementById('type-tester-size');
    const sizeOut = document.getElementById('type-tester-size-val');
    const input = document.getElementById('type-tester-input');
    if (!sizeRange || !input) return;

    function syncSize() {
      const px = `${sizeRange.value}px`;
      input.style.setProperty('--tester-size', px);
      if (sizeOut) sizeOut.textContent = px;
    }

    sizeRange.addEventListener('input', syncSize);
    syncSize();
  }

  function initLightbox() {
    const dialog = document.getElementById('portal-lightbox');
    const imgEl = document.getElementById('lightbox-img');
    const titleEl = document.getElementById('lightbox-title');
    const linkEl = document.getElementById('lightbox-canva-link');
    const carouselBar = document.getElementById('lightbox-carousel-bar');
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    const counterEl = document.getElementById('lightbox-slide-counter');
    if (!dialog || !imgEl) return;

    let currentSlides = [];
    let currentIndex = 0;

    function renderSlide() {
      const slide = currentSlides[currentIndex];
      if (!slide) return;
      imgEl.src = slide.src;
      imgEl.alt = slide.title || 'Prévia ampliada';
      if (titleEl) titleEl.textContent = slide.title || 'Peça Editorial';
      if (carouselBar) {
        const isMulti = currentSlides.length > 1;
        carouselBar.hidden = !isMulti;
        if (counterEl && isMulti) {
          counterEl.textContent = `${String(currentIndex + 1).padStart(2, '0')} / ${String(currentSlides.length).padStart(2, '0')}`;
        }
      }
    }

    function openLightbox(slides, title, canvaHref, startIdx = 0) {
      currentSlides = slides;
      currentIndex = Math.max(0, Math.min(startIdx, slides.length - 1));
      renderSlide();
      if (linkEl) {
        const href = canvaHref || '';
        linkEl.hidden = !href;
        if (href) linkEl.href = href;
      }
      if (!dialog.open) dialog.showModal();
    }

    prevBtn?.addEventListener('click', () => {
      if (currentSlides.length <= 1) return;
      currentIndex = (currentIndex - 1 + currentSlides.length) % currentSlides.length;
      renderSlide();
    });

    nextBtn?.addEventListener('click', () => {
      if (currentSlides.length <= 1) return;
      currentIndex = (currentIndex + 1) % currentSlides.length;
      renderSlide();
    });

    dialog.addEventListener('keydown', (e) => {
      if (currentSlides.length <= 1) return;
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        currentIndex = (currentIndex + 1) % currentSlides.length;
        renderSlide();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        currentIndex = (currentIndex - 1 + currentSlides.length) % currentSlides.length;
        renderSlide();
      }
    });

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-lightbox-src]');
      if (!trigger) return;
      const baseTitle = trigger.dataset.lightboxTitle || 'Peça Editorial';
      const rawSlides = trigger.dataset.lightboxSlides || '';
      const slides = rawSlides
        ? rawSlides.split('|').map((item, i) => {
            const [src, label] = item.split('::');
            return { src: src.trim(), title: label ? label.trim() : `${baseTitle} (${i + 1})` };
          })
        : [{ src: trigger.dataset.lightboxSrc, title: baseTitle }];
      openLightbox(slides, baseTitle, trigger.dataset.lightboxCanva || '', 0);
    });

    // Fallback obrigatório de light-dismiss para navegadores sem closedby (Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      const isOutside = (ev) => {
        const r = dialog.getBoundingClientRect();
        return ev.clientX < r.left || ev.clientX > r.right || ev.clientY < r.top || ev.clientY > r.bottom;
      };
      let downOutside = false;
      dialog.addEventListener('pointerdown', (ev) => { downOutside = isOutside(ev); });
      dialog.addEventListener('pointerup', (ev) => {
        if (downOutside && isOutside(ev)) dialog.close();
      });
    }

    return { openLightbox };
  }

  function initGuardian(config) {
    if (!config) return;
    const input = document.getElementById('guardian-input');
    const output = document.getElementById('guardian-output');
    const presetBtns = Array.from(document.querySelectorAll('.guardian-preset-btn'));
    if (!input || !output) return;

    function evaluate(text) {
      const val = (text || '').trim();
      if (!val) {
        output.className = 'guardian-output is-green';
        output.innerHTML = '<strong>Pronto para conferência</strong><p style="margin:0;">Digite uma legenda ou selecione um exemplo acima.</p>';
        return;
      }

      const redHits = (config.redTerms || []).filter((t) => new RegExp(t.pattern, 'iu').test(val));
      const yellowHits = (config.yellowTerms || []).filter((t) => new RegExp(t.pattern, 'iu').test(val));

      if (redHits.length > 0) {
        output.className = 'guardian-output is-red';
        output.innerHTML = `
          <strong>🔴 Sinal Vermelho — Bloqueio Preventivo</strong>
          <p style="margin:0;">Detectado: <em>${redHits.map((h) => h.label).join(', ')}</em>. ${config.redGuidance}</p>
          <p style="margin:0;"><strong>Sugestão sensorial segura:</strong> ${config.safeRewrite}</p>
        `;
      } else if (yellowHits.length > 0) {
        output.className = 'guardian-output is-yellow';
        output.innerHTML = `
          <strong>🟡 Sinal Amarelo — Confirmar Laudo / Ficha Técnica</strong>
          <p style="margin:0;">Detectado: <em>${yellowHits.map((h) => h.label).join(', ')}</em>. ${config.yellowGuidance}</p>
        `;
      } else {
        output.className = 'guardian-output is-green';
        output.innerHTML = `
          <strong>🟢 Sinal Verde — Comunicação Sensorial Limpa</strong>
          <p style="margin:0;">Nenhum termo crítico detectado. ${config.greenGuidance}</p>
        `;
      }
    }

    presetBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        presetBtns.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
        const sample = config.samples?.[btn.dataset.guardianSample] || '';
        input.value = sample;
        evaluate(sample);
      });
    });

    input.addEventListener('input', () => {
      presetBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      evaluate(input.value);
    });

    evaluate(input.value);
  }

  function initMotionToggle() {
    const btn = document.getElementById('portal-motion-toggle');
    if (!btn) return;
    let paused = false;
    btn.addEventListener('click', () => {
      paused = !paused;
      document.body.classList.toggle('is-motion-paused', paused);
      btn.textContent = paused ? 'Retomar movimento' : 'Pausar movimento';
    });
  }

  return {
    init(options = {}) {
      initDualMode();
      initPortalTabs();
      initCopyHandlers();
      initTypeTester();
      initLightbox();
      initMotionToggle();
      if (options.guardian) initGuardian(options.guardian);
    },
    showToast,
    copyText,
    flashCopied
  };
})();
