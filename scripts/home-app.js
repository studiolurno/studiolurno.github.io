/* ==========================================================================
   LURNO STUDIO — INTERATIVIDADE PRINCIPAL DA HOME
   Menu • Hero • Projetos (Tabs) • Configurador com Valores & Escopo Fechado •
   Ato 05 (Central de Aprovação 3×3 + Assistente + Palco em Camadas Z) • WhatsApp
   ========================================================================== */

(() => {
  const data = window.LurnoData;
  if (!data) return;

  /* ------------------------------------------------------------------------
     UTILITÁRIOS
     ------------------------------------------------------------------------ */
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

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function initAccessibleTabs(tabSelector, panelSelector) {
    const tabs = Array.from(document.querySelectorAll(tabSelector));
    const panels = Array.from(document.querySelectorAll(panelSelector));
    if (!tabs.length) return;

    function activate(targetTab, shouldFocus = false) {
      const targetId = targetTab.id;
      tabs.forEach((tab) => {
        const isSelected = tab === targetTab;
        tab.setAttribute('aria-selected', String(isSelected));
        tab.tabIndex = isSelected ? 0 : -1;
      });

      panels.forEach((panel) => {
        const isMatch = panel.getAttribute('aria-labelledby') === targetId;
        if (isMatch) panel.hidden = false;
        else panel.hidden = 'until-found';
      });

      targetTab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (shouldFocus) targetTab.focus();
    }

    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => activate(tab, false));
      tab.addEventListener('keydown', (e) => {
        let nextIdx = index;
        if (e.key === 'ArrowRight') nextIdx = (index + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') nextIdx = (index - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nextIdx = 0;
        else if (e.key === 'End') nextIdx = tabs.length - 1;
        else return;
        e.preventDefault();
        activate(tabs[nextIdx], true);
      });
    });

    panels.forEach((panel) => {
      panel.addEventListener('beforematch', () => {
        const ownerId = panel.getAttribute('aria-labelledby');
        const ownerTab = tabs.find((t) => t.id === ownerId);
        if (ownerTab) activate(ownerTab, false);
      });
    });
  }

  /* ------------------------------------------------------------------------
     1. MENU MOBILE ACESSÍVEL
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const willOpen = drawer.hidden;
      drawer.hidden = !willOpen;
      menuBtn.setAttribute('aria-expanded', String(willOpen));
    });

    drawer.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        drawer.hidden = true;
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ------------------------------------------------------------------------
     2. ATO 01 — VITRINE EDITORIAL SANGRADA DO HERO
     ------------------------------------------------------------------------ */
  const heroImg = document.getElementById('hero-stage-img');
  const heroKicker = document.getElementById('hero-stage-kicker');
  const heroTitle = document.getElementById('hero-stage-title');
  const heroBtns = Array.from(document.querySelectorAll('.hero-slide-btn'));

  function setHeroSlide(slideId) {
    const slide = data.heroSlides.find((s) => s.id === slideId);
    if (!slide || !heroImg) return;

    heroBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.heroSlide === slideId));
    });

    heroImg.classList.add('is-switching');
    window.setTimeout(() => {
      heroImg.src = slide.src;
      heroImg.alt = slide.alt;
      if (heroKicker) heroKicker.textContent = slide.kicker;
      if (heroTitle) heroTitle.textContent = slide.title;
      heroImg.classList.remove('is-switching');
    }, 180);
  }

  heroBtns.forEach((btn) => {
    btn.addEventListener('click', () => setHeroSlide(btn.dataset.heroSlide));
  });

  /* ------------------------------------------------------------------------
     3. ATO 03 — TABS DOS ESTUDOS DE CASO & ATO 05 — TABS DA EXPERIÊNCIA PRÁTICA
     ------------------------------------------------------------------------ */
  initAccessibleTabs('.collection-tab[role="tab"]', '.collection-panel[role="tabpanel"]');
  initAccessibleTabs('.practice-tab[role="tab"]', '.practice-panel[role="tabpanel"]');

  /* ------------------------------------------------------------------------
     4. ATO 04 — CONFIGURADOR MODULAR (VALORES TRANSPARENTES + ESCOPO FECHADO)
     ------------------------------------------------------------------------ */
  const modularState = {
    selected: new Set(['origem', 'portal', 'vitrine']),
    originMode: 'zero',
    referenceCase: 'Aura Granola',
    lastEstimateLabel: '',
    lastTimelineLabel: ''
  };

  const presetBtns = Array.from(document.querySelectorAll('.preset-pill'));
  const moduleToggleBtns = Array.from(document.querySelectorAll('.module-toggle-btn'));
  const originSubchoiceWrap = document.getElementById('origin-subchoice');
  const originSubBtns = Array.from(document.querySelectorAll('.subchoice-btn'));
  const blueprintStagesEl = document.getElementById('blueprint-stages');
  const blueprintSummaryEl = document.getElementById('blueprint-summary');
  const blueprintPriceEl = document.getElementById('blueprint-price');
  const blueprintComboNoteEl = document.getElementById('blueprint-combo-note');
  const blueprintRecurringEl = document.getElementById('blueprint-recurring');
  const blueprintScopeEl = document.getElementById('blueprint-closed-scope-list');
  const blueprintHorizonEl = document.getElementById('blueprint-horizon');
  const blueprintRefEl = document.getElementById('blueprint-ref');
  const leadArchitectureInput = document.getElementById('lead-architecture');

  // Sincroniza etiquetas de preço e prazo diretamente da tabela centralizada em brand-preview-data.js
  Object.entries(data.modulesCatalog).forEach(([key, mod]) => {
    const priceTag = document.querySelector(`[data-module-price="${key}"]`);
    const fullPriceTag = document.querySelector(`[data-module-full-price="${key}"]`);
    const timeTag = document.querySelector(`[data-module-time="${key}"]`);
    if (priceTag) priceTag.textContent = mod.priceLabel;
    if (fullPriceTag && mod.fullPriceLabel) fullPriceTag.textContent = mod.fullPriceLabel;
    if (timeTag) timeTag.textContent = mod.timeLabel;
  });

  function getArchitectureSummaryText() {
    const names = [];
    if (modularState.selected.has('origem')) {
      names.push(modularState.originMode === 'rebranding' ? 'Origem (Rebranding Estratégico)' : 'Origem (Identidade Visual do Zero)');
    }
    if (modularState.selected.has('portal')) names.push('Portal Vivo da Marca');
    if (modularState.selected.has('vitrine')) names.push('Site da Marca');
    if (modularState.selected.has('curadoria')) names.push('Curadoria Contínua');
    return names.length ? names.join(' + ') : 'Quero definir a melhor combinação na conversa';
  }

  function inferReferenceCase() {
    const hasOrigem = modularState.selected.has('origem');
    const hasCuradoria = modularState.selected.has('curadoria');
    if (hasOrigem && modularState.originMode === 'rebranding') return 'Brisa Viva Kombucha';
    if (!hasOrigem && hasCuradoria) return 'Brasa Nobre Burger';
    if (hasOrigem) return 'Aura Granola';
    return 'Brasa Nobre Burger';
  }

  function formatWeeksRange(minW, maxW, hasCuradoria) {
    if (minW === 0 && maxW === 0) {
      return hasCuradoria ? 'Ciclo mensal contínuo' : 'Definido na conversa';
    }
    const base = minW === maxW
      ? (minW === 1 ? '1 semana' : `${minW} semanas`)
      : `${minW} a ${maxW} semanas`;
    return hasCuradoria ? `${base} + ciclos mensais` : base;
  }

  function renderBlueprint() {
    const order = ['origem', 'portal', 'vitrine', 'curadoria'];
    const activeOrder = order.filter((key) => modularState.selected.has(key));

    moduleToggleBtns.forEach((btn) => {
      const modKey = btn.dataset.module;
      const isOn = modularState.selected.has(modKey);
      btn.setAttribute('aria-pressed', String(isOn));
      btn.textContent = isOn ? 'Incluído ✓' : 'Adicionar +';
      btn.closest('.module-option')?.classList.toggle('is-selected', isOn);
    });

    if (originSubchoiceWrap) {
      originSubchoiceWrap.hidden = !modularState.selected.has('origem');
    }

    originSubBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.originMode === modularState.originMode));
    });

    let totalMinPrice = 0;
    let totalMaxPrice = 0;
    let fullMinPrice = 0;
    let fullMaxPrice = 0;
    let totalMinWeeks = 0;
    let totalMaxWeeks = 0;
    let monthlyTotal = 0;
    let fullMonthlyTotal = 0;
    const scopeItems = [];

    const stagesHtml = activeOrder.map((key, idx) => {
      const mod = data.modulesCatalog[key];
      const info = key === 'origem' ? mod.subVariants[modularState.originMode] : mod;
      totalMinPrice += mod.minPrice || 0;
      totalMaxPrice += mod.maxPrice || 0;
      fullMinPrice += mod.fullMinPrice || 0;
      fullMaxPrice += mod.fullMaxPrice || 0;
      totalMinWeeks += mod.minWeeks || 0;
      totalMaxWeeks += mod.maxWeeks || 0;
      if (mod.monthlyPrice) monthlyTotal += mod.monthlyPrice;
      if (mod.fullMonthlyPrice) fullMonthlyTotal += mod.fullMonthlyPrice;
      scopeItems.push(info.scopeItem);

      return `
        <div class="blueprint-stage-item">
          <span>Etapa 0${idx + 1} • ${mod.priceLabel} • ${mod.timeLabel}</span>
          <strong>${info.stageTitle}</strong>
          <p>${info.deliverables}</p>
        </div>
      `;
    }).join('');

    if (blueprintStagesEl) {
      blueprintStagesEl.innerHTML = stagesHtml || `
        <div class="blueprint-stage-item">
          <span>Sob medida</span>
          <strong>Conversa Inicial de Escopo</strong>
          <p>Selecione ao menos um módulo ao lado para visualizar os valores, os prazos e as entregas incluídas.</p>
        </div>
      `;
    }

    const hasCombo = modularState.selected.has('origem')
      && modularState.selected.has('portal')
      && modularState.selected.has('vitrine');
    const janDiscountRate = hasCombo ? (data.pricing.comboDiscountRate || 0.1) : 0;
    const janMinPrice = Math.round(fullMinPrice * (1 - janDiscountRate));
    const janMaxPrice = Math.round(fullMaxPrice * (1 - janDiscountRate));

    let priceText = 'Sob consulta';
    if (totalMinPrice > 0) {
      priceText = totalMinPrice === totalMaxPrice
        ? data.formatBRL(totalMinPrice)
        : `${data.formatBRL(totalMinPrice)} a ${data.formatBRL(totalMaxPrice)}`;
    } else if (monthlyTotal > 0) {
      priceText = `${data.formatBRL(monthlyTotal)}/mês`;
    }

    let comboNoteText = '';
    if (fullMinPrice > 0) {
      const janRange = janMinPrice === janMaxPrice
        ? data.formatBRL(janMinPrice)
        : `${data.formatBRL(janMinPrice)} a ${data.formatBRL(janMaxPrice)}`;
      comboNoteText = hasCombo
        ? `Condição até 31/12 • Tabela jan/2027 (já c/ 10% no combo): ${janRange}`
        : `Condição até 31/12 • Tabela jan/2027: ${janRange}`;
    } else if (fullMonthlyTotal > 0) {
      comboNoteText = `Condição até 31/12 • Tabela jan/2027: ${data.formatBRL(fullMonthlyTotal)}/mês`;
    }

    const recurringText = (totalMinPrice > 0 && monthlyTotal > 0)
      ? `+ ${data.formatBRL(monthlyTotal)}/mês (Curadoria Contínua • jan/2027: ${data.formatBRL(fullMonthlyTotal)}/mês)`
      : (totalMinPrice === 0 && monthlyTotal > 0
        ? 'Assinatura mensal sem contrato de fidelidade'
        : 'Condição vigente até 31 de dezembro');

    const timelineText = formatWeeksRange(totalMinWeeks, totalMaxWeeks, monthlyTotal > 0);
    modularState.lastEstimateLabel = (totalMinPrice > 0 && monthlyTotal > 0)
      ? `${priceText} + ${data.formatBRL(monthlyTotal)}/mês (condição dez/2026)`
      : (totalMinPrice > 0 || monthlyTotal > 0 ? `${priceText} (condição dez/2026)` : priceText);
    modularState.lastTimelineLabel = timelineText;

    if (blueprintSummaryEl) blueprintSummaryEl.textContent = getArchitectureSummaryText();
    if (blueprintPriceEl) blueprintPriceEl.textContent = priceText;
    if (blueprintComboNoteEl) {
      blueprintComboNoteEl.textContent = comboNoteText;
      blueprintComboNoteEl.hidden = !comboNoteText;
      blueprintComboNoteEl.classList.toggle('is-active', Boolean(comboNoteText));
    }
    if (blueprintRecurringEl) blueprintRecurringEl.textContent = recurringText;
    if (blueprintHorizonEl) blueprintHorizonEl.textContent = timelineText;
    if (blueprintRefEl) blueprintRefEl.textContent = inferReferenceCase();

    if (blueprintScopeEl) {
      const fixedGuarantees = [
        'Até 2 rodadas de ajustes incluídas em cada entrega',
        'Coleta de materiais pelo WhatsApp, sem formulários cansativos'
      ];
      const allScope = [...scopeItems, ...fixedGuarantees];
      blueprintScopeEl.innerHTML = allScope.map((item) => `<li>${escapeHtml(item)}</li>`).join('');
    }

    if (leadArchitectureInput) {
      leadArchitectureInput.value = getArchitectureSummaryText();
      updateBriefingPreview();
    }
  }

  presetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = data.momentPresets[btn.dataset.preset];
      if (!preset) return;
      presetBtns.forEach((p) => p.setAttribute('aria-pressed', String(p === btn)));
      modularState.selected = new Set(preset.modules);
      modularState.originMode = preset.originMode;
      modularState.referenceCase = preset.referenceCase;
      renderBlueprint();
    });
  });

  moduleToggleBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.module;
      const isAdding = !modularState.selected.has(key);
      if (isAdding) modularState.selected.add(key);
      else modularState.selected.delete(key);
      presetBtns.forEach((p) => p.setAttribute('aria-pressed', 'false'));
      renderBlueprint();
      window.lurnoTrackEvent?.('blueprint_module_toggle', {
        module: key,
        action: isAdding ? 'add' : 'remove'
      });
    });
  });

  originSubBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      modularState.originMode = btn.dataset.originMode;
      renderBlueprint();
    });
  });

  /* ------------------------------------------------------------------------
     5. ATO 05 (ABA 1) — CENTRAL DE APROVAÇÃO 3×3 & ASSISTENTE INTELIGENTE
     ------------------------------------------------------------------------ */
  let activeApprovalBrand = 'aura';
  const activePostIndexByBrand = { aura: 2, brisa: 1, brasa: 1 };
  let activeSlideIndex = 0;
  const postStatuses = {};

  Object.entries(data.approvalBrands).forEach(([brandKey, brand]) => {
    postStatuses[brandKey] = brand.posts.map((p) => p.status);
  });

  const approvalBrandBtns = Array.from(document.querySelectorAll('.approval-brand-btn'));
  const approvalProgressEl = document.getElementById('approval-progress-pill');
  const feedProfileNameEl = document.getElementById('feed-profile-name');
  const feedProfileHandleEl = document.getElementById('feed-profile-handle');
  const feedGridEl = document.getElementById('approval-feed-grid');
  const detailMetaEl = document.getElementById('approval-detail-meta');
  const detailTitleEl = document.getElementById('approval-detail-title');
  const detailSafeEl = document.getElementById('approval-safe-badge');
  const detailImgEl = document.getElementById('approval-detail-img');
  const detailCarouselBarEl = document.getElementById('approval-carousel-bar');
  const detailSlidePrevBtn = document.getElementById('approval-slide-prev');
  const detailSlideNextBtn = document.getElementById('approval-slide-next');
  const detailSlideCounterEl = document.getElementById('approval-slide-counter');
  const detailAssistantLabelEl = document.getElementById('approval-assistant-label');
  const detailCaptionEl = document.getElementById('approval-detail-caption');
  const detailRationaleEl = document.getElementById('approval-detail-rationale');
  const approvePostBtn = document.getElementById('approve-post-btn');
  const adjustPostBtn = document.getElementById('adjust-post-btn');
  const approvalActionStatusEl = document.getElementById('approval-action-status');

  // Testador de frase integrado
  const phraseInput = document.getElementById('assistant-custom-phrase');
  const riskQuoteEl = document.getElementById('assistant-risk-quote');
  const riskReasonEl = document.getElementById('assistant-risk-reason');
  const safeQuoteEl = document.getElementById('assistant-safe-quote');
  const safeNoteEl = document.getElementById('assistant-safe-note');

  function getStatusMeta(status) {
    if (status === 'approved') return { label: 'Aprovado ✓', cls: 'is-approved' };
    if (status === 'adjust') return { label: 'Ajuste', cls: 'is-adjust' };
    return { label: 'Aguardando', cls: '' };
  }

  function renderApprovalHub() {
    const brand = data.approvalBrands[activeApprovalBrand];
    if (!brand || !feedGridEl) return;

    const statuses = postStatuses[activeApprovalBrand];
    const selectedIdx = activePostIndexByBrand[activeApprovalBrand] || 0;
    const approvedCount = statuses.filter((s) => s === 'approved').length;

    approvalBrandBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.approvalBrand === activeApprovalBrand));
    });

    if (approvalProgressEl) {
      approvalProgressEl.textContent = `${approvedCount} de ${brand.posts.length} aprovados • ~2 min de rotina`;
    }
    if (feedProfileNameEl) feedProfileNameEl.textContent = brand.name;
    if (feedProfileHandleEl) feedProfileHandleEl.textContent = `${brand.handle} • ${brand.cycle}`;

    feedGridEl.innerHTML = brand.posts.map((post, idx) => {
      const st = getStatusMeta(statuses[idx]);
      const slideCount = Array.isArray(post.slides) ? post.slides.length : 1;
      return `
        <button type="button" class="feed-tile" data-feed-index="${idx}"
          aria-pressed="${String(idx === selectedIdx)}"
          aria-label="${escapeHtml(post.title)} — ${st.label}">
          <img src="${post.img}" alt="${escapeHtml(post.alt)}" loading="lazy">
          ${slideCount > 1 ? `<span class="feed-tile-carousel">${slideCount} slides</span>` : ''}
          <span class="feed-tile-badge ${st.cls}">${st.label}</span>
        </button>
      `;
    }).join('');

    const post = brand.posts[selectedIdx];
    const currentStatus = statuses[selectedIdx];
    const slides = Array.isArray(post.slides) && post.slides.length ? post.slides : [post.img];
    if (activeSlideIndex >= slides.length) activeSlideIndex = 0;

    if (detailMetaEl) detailMetaEl.textContent = `${post.schedule} • ${getStatusMeta(currentStatus).label}`;
    if (detailTitleEl) detailTitleEl.textContent = post.title;
    if (detailSafeEl) detailSafeEl.textContent = post.safeBadge;
    if (detailImgEl) {
      detailImgEl.src = slides[activeSlideIndex];
      detailImgEl.alt = slides.length > 1 ? `${post.alt} — Slide ${activeSlideIndex + 1} de ${slides.length}` : post.alt;
    }
    if (detailCarouselBarEl) {
      detailCarouselBarEl.hidden = slides.length <= 1;
      if (detailSlideCounterEl && slides.length > 1) {
        detailSlideCounterEl.textContent = `Slide ${activeSlideIndex + 1} / ${slides.length}`;
      }
    }
    if (detailAssistantLabelEl) detailAssistantLabelEl.textContent = `Legenda pronta • ${brand.assistantName}`;
    if (detailCaptionEl) detailCaptionEl.textContent = `"${post.caption}"`;
    if (detailRationaleEl) detailRationaleEl.textContent = post.rationale;

    if (approvePostBtn) {
      approvePostBtn.textContent = currentStatus === 'approved' ? 'Post aprovado ✓' : 'Aprovar post ✓';
    }
  }

  function renderPhraseTester() {
    const brand = data.approvalBrands[activeApprovalBrand];
    if (!brand || !riskQuoteEl || !safeQuoteEl) return;

    const customPhrase = (phraseInput?.value || '').trim();
    if (!customPhrase) {
      riskQuoteEl.innerHTML = brand.riskExample;
      if (riskReasonEl) riskReasonEl.textContent = brand.riskReason;
      safeQuoteEl.textContent = brand.safeExample;
      if (safeNoteEl) safeNoteEl.textContent = brand.safeNote;
      return;
    }

    let highlighted = escapeHtml(customPhrase);
    const matches = [];
    data.riskPatterns.forEach((rule) => {
      const testRe = new RegExp(rule.regex, 'iu');
      if (testRe.test(customPhrase)) {
        matches.push(rule.label);
        const repRe = new RegExp(rule.regex, 'giu');
        highlighted = highlighted.replace(repRe, '<span class="risk-mark">$&</span>');
      }
    });

    if (matches.length > 0) {
      riskQuoteEl.innerHTML = `"${highlighted}"`;
      if (riskReasonEl) {
        riskReasonEl.textContent = `Sinalizado pelo Assistente Inteligente (${matches.join(', ')}): pode gerar bloqueios ou tirar a credibilidade da marca.`;
      }
      safeQuoteEl.textContent = `"${brand.name}: ingredientes selecionados, preparo transparente e foco no sabor e na textura, sem exageros nem promessas arriscadas."`;
      if (safeNoteEl) safeNoteEl.textContent = 'Versão reescrita no tom natural da marca.';
    } else {
      riskQuoteEl.innerHTML = `"${highlighted}"`;
      if (riskReasonEl) riskReasonEl.textContent = 'Nenhum termo arriscado ou clichê óbvio foi detectado nesta frase.';
      safeQuoteEl.textContent = `"${customPhrase}". Mensagem limpa, pronta para publicar no perfil da ${brand.name}.`;
      if (safeNoteEl) safeNoteEl.textContent = 'No Portal Vivo, o Assistente Inteligente confere também os alergênicos e os dados da sua ficha.';
    }
  }

  approvalBrandBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeApprovalBrand = btn.dataset.approvalBrand;
      activeSlideIndex = 0;
      if (approvalActionStatusEl) approvalActionStatusEl.textContent = '';
      renderApprovalHub();
      renderPhraseTester();
    });
  });

  feedGridEl?.addEventListener('click', (e) => {
    const tile = e.target.closest('[data-feed-index]');
    if (!tile) return;
    activePostIndexByBrand[activeApprovalBrand] = Number(tile.dataset.feedIndex);
    activeSlideIndex = 0;
    if (approvalActionStatusEl) approvalActionStatusEl.textContent = '';
    renderApprovalHub();
  });

  detailSlidePrevBtn?.addEventListener('click', () => {
    const brand = data.approvalBrands[activeApprovalBrand];
    const post = brand?.posts[activePostIndexByBrand[activeApprovalBrand] || 0];
    const slides = Array.isArray(post?.slides) && post.slides.length ? post.slides : [];
    if (slides.length <= 1) return;
    activeSlideIndex = (activeSlideIndex - 1 + slides.length) % slides.length;
    renderApprovalHub();
  });

  detailSlideNextBtn?.addEventListener('click', () => {
    const brand = data.approvalBrands[activeApprovalBrand];
    const post = brand?.posts[activePostIndexByBrand[activeApprovalBrand] || 0];
    const slides = Array.isArray(post?.slides) && post.slides.length ? post.slides : [];
    if (slides.length <= 1) return;
    activeSlideIndex = (activeSlideIndex + 1) % slides.length;
    renderApprovalHub();
  });

  approvePostBtn?.addEventListener('click', () => {
    const idx = activePostIndexByBrand[activeApprovalBrand] || 0;
    postStatuses[activeApprovalBrand][idx] = 'approved';
    renderApprovalHub();
    if (approvalActionStatusEl) {
      approvalActionStatusEl.textContent = 'Post aprovado e liberado para publicação no ciclo do mês.';
    }
  });

  adjustPostBtn?.addEventListener('click', () => {
    const idx = activePostIndexByBrand[activeApprovalBrand] || 0;
    postStatuses[activeApprovalBrand][idx] = 'adjust';
    renderApprovalHub();
    if (approvalActionStatusEl) {
      approvalActionStatusEl.textContent = 'Marcado para ajuste fino. Você pode mandar um áudio rápido no WhatsApp explicando o que quer mudar.';
    }
  });

  phraseInput?.addEventListener('input', renderPhraseTester);

  /* ------------------------------------------------------------------------
     6. ATO 04 (ABA 2) — PALCO DE SABORES EM CAMADAS Z (BRISA VIVA)
     ------------------------------------------------------------------------ */
  const zOrder = data.zStageOrder || ['hibisco', 'maracuja', 'gengibre', 'chaverde'];
  let activeStageScene = zOrder[0];
  let swapTimer = null;

  const zstageShell = document.getElementById('zstage-shell');
  const zstageViewport = document.getElementById('zstage-viewport');
  const zstagePill = document.getElementById('zstage-pill');
  const zstageGiant = document.getElementById('zstage-giant-type');
  const zstageProduct = document.getElementById('zstage-product-cutout');
  const zstageHeadline = document.getElementById('zstage-headline');
  const zstageCopy = document.getElementById('zstage-copy');
  const zstageLink = document.getElementById('zstage-link');
  const zstageSpecLighting = document.getElementById('zstage-spec-lighting');
  const zstageSpecAtmo = document.getElementById('zstage-spec-atmo');
  const zstageSpecNotes = document.getElementById('zstage-spec-notes');
  const zstageSpecType = document.getElementById('zstage-spec-type');
  const zstageBtns = Array.from(document.querySelectorAll('.zstage-scene-btn'));
  const zstagePrevBtn = document.getElementById('zstage-prev-btn');
  const zstageNextBtn = document.getElementById('zstage-next-btn');

  function applyZStageContent(scene) {
    zstageShell.style.setProperty('--zstage-bg', scene.bg);
    zstageShell.style.setProperty('--zstage-glow', scene.glow);
    zstageShell.style.setProperty('--zstage-type-color', scene.typeColor);

    if (zstagePill) zstagePill.textContent = `${scene.index} • ${scene.title}`;
    if (zstageGiant) zstageGiant.textContent = scene.giantWord;
    if (zstageProduct) {
      zstageProduct.src = scene.productImg;
      zstageProduct.alt = scene.productAlt;
    }
    if (zstageHeadline) zstageHeadline.textContent = scene.headline;
    if (zstageCopy) zstageCopy.textContent = scene.copy;
    if (zstageLink) zstageLink.href = scene.portalUrl;
    if (zstageSpecLighting) zstageSpecLighting.textContent = scene.specs.lighting;
    if (zstageSpecAtmo) zstageSpecAtmo.textContent = scene.specs.atmosphere;
    if (zstageSpecNotes) zstageSpecNotes.textContent = scene.specs.notes;
    if (zstageSpecType) zstageSpecType.textContent = scene.specs.typeface;
  }

  function renderZStage(animateSwap = false) {
    const scene = data.zStageScenes[activeStageScene];
    if (!scene || !zstageShell) return;

    zstageBtns.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(btn.dataset.zstageScene === activeStageScene));
    });

    if (!animateSwap || !zstageViewport) {
      applyZStageContent(scene);
      return;
    }

    clearTimeout(swapTimer);
    zstageViewport.classList.add('is-swapping');
    swapTimer = window.setTimeout(() => {
      applyZStageContent(scene);
      zstageViewport.classList.remove('is-swapping');
    }, 150);
  }

  zstageBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (btn.dataset.zstageScene === activeStageScene) return;
      activeStageScene = btn.dataset.zstageScene;
      renderZStage(true);
    });
  });

  function stepZStage(delta) {
    const idx = zOrder.indexOf(activeStageScene);
    const nextIdx = (idx + delta + zOrder.length) % zOrder.length;
    activeStageScene = zOrder[nextIdx];
    renderZStage(true);
  }

  zstagePrevBtn?.addEventListener('click', () => stepZStage(-1));
  zstageNextBtn?.addEventListener('click', () => stepZStage(1));

  // Inclinação 3D e paralaxe em camadas Z (respeita prefers-reduced-motion e pausa)
  const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  if (zstageViewport) {
    zstageViewport.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || !prefersMotion.matches || document.body.classList.contains('is-motion-paused')) return;
      const rect = zstageViewport.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      zstageViewport.style.setProperty('--px', `${(nx * 22).toFixed(1)}px`);
      zstageViewport.style.setProperty('--py', `${(ny * 14).toFixed(1)}px`);
      zstageViewport.style.setProperty('--rx', `${(-ny * 6.5).toFixed(2)}deg`);
      zstageViewport.style.setProperty('--ry', `${(nx * 9.5).toFixed(2)}deg`);
    }, { passive: true });

    zstageViewport.addEventListener('pointerleave', () => {
      zstageViewport.style.setProperty('--px', '0px');
      zstageViewport.style.setProperty('--py', '0px');
      zstageViewport.style.setProperty('--rx', '0deg');
      zstageViewport.style.setProperty('--ry', '0deg');
    });
  }

  /* ------------------------------------------------------------------------
     7. ATO 06 — BRIEFING PERSONALIZADO PARA WHATSAPP
     ------------------------------------------------------------------------ */
  const leadBrand = document.getElementById('lead-brand');
  const leadSegment = document.getElementById('lead-territory');
  const leadPreview = document.getElementById('lead-message-preview');
  const leadActionBtn = document.getElementById('lead-action-btn');
  const leadStatus = document.getElementById('lead-status');

  function buildBriefingMessage() {
    const brand = (leadBrand?.value || '').trim();
    const segment = leadSegment?.value || 'Marca Autoral';
    const arch = (leadArchitectureInput?.value || getArchitectureSummaryText()).trim();
    const est = modularState.lastEstimateLabel ? ` (referência: ${modularState.lastEstimateLabel} • prazo: ${modularState.lastTimelineLabel})` : '';

    if (brand) {
      return `Olá! Sou da ${brand} (${segment}). Gostaria de conversar com o Lurno Studio sobre: ${arch}${est}.`;
    }
    return `Olá! Tenho uma marca em ${segment} e gostaria de conversar com o Lurno Studio sobre: ${arch}${est}.`;
  }

  function updateBriefingPreview() {
    if (leadPreview) {
      leadPreview.textContent = buildBriefingMessage();
    }
  }

  [leadBrand, leadSegment, leadArchitectureInput].forEach((el) => {
    el?.addEventListener('input', updateBriefingPreview);
    el?.addEventListener('change', updateBriefingPreview);
  });

  leadActionBtn?.addEventListener('click', async () => {
    const msg = buildBriefingMessage();
    await copyText(msg);
    if (!leadActionBtn.dataset.origLabel) {
      leadActionBtn.dataset.origLabel = leadActionBtn.textContent;
    }
    leadActionBtn.textContent = 'Copiado ✓';
    setTimeout(() => {
      leadActionBtn.textContent = leadActionBtn.dataset.origLabel;
    }, 1800);
    if (leadStatus) {
      leadStatus.textContent = 'Resumo copiado! Abrindo conversa direta no WhatsApp...';
    }
    const waNumber = (leadActionBtn.dataset.whatsappNumber || '').replace(/\D/g, '');
    const waUrl = waNumber
      ? `https://wa.me/${waNumber}?text=${encodeURIComponent(msg)}`
      : `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.lurnoTrackEvent?.('whatsapp_briefing_click', {
      segment: leadSegment?.value || 'Marca Autoral',
      has_brand_name: Boolean((leadBrand?.value || '').trim())
    });
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  });

  // Inicialização limpa
  renderBlueprint();
  renderApprovalHub();
  renderPhraseTester();
  renderZStage();
  updateBriefingPreview();
})();
