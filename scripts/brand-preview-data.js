/* ==========================================================================
   LURNO STUDIO — DADOS ESTRUTURADOS DA HOME
   Projetos, Tabela de Valores/Prazos, Central de Aprovação 3×3 e Palco Z
   ========================================================================== */

(() => {
  /* ------------------------------------------------------------------------
     TABELA DE VALORES E PRAZOS — EDITE APENAS AQUI QUANDO QUISER REAJUSTAR
     ------------------------------------------------------------------------ */
  const PRICING = {
    origem: { minPrice: 600, maxPrice: 800, fullMinPrice: 1200, fullMaxPrice: 1500, minWeeks: 2, maxWeeks: 3 },
    portal: { price: 650, fullPrice: 900, minWeeks: 1, maxWeeks: 1 },
    vitrine: { price: 750, fullPrice: 950, minWeeks: 1, maxWeeks: 2 },
    curadoria: { monthlyPrice: 490, fullMonthlyPrice: 750 },
    comboDiscountRate: 0.1
  };

  function formatBRL(value) {
    return `R$ ${Number(value).toLocaleString('pt-BR')}`;
  }

  window.LurnoData = {
    pricing: PRICING,
    formatBRL,

    heroSlides: [
      {
        id: 'aura',
        kicker: 'Identidade do Zero + Portal Vivo + Site da Marca',
        title: 'Aura Granola',
        src: './aura-granola/assets/aura_v2_mel_mesa.jpg',
        alt: 'Fotografia editorial Aura Granola: embalagem Mel e Castanha-do-Pará com faixa fosca, janela em arco solar e tigela de iogurte sobre travertino'
      },
      {
        id: 'brisa',
        kicker: 'Rebranding Estratégico + Portal Vivo + Site da Marca',
        title: 'Brisa Viva Kombucha',
        src: './brisa-viva-kombucha/assets/photos/pouring_chaverde_v2.jpg',
        alt: 'Mão servindo garrafa Brisa Viva Chá Verde e Hortelã com rótulo mineral glacial e tampa coroa pinho no copo alto com gelo'
      },
      {
        id: 'brasa',
        kicker: 'Portal Vivo + Site da Marca + Curadoria Contínua',
        title: 'Brasa Nobre Burger',
        src: './brasa-nobre-burger/assets/photos/parrilla_fogo_vivo.png',
        alt: 'Blend artesanal Brasa Nobre grelhando diretamente sobre fogo vivo na parrilla'
      }
    ],

    modulesCatalog: {
      origem: {
        code: 'Módulo I',
        title: 'Origem',
        minPrice: PRICING.origem.minPrice,
        maxPrice: PRICING.origem.maxPrice,
        fullMinPrice: PRICING.origem.fullMinPrice,
        fullMaxPrice: PRICING.origem.fullMaxPrice,
        minWeeks: PRICING.origem.minWeeks,
        maxWeeks: PRICING.origem.maxWeeks,
        priceLabel: `${formatBRL(PRICING.origem.minPrice)} a ${formatBRL(PRICING.origem.maxPrice)}`,
        fullPriceLabel: `de ${formatBRL(PRICING.origem.fullMinPrice)} a ${formatBRL(PRICING.origem.fullMaxPrice)}`,
        timeLabel: `${PRICING.origem.minWeeks} a ${PRICING.origem.maxWeeks} semanas`,
        subVariants: {
          zero: {
            label: 'Identidade Visual do Zero',
            stageTitle: 'Origem • Identidade Visual do Zero',
            deliverables: 'Logotipo principal e variações para diferentes usos, paleta de cores, tipografia própria e direção visual pensada para destacar a sua marca (faixa de valor conforme a complexidade).',
            scopeItem: 'Identidade completa com família de logotipos, paleta, fontes e direção visual'
          },
          rebranding: {
            label: 'Rebranding Estratégico',
            stageTitle: 'Origem • Rebranding Estratégico',
            deliverables: 'Leitura da marca atual, reposicionamento visual, redesenho da assinatura, nova paleta e fontes e um guia prático de transição.',
            scopeItem: 'Rebranding estratégico com novo sistema visual e orientação clara de transição'
          }
        }
      },
      portal: {
        code: 'Módulo II',
        title: 'Portal Vivo da Marca',
        minPrice: PRICING.portal.price,
        maxPrice: PRICING.portal.price,
        fullMinPrice: PRICING.portal.fullPrice,
        fullMaxPrice: PRICING.portal.fullPrice,
        minWeeks: PRICING.portal.minWeeks,
        maxWeeks: PRICING.portal.maxWeeks,
        priceLabel: `${formatBRL(PRICING.portal.price)} fixo`,
        fullPriceLabel: `de ${formatBRL(PRICING.portal.fullPrice)}`,
        timeLabel: `${PRICING.portal.minWeeks} semana`,
        stageTitle: 'Portal Vivo • Central da Marca + Assistente Inteligente',
        deliverables: 'Link próprio com cores copiáveis em um clique, fotos recortadas, artes editáveis no Canva e um Assistente Inteligente ajustado ao seu jeito de falar.',
        scopeItem: 'Portal Vivo em link próprio, artes editáveis no Canva e Assistente Inteligente no tom da marca'
      },
      vitrine: {
        code: 'Módulo III',
        title: 'Site da Marca (Vitrine Narrativa)',
        minPrice: PRICING.vitrine.price,
        maxPrice: PRICING.vitrine.price,
        fullMinPrice: PRICING.vitrine.fullPrice,
        fullMaxPrice: PRICING.vitrine.fullPrice,
        minWeeks: PRICING.vitrine.minWeeks,
        maxWeeks: PRICING.vitrine.maxWeeks,
        priceLabel: `${formatBRL(PRICING.vitrine.price)} fixo`,
        fullPriceLabel: `de ${formatBRL(PRICING.vitrine.fullPrice)}`,
        timeLabel: `${PRICING.vitrine.minWeeks} a ${PRICING.vitrine.maxWeeks} semanas`,
        stageTitle: 'Site da Marca • Vitrine Narrativa',
        deliverables: 'Página de apresentação para quem ainda não tem site: mostra os seus produtos com boas fotos, conta a história da marca e leva o cliente direto para o WhatsApp (sem loja virtual nem carrinho).',
        scopeItem: 'Site vitrine sob medida (não é loja virtual) pronto para celular e computador, integrado ao WhatsApp'
      },
      curadoria: {
        code: 'Módulo IV',
        title: 'Curadoria Contínua',
        minPrice: 0,
        maxPrice: 0,
        fullMinPrice: 0,
        fullMaxPrice: 0,
        monthlyPrice: PRICING.curadoria.monthlyPrice,
        fullMonthlyPrice: PRICING.curadoria.fullMonthlyPrice,
        minWeeks: 0,
        maxWeeks: 0,
        priceLabel: `${formatBRL(PRICING.curadoria.monthlyPrice)}/mês`,
        fullPriceLabel: `de ${formatBRL(PRICING.curadoria.fullMonthlyPrice)}/mês`,
        timeLabel: 'Ciclo mensal',
        stageTitle: 'Curadoria Contínua • Acompanhamento Mensal',
        deliverables: 'Todo mês: 12 artes (9 prontas para o feed + 3 modelos editáveis no Canva para Stories/Status) + 2 Reels, organizados na Central de Aprovação, além de atualização de catálogo ou cardápio e ajustes no Assistente Inteligente.',
        scopeItem: '12 artes/mês (9 feed + 3 Stories/Status editáveis) + 2 Reels, sem contrato de fidelidade'
      }
    },

    momentPresets: {
      nascer: {
        modules: ['origem', 'portal', 'vitrine'],
        originMode: 'zero',
        referenceCase: 'Aura Granola'
      },
      reposicionar: {
        modules: ['origem', 'portal', 'vitrine'],
        originMode: 'rebranding',
        referenceCase: 'Brisa Viva Kombucha'
      },
      organizar: {
        modules: ['portal', 'vitrine'],
        originMode: 'zero',
        referenceCase: 'Brasa Nobre Burger'
      },
      continuar: {
        modules: ['portal', 'vitrine', 'curadoria'],
        originMode: 'rebranding',
        referenceCase: 'Brasa Nobre Burger'
      }
    },

    /* ----------------------------------------------------------------------
       ABA 1 — CENTRAL DE APROVAÇÃO 3×3 & ASSISTENTE INTELIGENTE
       ---------------------------------------------------------------------- */
    approvalBrands: {
      aura: {
        name: 'Aura Granola',
        handle: '@auragranola.artesanal',
        cycle: 'Ciclo Mensal • 9 posts 4:5 prontos',
        assistantName: 'AuraBot (Assistente Aura)',
        riskExample: '"Nossa granola salgada <span class="risk-mark">detox</span> <span class="risk-mark">emagrece</span> rápido e é <span class="risk-mark">sem açúcar</span>!"',
        riskReason: 'Exageros médicos e alegações nutricionais sem laudo (o tomate seco tem açúcar natural) geram risco regulatório e afastam quem busca transparência.',
        safeExample: '"Tomate seco rubi, amendoim torrado inteiro e azeite extravirgem em torra lenta de forno baixo. 100% vegetal e salgada de forno para saladas e sopas."',
        safeNote: 'Reescrita automática na voz da marca, valorizando textura, ocasião de uso e alergênicos claros.',
        posts: [
          {
            id: 'aura-1',
            title: 'Post 01 • Manifesto Forno Lento',
            schedule: 'Seg • 08h30',
            img: './aura-granola/canva-previews/v2/feed_01.png',
            alt: 'Post editorial Aura Granola Forno Lento com os três sabores na janela em arco',
            status: 'approved',
            safeBadge: 'Comunicação Segura • Conferida',
            caption: 'Assada devagar a 145 °C para manter intacta a crocância das castanhas, dos amendoins, das sementes e das lascas de coco. Três receitas feitas em pequenos lotes para acompanhar o dia inteiro, sem exageros e sem letras miúdas.',
            rationale: 'Abre o mês apresentando os três sabores na embalagem com faixa colorida.'
          },
          {
            id: 'aura-2',
            title: 'Post 02 • Estreia Granola Salgada',
            schedule: 'Qua • 11h30',
            img: './aura-granola/canva-previews/v2/feed_02.png',
            alt: 'Post lançamento Aura Granola Salgada Tomate Seco e Amendoim',
            status: 'approved',
            safeBadge: '100% Vegetal • Alergênicos OK',
            caption: 'Tomate seco rubi, amendoim torrado inteiro, sementes de abóbora e azeite extravirgem tostados no ponto certo. A nossa Granola Salgada de Forno transforma saladas, bowls e sopas quentes em prato principal. (Contém aveia e amendoim. Contém glúten).',
            rationale: 'Estreia o terceiro sabor com a expressão segura "Salgada de Forno" e alerta claro de amendoim.'
          },
          {
            id: 'aura-3',
            title: 'Post 03 • Carrossel Transparência (4 slides)',
            schedule: 'Sex • 09h00',
            img: './aura-granola/canva-previews/v2/feed_03.png',
            slides: [
              './aura-granola/canva-previews/v2/feed_03.png',
              './aura-granola/canva-previews/v2/feed_03_s2.png',
              './aura-granola/canva-previews/v2/feed_03_s3.png',
              './aura-granola/canva-previews/v2/feed_03_s4.png'
            ],
            alt: 'Capa do carrossel de transparência e alergênicos Aura Granola',
            status: 'pending',
            safeBadge: 'Carrossel • Slide 2 Autônomo',
            caption: 'A gente não tritura a castanha para disfarçar a quantidade nem esconde alergênico em letra minúscula. Arraste para ver por dentro o que muda quando essa clareza aparece na frente e no verso do pacote.',
            rationale: 'Carrossel pensado para gerar salvamentos, com o segundo slide funcionando como uma segunda capa.'
          },
          {
            id: 'aura-4',
            title: 'Post 04 • Mel & Castanha (Manhã)',
            schedule: 'Dom • 09h30',
            img: './aura-granola/canva-previews/v2/feed_04.png',
            alt: 'Post sabor Mel e Castanha-do-Pará no café da manhã',
            status: 'approved',
            safeBadge: 'Alergênicos Conferidos',
            caption: 'Iogurte natural gelado, fruta da estação e duas colheres generosas de Mel & Castanha-do-Pará. A aveia tostada e as castanhas inteiras continuam crocantes até a última colherada. (Contém aveia e castanha-do-pará).',
            rationale: 'Desperta vontade de café da manhã com ficha sensorial simples.'
          },
          {
            id: 'aura-5',
            title: 'Post 05 • Ritual em Zigue-Zague',
            schedule: 'Ter • 12h00',
            img: './aura-granola/canva-previews/v2/feed_05.png',
            alt: 'Post zigue-zague Café, Almoço e Lanche Aura Granola',
            status: 'approved',
            safeBadge: 'Voz Autoral Alinhada',
            caption: 'Três sabores para o dia inteiro: Mel & Castanha no café da manhã, Tomate Seco & Amendoim sobre a salada do almoço e Cacau 70% & Coco na pausa do café da tarde. Qual dos três falta na sua despensa?',
            rationale: 'Cria um respiro de alto contraste no centro da grade 3×3 e reforça as três ocasiões de consumo.'
          },
          {
            id: 'aura-6',
            title: 'Post 06 • Cacau 70% & Coco (Lanche)',
            schedule: 'Qui • 16h30',
            img: './aura-granola/canva-previews/v2/feed_06.png',
            alt: 'Post sabor Cacau 70% e Coco Crocante com café coado',
            status: 'pending',
            safeBadge: 'Pasta de Tâmaras • Seguro',
            caption: 'Cacau alcalino intenso, nibs crocantes, lascas tostadas de coco e dulçor equilibrado apenas com pasta de tâmaras. Feita para acompanhar o café coado da tarde ou um leite vegetal bem gelado, sem pesar.',
            rationale: 'Valoriza o dulçor natural das tâmaras sem usar alegação nutricional sem laudo.'
          },
          {
            id: 'aura-7',
            title: 'Post 07 • Carrossel B2B Empórios (4 slides)',
            schedule: 'Seg • 14h00',
            img: './aura-granola/canva-previews/v2/feed_07.png',
            slides: [
              './aura-granola/canva-previews/v2/feed_07.png',
              './aura-granola/canva-previews/v2/feed_07_s2.png',
              './aura-granola/canva-previews/v2/feed_07_s3.png',
              './aura-granola/canva-previews/v2/feed_07_s4.png'
            ],
            alt: 'Capa do carrossel comercial B2B Aura Granola para empórios e cafeterias',
            status: 'approved',
            safeBadge: 'Pronto para Venda B2B',
            caption: 'A faixa vertical facilita a leitura à distância e a janela em arco mostra os grãos logo na primeira olhada. Nossa linha de três sabores funciona ao lado de cafés especiais, geladeiras de iogurtes e padarias artesanais. Peça a lâmina comercial no WhatsApp.',
            rationale: 'Abre conversas comerciais com empórios sugerindo pontos de exposição concretos.'
          },
          {
            id: 'aura-8',
            title: 'Post 08 • Conservação & Pós-Venda',
            schedule: 'Qua • 17h30',
            img: './aura-granola/canva-previews/v2/feed_08.png',
            alt: 'Post sobre picote superior, zíper hermético e kit pós-venda da Aura Granola',
            status: 'approved',
            safeBadge: 'Unboxing & Recompra',
            caption: 'Todo o cuidado do forno continua depois que o pacote chega na sua casa: picote na primeira abertura, zíper firme para manter a crocância e um QR Code no cartão para repor a sua fornada pelo WhatsApp.',
            rationale: 'Mostra a abertura limpa com picote funcional e incentiva a recompra com o cupom FORNADA10.'
          },
          {
            id: 'aura-9',
            title: 'Post 09 • Kit Trio do Dia',
            schedule: 'Sáb • 10h00',
            img: './aura-granola/canva-previews/v2/feed_09.png?v=20261205',
            alt: 'Post de oferta Kit Trio com os três sabores Aura Granola',
            status: 'pending',
            safeBadge: 'Pronto para Publicar',
            caption: 'Leve os três sabores juntos no Kit Trio com pacotes de 250g, garantindo café da manhã, almoço e lanche na despensa com a fornada fresca da semana. Chame pelo link da bio ou no WhatsApp.',
            rationale: 'Fecha a grade 3×3 incentivando a compra dos três pacotes juntos.'
          }
        ]
      },

      brisa: {
        name: 'Brisa Viva Kombucha',
        handle: '@brisavivakombucha',
        cycle: 'Ciclo Mensal • 9 posts 4:5 (15 lâminas)',
        assistantName: 'BrisaBot (Assistente Brisa)',
        riskExample: '"Bebida <span class="risk-mark">anti-inflamatória</span> que <span class="risk-mark">regula o intestino</span> e blinda sua <span class="risk-mark">imunidade</span>."',
        riskReason: 'Bebidas comuns não podem prometer efeito terapêutico ou melhora na imunidade sem aprovação regulatória específica.',
        safeExample: '"Cor rubi de infusão botânica, acidez limpa e micro-bolhas finas da segunda fermentação. Sirva bem gelada entre 1 °C e 8 °C."',
        safeNote: 'Troca as alegações proibidas pelo frescor da bebida, pela cor natural e pelo jeito certo de servir.',
        posts: [
          {
            id: 'brisa-1',
            title: 'Post 01 • Hibisco Botânica (Refração)',
            schedule: 'Seg • 12h00',
            img: './brisa-viva-kombucha/canva-previews/v3/feed_01.png',
            alt: 'Post 1 Brisa Viva Hibisco Botânica no copo com tipografia em camadas',
            status: 'approved',
            safeBadge: 'Cor Natural • Conferido',
            caption: 'Cor rubi da flor de hibisco infusionada no chá verde vivo, sem corantes, sem aromatizantes e sem atalhos na fermentação. Sirva bem gelada sobre gelo entre 1 °C e 8 °C. Não contém glúten.',
            rationale: 'Abre o ciclo mostrando a bebida no copo canelado com leitura rápida do sabor.'
          },
          {
            id: 'brisa-2',
            title: 'Post 02 • Chá Verde & Hortelã (Servindo)',
            schedule: 'Qua • 15h30',
            img: './brisa-viva-kombucha/canva-previews/v3/feed_02.png',
            alt: 'Post 2 Brisa Viva servindo garrafa gelada com tampa coroa de Chá Verde e Hortelã',
            status: 'pending',
            safeBadge: 'Cadeia Fria • Conferido',
            caption: 'Folhas inteiras de Camellia sinensis maceradas com hortelã fresca até ganhar uma perlage fina na segunda fermentação. Leve, seca e aromática entre 2 °C e 6 °C. Nunca agite antes de abrir.',
            rationale: 'Apresenta a garrafa de 350 ml com tampa coroa e o jeito certo de servir.'
          },
          {
            id: 'brisa-3',
            title: 'Post 03 • Carrossel Cadeia Fria (4 lâminas)',
            schedule: 'Sex • 11h30',
            img: './brisa-viva-kombucha/canva-previews/v3/feed_03.png',
            slides: [
              './brisa-viva-kombucha/canva-previews/v3/feed_03.png',
              './brisa-viva-kombucha/canva-previews/v3/feed_03_s2.png',
              './brisa-viva-kombucha/canva-previews/v3/feed_03_s3.png',
              './brisa-viva-kombucha/canva-previews/v3/feed_03_s4.png'
            ],
            alt: 'Capa do carrossel Guia de Cadeia Fria Brisa Viva Kombucha',
            status: 'pending',
            safeBadge: 'Carrossel • Slide 2 Autônomo',
            caption: 'A kombucha viva continua fermentando se ficar na prateleira quente. Manter entre 1 °C e 8 °C segura a acidez equilibrada e preserva as micro-bolhas finas até a abertura. Salve este guia.',
            rationale: 'Carrossel educativo pensado para gerar salvamentos em casa e nos empórios parceiros.'
          },
          {
            id: 'brisa-4',
            title: 'Post 04 • Gengibre & Limão Contra Luz',
            schedule: 'Dom • 11h00',
            img: './brisa-viva-kombucha/canva-previews/v3/feed_04.png',
            alt: 'Post 4 Macro contra luz de rodelas de limão siciliano, gengibre e hortelã',
            status: 'approved',
            safeBadge: 'Sem Aromatizantes',
            caption: 'A picância limpa no final do gole vem da raiz fresca de gengibre cortada no lote, e não de extratos prontos. Misturada com limão siciliano espremido na hora, vai para a garrafa entre 1 °C e 8 °C.',
            rationale: 'Respiro sensorial sem garrafa na cena para variar o ritmo da grade 3×3.'
          },
          {
            id: 'brisa-5',
            title: 'Post 05 • Zigue-Zague 4 Sabores',
            schedule: 'Ter • 16h00',
            img: './brisa-viva-kombucha/canva-previews/v3/feed_05.png',
            alt: 'Post 5 Zigue-Zague gráfico com os quatro sabores Brisa Viva sobre Pinho Profundo',
            status: 'approved',
            safeBadge: 'Voz Botânica Alinhada',
            caption: 'Quatro combinações feitas a partir do mesmo chá verde em segunda fermentação: Rubi (Hibisco), Solar (Maracujá & Cúrcuma), Cítrico (Gengibre & Limão) e Herbal (Chá Verde & Hortelã).',
            rationale: 'Pausa escura no centro exato do feed para separar os blocos visuais.'
          },
          {
            id: 'brisa-6',
            title: 'Post 06 • Maracujá & Cúrcuma Submersa',
            schedule: 'Qui • 17h00',
            img: './brisa-viva-kombucha/canva-previews/v3/feed_06.png',
            alt: 'Post 6 Garrafa Brisa Viva Maracujá e Cúrcuma submersa entre bolhas e fruto',
            status: 'pending',
            safeBadge: 'Sem Alegação Clínica',
            caption: 'Polpa azeda de maracujá equilibrada pelo aroma dourado da cúrcuma fresca ralada. Uma bebida refrescante para a pausa da tarde bem gelada, sem promessas milagrosas.',
            rationale: 'Mostra as bolhas na água fria sem usar termos médicos ou promessas proibidas.'
          },
          {
            id: 'brisa-7',
            title: 'Post 07 • Carrossel B2B Empórios (4 lâminas)',
            schedule: 'Seg • 14h00',
            img: './brisa-viva-kombucha/canva-previews/v3/feed_07.png',
            slides: [
              './brisa-viva-kombucha/canva-previews/v3/feed_07.png',
              './brisa-viva-kombucha/canva-previews/v3/feed_07_s2.png',
              './brisa-viva-kombucha/canva-previews/v3/feed_07_s3.png',
              './brisa-viva-kombucha/canva-previews/v3/feed_07_s4.png'
            ],
            alt: 'Post 7 Carrossel comercial B2B com lineup de 4 garrafas Brisa Viva',
            status: 'approved',
            safeBadge: 'Pronto para Venda B2B',
            caption: 'Na porta da geladeira, quem decide a compra escolhe rápido pelo que lê no rótulo. O papel branco e a faixa colorida por sabor ajudam a girar rápido em cafés e empórios.',
            rationale: 'Abre negociações com cafeterias, bistrôs sem álcool e empórios refrigerados.'
          },
          {
            id: 'brisa-8',
            title: 'Post 08 • Sol Duro & Carta Sem Álcool',
            schedule: 'Qua • 18h00',
            img: './brisa-viva-kombucha/canva-previews/v3/feed_08.png',
            alt: 'Post 8 Garrafa Gengibre e Limão Siciliano com sombra prismática sob sol duro',
            status: 'approved',
            safeBadge: 'MAPA IN 41 Conferida',
            caption: 'Em taça alta com gelo ou direto da garrafa bem gelada na volta da rua: fermentação viva em duas etapas, traços naturais dentro da norma (≤ 0,5% v/v) e cafeína natural do chá verde.',
            rationale: 'Mostra o consumo fora de casa e a entrada em cartas de bebidas sem álcool.'
          },
          {
            id: 'brisa-9',
            title: 'Post 09 • Caixa Degustação no Gelo (4 × 350 ml)',
            schedule: 'Sáb • 10h30',
            img: './brisa-viva-kombucha/canva-previews/v3/feed_09.png',
            alt: 'Post 9 Caixa de madeira com gelo triturado, hortelã fresca e os quatro sabores atuais Brisa Viva 350 ml',
            status: 'pending',
            safeBadge: 'Pronto para Publicar',
            caption: 'Experimente os quatro sabores de uma vez na Caixa Degustação: Hibisco, Maracujá & Cúrcuma, Gengibre & Limão e Chá Verde & Hortelã chegam gelados na sua porta.',
            rationale: 'Fecha o ciclo com a foto na caixa de gelo e chamada direta para pedido.'
          }
        ]
      },

      brasa: {
        name: 'Brasa Nobre Burger',
        handle: '@brasanobre.burger',
        cycle: 'Curadoria Contínua • 9 posts 4:5 do mês',
        assistantName: 'Assistente Brasa',
        riskExample: '"Nosso Duplo Smash <span class="risk-mark">fit</span> é 100% <span class="risk-mark">sem glúten</span> com <span class="risk-mark">cheddar inglês</span> e maionese de ovo cru."',
        riskReason: 'A cozinha e a parrilla são compartilhadas e não garantem ausência de glúten; a legislação também pede ovo pasteurizado e queijo cheddar maturado de verdade.',
        safeExample: '"Costela e acém de 180g (in natura) selados na parrilla a 320 °C em lenha de macieira, com cheddar maturado fatiado e entrega térmica sem taxa."',
        safeNote: 'Valoriza a técnica de fogo, o peso in natura declarado, as madeiras frutíferas e os avisos de alergênicos.',
        posts: [
          {
            id: 'brasa-1',
            title: 'Post 01 • Costela em Fogo Vivo',
            schedule: 'Ter • 18h30',
            img: './brasa-nobre-burger/canva-previews/v2/feed_01.png',
            alt: 'Poster editorial Costela em Fogo Vivo 4:5 Brasa Nobre',
            status: 'approved',
            safeBadge: 'Peso Declarado • 180g',
            caption: 'Costela bovina e acém de 180g moídos no dia, selados na parrilla a 320 °C sob lenha de macieira com cheddar maturado fatiado e base pasteurizada.',
            rationale: 'Pôster noturno em 4:5 com título limpo sobre o hambúrguer e o peso in natura explícito.'
          },
          {
            id: 'brasa-2',
            title: 'Post 02 • Nobre Gorgonzola Real',
            schedule: 'Qua • 19h00',
            img: './brasa-nobre-burger/canva-previews/v2/feed_02.png',
            alt: 'Post em Creme Pergaminho destacando gorgonzola legítimo zero amido',
            status: 'approved',
            safeBadge: 'Queijo Real • Sem Amido',
            caption: 'Costela e ponta de peito de 180g em carvalho tostado, creme de queijo gorgonzola legítimo, cebola roxa na brasa e um fio de mel silvestre.',
            rationale: 'Contraste claro em Pergaminho mostrando a procedência dos queijos e a regra sobre o mel.'
          },
          {
            id: 'brasa-3',
            title: 'Post 03 • Carrossel Guia da Parrilla',
            schedule: 'Qui • 18h00',
            img: './brasa-nobre-burger/canva-previews/v2/feed_03.png',
            slides: [
              './brasa-nobre-burger/canva-previews/v2/feed_03.png',
              './brasa-nobre-burger/canva-previews/v2/feed_03_s2.png',
              './brasa-nobre-burger/canva-previews/v2/feed_03_s3.png',
              './brasa-nobre-burger/canva-previews/v2/feed_03_s4.png'
            ],
            alt: 'Capa de carrossel 4 segundos que definem a crosta Maillard',
            status: 'approved',
            safeBadge: 'Carrossel 4 Slides',
            caption: 'Quatro segundos a 320 °C separam uma crosta Maillard firme de uma carne cozida no próprio caldo. Deslize e veja os três tempos da nossa grelha.',
            rationale: 'Explica a técnica de cozinha e usa o segundo slide como uma capa independente.'
          },
          {
            id: 'brasa-4',
            title: 'Post 04 • Duplo Smash Carvão (2×90g)',
            schedule: 'Sex • 18h30',
            img: './brasa-nobre-burger/canva-previews/v2/feed_04.png',
            alt: 'Post Duplo Smash Carvão com dupla camada de cheddar maturado fatiado',
            status: 'approved',
            safeBadge: 'Cheddar Maturado Real',
            caption: 'Dois discos prensados de acém e peito (2×90g = 180g in natura), dupla camada de cheddar maturado fatiado e picles artesanal da casa.',
            rationale: 'Padroniza o queijo usado no sanduíche para evitar confusão com coberturas saborizadas.'
          },
          {
            id: 'brasa-5',
            title: 'Post 05 • Bastidores da Brasa a 320 °C',
            schedule: 'Sáb • 17h30',
            img: './brasa-nobre-burger/canva-previews/v2/feed_05.png',
            alt: 'Hambúrguer na parrilla sobre labaredas reais na Brasa Nobre',
            status: 'approved',
            safeBadge: 'Voz Sensorial • Conferida',
            caption: 'Não existe tempero que imite o carvão aceso às 17h. É daí que vem o aroma limpo de brasa na carne, sem aditivos líquidos.',
            rationale: 'Mostra o preparo direto na grelha antes da abertura noturna do salão.'
          },
          {
            id: 'brasa-6',
            title: 'Post 06 • Cardápio & Alergênicos',
            schedule: 'Dom • 18h00',
            img: './brasa-nobre-burger/canva-previews/v2/feed_06.png',
            alt: 'Tabela editorial com os 5 cortes oficiais e aviso de alergênicos',
            status: 'approved',
            safeBadge: 'Alergênicos Claros',
            caption: 'Cinco cortes no cardápio, com o peso in natura declarado e avisos claros de glúten, lactose, ovo pasteurizado, mostarda e traços de soja.',
            rationale: 'Passa segurança para quem tem alergias sem inventar preços nem promessas médicas.'
          },
          {
            id: 'brasa-7',
            title: 'Post 07 • Defumado 8h em Nogueira',
            schedule: 'Qua • 18h30',
            img: './brasa-nobre-burger/canva-previews/v2/feed_07.png',
            slides: [
              './brasa-nobre-burger/canva-previews/v2/feed_07.png',
              './brasa-nobre-burger/canva-previews/v2/feed_07_s2.png',
              './brasa-nobre-burger/canva-previews/v2/feed_07_s3.png',
              './brasa-nobre-burger/canva-previews/v2/feed_07_s4.png'
            ],
            alt: 'Carrossel 8 horas em lenha de nogueira do Defumado da Casa',
            status: 'approved',
            safeBadge: 'Pit Smoker 8h • 220g',
            caption: 'Costela de 180g somada a brisket bovino defumado por 8 horas em lenha de nogueira, queijo gouda derretido e barbecue artesanal de café e rapadura.',
            rationale: 'Carrossel de quatro slides mostrando o tempo lento de defumação no pit smoker.'
          },
          {
            id: 'brasa-8',
            title: 'Post 08 • Caixa Térmica Sem Taxa',
            schedule: 'Qui • 19h00',
            img: './brasa-nobre-burger/canva-previews/v2/feed_08.png',
            alt: 'Caixa preta estruturada com selo BN e micro-respiro térmico',
            status: 'approved',
            safeBadge: 'Delivery Próprio',
            caption: 'A caixa em cartolina estruturada preta tem um micro-respiro lateral que libera o excesso de vapor e entrega o brioche crocante no pedido direto pelo WhatsApp.',
            rationale: 'Incentiva clientes dos aplicativos a pedirem direto no WhatsApp sem acréscimos.'
          },
          {
            id: 'brasa-9',
            title: 'Post 09 • Manifesto em Pergaminho',
            schedule: 'Sex • 18h00',
            img: './brasa-nobre-burger/canva-previews/v2/feed_09.png',
            alt: 'Poster claro em Creme Pergaminho com logotipo oficial e selo circular BN',
            status: 'pending',
            safeBadge: 'Pronto para Fixar',
            caption: 'Fogo real. Zero atalhos. Terça a domingo, das 18h às 23h30, com moagem fresca do dia e atendimento direto no WhatsApp (21) 97570-6391.',
            rationale: 'Peça fixa para o topo da grade semanal com o horário e o contato sempre à mão.'
          }
        ]
      }
    },

    /* ----------------------------------------------------------------------
       ABA 2 — PALCO DE SABORES EM CAMADAS Z (BRISA VIVA • 4 GARRAFAS ATUAIS)
       Todas as 4 imagens conferidas visualmente (rótulo branco botânico atual)
       ---------------------------------------------------------------------- */
    zStageOrder: ['hibisco', 'maracuja', 'gengibre', 'chaverde'],

    zStageScenes: {
      hibisco: {
        index: 'Sabor 1 / 4',
        title: 'Hibisco & Frutas Vermelhas',
        giantWord: 'HIBISCO',
        typeColor: 'rgba(255, 228, 236, 0.88)',
        glow: 'rgba(244, 63, 94, 0.62)',
        bg: 'radial-gradient(62% 58% at 50% 44%, #9F1239 0%, #4C0519 56%, #1B040C 100%)',
        productImg: './assets/cutouts/brisa_v2_hibisco.png',
        productAlt: 'Garrafa gelada Brisa Viva Kombucha sabor Hibisco e Frutas Vermelhas 350 ml',
        headline: 'Rubi de flor de hibisco com acidez limpa e final seco.',
        copy: 'A cor da flor de hibisco tinge o vidro gelado com luz de recorte por trás da garrafa, enquanto as letras gigantes ao fundo criam profundidade na tela.',
        portalUrl: './brisa-viva-kombucha/portal-demo.html',
        specs: {
          lighting: 'Contraluz rubi no vidro',
          atmosphere: 'Botânica Translúcida',
          notes: 'Floral seco & frutas vermelhas',
          typeface: 'Gloock + Instrument Serif'
        }
      },
      maracuja: {
        index: 'Sabor 2 / 4',
        title: 'Maracujá & Cúrcuma',
        giantWord: 'MARACUJÁ',
        typeColor: 'rgba(255, 243, 214, 0.88)',
        glow: 'rgba(245, 158, 11, 0.6)',
        bg: 'radial-gradient(64% 58% at 50% 44%, #B45309 0%, #4A1D06 58%, #1C0B02 100%)',
        productImg: './assets/cutouts/brisa_v2_maracuja.png',
        productAlt: 'Garrafa gelada Brisa Viva Kombucha sabor Maracujá e Cúrcuma 350 ml',
        headline: 'Acidez solar equilibrada pelo toque terroso da cúrcuma.',
        copy: 'Quando você muda para o maracujá, a luz do fundo esquenta para âmbar e destaca as gotículas de água na garrafa gelada.',
        portalUrl: './brisa-viva-kombucha/portal-demo.html',
        specs: {
          lighting: 'Halo âmbar solar (3400K)',
          atmosphere: 'Calor Tropical Limpo',
          notes: 'Cítrico macio & cúrcuma fresca',
          typeface: 'Gloock + Instrument Serif'
        }
      },
      gengibre: {
        index: 'Sabor 3 / 4',
        title: 'Gengibre & Limão Siciliano',
        giantWord: 'GENGIBRE',
        typeColor: 'rgba(236, 252, 203, 0.88)',
        glow: 'rgba(132, 204, 22, 0.56)',
        bg: 'radial-gradient(62% 58% at 50% 44%, #4D7C0F 0%, #1F3609 56%, #0D1804 100%)',
        productImg: './assets/cutouts/brisa_v2_gengibre.png',
        productAlt: 'Garrafa gelada Brisa Viva Kombucha sabor Gengibre e Limão Siciliano 350 ml',
        headline: 'Frescor cítrico com picância leve de gengibre ralado.',
        copy: 'O fundo verde-lima dá contraste direto ao rótulo branco, destacando a acidez do limão siciliano e da raiz de gengibre sem exageros.',
        portalUrl: './brisa-viva-kombucha/portal-demo.html',
        specs: {
          lighting: 'Luz fria cítrica difusa',
          atmosphere: 'Frescor Cítrico',
          notes: 'Limão siciliano & raiz fresca',
          typeface: 'Gloock + Instrument Serif'
        }
      },
      chaverde: {
        index: 'Sabor 4 / 4',
        title: 'Chá Verde & Hortelã',
        giantWord: 'CHÁ VERDE',
        typeColor: 'rgba(209, 250, 229, 0.88)',
        glow: 'rgba(16, 185, 129, 0.56)',
        bg: 'radial-gradient(62% 58% at 50% 44%, #047857 0%, #063B2C 56%, #031B14 100%)',
        productImg: './assets/cutouts/brisa_v2_chaverde.png',
        productAlt: 'Garrafa gelada Brisa Viva Kombucha sabor Chá Verde e Hortelã 350 ml',
        headline: 'Notas herbais limpas e refrescância para o dia todo.',
        copy: 'O verde-esmeralda fecha a família de quatro rótulos com a mesma tipografia e uma faixa de cor fácil de reconhecer na geladeira.',
        portalUrl: './brisa-viva-kombucha/portal-demo.html',
        specs: {
          lighting: 'Contraluz esmeralda limpa',
          atmosphere: 'Herbal Contemporâneo',
          notes: 'Folha fresca & final seco',
          typeface: 'Gloock + Instrument Serif'
        }
      }
    },

    riskPatterns: [
      { regex: '(?<![\\p{L}\\p{N}])(detox|desintoxic[\\p{L}]*)(?![\\p{L}\\p{N}])', label: 'termo "detox"' },
      { regex: '(?<![\\p{L}\\p{N}])(emagrec[\\p{L}]*|seca barriga|queima gordura)(?![\\p{L}\\p{N}])', label: 'promessa de emagrecimento' },
      { regex: '(?<![\\p{L}\\p{N}])(anti-?inflamat[óo]ri[\\p{L}]*|desinflama[\\p{L}]*)(?![\\p{L}\\p{N}])', label: 'alegação anti-inflamatória' },
      { regex: '(?<![\\p{L}\\p{N}])(cura[\\p{L}]*|tratamento|medicinal|milagros[oa])(?![\\p{L}\\p{N}])', label: 'alegação terapêutica/cura' },
      { regex: '(?<![\\p{L}\\p{N}])(imunidade|imune|regula[\\p{L}]* o? ?intestino|probi[óo]tic[\\p{L}]*)(?![\\p{L}\\p{N}])', label: 'alegação funcional sem registro' },
      { regex: '(?<![\\p{L}\\p{N}])(termog[êe]nic[\\p{L}]*|desincha[\\p{L}]*|zero a[çc][úu]car|sem gl[úu]ten)(?![\\p{L}\\p{N}])', label: 'alegação regulada sem laudo' },
      { regex: '(?<![\\p{L}\\p{N}])(explos[ãa]o de sabores|pr[óo]ximo n[íi]vel|solu[çc][ãa]o inovadora|incr[íi]veis e exclusivas)(?![\\p{L}\\p{N}])', label: 'clichê genérico' }
    ]
  };
})();
