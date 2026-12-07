/* ==========================================================================
   BRISA VIVA KOMBUCHA — INTERATIVIDADE BOTÂNICA & REBRANDING (V2 / T1)
   Palco 4 Sabores com Peek + Tilt • Matriz Zigue-Zague • Raio-X Real •
   Player 9:16 Stories • Central de Aprovação 4:5 (15 lâminas) • BrisaBot
   ========================================================================== */

(() => {
  /* 1. PALCO DOS 4 SABORES (ATIVOS V2 COM TAMPA COROA + RÓTULO GLACIAL) */
  const flavors = [
    {
      id: 'hibisco',
      label: 'Sabor 1 / 4',
      line1: 'Hibisco &',
      line2: 'Frutas Vermelhas',
      watermark: 'HIBISCO',
      desc: 'Infusão rubi vibrante de flor de hibisco desidratada com polpa fresca de framboesa, amora e morango sobre chá verde vivo. Acidez floral limpa e micro-bolhas finas.',
      note: 'SABOR 1 / 4 • RUBI FLORAL — 350 ml vidro • Manter entre 1 °C e 8 °C • Não contém glúten • Inclinar devagar sem agitar.',
      img: '../assets/cutouts/brisa_v2_hibisco.png',
      alt: 'Garrafa gelada Brisa Viva Kombucha Hibisco e Frutas Vermelhas 350 ml',
      primary: '#E11D48',
      ui: '#BE123C',
      soft: '#FDA4AF',
      tint: '#FFF1F2',
      ink: '#4C0519',
      acidez: 82,
      frescor: 88,
      botanica: 92
    },
    {
      id: 'maracuja',
      label: 'Sabor 2 / 4',
      line1: 'Maracujá &',
      line2: 'Cúrcuma',
      watermark: 'MARACUJÁ',
      desc: 'Polpa fresca de maracujá azedo equilibrada por raiz de cúrcuma ralada em segunda fermentação lenta. Brilho âmbar solar, acidez firme e final seco.',
      note: 'SABOR 2 / 4 • ÂMBAR SOLAR — 350 ml vidro • Manter entre 1 °C e 8 °C • Não contém glúten • Inclinar devagar sem agitar.',
      img: '../assets/cutouts/brisa_v2_maracuja.png',
      alt: 'Garrafa gelada Brisa Viva Kombucha Maracujá e Cúrcuma 350 ml',
      primary: '#F59E0B',
      ui: '#B45309',
      soft: '#FDE68A',
      tint: '#FFFBEB',
      ink: '#3F2E00',
      acidez: 88,
      frescor: 78,
      botanica: 85
    },
    {
      id: 'gengibre',
      label: 'Sabor 3 / 4',
      line1: 'Gengibre &',
      line2: 'Limão Siciliano',
      watermark: 'GENGIBRE',
      desc: 'Suco fresco e raspas de limão siciliano com a picância limpa da raiz de gengibre ralada na hora, sem extratos artificiais.',
      note: 'SABOR 3 / 4 • CÍTRICO VIBRANTE — 350 ml vidro • Manter entre 1 °C e 8 °C • Não contém glúten • Consumo imediato após aberta.',
      img: '../assets/cutouts/brisa_v2_gengibre.png',
      alt: 'Garrafa gelada Brisa Viva Kombucha Gengibre e Limão Siciliano 350 ml',
      primary: '#65A30D',
      ui: '#4D7C0F',
      soft: '#D9F99D',
      tint: '#F7FEE7',
      ink: '#1A2E05',
      acidez: 90,
      frescor: 96,
      botanica: 86
    },
    {
      id: 'chaverde',
      label: 'Sabor 4 / 4',
      line1: 'Chá Verde &',
      line2: 'Hortelã',
      watermark: 'HORTELÃ',
      desc: 'Pureza botânica seca e cristalina: folhas inteiras de Camellia sinensis maceradas com hortelã fresca e perlage fina natural.',
      note: 'SABOR 4 / 4 • HERBAL CRISTALINO — 350 ml vidro • Manter entre 1 °C e 8 °C • Não contém glúten • Contém cafeína natural do chá.',
      img: '../assets/cutouts/brisa_v2_chaverde.png',
      alt: 'Garrafa gelada Brisa Viva Kombucha Chá Verde e Hortelã 350 ml',
      primary: '#059669',
      ui: '#047857',
      soft: '#A7F3D0',
      tint: '#ECFDF5',
      ink: '#022C22',
      acidez: 64,
      frescor: 98,
      botanica: 94
    }
  ];

  let activeIdx = 0;
  const root = document.documentElement;
  const titleEl = document.getElementById('brisa-hero-title');
  const descEl = document.getElementById('brisa-hero-desc');
  const noteEl = document.getElementById('brisa-flavor-note');
  const watermarkEl = document.getElementById('brisa-watermark');
  const stageCol = document.getElementById('brisa-stage-col');
  const bottleImg = document.getElementById('brisa-active-bottle');
  const mAcidez = document.getElementById('meter-acidez');
  const mFrescor = document.getElementById('meter-frescor');
  const mBotanica = document.getElementById('meter-botanica');
  const vAcidez = document.getElementById('val-acidez');
  const vFrescor = document.getElementById('val-frescor');
  const vBotanica = document.getElementById('val-botanica');
  const flavorBtns = Array.from(document.querySelectorAll('.brisa-flavor-btn'));

  function setFlavor(idx, animate = true) {
    const target = (idx + flavors.length) % flavors.length;
    activeIdx = target;
    const f = flavors[target];

    root.style.setProperty('--flavor-primary', f.primary);
    root.style.setProperty('--flavor-ui', f.ui);
    root.style.setProperty('--flavor-soft', f.soft);
    root.style.setProperty('--flavor-tint', f.tint);
    root.style.setProperty('--flavor-ink', f.ink);

    flavorBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === target)));
    if (mAcidez) mAcidez.style.inlineSize = `${f.acidez}%`;
    if (mFrescor) mFrescor.style.inlineSize = `${f.frescor}%`;
    if (mBotanica) mBotanica.style.inlineSize = `${f.botanica}%`;
    if (vAcidez) vAcidez.textContent = `${f.acidez}%`;
    if (vFrescor) vFrescor.textContent = `${f.frescor}%`;
    if (vBotanica) vBotanica.textContent = `${f.botanica}%`;

    const applyVisuals = () => {
      if (titleEl) titleEl.innerHTML = `${f.line1}<em>${f.line2}</em>`;
      if (descEl) descEl.textContent = f.desc;
      if (noteEl) noteEl.textContent = f.note;
      if (watermarkEl) watermarkEl.textContent = f.watermark;
      if (bottleImg) {
        bottleImg.src = f.img;
        bottleImg.alt = f.alt;
      }
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!animate || reduceMotion || !bottleImg) {
      applyVisuals();
      return;
    }

    bottleImg.classList.add('is-switching');
    window.setTimeout(() => {
      applyVisuals();
      bottleImg.classList.remove('is-switching');
    }, 160);
  }

  flavorBtns.forEach((btn, i) => btn.addEventListener('click', () => setFlavor(i, true)));
  document.getElementById('brisa-prev-btn')?.addEventListener('click', () => setFlavor(activeIdx - 1, true));
  document.getElementById('brisa-next-btn')?.addEventListener('click', () => setFlavor(activeIdx + 1, true));
  setFlavor(0, false);

  /* Tilt 3D leve + spotlight no palco da garrafa */
  const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (stageCol) {
    stageCol.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || !prefersMotion.matches || !finePointer.matches || document.body.classList.contains('is-motion-paused')) return;
      const r = stageCol.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      stageCol.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      stageCol.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      stageCol.style.setProperty('--rx', `${((0.5 - py) * 6).toFixed(2)}deg`);
      stageCol.style.setProperty('--ry', `${((px - 0.5) * 8).toFixed(2)}deg`);
    }, { passive: true });

    stageCol.addEventListener('pointerleave', () => {
      stageCol.style.setProperty('--mx', '50%');
      stageCol.style.setProperty('--my', '48%');
      stageCol.style.setProperty('--rx', '0deg');
      stageCol.style.setProperty('--ry', '0deg');
    });
  }

  /* 2. MATRIZ ZIGUE-ZAGUE BOTÂNICA (TROCA FOTO EDITORIAL & RITUAL DE SERVIÇO) */
  const rituals = [
    {
      flavorIdx: 0,
      photo: './assets/photos/hibisco_editorial_v2.jpg',
      alt: 'Garrafa oficial Brisa Viva Hibisco 350 ml gelada ao lado da taça com gelo e framboesas frescas',
      chip: '2 °C a 6 °C • Garrafa e degustação com gelo',
      title: 'Hibisco & Frutas Vermelhas — Brilho Rubi',
      desc: 'Infusão floral sem corantes nem aromas prontos. Basta inclinar a garrafa gelada devagar para preservar o perfume da flor de hibisco, da framboesa, da amora e do morango.',
      temp: '2 °C a 6 °C',
      glass: 'Inclinar devagar, não agitar',
      pair: 'Doces leves & frutas'
    },
    {
      flavorIdx: 1,
      photo: './assets/photos/submersa_maracuja_v2.jpg',
      alt: 'Garrafa oficial Brisa Viva Maracujá e Cúrcuma submersa entre bolhas e maracujá fresco',
      chip: '1 °C a 8 °C • Refrescância solar submersa',
      title: 'Maracujá & Cúrcuma — Acidez Tropical Limpa',
      desc: 'Polpa de maracujá azedo com raiz fresca de cúrcuma ralada formando uma bebida dourada, de final seco e sem promessas medicinais.',
      temp: '2 °C a 6 °C',
      glass: 'Bem gelada, abrir suave',
      pair: 'Saladas & bowls quentes'
    },
    {
      flavorIdx: 2,
      photo: './assets/photos/sol_duro_gengibre_v2.jpg',
      alt: 'Garrafa oficial Brisa Viva Gengibre e Limão Siciliano sob sol duro e sombra prismática',
      chip: 'Carta sem álcool • Direto da geladeira ou balde',
      title: 'Gengibre & Limão Siciliano — Vibração Cítrica',
      desc: 'Suco fresco e raspas de limão siciliano unidos ao corte natural da raiz de gengibre, entregando ardência limpa sem extrato sintético.',
      temp: '2 °C a 5 °C',
      glass: 'Direto da garrafa ou balde',
      pair: 'Almoço leve & bar sem álcool'
    },
    {
      flavorIdx: 3,
      photo: './assets/photos/pouring_chaverde_v2.jpg',
      alt: 'Mão inclinando garrafa Brisa Viva Chá Verde e Hortelã servindo sobre gelo',
      chip: 'Servir sem agitar • Inclinação suave',
      title: 'Chá Verde & Hortelã — Folha Fresca Gelada',
      desc: 'Camellia sinensis selecionada macerada com hortelã fresca em micro-bolha delicada para acompanhar o café da manhã tardio ou a mesa da tarde.',
      temp: '2 °C a 6 °C',
      glass: 'Inclinar devagar, não agitar',
      pair: 'Cafés especiais & pratos frios'
    }
  ];

  const ritualRows = Array.from(document.querySelectorAll('.zigzag-row'));
  const rPhoto = document.getElementById('ritual-photo');
  const rChip = document.getElementById('ritual-chip');
  const rTitle = document.getElementById('ritual-title');
  const rDesc = document.getElementById('ritual-desc');
  const rTemp = document.getElementById('ritual-spec-temp');
  const rGlass = document.getElementById('ritual-spec-glass');
  const rPair = document.getElementById('ritual-spec-pair');
  const rSyncBtn = document.getElementById('ritual-sync-btn');
  const rZoomBtn = document.getElementById('ritual-zoom-btn');
  let activeRitualIdx = 0;

  function selectRitual(idx) {
    const r = rituals[idx];
    if (!r) return;
    activeRitualIdx = idx;
    ritualRows.forEach((btn, i) => btn.setAttribute('aria-pressed', String(i === idx)));
    if (rPhoto) {
      rPhoto.src = r.photo;
      rPhoto.alt = r.alt;
    }
    if (rChip) rChip.textContent = r.chip;
    if (rTitle) rTitle.textContent = r.title;
    if (rDesc) rDesc.textContent = r.desc;
    if (rTemp) rTemp.textContent = r.temp;
    if (rGlass) rGlass.textContent = r.glass;
    if (rPair) rPair.textContent = r.pair;
  }

  ritualRows.forEach((btn) => {
    btn.addEventListener('click', () => selectRitual(Number(btn.dataset.ritual)));
  });

  rSyncBtn?.addEventListener('click', () => {
    const target = rituals[activeRitualIdx]?.flavorIdx ?? 0;
    setFlavor(target, true);
    document.querySelector('.brisa-hero')?.scrollIntoView({ behavior: prefersMotion.matches ? 'smooth' : 'auto' });
  });

  rZoomBtn?.addEventListener('click', () => {
    const r = rituals[activeRitualIdx];
    if (!r) return;
    const tempTrigger = document.createElement('button');
    tempTrigger.dataset.lightboxSrc = r.photo;
    tempTrigger.dataset.lightboxTitle = r.title;
    tempTrigger.style.display = 'none';
    document.body.appendChild(tempTrigger);
    tempTrigger.click();
    tempTrigger.remove();
  });

  /* 3. RAIO-X DA FERMENTAÇÃO VIVA (TROCA REAL DE FOTOGRAFIA — SEM PINOS) */
  const raioxStages = [
    {
      img: './assets/photos/macro_citrico_v2.jpg',
      alt: 'Macro contra luz de fatias de limão siciliano, gengibre e hortelã com gotículas',
      crop: 'is-crop-scoby',
      tag: 'Etapa 1 • Infusão real sem extrato pronto',
      kicker: '1 • Base Botânica Limpa',
      title: 'Chá Verde Inteiro, Polpas Reais & Zero Corantes',
      body: 'Tudo começa pela infusão das folhas de Camellia sinensis com a cultura simbiótica (SCOBY). As frutas vermelhas, a polpa de maracujá, o gengibre, a cúrcuma e a hortelã entram frescos na mistura, dando cor e sabor naturais sem aromatizantes artificiais.'
    },
    {
      img: './assets/photos/refraction_hibisco_v2.jpg',
      alt: 'Copo transparente com kombucha Brisa Viva rubi iluminado por trás revelando perlage fina',
      crop: 'is-crop-glass',
      tag: 'Etapa 2 • Micro-bolhas naturais em vidro fechado',
      kicker: '2 • Segunda Fermentação Viva',
      title: 'Perlage Fina Formada Naturalmente na Garrafa',
      body: 'Na segunda fermentação controlada em câmara fria, as leveduras geram um gás carbônico delicado, sem injeção pesada de refrigerante nem filtragem agressiva.'
    },
    {
      img: './assets/photos/raiox_detalhe_rotulo_v2.jpg',
      alt: 'Detalhe próximo da tampa coroa verde-pinho, gotículas frias no vidro e papel mineral Brisa Viva',
      crop: 'is-crop-label',
      tag: 'Etapa 3 • Tampa coroa, condensação e rótulo mineral',
      kicker: '3 • Arquitetura de Prateleira',
      title: 'Vidro Condensado, Tampa Coroa & Tarja Cromática',
      body: 'Cada garrafa de 350 ml combina um rótulo branco, uma gravura fina do ingrediente principal e a barra colorida na base para separar os quatro sabores na geladeira.'
    },
    {
      img: './assets/photos/pouring_chaverde_v2.jpg',
      alt: 'Mão inclinando garrafa Brisa Viva Chá Verde e Hortelã servindo lentamente no copo com gelo',
      crop: 'is-crop-pour',
      tag: 'Etapa 4 • Cadeia fria contínua 1 °C a 8 °C',
      kicker: '4 • Do Depósito Refrigerado à Taça',
      title: 'Inclinar Devagar, Nunca Agitar & Servir a 2–6 °C',
      body: 'Como a bebida não é pasteurizada, a cadeia fria contínua entre 1 °C e 8 °C preserva a acidez fresca em equilíbrio. Antes de abrir, basta inclinar levemente a garrafa.'
    }
  ];

  const bvRaioxBtns = Array.from(document.querySelectorAll('[data-bv-raiox]'));
  const bvRaioxImg = document.getElementById('brisa-raiox-img');
  const bvRaioxTag = document.getElementById('brisa-raiox-tag');
  const mKicker = document.getElementById('mineral-kicker');
  const mTitle = document.getElementById('mineral-title');
  const mBody = document.getElementById('mineral-body');

  function selectRaiox(idx) {
    const s = raioxStages[idx];
    if (!s) return;
    bvRaioxBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === idx)));
    if (bvRaioxImg) {
      bvRaioxImg.src = s.img;
      bvRaioxImg.alt = s.alt;
      bvRaioxImg.className = `brisa-raiox-img ${s.crop}`;
    }
    if (bvRaioxTag) bvRaioxTag.textContent = s.tag;
    if (mKicker) mKicker.textContent = s.kicker;
    if (mTitle) mTitle.textContent = s.title;
    if (mBody) mBody.textContent = s.body;
  }

  bvRaioxBtns.forEach((b) => b.addEventListener('click', () => selectRaiox(Number(b.dataset.bvRaiox))));

  /* 4. PLAYER INTERATIVO 9:16 DOS 4 STORIES V3 */
  const stories = [
    { src: './canva-previews/v3/story_01.png', label: 'Sequência 9:16 • 1 / 4', cap: 'Enquete 16h • Qual abre sua geladeira?', alt: 'Story 1 Brisa Viva Enquete Zigue-Zague' },
    { src: './canva-previews/v3/story_02.png', label: 'Sequência 9:16 • 2 / 4', cap: 'Hibisco Rubi • Servir de 1 a 8 °C', alt: 'Story 2 Refração Hibisco Brisa Viva' },
    { src: './canva-previews/v3/story_03.png', label: 'Sequência 9:16 • 3 / 4', cap: 'Ritual de Serviço • Não Agitar', alt: 'Story 3 Chá Verde vertendo sem agitar' },
    { src: './canva-previews/v3/story_04.png', label: 'Sequência 9:16 • 4 / 4', cap: 'Cardápio Status • Caixa 4 Sabores', alt: 'Story 4 Cardápio lote gelado da semana' }
  ];

  let activeStoryIdx = 0;
  const storySegs = Array.from(document.querySelectorAll('[data-story-idx]'));
  const storyImg = document.getElementById('story-stage-img');
  const storyLbl = document.getElementById('story-player-label');
  const storyCap = document.getElementById('story-caption-short');

  function setStory(idx) {
    const t = (idx + stories.length) % stories.length;
    activeStoryIdx = t;
    const st = stories[t];
    storySegs.forEach((s) => s.setAttribute('aria-pressed', String(Number(s.dataset.storyIdx) === t)));
    if (storyImg) {
      storyImg.src = st.src;
      storyImg.alt = st.alt;
    }
    if (storyLbl) storyLbl.textContent = st.label;
    if (storyCap) storyCap.textContent = st.cap;
  }

  let storyTimer = null;
  const storyStage = storyImg?.closest('.story-stage');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resetStoryTimer() {
    if (storyTimer) clearInterval(storyTimer);
    if (!prefersReducedMotion && storyImg) {
      storyTimer = setInterval(() => setStory(activeStoryIdx + 1), 4500);
    }
  }

  storySegs.forEach((s) => s.addEventListener('click', (e) => { e.stopPropagation(); setStory(Number(s.dataset.storyIdx)); resetStoryTimer(); }));
  document.getElementById('story-prev-btn')?.addEventListener('click', () => { setStory(activeStoryIdx - 1); resetStoryTimer(); });
  document.getElementById('story-next-btn')?.addEventListener('click', () => { setStory(activeStoryIdx + 1); resetStoryTimer(); });
  storyStage?.addEventListener('click', (e) => {
    if (e.target.closest('button')) return;
    const rect = storyStage.getBoundingClientRect();
    setStory(e.clientX - rect.left < rect.width * 0.35 ? activeStoryIdx - 1 : activeStoryIdx + 1);
    resetStoryTimer();
  });
  storyStage?.addEventListener('mouseenter', () => { if (storyTimer) clearInterval(storyTimer); });
  storyStage?.addEventListener('mouseleave', resetStoryTimer);
  resetStoryTimer();

  /* 5. PROVADOR TIPOGRÁFICO: ALTERNAR GLOOCK / INSTRUMENT SERIF ITÁLICO */
  const fontToggleBtn = document.getElementById('bv-font-mode-btn');
  const testerInput = document.getElementById('type-tester-input');
  let italicPreview = false;

  fontToggleBtn?.addEventListener('click', () => {
    italicPreview = !italicPreview;
    fontToggleBtn.setAttribute('aria-pressed', String(italicPreview));
    fontToggleBtn.textContent = italicPreview ? 'Voltar para Gloock Display' : 'Ver em Instrument Serif Itálico';
    if (testerInput) {
      testerInput.style.fontFamily = italicPreview ? 'var(--brand-serif-italic)' : 'var(--brand-display)';
      testerInput.style.fontStyle = italicPreview ? 'italic' : 'normal';
    }
  });

  /* 6. CENTRAL DE APROVAÇÃO 3×3 (FORMATO 4:5 + CARROSSÉIS 4 LÂMINAS) NO PORTAL */
  const approvalPosts = [
    {
      title: 'Post 1 • Hibisco Botânica (Refração)',
      schedule: 'Seg • 12h00',
      safeBadge: 'Cor Natural • Conferido',
      status: 'approved',
      slides: ['./canva-previews/v3/feed_01.png'],
      caption: 'Cor rubi da flor de hibisco infusionada no chá verde vivo, sem corantes, sem aromatizantes e sem atalhos na fermentação. Sirva bem gelada sobre gelo entre 1 °C e 8 °C. Não contém glúten.',
      rationale: 'Abre o mês mostrando a bebida no copo canelado com leitura rápida do sabor.'
    },
    {
      title: 'Post 2 • Chá Verde & Hortelã (Servindo)',
      schedule: 'Qua • 15h30',
      safeBadge: 'Cadeia Fria • Conferido',
      status: 'pending',
      slides: ['./canva-previews/v3/feed_02.png'],
      caption: 'Folhas inteiras de Camellia sinensis maceradas com hortelã fresca até ganhar uma perlage fina na segunda fermentação. Leve, seca e aromática entre 2 °C e 6 °C. Incline devagar sem agitar.',
      rationale: 'Apresenta a garrafa de 350 ml com tampa coroa em ação de serviço.'
    },
    {
      title: 'Post 3 • Carrossel Cadeia Fria (4 lâminas)',
      schedule: 'Sex • 11h30',
      safeBadge: 'Carrossel • Slide 2 Autônomo',
      status: 'pending',
      slides: [
        './canva-previews/v3/feed_03.png',
        './canva-previews/v3/feed_03_s2.png',
        './canva-previews/v3/feed_03_s3.png',
        './canva-previews/v3/feed_03_s4.png'
      ],
      caption: 'A kombucha viva continua fermentando se ficar na prateleira quente. Manter entre 1 °C e 8 °C segura a acidez limpa e preserva as micro-bolhas finas até servir sobre gelo. Arraste e salve este guia.',
      rationale: 'Segunda capa independente e fechamento mostrando o serviço no copo com gelo.'
    },
    {
      title: 'Post 4 • Raiz de Gengibre & Limão Contra Luz',
      schedule: 'Dom • 11h00',
      safeBadge: 'Sem Extratos • Seguro',
      status: 'approved',
      slides: ['./canva-previews/v3/feed_04.png'],
      caption: 'A picância limpa no final do gole vem da raiz fresca de gengibre cortada no lote, e não de aromas prontos. Misturada ao limão siciliano espremido na hora, entrega o gole mais vibrante da linha.',
      rationale: 'Respiro sensorial sem garrafa na cena para variar o ritmo visual da grade 3×3.'
    },
    {
      title: 'Post 5 • Quatro Sabores em Zigue-Zague',
      schedule: 'Ter • 16h00',
      safeBadge: 'Voz Botânica Alinhada',
      status: 'approved',
      slides: ['./canva-previews/v3/feed_05.png'],
      caption: 'Quatro receitas feitas a partir do mesmo chá verde vivo: Rubi (Hibisco), Solar (Maracujá & Cúrcuma), Cítrico (Gengibre & Limão) e Herbal (Chá Verde & Hortelã). Qual abre a sua geladeira hoje?',
      rationale: 'Pausa escura em Pinho Profundo no centro exato da grade do Instagram.'
    },
    {
      title: 'Post 6 • Maracujá & Cúrcuma Submersa',
      schedule: 'Qui • 17h00',
      safeBadge: 'Sem Alegação Clínica',
      status: 'pending',
      slides: ['./canva-previews/v3/feed_06.png'],
      caption: 'Polpa azeda de maracujá equilibrada pelo aroma dourado da cúrcuma fresca ralada. Uma combinação refrescante para tomar gelada no meio da tarde, sem promessas milagrosas, só fruta e fermentação no tempo certo.',
      rationale: 'Explora a textura líquida e as bolhas em primeiro plano sem termos bloqueados.'
    },
    {
      title: 'Post 7 • Carrossel B2B Empórios (4 lâminas)',
      schedule: 'Seg • 14h00',
      safeBadge: 'B2B • Slide 2 Autônomo',
      status: 'approved',
      slides: [
        './canva-previews/v3/feed_07.png',
        './canva-previews/v3/feed_07_s2.png',
        './canva-previews/v3/feed_07_s3.png',
        './canva-previews/v3/feed_07_s4.png'
      ],
      caption: 'Na porta de vidro da geladeira, quem decide a compra escolhe pelo que consegue ler de longe. O rótulo branco e o código colorido ajudam a girar rápido em cafés especiais, empórios e cartas sem álcool.',
      rationale: 'O primeiro slide foca na leitura da linha refrigerada e o segundo amplia o rótulo sem repetir a fileira.'
    },
    {
      title: 'Post 8 • Sol Duro & Sombra Cítrica',
      schedule: 'Qua • 18h00',
      safeBadge: 'MAPA IN 41 Conferida',
      status: 'approved',
      slides: ['./canva-previews/v3/feed_08.png'],
      caption: 'Em taça alta com gelo ou direto da garrafa gelada na volta da rua: fermentação natural em duas etapas, cafeína natural do chá e traços naturais dentro da norma (≤ 0,5% v/v).',
      rationale: 'Fotografia solar de alto contraste mostrando o consumo fora de casa.'
    },
    {
      title: 'Post 9 • Caixa Degustação no Gelo (4 × 350 ml)',
      schedule: 'Sáb • 10h30',
      safeBadge: 'Conversão Direta',
      status: 'pending',
      slides: ['./canva-previews/v3/feed_09.png'],
      caption: 'Experimente os quatro rótulos de uma vez: a Caixa Degustação reúne os quatro sabores de 350 ml bem gelados sobre gelo até a sua porta. Peça direto no WhatsApp.',
      rationale: 'Fecha a grade 3×3 com a foto na caixa de gelo sem repetir a fileira linear.'
    }
  ];

  const gridEl = document.getElementById('bv-approval-grid');
  const progressEl = document.getElementById('bv-approval-progress');
  const padSchedule = document.getElementById('bv-pad-schedule');
  const padSafe = document.getElementById('bv-pad-safe-badge');
  const padTitle = document.getElementById('bv-pad-title');
  const padImg = document.getElementById('bv-pad-img');
  const padCaption = document.getElementById('bv-pad-caption');
  const padRationale = document.getElementById('bv-pad-rationale');
  const padCarouselControls = document.getElementById('bv-pad-carousel-controls');
  const padSlideLabel = document.getElementById('bv-pad-slide-label');
  const padPrevSlide = document.getElementById('bv-pad-prev-slide');
  const padNextSlide = document.getElementById('bv-pad-next-slide');
  const padApproveBtn = document.getElementById('bv-pad-approve-btn');
  const padAdjustBtn = document.getElementById('bv-pad-adjust-btn');
  const padCopyBtn = document.getElementById('bv-pad-copy-caption-btn');
  const padStatusNote = document.getElementById('bv-pad-action-status');

  let activePostIdx = 2;
  let activeSlideIdx = 0;

  function statusMeta(st) {
    if (st === 'approved') return { text: 'Aprovado ✓', cls: 'is-approved' };
    if (st === 'adjust') return { text: 'Ajuste', cls: 'is-adjust' };
    return { text: 'Aguardando', cls: '' };
  }

  function renderApproval() {
    if (!gridEl) return;
    const approvedCount = approvalPosts.filter((p) => p.status === 'approved').length;
    if (progressEl) {
      progressEl.textContent = `${approvedCount} de ${approvalPosts.length} aprovados • ~2 min de rotina`;
    }

    gridEl.innerHTML = approvalPosts.map((post, idx) => {
      const st = statusMeta(post.status);
      const multiTag = post.slides.length > 1 ? `<span class="tile-carousel-badge">${post.slides.length} slides</span>` : '';
      return `
        <button type="button" class="approval-tile" data-bv-approval-idx="${idx}" aria-pressed="${String(idx === activePostIdx)}" aria-label="${post.title} — ${st.text}">
          <img src="${post.slides[0]}" alt="${post.title}">
          ${multiTag}
          <span class="approval-tile-status ${st.cls}">${st.text}</span>
        </button>
      `;
    }).join('');

    const post = approvalPosts[activePostIdx];
    const st = statusMeta(post.status);
    if (activeSlideIdx >= post.slides.length) activeSlideIdx = 0;

    if (padSchedule) padSchedule.textContent = `${post.schedule} • ${st.text}`;
    if (padSafe) padSafe.textContent = post.safeBadge;
    if (padTitle) padTitle.textContent = post.title;
    if (padImg) {
      padImg.src = post.slides[activeSlideIdx];
      padImg.alt = `${post.title} — Lâmina ${activeSlideIdx + 1}`;
    }
    if (padCaption) padCaption.textContent = post.caption;
    if (padRationale) padRationale.textContent = post.rationale;
    if (padApproveBtn) padApproveBtn.textContent = post.status === 'approved' ? 'Post aprovado ✓' : 'Aprovar post ✓';

    if (padCarouselControls) {
      const isMulti = post.slides.length > 1;
      padCarouselControls.hidden = !isMulti;
      if (padSlideLabel && isMulti) {
        padSlideLabel.textContent = `Lâmina ${activeSlideIdx + 1} / ${post.slides.length}`;
      }
    }
  }

  gridEl?.addEventListener('click', (e) => {
    const tile = e.target.closest('[data-bv-approval-idx]');
    if (!tile) return;
    activePostIdx = Number(tile.dataset.bvApprovalIdx);
    activeSlideIdx = 0;
    if (padStatusNote) padStatusNote.textContent = '';
    renderApproval();
  });

  padPrevSlide?.addEventListener('click', () => {
    const post = approvalPosts[activePostIdx];
    activeSlideIdx = (activeSlideIdx - 1 + post.slides.length) % post.slides.length;
    renderApproval();
  });

  padNextSlide?.addEventListener('click', () => {
    const post = approvalPosts[activePostIdx];
    activeSlideIdx = (activeSlideIdx + 1) % post.slides.length;
    renderApproval();
  });

  padApproveBtn?.addEventListener('click', () => {
    approvalPosts[activePostIdx].status = 'approved';
    renderApproval();
    if (padStatusNote) padStatusNote.textContent = 'Post aprovado e liberado para publicação no ciclo mensal.';
    window.LurnoPortal?.showToast('Post aprovado no ciclo mensal');
  });

  padAdjustBtn?.addEventListener('click', () => {
    approvalPosts[activePostIdx].status = 'adjust';
    renderApproval();
    if (padStatusNote) padStatusNote.textContent = 'Marcado para ajuste fino. Você pode enviar um áudio rápido no WhatsApp explicando o que quer mudar.';
  });

  padCopyBtn?.addEventListener('click', async () => {
    const txt = approvalPosts[activePostIdx].caption;
    if (window.LurnoPortal?.copyText) {
      await window.LurnoPortal.copyText(txt);
    } else if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(txt).catch(() => {});
    }
    window.LurnoPortal?.flashCopied(padCopyBtn);
  });

  renderApproval();

  /* 7. MOTOR COMPARTILHADO + BRISABOT GUARDIÃO MAPA IN 41 / ANVISA */
  window.LurnoPortal?.init({
    guardian: {
      redTerms: [
        { pattern: '(detox|desintoxic[\\p{L}]*|desincha[\\p{L}]*)', label: 'termo "detox / desincha"' },
        { pattern: '(termog[êe]nic[\\p{L}]*|acelera[\\p{L}]* o? ?metabolismo|emagrec[\\p{L}]*|seca barriga)', label: 'promessa termogênica ou de emagrecimento' },
        { pattern: '(regula[\\p{L}]* o? ?intestino|flora intestinal|anti-?inflamat[óo]ri[\\p{L}]*|imunidade|cura|previne doen[çc]as?)', label: 'alegação clínica/funcional proibida' }
      ],
      yellowTerms: [
        { pattern: '(probi[óo]tic[\\p{L}]*|0,0% ?[áa]lcool|sem [áa]lcool|org[âa]nic[ao])', label: 'termo regulado que exige laudo/certificação (MAPA IN 41)' },
        { pattern: '(zero a[çc][úu]car|sem a[çc][úu]car|antioxidante|baixas calorias)', label: 'alegação nutricional dependente de tabela/laudo' }
      ],
      redGuidance: 'Kombucha artesanal não pode alegar ação medicinal, detox, efeito termogênico ou regulação intestinal sem registro específico.',
      yellowGuidance: 'Exige comprovação documental antes de publicar (laudo de teor alcoólico ≤ 0,5% v/v MAPA IN 41/2019, registro Anvisa de probiótico, selo SisOrg ou tabela nutricional).',
      greenGuidance: 'Texto sensorial limpo. Reforce sempre a conservação entre 1 °C e 8 °C sem agitar e "Não contém glúten".',
      safeRewrite: '"Suco fresco de limão siciliano e picância limpa de gengibre ralado na hora sobre chá verde em fermentação viva. Mantenha refrigerada entre 1 °C e 8 °C e incline devagar sem agitar. Não contém glúten."',
      samples: {
        risco: 'Novo Gengibre & Limão termogênico que desincha na hora, regula o intestino e aumenta a imunidade!',
        amarelo: 'Kombucha 100% probiótica, orgânica e 0,0% álcool para beber todos os dias.',
        acucar: 'Maracujá & Cúrcuma zero açúcar e antioxidante natural para sua rotina.',
        seguro: 'Cor rubi natural de hibisco com polpa de framboesa, amora e morango sobre chá verde vivo. Sirva entre 1 °C e 8 °C, sem agitar. Não contém glúten.'
      }
    }
  });
})();
