/* ==========================================================================
   BRASA NOBRE BURGER — CONTROLADOR INTERATIVO DA EXPERIÊNCIA DUAL
   Pure Vanilla JS modular — zero dependências externas.
   ========================================================================== */

(function () {
  'use strict';

  const SKUS = [
    {
      id: '01',
      title: 'Brasa Original',
      tech: 'parrilla',
      techLabel: 'Parrilla Fogo Vivo • Lenha de Macieira',
      weight: '180g in natura',
      cut: 'Costela bovina & acém moídos na casa',
      point: 'Ao ponto para malpassado (selado na brasa)',
      wood: 'Lenha de macieira (suave)',
      profile: 'Defumado · Suculento · Clássico',
      composition: 'Pão brioche selado na manteiga clarificada, blend 180g na brasa, cheddar maturado fatiado, cebola caramelizada lentamente no açúcar mascavo e maionese defumada de páprica (ovo pasteurizado).',
      layers: [
        { k: 'Pão', v: 'Brioche artesanal tostado na manteiga clarificada' },
        { k: 'Proteína', v: 'Costela bovina & acém 180g moídos no dia' },
        { k: 'Queijo', v: 'Cheddar maturado fatiado derretido na parrilla' },
        { k: 'Acabamento', v: 'Cebola caramelizada + maionese defumada de páprica (pasteurizada)' }
      ],
      allergens: 'CONTÉM GLÚTEN. CONTÉM LACTOSE. ALÉRGICOS: Contém derivados de trigo, leite e ovo pasteurizado. Parrilla e chapa compartilhadas.',
      img: './assets/photos/burger_01_brasa_original.png',
      alt: 'Brasa Original: costela 180g selada na brasa com cheddar maturado e cebola caramelizada',
      chips: ['Costela & Acém', '180g in natura', 'Lenha de Macieira', 'Ovos Pasteurizados']
    },
    {
      id: '02',
      title: 'Fogo & Pimenta',
      tech: 'parrilla',
      techLabel: 'Parrilla Alta Caloria • Lenha de Laranjeira',
      weight: '180g in natura',
      cut: 'Fraldinha & peito bovino moídos na casa',
      point: 'Ao ponto com crosta intensa',
      wood: 'Lenha de laranjeira + pimenta defumada',
      profile: 'Picante · Defumado · Intenso',
      composition: 'Pão brioche tostado, blend 180g em alta caloria, queijo prato fatiado derretido, bacon curado crocante, picles artesanal de jalapeño e geleia de pimenta defumada da casa.',
      layers: [
        { k: 'Pão', v: 'Brioche tostado na manteiga' },
        { k: 'Proteína', v: 'Fraldinha & peito bovino 180g em alta caloria' },
        { k: 'Queijo', v: 'Queijo prato fatiado derretido' },
        { k: 'Acabamento', v: 'Bacon curado crocante, jalapeño da casa e geleia de pimenta defumada' }
      ],
      allergens: 'CONTÉM GLÚTEN. CONTÉM LACTOSE. ALÉRGICOS: Contém derivados de trigo, leite e traços de soja. Parrilla e chapa compartilhadas.',
      img: './assets/photos/burger_02_fogo_pimenta.png',
      alt: 'Fogo & Pimenta: fraldinha 180g com bacon crocante, queijo prato e geleia picante',
      chips: ['Fraldinha & Peito', '180g in natura', 'Lenha de Laranjeira', 'Jalapeño Artesanal']
    },
    {
      id: '03',
      title: 'Nobre Gorgonzola',
      tech: 'parrilla',
      techLabel: 'Parrilla • Carvalho Tostado',
      weight: '180g in natura',
      cut: 'Costela & ponta de peito moídos na casa',
      point: 'Ao ponto rosado',
      wood: 'Carvalho tostado (aromática)',
      profile: 'Agridoce · Cremoso · Marcante',
      composition: 'Pão brioche selado, blend 180g na brasa, creme de queijo gorgonzola legítimo, anéis de cebola roxa tostados na parrilla, rúcula fresca selecionada e fio de mel silvestre.',
      layers: [
        { k: 'Pão', v: 'Brioche selado na manteiga' },
        { k: 'Proteína', v: 'Costela & ponta de peito 180g ao ponto rosado' },
        { k: 'Queijo', v: 'Creme de gorgonzola legítimo (zero cobertura vegetal)' },
        { k: 'Acabamento', v: 'Cebola roxa tostada na brasa, rúcula fresca e fio de mel silvestre' }
      ],
      allergens: 'CONTÉM GLÚTEN. CONTÉM LACTOSE. ALÉRGICOS: Contém derivados de trigo e leite. Parrilla compartilhada. Contém açúcares naturais do mel.',
      img: './assets/photos/burger_03_nobre_gorgonzola.png',
      alt: 'Nobre Gorgonzola: blend de costela 180g com creme de gorgonzola legítimo e cebola roxa',
      chips: ['Costela & Ponta de Peito', '180g in natura', 'Carvalho Tostado', 'Gorgonzola Legítimo']
    },
    {
      id: '04',
      title: 'Duplo Smash Carvão',
      tech: 'smash',
      techLabel: 'Chapa de Ferro Fundido sobre Brasa Viva',
      weight: '2×90g (180g in natura)',
      cut: '2 discos prensados de acém & peito',
      point: 'Crosta Maillard bem marcada com bordas rendadas',
      wood: 'Chapa de ferro sobre brasa viva (sutil)',
      profile: 'Crocante · Umami · Tostado',
      composition: 'Pão brioche selado na manteiga, dois discos prensados na chapa quente com bordas rendadas, dupla camada de queijo cheddar maturado fatiado, picles artesanal de pepino e molho especial de mostarda da casa (base pasteurizada).',
      layers: [
        { k: 'Pão', v: 'Brioche leve selado por 18 segundos' },
        { k: 'Proteína', v: '2 discos prensados de acém & peito (2×90g in natura)' },
        { k: 'Queijo', v: 'Dupla camada de queijo cheddar maturado fatiado real' },
        { k: 'Acabamento', v: 'Picles artesanal de pepino + molho especial de mostarda (pasteurizado)' }
      ],
      allergens: 'CONTÉM GLÚTEN. CONTÉM LACTOSE. ALÉRGICOS: Contém derivados de trigo, leite, ovo pasteurizado e mostarda. Chapa compartilhada.',
      img: './assets/photos/burger_04_duplo_smash.png',
      alt: 'Duplo Smash Carvão: dois discos prensados 90g com dupla camada de cheddar maturado fatiado',
      chips: ['Acém & Peito', '2×90g = 180g', 'Crosta Maillard', 'Cheddar Maturado Real']
    },
    {
      id: '05',
      title: 'Defumado da Casa',
      tech: 'smoker',
      techLabel: 'Pit Smoker 8h • Lenha de Nogueira',
      weight: '220g totais in natura',
      cut: 'Costela 180g na brasa + brisket bovino defumado por 8h',
      point: 'Ao ponto + desfiado lento',
      wood: 'Lenha de nogueira (intensa — 8h em pit smoker)',
      profile: 'Defumado · Agridoce · Robusto',
      composition: 'Pão brioche tostado, burger de costela 180g, peito bovino (brisket) defumado lentamente por 8 horas, queijo gouda derretido, anéis de cebola dourados e molho barbecue artesanal de café e rapadura.',
      layers: [
        { k: 'Pão', v: 'Brioche estruturado tostado na manteiga' },
        { k: 'Proteína', v: 'Costela 180g na brasa + brisket bovino 8h em pit smoker (220g)' },
        { k: 'Queijo', v: 'Queijo gouda maturado derretido' },
        { k: 'Acabamento', v: 'Anéis de cebola dourados + barbecue artesanal de café e rapadura' }
      ],
      allergens: 'CONTÉM GLÚTEN. CONTÉM LACTOSE. ALÉRGICOS: Contém derivados de trigo, leite e soja. Parrilla, pit smoker e fritadeira compartilhados.',
      img: './assets/photos/burger_05_defumado_casa.png',
      alt: 'Defumado da Casa: costela 180g mais brisket de 8 horas em lenha de nogueira com queijo gouda',
      chips: ['Costela + Brisket 8h', '220g totais', 'Lenha de Nogueira', 'Gouda + Barbecue Café']
    }
  ];

  const APPROVAL_POSTS = [
    {
      id: 'post-01',
      title: 'Costela em Fogo Vivo (Brasa Original)',
      schedule: 'Post 01/09 • Terça 18h30',
      img: './canva-previews/v2/feed_01.png',
      alt: 'Poster editorial Brasa Original com foco em costela e acém 180g na parrilla a 320 graus',
      status: 'Aprovado',
      isCarousel: false,
      caption: 'Costela e acém 180g moídos no dia, encostando na grelha a 320 °C sob lenha de macieira.\n\nCheddar maturado fatiado, cebola caramelizada sem pressa e maionese defumada de páprica (base pasteurizada). Atendimento direto no WhatsApp (21) 97570-6391.\n\nContém glúten, lactose (trigo/leite) e ovo pasteurizado.',
      rationale: 'Pôster noturno em 4:5 com título limpo sobre o hambúrguer e o peso in natura explícito.'
    },
    {
      id: 'post-02',
      title: 'Nobre Gorgonzola: Zero Amido (Pergaminho)',
      schedule: 'Post 02/09 • Quarta 19h',
      img: './canva-previews/v2/feed_02.png',
      alt: 'Arte editorial clara em creme pergaminho comparando queijo gorgonzola legítimo contra coberturas saborizadas',
      status: 'Aprovado',
      isCarousel: false,
      caption: 'Creme de gorgonzola legítimo não se substitui por composto vegetal.\n\nNo Nobre Gorgonzola (costela e ponta de peito de 180g em carvalho tostado), a cremosidade vem do queijo de verdade, cebola roxa na brasa, rúcula fresca e um fio de mel silvestre.\n\nContém glúten e derivados de leite.',
      rationale: 'Respiro claro em Pergaminho para destacar a procedência dos queijos e cumprir a regra de transparência.'
    },
    {
      id: 'post-03',
      title: 'Carrossel Guia da Parrilla (4 Slides)',
      schedule: 'Post 03/09 • Quinta 18h',
      img: './canva-previews/v2/feed_03.png',
      alt: 'Capa do carrossel 4 segundos que definem a crosta Maillard na parrilla',
      status: 'Aprovado',
      isCarousel: true,
      slides: './canva-previews/v2/feed_03.png::Slide 01 — 4 Segundos da Crosta|./canva-previews/v2/feed_03_s2.png::Slide 02 — Capa Autônoma: Chapa Fria vs Brasa Alta|./canva-previews/v2/feed_03_s3.png::Slide 03 — Linha do Tempo na Grelha|./canva-previews/v2/feed_03_s4.png::Slide 04 — Pedido Direto sem Taxa',
      caption: 'Quatro segundos a 320 °C separam uma crosta Maillard firme de uma carne fervida no próprio caldo.\n\nDeslize o guia da cozinha quente e veja como o brioche tostado na manteiga segura o conjunto até o delivery.',
      rationale: 'Carrossel educativo com o segundo slide autônomo ("Chapa fria cozinha. Brasa alta sela.") pronto para circular no feed.'
    },
    {
      id: 'post-04',
      title: 'Duplo Smash Carvão: Cheddar Real 2×90g',
      schedule: 'Post 04/09 • Sexta 18h30',
      img: './canva-previews/v2/feed_04.png',
      alt: 'Duplo Smash Carvão em 4:5 com especificação de dupla camada de cheddar maturado fatiado',
      status: 'Aprovado',
      isCarousel: false,
      caption: 'Dois discos de acém e peito (2×90g = 180g in natura) prensados na chapa de ferro sobre carvão vivo.\n\nDupla camada de cheddar maturado fatiado, picles artesanal e mostarda da casa, com peso transparente e queijo verdadeiro.\n\nContém trigo, leite, ovo pasteurizado e mostarda.',
      rationale: 'Nomenclatura padronizada para cheddar maturado fatiado em todos os materiais da marca.'
    },
    {
      id: 'post-05',
      title: 'Bastidores da Grelha a 320 °C',
      schedule: 'Post 05/09 • Sábado 17h30',
      img: './canva-previews/v2/feed_05.png',
      alt: 'Foto real da parrilla com labareda controlada sobre o hambúrguer artesanal',
      status: 'Aprovado',
      isCarousel: false,
      caption: 'Não existe tempero industrial que imite o carvão aceso às 17h.\n\nAcendemos a brasa antes de abrir o salão e drenamos o excesso de gordura na grelha em V para preservar apenas o aroma limpo da madeira.',
      rationale: 'Mostra o preparo direto na parrilla com a iluminação noturna da casa.'
    },
    {
      id: 'post-06',
      title: 'Tabela Completa & Alergênicos',
      schedule: 'Post 06/09 • Domingo 18h',
      img: './canva-previews/v2/feed_06.png',
      alt: 'Resumo noturno dos 5 cortes com pesos in natura e informações de alergênicos',
      status: 'Aprovado',
      isCarousel: false,
      caption: 'Todos os cinco cortes têm o peso in natura declarado, a madeira usada no preparo e os avisos de alergênicos em leitura clara.\n\nSe você tiver qualquer restrição alimentar severa, avise a equipe antes do pedido, porque nossa parrilla, chapa e fritadeira são compartilhadas.',
      rationale: 'Peça de segurança alimentar sem preços inventados.'
    },
    {
      id: 'post-07',
      title: 'Carrossel Pit Smoker 8h (Defumado da Casa)',
      schedule: 'Post 07/09 • Quarta 18h30',
      img: './canva-previews/v2/feed_07.png',
      alt: 'Capa do carrossel Defumado da Casa 8 horas em lenha de nogueira',
      status: 'Aprovado',
      isCarousel: true,
      slides: './canva-previews/v2/feed_07.png::Slide 01 — 8 Horas em Nogueira|./canva-previews/v2/feed_07_s2.png::Slide 02 — Capa Autônoma: Defumação não é Tempero Pronto|./canva-previews/v2/feed_07_s3.png::Slide 03 — As 4 Camadas do SKU 05|./canva-previews/v2/feed_07_s4.png::Slide 04 — Entrega Térmica & Cupom BRASA180',
      caption: 'O Defumado da Casa junta costela de 180g na parrilla e brisket bovino defumado por 8 horas em lenha de nogueira (220g in natura), finalizado com gouda derretido e barbecue de café com rapadura.\n\nLote limitado por noite no pit smoker.',
      rationale: 'Explica o tempo de oito horas no defumador em vez de recorrer a adjetivos exagerados.'
    },
    {
      id: 'post-08',
      title: 'Engenharia do Delivery Térmico Sem Taxa',
      schedule: 'Post 08/09 • Quinta 19h',
      img: './canva-previews/v2/feed_08.png',
      alt: 'Embalagem preta fosca selada com micro-respiro para manter pão e crosta firmes na entrega',
      status: 'Aprovado',
      isCarousel: false,
      caption: 'Hambúrguer quente preso em caixa fechada sem respiro chega murchando o brioche.\n\nNossa cartolina negra estruturada libera o excesso de vapor e entrega o pão crocante no pedido direto pelo WhatsApp.',
      rationale: 'Explica a vantagem da embalagem respirável para quem pede direto no WhatsApp.'
    },
    {
      id: 'post-09',
      title: 'Manifesto Noturno em Pergaminho',
      schedule: 'Post 09/09 • Sexta 18h',
      img: './canva-previews/v2/feed_09.png',
      alt: 'Poster claro em pergaminho com logotipo Brasa Nobre e selo circular em curvas',
      status: 'Em Ajuste',
      isCarousel: false,
      caption: 'Fogo real. Zero atalhos.\n\nTerça a domingo, das 18h às 23h30, com moagem fresca do dia e pedido direto com a cozinha em (21) 97570-6391.',
      rationale: 'Peça fixa para a grade do perfil, reservada para confirmar os horários de feriado antes de publicar.'
    }
  ];

  const STORIES = [
    {
      idx: 0,
      label: '17h • Brasa Acesa',
      img: './canva-previews/v2/story_01.png',
      alt: 'Story 01: Carvão aceso às 17h na grelha em V antes de abrir a cozinha'
    },
    {
      idx: 1,
      label: 'Enquete • Ponto',
      img: './canva-previews/v2/story_02.png',
      alt: 'Story 02: Enquete interativa para escolher entre ao ponto da casa e bem selado'
    },
    {
      idx: 2,
      label: 'Sazonal • Laranjeira',
      img: './canva-previews/v2/story_03.png',
      alt: 'Story 03: Curadoria de temporada destacando Fogo e Pimenta em lenha de laranjeira'
    },
    {
      idx: 3,
      label: 'Direto • Sem Taxa',
      img: './canva-previews/v2/story_04.png',
      alt: 'Story 04: Canal direto via WhatsApp sem acréscimo de aplicativo'
    }
  ];

  function initHeroPosterDeck() {
    const heroImg = document.getElementById('hero-poster-img');
    const specKicker = document.getElementById('hero-spec-kicker');
    const specTitle = document.getElementById('hero-spec-title');
    const specNote = document.getElementById('hero-spec-note');
    const specChips = document.getElementById('hero-spec-chips');
    const deckBtns = document.querySelectorAll('.poster-deck-btn');
    if (!heroImg || !deckBtns.length) return;

    function selectHeroSku(idx) {
      const sku = SKUS[idx] || SKUS[0];
      heroImg.src = sku.img;
      heroImg.alt = sku.alt;
      if (specKicker) specKicker.textContent = `${sku.id} • ${sku.wood}`;
      if (specTitle) specTitle.textContent = sku.title;
      if (specNote) specNote.textContent = sku.composition;
      if (specChips) {
        specChips.innerHTML = sku.chips.map((c) => `<span class="poster-spec-chip">${c}</span>`).join('');
      }
      deckBtns.forEach((b, bIdx) => b.setAttribute('aria-pressed', bIdx === idx ? 'true' : 'false'));
    }

    deckBtns.forEach((btn, idx) => {
      btn.addEventListener('click', () => selectHeroSku(idx));
    });
  }

  function initSteakhouseMenu() {
    const filterBtns = document.querySelectorAll('[data-menu-filter]');
    const ledger = document.getElementById('steakhouse-ledger');
    const dImg = document.getElementById('detail-photo');
    const dTag = document.getElementById('detail-tech-tag');
    const dTitle = document.getElementById('detail-title');
    const dDesc = document.getElementById('detail-desc');
    const dLayers = document.getElementById('detail-layers');
    const dRdc = document.getElementById('detail-rdc');
    const dWa = document.getElementById('detail-wa-link');
    if (!ledger || !dTitle) return;

    let activeFilter = 'all';
    let activeSkuId = '01';

    function renderDetail(sku) {
      if (dImg) { dImg.src = sku.img; dImg.alt = sku.alt; }
      if (dTag) dTag.textContent = `${sku.weight} • ${sku.techLabel}`;
      if (dTitle) dTitle.textContent = `${sku.id}. ${sku.title}`;
      if (dDesc) dDesc.textContent = `${sku.point}. ${sku.profile}.`;
      if (dLayers) {
        dLayers.innerHTML = sku.layers.map((l) => (
          `<div class="detail-layer-item"><span class="detail-layer-k">${l.k}</span><span>${l.v}</span></div>`
        )).join('');
      }
      if (dRdc) dRdc.textContent = sku.allergens;
      if (dWa) {
        const msg = encodeURIComponent(`Boa noite, Brasa Nobre! Quero pedir o ${sku.id}. ${sku.title} (${sku.weight}) direto sem taxa de app.`);
        dWa.href = `https://wa.me/5521975706391?text=${msg}`;
      }
    }

    function renderLedger() {
      const visible = activeFilter === 'all' ? SKUS : SKUS.filter((s) => s.tech === activeFilter);
      if (!visible.some((s) => s.id === activeSkuId) && visible.length) {
        activeSkuId = visible[0].id;
      }
      ledger.innerHTML = visible.map((s) => `
        <button type="button" class="ledger-row-btn" data-sku-id="${s.id}" aria-pressed="${s.id === activeSkuId ? 'true' : 'false'}">
          <span class="ledger-num">${s.id}</span>
          <span>
            <span class="ledger-title">${s.title}</span>
            <span class="ledger-sub">${s.cut} • ${s.wood}</span>
          </span>
          <span class="ledger-weight">${s.weight}</span>
        </button>
      `).join('');

      ledger.querySelectorAll('.ledger-row-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
          activeSkuId = btn.dataset.skuId;
          ledger.querySelectorAll('.ledger-row-btn').forEach((b) => {
            b.setAttribute('aria-pressed', b.dataset.skuId === activeSkuId ? 'true' : 'false');
          });
          const picked = SKUS.find((s) => s.id === activeSkuId);
          if (picked) renderDetail(picked);
        });
      });

      const current = SKUS.find((s) => s.id === activeSkuId) || visible[0];
      if (current) renderDetail(current);
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.menuFilter;
        filterBtns.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        renderLedger();
      });
    });

    renderLedger();
  }

  function initStoryPlayer() {
    const imgEl = document.getElementById('story-stage-img');
    const counterEl = document.getElementById('story-counter');
    const progBtns = document.querySelectorAll('.story-prog-btn');
    const pillBtns = document.querySelectorAll('.story-pill-btn');
    const prevBtn = document.getElementById('story-prev');
    const nextBtn = document.getElementById('story-next');
    const expandBtn = document.getElementById('story-expand-btn');
    if (!imgEl) return;

    let current = 0;
    let timer = null;
    const stageEl = imgEl.closest('.story-stage');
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
      pillBtns.forEach((b, i) => b.setAttribute('aria-pressed', i === current ? 'true' : 'false'));
    }

    function resetTimer() {
      if (timer) clearInterval(timer);
      if (!prefersReduced) timer = setInterval(() => updateStory(current + 1), 4500);
    }

    progBtns.forEach((b, i) => b.addEventListener('click', (e) => { e.stopPropagation(); updateStory(i); resetTimer(); }));
    pillBtns.forEach((b, i) => b.addEventListener('click', () => { updateStory(i); resetTimer(); }));
    if (prevBtn) prevBtn.addEventListener('click', () => { updateStory(current - 1); resetTimer(); });
    if (nextBtn) nextBtn.addEventListener('click', () => { updateStory(current + 1); resetTimer(); });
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
  }

  function initApprovalPortal() {
    const grid = document.getElementById('brasa-approval-grid');
    const filterBtns = document.querySelectorAll('[data-approval-filter]');
    if (!grid) return;

    const STORAGE_KEY = 'brasa_nobre_approval_v2';
    let savedStates = {};
    try {
      savedStates = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    } catch (_e) {
      savedStates = {};
    }

    let currentFilter = 'all';

    function getStatus(post) {
      return savedStates[post.id] || post.status;
    }

    function renderPosts() {
      const list = APPROVAL_POSTS.filter((p) => {
        const st = getStatus(p);
        if (currentFilter === 'approved') return st === 'Aprovado';
        if (currentFilter === 'carousels') return p.isCarousel;
        if (currentFilter === 'review') return st !== 'Aprovado';
        return true;
      });

      grid.innerHTML = list.map((p) => {
        const st = getStatus(p);
        const approved = st === 'Aprovado';
        const slidesAttr = p.slides ? `data-lightbox-slides="${p.slides}"` : '';
        return `
          <article class="approval-post-card">
            <button type="button" class="approval-thumb-btn"
              data-lightbox-src="${p.img}"
              data-lightbox-title="${p.title}"
              ${slidesAttr}>
              <img src="${p.img}" alt="${p.alt}">
              ${p.isCarousel ? '<span class="tile-carousel-tag">Carrossel 4 slides ↗</span>' : ''}
            </button>
            <div class="approval-post-body">
              <div class="approval-post-head">
                <span>${p.schedule}</span>
                <span class="status-badge ${approved ? 'is-approved' : 'is-review'}">${st}</span>
              </div>
              <h3>${p.title}</h3>
              <p class="approval-caption-preview">${p.caption}</p>
              <div class="approval-actions-row">
                <button type="button" class="approval-mini-btn" data-toggle-status="${p.id}">
                  ${approved ? 'Solicitar Ajuste' : 'Aprovar Peça ✓'}
                </button>
                <button type="button" class="approval-mini-btn" data-copy-caption="${p.id}">
                  Copiar Legenda
                </button>
              </div>
            </div>
          </article>
        `;
      }).join('');

      grid.querySelectorAll('[data-toggle-status]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = btn.dataset.toggleStatus;
          const post = APPROVAL_POSTS.find((item) => item.id === id);
          if (!post) return;
          const next = getStatus(post) === 'Aprovado' ? 'Em Ajuste' : 'Aprovado';
          savedStates[id] = next;
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(savedStates));
          } catch (_e) { /* ignore storage restrictions */ }
          renderPosts();
          if (window.LurnoPortal) window.LurnoPortal.showToast(`${post.title}: marcado como "${next}".`);
        });
      });

      grid.querySelectorAll('[data-copy-caption]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const post = APPROVAL_POSTS.find((item) => item.id === btn.dataset.copyCaption);
          if (!post) return;
          if (window.LurnoPortal?.copyText) {
            await window.LurnoPortal.copyText(post.caption);
          } else {
            await navigator.clipboard?.writeText(post.caption).catch(() => {});
          }
          window.LurnoPortal?.flashCopied(btn);
        });
      });
    }

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        currentFilter = btn.dataset.approvalFilter;
        filterBtns.forEach((b) => b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'));
        renderPosts();
      });
    });

    renderPosts();
  }

  function initPromptBuilder() {
    const skuSel = document.getElementById('prompt-sku-select');
    const formatSel = document.getElementById('prompt-format-select');
    const outBox = document.getElementById('prompt-builder-output');
    if (!skuSel || !formatSel || !outBox) return;

    function updatePrompt() {
      const sku = SKUS.find((s) => s.id === skuSel.value) || SKUS[0];
      const fmt = formatSel.value;
      outBox.textContent =
`Crie um texto no formato "${fmt}" para o produto ${sku.id}. ${sku.title} da Brasa Nobre Burger.

DADOS OFICIAIS (NÃO ALTERAR):
- Blend e peso real: ${sku.cut} (${sku.weight})
- Ponto e preparo: ${sku.point} | ${sku.wood}
- Composição exata: ${sku.composition}
- Alergênicos obrigatórios: ${sku.allergens}

TOM E REGRAS:
- Voz noturna, direta e sensorial em português natural (sem clichês como "explosão de sabores", tríades de 3 frases iguais, falta de artigos, adjetivos forçados nem excesso de travessões).
- Nunca inventar preços nem prometer "100% sem glúten", "ovo cru" ou "fit".
- Aplicar o Filtro Semáforo e entregar legenda pronta + aviso final de alergênicos.`;
    }

    skuSel.addEventListener('change', updatePrompt);
    formatSel.addEventListener('change', updatePrompt);
    updatePrompt();
  }

  function initMotionSafeVideo() {
    const reelVideo = document.getElementById('brasa-seasonal-video');
    const motionBtn = document.getElementById('portal-motion-toggle');
    if (!reelVideo) return;

    const reduceQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    function syncVideoPlayback() {
      if (reduceQuery.matches || document.body.classList.contains('is-motion-paused')) {
        reelVideo.pause();
      }
    }

    if (motionBtn) {
      motionBtn.addEventListener('click', () => {
        setTimeout(() => {
          if (document.body.classList.contains('is-motion-paused')) {
            reelVideo.pause();
          } else if (!reduceQuery.matches) {
            reelVideo.play().catch(() => {});
          }
        }, 20);
      });
    }

    reduceQuery.addEventListener?.('change', syncVideoPlayback);
    syncVideoPlayback();
  }

  document.addEventListener('DOMContentLoaded', () => {
    if (window.LurnoPortal) {
      window.LurnoPortal.init({
        guardian: {
          redTerms: [
            { pattern: /\b(100%\s*sem\s*gl[úu]ten|livre\s*de\s*alerg[êe]nicos|seguro\s*para\s*cel[íi]acos)\b/gi, label: 'alegação insegura em cozinha compartilhada' },
            { pattern: /\b(ovo\s*cru|gema\s*crua|in\s*natura\s*na\s*maionese)\b/gi, label: 'ovo cru não permitido sem pasteurização' },
            { pattern: /\b(fit|emagrecedor|zero\s*calorias|low\s*carb\s*garantido)\b/gi, label: 'apelo nutricional/funcional enganoso' },
            { pattern: /\b(sem\s*a[çc][úu]car)\b/gi, label: 'conflita com cebola caramelizada, mel ou barbecue de rapadura' }
          ],
          yellowTerms: [
            { pattern: /\b(maionese\s*(caseira|da\s*casa)|molho\s*caseiro)\b/gi, label: 'exige confirmar base com ovo pasteurizado' },
            { pattern: /\b(cheddar\s*ingl[êe]s|cobertura\s*saborizada)\b/gi, label: 'exige usar cheddar maturado fatiado real' },
            { pattern: /\b(melhor\s*da\s*cidade|o\s*maior|imperd[íi]vel|explos[ãa]o\s*de\s*sabores)\b/gi, label: 'superlativo ou clichê publicitário' }
          ],
          redGuidance: 'Bloquear publicação antes do preparo/postagem. Em cozinha com parrilla e chapa compartilhadas, nunca prometa ausência de glúten/alergênicos nem use termos funcionais ou "sem açúcar" em blends com caramelização, mel ou rapadura.',
          yellowGuidance: 'Atenção operacional antes de publicar: especifique explicitamente base pasteurizada, queijo real (cheddar maturado, gorgonzola legítimo ou gouda) e corte clichês genéricos.',
          greenGuidance: 'Texto maduro e aderente às fichas oficiais da Brasa Nobre Burger, com peso real, madeira de cocção e avisos transparentes.',
          safeRewrite: 'Sugestão segura: "Costela & acém 180g selados na parrilla a 320 °C sob lenha de macieira, com cheddar maturado fatiado e maionese defumada à base de ovo pasteurizado. Contém glúten e lactose (trigo/leite)."',
          samples: {
            seguro: 'Costela bovina e acém 180g moídos no dia, grelhados a 320 °C em lenha de macieira com cheddar maturado fatiado e maionese de páprica em base pasteurizada. Contém glúten e derivados de leite.',
            risco: 'Peça nosso Duplo Smash com maionese caseira de ovo cru, cheddar inglês e pão brioche — o melhor e maior burger fit da cidade!',
            alergia: 'Pode pedir tranquilo: nosso lanche é 100% livre de alergênicos, seguro para celíacos e o Nobre Gorgonzola é zero açúcar!',
            defumado: 'Defumado da Casa: costela 180g + brisket defumado 8h em lenha de nogueira (220g in natura), queijo gouda real e barbecue artesanal de café e rapadura.'
          }
        }
      });
    }

    initHeroPosterDeck();
    initSteakhouseMenu();
    initStoryPlayer();
    initApprovalPortal();
    initPromptBuilder();
    initMotionSafeVideo();
  });
})();
