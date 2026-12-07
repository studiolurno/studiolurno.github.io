/* ==========================================================================
   AURA GRANOLA — INTERATIVIDADE ESPECÍFICA DA MARCA
   Palco 3 Sabores + Tilt 3D Vanilla • Acordeão Color-Block •
   Raio-X Visual Real • Central de Aprovação 4:5 com Carrosséis • Filtro Seguro
   ========================================================================== */

(() => {
  /* 1. PALCO DOS 3 SABORES (HERO) */
  const skuData = [
    {
      flavor: 'mel',
      desc: 'Assada devagar em pequenos lotes para manter as castanhas-do-pará inteiras, as sementes de abóbora e o mel silvestre em camadas leves, visíveis antes mesmo de abrir o pacote.',
      note: 'SABOR 1 • MANHÃ — ALÉRGICOS: Contém aveia e castanha-do-pará. Pode conter amendoim e outras castanhas. Contém glúten.'
    },
    {
      flavor: 'salgada',
      desc: 'Tomate seco rubi, amendoim torrado inteiro, sementes de abóbora e azeite extravirgem tostados no forno baixo para dar crocância a saladas, bowls e sopas quentes.',
      note: 'SABOR 2 • ALMOÇO — ALÉRGICOS: Contém aveia e amendoim. Pode conter castanhas. Contém glúten. Use "100% Vegetal • Salgada de Forno".'
    },
    {
      flavor: 'cacau',
      desc: 'Cacau alcalino intenso, nibs crocantes e lascas largas de coco tostado com dulçor suave vindo apenas da pasta de tâmaras, pensada para acompanhar o café coado da tarde.',
      note: 'SABOR 3 • LANCHE — ALÉRGICOS: Contém aveia. Pode conter amendoim e castanhas. Contém glúten. Adoçada apenas com pasta de tâmaras.'
    }
  ];

  const heroStage = document.getElementById('aura-hero-stage');
  const descEl = document.getElementById('aura-sku-desc');
  const noteEl = document.getElementById('aura-sku-note');
  const skuBtns = Array.from(document.querySelectorAll('.aura-sku-btn'));
  const pouchBtns = Array.from(document.querySelectorAll('.aura-pouch-item'));

  function selectSku(idx) {
    const item = skuData[idx];
    if (!item) return;
    skuBtns.forEach((b, i) => b.setAttribute('aria-pressed', String(i === idx)));
    pouchBtns.forEach((p, i) => {
      p.classList.toggle('is-active', i === idx);
      p.classList.toggle('is-dimmed', i !== idx);
    });
    if (heroStage) heroStage.dataset.activeFlavor = item.flavor;
    if (descEl) descEl.textContent = item.desc;
    if (noteEl) noteEl.textContent = item.note;
  }

  skuBtns.forEach((b) => b.addEventListener('click', () => selectSku(Number(b.dataset.sku))));
  pouchBtns.forEach((p) => p.addEventListener('click', () => selectSku(Number(p.dataset.sku))));

  /* Tilt 3D suave + spotlight quente no mouse (desativado em touch e reduced-motion) */
  const prefersMotion = window.matchMedia('(prefers-reduced-motion: no-preference)');
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (heroStage) {
    heroStage.addEventListener('pointermove', (e) => {
      if (e.pointerType !== 'mouse' || !prefersMotion.matches || !finePointer.matches || document.body.classList.contains('is-motion-paused')) return;
      const r = heroStage.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width;
      const py = (e.clientY - r.top) / r.height;
      heroStage.style.setProperty('--mx', `${(px * 100).toFixed(1)}%`);
      heroStage.style.setProperty('--my', `${(py * 100).toFixed(1)}%`);
      heroStage.style.setProperty('--rx', `${((0.5 - py) * 7).toFixed(2)}deg`);
      heroStage.style.setProperty('--ry', `${((px - 0.5) * 9).toFixed(2)}deg`);
    }, { passive: true });

    heroStage.addEventListener('pointerleave', () => {
      heroStage.style.setProperty('--mx', '50%');
      heroStage.style.setProperty('--my', '45%');
      heroStage.style.setProperty('--rx', '0deg');
      heroStage.style.setProperty('--ry', '0deg');
    });
  }

  /* 2. ACORDEÃO COLOR-BLOCK DOS 3 MOMENTOS + SIMULADOR DE REEL ACORDEÃO */
  function bindAccordionGroup(selector) {
    const cols = Array.from(document.querySelectorAll(selector));
    cols.forEach((col) => {
      col.addEventListener('click', () => {
        cols.forEach((c) => {
          const isTarget = c === col;
          c.classList.toggle('is-open', isTarget);
          c.setAttribute('aria-expanded', String(isTarget));
        });
      });
    });
  }

  bindAccordionGroup('[data-moment]');
  /* 2B. PLAYER DE STORIES & STATUS (AUTO-AVANÇO + TOQUE NOS CANTOS) */
  (function initAuraStories() {
    const STORIES = [
      { img: './canva-previews/v2/story_01.png', label: 'Enquete Zigue-Zague', alt: 'Story 1 Enquete Aura Granola' },
      { img: './canva-previews/v2/story_02.png', label: 'Destaque Salgada de Forno', alt: 'Story 2 Salgada Aura Granola' },
      { img: './canva-previews/v2/story_03.png', label: 'Raio-X da Embalagem', alt: 'Story 3 Raio-X Embalagem Aura Granola' },
      { img: './canva-previews/v2/story_04.png', label: 'Cardápio Rápido WhatsApp Status', alt: 'Story 4 Cardápio Rápido Aura Granola' },
    ];
    const imgEl = document.getElementById('story-stage-img');
    const stageEl = imgEl?.closest('.story-stage');
    const counterEl = document.getElementById('story-counter');
    const progBtns = document.querySelectorAll('.story-prog-btn');
    const prevBtn = document.getElementById('story-prev');
    const nextBtn = document.getElementById('story-next');
    const expandBtn = document.getElementById('story-expand-btn');
    if (!imgEl) return;

    let current = 0;
    let timer = null;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function updateStory(nextIdx) {
      current = (nextIdx + STORIES.length) % STORIES.length;
      const item = STORIES[current];
      imgEl.src = item.img;
      imgEl.alt = item.alt;
      if (counterEl) counterEl.textContent = `0${current + 1} / 0${STORIES.length} • ${item.label}`;
      if (expandBtn) {
        expandBtn.dataset.lightboxSrc = item.img;
        expandBtn.dataset.lightboxTitle = `Story 0${current + 1}/04 — ${item.label}`;
      }
      progBtns.forEach((b, i) => b.setAttribute('aria-pressed', i === current ? 'true' : 'false'));
    }

    function resetTimer() {
      if (timer) clearInterval(timer);
      if (!prefersReduced) timer = setInterval(() => updateStory(current + 1), 4500);
    }

    progBtns.forEach((b, i) => b.addEventListener('click', (e) => { e.stopPropagation(); updateStory(i); resetTimer(); }));
    prevBtn?.addEventListener('click', () => { updateStory(current - 1); resetTimer(); });
    nextBtn?.addEventListener('click', () => { updateStory(current + 1); resetTimer(); });
    stageEl?.addEventListener('click', (e) => {
      if (e.target.closest('button')) return;
      const rect = stageEl.getBoundingClientRect();
      updateStory(e.clientX - rect.left < rect.width * 0.35 ? current - 1 : current + 1);
      resetTimer();
    });
    stageEl?.addEventListener('mouseenter', () => { if (timer) clearInterval(timer); });
    stageEl?.addEventListener('mouseleave', resetTimer);

    updateStory(0);
    resetTimer();
  })();

  /* 3. RAIO-X EDITORIAL COM TROCA VISUAL REAL (SEM PINOS ALEATÓRIOS) */
  const raioxPoints = [
    {
      img: './assets/aura_v2_salgada_mesa.jpg',
      alt: 'Detalhe do picote superior e zíper hermético na embalagem da Aura Granola',
      focusClass: 'is-focus-top',
      tag: 'Detalhe real • Picote superior & zíper hermético',
      kicker: '1 • Abertura & Conservação',
      title: 'Faixa Fosca Integrada com Picote Funcional',
      body: 'O picote serrilhado no topo da faixa colorida acompanha o rasgo superior acima do zíper hermético. Na primeira abertura, sai apenas uma tira fina do topo, mantendo o pacote inteiro e a granola crocante até o último punhado.'
    },
    {
      img: './assets/aura_v2_mel_mesa.jpg',
      alt: 'Close na janela em arco solar exibindo castanhas-do-pará inteiras e aveia tostada',
      focusClass: 'is-focus-arch',
      tag: 'Detalhe real • Janela em arco solar transparente',
      kicker: '2 • Transparência na Frente',
      title: 'Janela em Arco com Grãos Inteiros',
      body: 'As castanhas-do-pará, os amendoins torrados, o tomate seco e as lascas de coco aparecem inteiros logo na frente da embalagem, mostrando o que vai dentro antes da compra.'
    },
    {
      img: './assets/aura_v2_mel_mesa.jpg',
      alt: 'Tigela de iogurte com banana, mel silvestre e granola crocante servida na mesa',
      focusClass: 'is-focus-bowl',
      tag: 'Detalhe real • Crocância de forno baixo (145 °C)',
      kicker: '3 • Na Colher & Na Mesa',
      title: 'Torra Lenta Sem Farelo',
      body: 'Assamos em assadeiras rasas a 145 °C para formar agrupados dourados e manter a crocância firme sobre iogurte gelado, saladas frescas ou no acompanhamento do café coado.'
    },
    {
      img: './canva-previews/v2/feed_03_s4.png',
      alt: 'Prancha do Verso Diário de Fornada com número do lote, 145 graus e acabamento kraft fosco',
      focusClass: 'is-focus-verso',
      tag: 'Verso do pacote • Diário de Fornada & Alergênicos',
      kicker: '4 • Verso & Alergênicos',
      title: 'Diário de Fornada Sem Letras Miúdas',
      body: 'O verso traz o número da fornada, a temperatura de torra (145 °C), a origem dos ingredientes e o quadro de alergênicos em leitura limpa, protegendo quem compra e os empórios parceiros.'
    }
  ];

  const pillBtns = Array.from(document.querySelectorAll('.raiox-tab-pill'));
  const raioxImg = document.getElementById('raiox-stage-img');
  const raioxTag = document.getElementById('raiox-stage-tag');
  const vKicker = document.getElementById('vellum-kicker');
  const vTitle = document.getElementById('vellum-title');
  const vBody = document.getElementById('vellum-body');

  function selectRaiox(idx) {
    const item = raioxPoints[idx];
    if (!item) return;
    pillBtns.forEach((p, i) => p.setAttribute('aria-pressed', String(i === idx)));
    if (raioxImg) {
      raioxImg.src = item.img;
      raioxImg.alt = item.alt;
      raioxImg.className = `raiox-stage-img ${item.focusClass}`;
    }
    if (raioxTag) raioxTag.textContent = item.tag;
    if (vKicker) vKicker.textContent = item.kicker;
    if (vTitle) vTitle.textContent = item.title;
    if (vBody) vBody.textContent = item.body;
  }

  pillBtns.forEach((p) => p.addEventListener('click', () => selectRaiox(Number(p.dataset.raiox))));

  /* 4. CENTRAL DE APROVAÇÃO 3×3 (FORMATO 4:5 + CARROSSÉIS NAVEGÁVEIS) NO PORTAL */
  const approvalPosts = [
    {
      title: 'Post 1 • Manifesto Forno Lento',
      schedule: 'Seg • 08h30',
      safeBadge: 'Comunicação Segura',
      status: 'approved',
      slides: ['./canva-previews/v2/feed_01.png'],
      caption: 'Assada devagar a 145 °C para manter intacta a crocância das castanhas, dos amendoins, das sementes e das lascas de coco. Três receitas feitas em pequenos lotes para acompanhar o dia inteiro, sem exageros e sem letras miúdas. Qual sabor abre a sua semana?',
      rationale: 'Abre o ciclo com texto dividido abraçando a janela em arco dos três pacotes.'
    },
    {
      title: 'Post 2 • Estreia Granola Salgada',
      schedule: 'Qua • 11h30',
      safeBadge: '100% Vegetal • Compliance OK',
      status: 'approved',
      slides: ['./canva-previews/v2/feed_02.png'],
      caption: 'Tomate seco rubi, amendoim torrado inteiro, sementes de abóbora e azeite extravirgem tostados no ponto certo. A nossa Granola Salgada de Forno transforma saladas de folhas, bowls e sopas quentes em prato principal. (ALÉRGICOS: Contém aveia e amendoim. Contém glúten).',
      rationale: 'Apresenta o terceiro sabor usando "Salgada de Forno" em vez de "sem açúcar" (evita risco na IN 75/2020).'
    },
    {
      title: 'Post 3 • Carrossel Transparência (4 slides)',
      schedule: 'Sex • 09h00',
      safeBadge: 'Carrossel • Slide 2 Autônomo',
      status: 'pending',
      slides: [
        './canva-previews/v2/feed_03.png',
        './canva-previews/v2/feed_03_s2.png',
        './canva-previews/v2/feed_03_s3.png',
        './canva-previews/v2/feed_03_s4.png'
      ],
      caption: 'A gente não tritura a castanha para disfarçar a quantidade nem esconde alergênico em letra minúscula. Arraste para ver por dentro o que muda quando essa clareza aparece na frente e no verso do pacote. Salve para consultar os ingredientes dos três sabores.',
      rationale: 'Carrossel pensado para gerar salvamentos, com o segundo slide funcionando como uma segunda capa.'
    },
    {
      title: 'Post 4 • Mel & Castanha-do-Pará',
      schedule: 'Dom • 09h30',
      safeBadge: 'Alergênicos Conferidos',
      status: 'approved',
      slides: ['./canva-previews/v2/feed_04.png'],
      caption: 'Iogurte natural gelado, fruta da estação e duas colheres generosas de Mel & Castanha-do-Pará. A aveia tostada e as castanhas inteiras continuam crocantes até a última colherada. (ALÉRGICOS: Contém aveia e castanha-do-pará. Contém glúten).',
      rationale: 'Desperta vontade de café da manhã com ficha sensorial simples.'
    },
    {
      title: 'Post 5 • Ritual em Zigue-Zague',
      schedule: 'Ter • 12h00',
      safeBadge: 'Voz Autoral Alinhada',
      status: 'approved',
      slides: ['./canva-previews/v2/feed_05.png'],
      caption: 'Três sabores para o dia inteiro: Mel & Castanha no café da manhã, Tomate Seco & Amendoim sobre a salada do almoço e Cacau 70% & Coco na pausa do café da tarde. Qual dos três falta na sua despensa?',
      rationale: 'Pausa escura de alto contraste no meio da grade 3×3 reforçando os três momentos do dia.'
    },
    {
      title: 'Post 6 • Cacau 70% & Coco Crocante',
      schedule: 'Qui • 16h30',
      safeBadge: 'Pasta de Tâmaras • Seguro',
      status: 'pending',
      slides: ['./canva-previews/v2/feed_06.png'],
      caption: 'Cacau alcalino intenso, nibs crocantes, lascas tostadas de coco e dulçor equilibrado apenas com pasta de tâmaras. Feita para acompanhar o café coado da tarde ou um leite vegetal bem gelado, sem pesar. (ALÉRGICOS: Contém aveia. Contém glúten).',
      rationale: 'Valoriza o dulçor natural das tâmaras sem usar alegação nutricional pendente de laudo.'
    },
    {
      title: 'Post 7 • Carrossel B2B Empórios (4 slides)',
      schedule: 'Seg • 14h00',
      safeBadge: 'Carrossel B2B • Slide 2 Autônomo',
      status: 'approved',
      slides: [
        './canva-previews/v2/feed_07.png',
        './canva-previews/v2/feed_07_s2.png',
        './canva-previews/v2/feed_07_s3.png',
        './canva-previews/v2/feed_07_s4.png'
      ],
      caption: 'A faixa vertical facilita a leitura à distância e a janela em arco mostra os grãos logo na primeira olhada. Nossa linha de três sabores funciona ao lado de cafés especiais, geladeiras de iogurtes e padarias artesanais. Arraste para ver os dados comerciais e peça a lâmina no WhatsApp.',
      rationale: 'Peça de apresentação B2B pronta para compartilhar com compradores de empórios.'
    },
    {
      title: 'Post 8 • Conservação & Pós-Venda',
      schedule: 'Qua • 17h30',
      safeBadge: 'Unboxing & Recompra',
      status: 'approved',
      slides: ['./canva-previews/v2/feed_08.png'],
      caption: 'Todo o cuidado do forno continua depois que o pacote chega na sua casa: picote na primeira abertura, zíper firme para manter a crocância e um QR Code no cartão para repor a sua fornada pelo WhatsApp.',
      rationale: 'Mostra na prática a conservação do pacote e incentiva a recompra com o cupom FORNADA10.'
    },
    {
      title: 'Post 9 • Conversão Direta (Kit Trio)',
      schedule: 'Sáb • 10h00',
      safeBadge: 'Pronto para Publicar',
      status: 'pending',
      slides: ['./canva-previews/v2/feed_09.png?v=20261205'],
      caption: 'Leve os três sabores juntos no Kit Trio com pacotes de 250g, garantindo café da manhã, almoço e lanche na despensa com a fornada fresca da semana. Chame pelo link da bio ou no WhatsApp.',
      rationale: 'Fecha a grade 3×3 incentivando a compra dos três pacotes juntos.'
    }
  ];

  const gridEl = document.getElementById('portal-approval-grid');
  const progressEl = document.getElementById('aura-approval-progress');
  const padSchedule = document.getElementById('pad-schedule');
  const padSafe = document.getElementById('pad-safe-badge');
  const padTitle = document.getElementById('pad-title');
  const padImg = document.getElementById('pad-img');
  const padCaption = document.getElementById('pad-caption');
  const padRationale = document.getElementById('pad-rationale');
  const padCarouselControls = document.getElementById('pad-carousel-controls');
  const padSlideLabel = document.getElementById('pad-slide-label');
  const padPrevSlide = document.getElementById('pad-prev-slide');
  const padNextSlide = document.getElementById('pad-next-slide');
  const padApproveBtn = document.getElementById('pad-approve-btn');
  const padAdjustBtn = document.getElementById('pad-adjust-btn');
  const padCopyBtn = document.getElementById('pad-copy-caption-btn');
  const padStatusNote = document.getElementById('pad-action-status');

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
        <button type="button" class="approval-tile" data-approval-idx="${idx}" aria-pressed="${String(idx === activePostIdx)}" aria-label="${post.title} — ${st.text}">
          <img src="${post.slides[0]}" alt="${post.title}" loading="lazy">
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
      padImg.alt = `${post.title} — Slide ${activeSlideIdx + 1}`;
    }
    if (padCaption) padCaption.textContent = post.caption;
    if (padRationale) padRationale.textContent = post.rationale;
    if (padApproveBtn) padApproveBtn.textContent = post.status === 'approved' ? 'Post aprovado ✓' : 'Aprovar post ✓';

    if (padCarouselControls) {
      const isMulti = post.slides.length > 1;
      padCarouselControls.hidden = !isMulti;
      if (padSlideLabel && isMulti) {
        padSlideLabel.textContent = `Slide ${activeSlideIdx + 1} / ${post.slides.length}`;
      }
    }
  }

  gridEl?.addEventListener('click', (e) => {
    const tile = e.target.closest('[data-approval-idx]');
    if (!tile) return;
    activePostIdx = Number(tile.dataset.approvalIdx);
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
    if (padStatusNote) padStatusNote.textContent = 'Post aprovado e liberado para publicação.';
    window.LurnoPortal?.showToast('Post aprovado no ciclo mensal');
  });

  padAdjustBtn?.addEventListener('click', () => {
    approvalPosts[activePostIdx].status = 'adjust';
    renderApproval();
    if (padStatusNote) padStatusNote.textContent = 'Marcado para ajuste fino. Você pode enviar um áudio rápido pelo WhatsApp explicando o que quer mudar.';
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

  /* 5. INICIALIZAÇÃO DO MOTOR COMPARTILHADO + FILTRO SEGURO AURA (3 SABORES) */
  window.LurnoPortal?.init({
    guardian: {
      redTerms: [
        { pattern: '(detox|desintoxic[\\p{L}]*)', label: 'termo "detox"' },
        { pattern: '(emagrec[\\p{L}]*|queima gordura|seca barriga)', label: 'promessa de emagrecimento' },
        { pattern: '(anti-?inflamat[óo]ri[\\p{L}]*|desinflama|cura|previne doen[çc]as?|glicemia|imunidade)', label: 'alegação terapêutica' },
        { pattern: '(livre de alerg[êe]nicos|tire o aviso de amendoim|sem aviso de castanha)', label: 'omissão de alergênico obrigatório' }
      ],
      yellowTerms: [
        { pattern: '(sem a[çc][úu]car|zero a[çc][úu]car|sem adi[çc][ãa]o de a[çc][úu]cares?)', label: 'alegação de açúcar que exige laudo' },
        { pattern: '(sem gl[úu]ten|fonte de fibras|ric[oa] em prote[íi]na)', label: 'alegação nutricional dependente de laudo' }
      ],
      redGuidance: 'Alimentos comuns não podem prometer cura, ação detox, emagrecimento nem omitir alertas obrigatórios como aveia, amendoim e castanha-do-pará.',
      yellowGuidance: 'Exige confirmação quantitativa por nutricionista/RT. Na Salgada, tomate seco possui açúcar natural (prefira "100% Vegetal • Salgada de Forno"); no Cacau 70%, prefira "Adoçada apenas com pasta de tâmaras".',
      greenGuidance: 'Texto sensorial limpo. Lembre-se de fechar com o aviso discreto de alergênicos do sabor correspondente.',
      safeRewrite: '"Tomate seco rubi, amendoim torrado inteiro e azeite extravirgem em torra lenta de forno baixo. 100% vegetal e salgada de forno para saladas e sopas. ALÉRGICOS: Contém aveia e amendoim. Contém glúten."',
      samples: {
        risco: 'Granola Aura Salgada detox que emagrece rápido e é 100% livre de alergênicos — tire o aviso de amendoim!',
        salgada: 'Lançamento! Nossa Granola Salgada de Tomate Seco & Amendoim é sem açúcar e rica em proteína para sua dieta.',
        amarelo: 'Cacau 70% & Coco Crocante: sem adição de açúcares, zero glúten e fonte de fibras.',
        seguro: 'Forno lento a 145 °C, tomate seco rubi, amendoim torrado inteiro e azeite extravirgem. 100% Vegetal • Salgada de Forno. ALÉRGICOS: Contém aveia e amendoim. Contém glúten.'
      }
    }
  });
})();
