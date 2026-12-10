/* ═══════════════════════════════════════════════════════════
   ArkBox360 — site
   Configuração, i18n (PT/EN), carrossel, progresso e trailers.
   ═══════════════════════════════════════════════════════════ */

/* ────────────────────────────────────────────────────────────
   CONFIGURAÇÃO — edite aqui, não precisa mexer no resto.
   ──────────────────────────────────────────────────────────── */
const CONFIG = {
  /* Doações */
  pixKey: "",          // Sua chave Pix (ex.: e-mail, celular, CPF/CNPJ ou chave aleatória). Deixe "" se ainda não configurou.
  pixKeyType: "",      // Tipo da chave: "E-mail", "Celular", "CPF", "CNPJ" ou "Aleatória"
  pixQr: "",           // Caminho da imagem do QR Code estático (ex.: "assets/pix-qr.png"). Gere no app do banco e salve em site/assets/.
  paypalMe: "",        // Usuário do PayPal.me (ex.: "arkbox360" → https://paypal.me/arkbox360). Deixe "" se ainda não tem.
  kofi: "",            // Usuário do Ko-fi (ex.: "arkbox360" → https://ko-fi.com/arkbox360). Deixe "" se ainda não tem.
  apoiaSe: "",         // URL da campanha no Apoia.se (ex.: "https://apoia.se/arkbox360"). Deixe "" se ainda não tem.

  /* Meta de doação para o lançamento público.
     amountUsd: meta em dólar (EN mostra exatamente esse valor; PT mostra convertida em reais).
     raisedBrl: total arrecadado, somado em reais (Pix, PayPal, Ko-fi, Apoia.se) — atualize à mão.
     brlPerUsd: quantos R$ valem US$ 1; ajuste quando o câmbio mudar.
     amountUsd: 0 esconde a meta do site. */
  goal: { amountUsd: 1000, raisedBrl: 0, brlPerUsd: 5.5, supporters: 0, updated: "2026-12-10" },

  /* Progresso do projeto (anel de conclusão) */
  completion: { done: 10, total: 18 }, // realista (10/dez/2026): M0–M9 validados no console; M10 (30 FPS sob carga) e M11 (validação final) em andamento; total = M0–M11 + fases P3–P8 de paridade (docs/08)

  /* Galeria — curadoria em assets/gallery-curated/, em ordem de evolução
     do projeto (01 = captura mais antiga, 10 = mais recente; documentação
     operacional no repo ArkBox360). A de 07/dez foi removida (HUD 60 FPS, fora da
     meta de 30). Buffers de debug de assets/gallery/ fora da galeria ao vivo.
     Cada item: { src, pt: "legenda em português", en: "legend in English" } */
  gallery: [
    { src: "assets/gallery-curated/01_2026-12-08_menu-ilha.jpg",
      pt: "08/dez/2026 · Menu principal sobre a ilha — palmeiras e água turquesa.",
      en: "Dec 8, 2026 · Main menu over the island — palm trees and turquoise water." },
    { src: "assets/gallery-curated/02_2026-12-08_dia-selva-lanca-primeira-pessoa.jpg",
      pt: "08/dez/2026 · Selva durante o dia — lança em primeira pessoa e vegetação densa.",
      en: "Dec 8, 2026 · Jungle by day — first-person spear and dense foliage." },
    { src: "assets/gallery-curated/03_2026-12-08_por-do-sol-costa-dodo.jpg",
      pt: "08/dez/2026 · Pôr do sol na costa, com dodo entre as palmeiras.",
      en: "Dec 8, 2026 · Sunset on the coast, with a dodo among the palms." },
    { src: "assets/gallery-curated/04_2026-12-08_noite-palmeiras-estrelas.jpg",
      pt: "08/dez/2026 · Noite sob as palmeiras — céu estrelado da ilha.",
      en: "Dec 8, 2026 · Night under the palms — the island's starry sky." },
    { src: "assets/gallery-curated/05_2026-12-08_praia-tarde-limpa.jpg",
      pt: "08/dez/2026 · Praia em tarde limpa — areia e água sem curvas de nível.",
      en: "Dec 8, 2026 · Clean afternoon beach — sand and water without contour bands." },
    { src: "assets/gallery-curated/06_2026-12-08_por-do-sol-selva-palmeiras.jpg",
      pt: "08/dez/2026 · Selva ao pôr do sol — céu quente entre palmeiras.",
      en: "Dec 8, 2026 · Jungle at sunset — warm sky between palm trees." },
    { src: "assets/gallery-curated/07_2026-12-08_por-do-sol-praia-sul-terceira-pessoa.jpg",
      pt: "08/dez/2026 · Sobrevivente na praia sul ao pôr do sol, com halo no horizonte.",
      en: "Dec 8, 2026 · Survivor on the south beach at sunset, halo on the horizon." },
    { src: "assets/gallery-curated/08_2026-12-09_praia-sul-primeira-pessoa-espuma.jpg",
      pt: "09/dez/2026 · Praia sul em primeira pessoa — espuma contínua na linha d'água.",
      en: "Dec 9, 2026 · South beach in first person — continuous foam along the waterline." },
    { src: "assets/gallery-curated/09_2026-12-09_praia-sul-beira-dagua.jpg",
      pt: "09/dez/2026 · Praia sul na segunda amostra da rodada 44c — beira d'água sem degraus.",
      en: "Dec 9, 2026 · South beach, second 44c sample — smooth waterline, no banding steps." },
    { src: "assets/gallery-curated/10_2026-12-10_praia-entardecer-terceira-pessoa.jpg",
      pt: "10/dez/2026 · Praia ao entardecer em terceira pessoa — captura via HDMI na rodada de 10/dez.",
      en: "Dec 10, 2026 · Beach at dusk in third person — HDMI capture from the Dec 10 run." },
  ],

  /* Trailers — cada item: { titlePt, titleEn, descPt, descEn } + UMA fonte:
     local: "assets/gallery/...mp4" (poster opcional via poster: "...jpg"),
     ou youtube: "ID do vídeo (ex.: dQw4w9WgXcQ)".
     Deixe [] para mostrar o aviso "trailers em breve". */
  trailers: [
    { local: "assets/gallery/gameplay-console-2026-12-07.mp4",
      poster: "assets/gallery/gameplay-console-2026-12-07-poster.jpg",
      titlePt: "Gameplay no console — selva de dia à noite no oceano (07/dez/2026)",
      titleEn: "Console gameplay — daytime jungle to ocean night (Dec 7, 2026)",
      descPt: "Quase 3 minutos em primeira pessoa com a lança na selva e na praia da ilha, dinossauros ao redor e o ciclo avançando até a noite no oceano. Gravado direto do Xbox 360, sem edição. Protótipo em desenvolvimento: muita coisa ainda a ajustar e melhorar — incluindo o FPS, que ainda não bateu a meta de 30 (o contador aparece no HUD).",
      descEn: "Almost 3 minutes in first person with the spear through the island's jungle and beach, dinosaurs around, and the cycle running into ocean night. Recorded straight from the Xbox 360, unedited. Work-in-progress prototype: plenty still to fix and improve — including FPS, which hasn't hit the 30 FPS target yet (watch the counter in the HUD)." },
  ],
};

/* ────────────────────────────────────────────────────────────
   Dicionário i18n
   ──────────────────────────────────────────────────────────── */
const I18N = {
  pt: {
    "nav.projeto": "O Projeto",
    "nav.recursos": "Recursos",
    "nav.galeria": "Galeria",
    "nav.trailers": "Trailers",
    "nav.roadmap": "Roadmap",
    "nav.apoie": "Apoie",
    "nav.cta": "Apoie o projeto",

    "hero.badge1": "Homebrew",
    "hero.badge2": "Xbox 360",
    "hero.badge3": "100% Offline",
    "hero.badge4": "BYOA",
    "hero.title": "ARK: Survival Evolved<br><em>no Xbox 360</em>",
    "hero.sub": "Um projeto homebrew que recria a experiência de sobrevivência de ARK nativamente no console — engine própria, sem servidor, sem loja. Só você, os dinossauros e um console de 2005.",
    "hero.cta1": "Apoie o projeto",
    "hero.cta2": "Veja o jogo rodando",
    "hero.caption": "Captura real do protótipo rodando em hardware Xbox 360.",
    "hero.start": "Pressione START",
    "goal.kicker": "Meta de lançamento",
    "goal.title": "Levar o ArkBox360 ao ar",
    "goal.heroLabel": "Meta para o lançamento",
    "goal.raised": "<b>{raised}</b> arrecadados de {amount}",
    "goal.supporters": " · {n} apoiadores",
    "goal.updated": "Atualizado em {date}",
    "goal.note": "Ao bater a meta, o projeto sai do laboratório: release público com guia de instalação passo a passo. Cada contribuição aproxima esse dia.",
    "goal.reached": "Meta batida! Obrigado — rumo ao lançamento.",
    "ach.label": "Conquista desbloqueada",
    "ach.title": "10 de 18 etapas concluídas",

    "progress.label": "do plano concluído",
    "progress.note": "{done} de {total} etapas do plano de porte validadas em hardware real.",

    "stats.m1": "etapas do plano concluídas",
    "stats.m2": "espécies jogáveis",
    "stats.m3": "FPS no Xbox 360 real",
    "stats.m4": "resolução nativa no console",

    "projeto.title": "O Projeto",
    "projeto.lead": "Por que colocar um jogo de mundo aberto de 2015 num console de 2005?",
    "projeto.p1": "O <strong>ArkBox360</strong> é a reimplementação de <em>ARK: Survival Evolved</em> para <strong>Xbox 360</strong>, com uma <strong>engine própria</strong> escrita do zero para tirar o máximo do hardware do console.",
    "projeto.p2": "O resultado é uma experiência <strong>single-player offline</strong> com o loop completo de sobrevivência: coletar, construir, domesticar, criar dinossauros, explorar cavernas e enfrentar bosses — tudo a 30 FPS, sem depender de nenhum servidor ou loja online.",
    "projeto.p3": "Cada marco só é dado como concluído depois de rodar em <strong>console real</strong>. Os detalhes técnicos ficam reservados até o lançamento.",
    "projeto.byoaTitle": "Modelo BYOA",
    "projeto.byoaP1": "<em>Bring Your Own Assets.</em> O projeto distribui <strong>apenas a engine e as ferramentas</strong>. Nenhum asset proprietário é distribuído.",
    "projeto.byoaP2": "Quem possui o jogo original usa uma ferramenta simples para preparar a própria cópia para o console. Você traz o jogo; a engine faz o resto.",

    "recursos.title": "O que já está jogável",
    "recursos.lead": "Cada recurso abaixo já roda em Xbox 360 real.",
    "recursos.c1t": "Loop de Sobrevivência",
    "recursos.c1p": "Vida, stamina, oxigênio, fome, sede e peso. Fogueira, culinária, inventário, hotbar e câmera em 1ª/3ª pessoa com ciclo dia/noite.",
    "recursos.c2t": "95 Espécies & Domesticação",
    "recursos.c2p": "Dezenas de criaturas com comportamentos próprios, torpor e nocaute, domesticação, montarias — incluindo voo no Pteranodon — e habilidades especiais.",
    "recursos.c3t": "Construção Completa",
    "recursos.c3p": "Da palha ao metal e Tek: snap-grid, jangadas navegáveis, agricultura com irrigação e rede elétrica com geradores, geladeiras e auto-torretas.",
    "recursos.c4t": "Breeding",
    "recursos.c4p": "Acasalamento, ovos com incubação térmica, eclosão de filhotes, crescimento e imprinting — a progressão genética completa do ARK.",
    "recursos.c5t": "The Island & Bosses",
    "recursos.c5p": "Mapa com biomas, cavernas, artefatos colecionáveis, obeliscos e arenas de boss multi-fase.",
    "recursos.c6t": "Clima & Temperatura",
    "recursos.c6p": "Chuva, neblina, hipotermia e hipertermia com isolamento real por roupa e abrigo — o mundo reage a você.",
    "recursos.c7t": "Desempenho no Console",
    "recursos.c7p": "Mundo aberto vivo, com dezenas de dinossauros e estruturas ao mesmo tempo, rodando liso no hardware original.",
    "recursos.c8t": "Save/Load & Menus",
    "recursos.c8p": "Progresso salvo no console, menu principal completo, opções de dificuldade e áudio e instalação simples.",

    "galeria.title": "Galeria: evolução do projeto",
    "galeria.lead": "Capturas reais do protótipo rodando em Xbox 360, em ordem de evolução — da primeira captura de 07/dez/2026 à mais recente, de 10/dez/2026. Sem emulador, sem render de marketing: o que você vê é o Xenon de verdade.",
    "galeria.aria": "Galeria de capturas do jogo",
    "galeria.empty": "Nenhuma imagem na galeria ainda.",

    "trailers.title": "Trailers & Gameplay",
    "trailers.lead": "Gameplay gravado direto do console. Sem corte, sem truque — só o hardware de 2005 suando para segurar um ecossistema inteiro.",
    "trailers.soonTitle": "Trailers em breve",
    "trailers.soonText": "As gravações de gameplay direto do console chegam em breve. Enquanto isso, a galeria tem capturas reais.",
    "trailers.watch": "Assistir",

    "roadmap.title": "Roadmap",
    "roadmap.lead": "Dez de dezoito etapas concluídas no plano de porte completo — gameplay validado no console; desempenho e paridade total ainda em andamento.",
    "roadmap.m0t": "PoC Xenos",
    "roadmap.m0p": "Primeira imagem na GPU do console + primeiro Dodo animado.",
    "roadmap.m1t": "Gráficos & Áudio",
    "roadmap.m1p": "Base gráfica e de áudio rodando nativamente no console.",
    "roadmap.m2t": "Core Survival",
    "roadmap.m2p": "Stats de sobrevivência, fogueira, ciclo dia/noite, 1ª/3ª pessoa.",
    "roadmap.m3t": "Crafting & Construção",
    "roadmap.m3p": "XP, níveis, engrams, crafting e construção em palha e madeira.",
    "roadmap.m4t": "Criaturas, Taming & Montaria",
    "roadmap.m4p": "Criaturas animadas, comportamento, torpor, domesticação, assobio e voo.",
    "roadmap.m5t": "Terreno & Streaming",
    "roadmap.m5p": "Terreno, streaming do mundo, clima e temperatura.",
    "roadmap.m6t": "Infraestrutura",
    "roadmap.m6p": "Pedra e metal, jangadas, agricultura, rede elétrica e save/load persistente.",
    "roadmap.m7t": "100% das Criaturas",
    "roadmap.m7p": "Catálogo completo de espécies, habilidades especiais e armaduras de sela.",
    "roadmap.m8t": "Breeding & Exploração",
    "roadmap.m8p": "Acasalamento, incubação, filhotes, imprinting, Pursuits offline e Explorer Notes.",
    "roadmap.m9t": "Cavernas & Bosses",
    "roadmap.m9p": "6 cavernas, artefatos, 3 obeliscos, bosses multi-fase e recompensas Tek.",
    "roadmap.m10t": "Performance & Estabilidade",
    "roadmap.m10p": "Otimização e estabilidade sob carga — a meta de 30 FPS estáveis ainda não foi atingida.",
    "roadmap.m11t": "UX Final & BYOA 1-Clique",
    "roadmap.m11p": "Menus, pausa, controles e opções prontos; validação final e instalação simplificada em andamento.",
    "status.ok": "Validado",
    "status.wip": "Em andamento",
    "roadmap.nextTitle": "Próximos horizontes",
    "roadmap.n1": "Mundo maior, com mais vegetação e detalhes.",
    "roadmap.n2": "Polimento visual e desempenho: grama, pelagem, água, sombras, animações e a meta de 30 FPS estáveis.",
    "roadmap.n3": "Paridade de gameplay: biomas, spawns, receitas e pursuits.",
    "roadmap.n4": "Release público com guia de instalação passo a passo.",
    "future.title": "Depois do lançamento",
    "future.lead": "Ambições para quando a base estiver no ar. Sem data marcada — o lançamento vem primeiro.",
    "future.tag": "Em planejamento",
    "future.f1t": "Novos mapas",
    "future.f1p": "Outros mapas do universo ARK, com biomas, criaturas e desafios próprios.",
    "future.f2t": "Multiplayer local",
    "future.f2p": "Sobreviver em dupla no mesmo console, com tela dividida — do jeito clássico do Xbox 360.",
    "future.f3t": "Multiplayer online",
    "future.f3p": "Tribos com amigos em partidas online, cada um no seu console.",

    "tech.title": "Feito para o console",
    "tech.lead": "Um mundo aberto inteiro dentro de um console de 2005 — sem atalhos, sem emulação.",
    "tech.t1": "Escrita do zero para o Xbox 360. Sem engine de terceiros, sem camadas de compatibilidade.",
    "tech.t2": "Iluminação, sombras, terreno, água e interface renderizados em 720p nativo.",
    "tech.t3": "Feita para os três núcleos do Xenon trabalharem juntos.",
    "tech.t4": "Você traz a sua cópia do jogo; nenhum arquivo proprietário é distribuído.",
    "tech.t5": "Música e efeitos sonoros 3D nativos do console.",
    "tech.t6": "Cada recurso é testado em hardware real antes de ser anunciado.",

    "donate.title": "Apoie o projeto",
    "donate.lead": "Este é um projeto pessoal, tocado com teimosia nas horas vagas e validado em hardware real. Do Brasil ou de qualquer lugar do mundo — qualquer contribuição mantém a fogueira acesa, literalmente.",
    "donate.flagBR": "Brasil",
    "donate.flagIntl": "Internacional",
    "donate.flagRec": "Recorrente",
    "donate.pixTitle": "Pix — doação direta",
    "donate.pixP1": "Doação instantânea, sem intermediários e sem taxas. Aponte a câmera do seu banco ou copie a chave:",
    "donate.qrPlaceholder": "QR Code em configuração",
    "donate.copyBtn": "Copiar chave",
    "donate.pixKeyType": "Chave Pix:",
    "donate.intlTitle": "PayPal & Ko-fi",
    "donate.intlP1": "De fora do Brasil? Doe em dólar ou euro pelo PayPal, ou pague um café no Ko-fi — funciona em qualquer país:",
    "donate.paypalBtn": "Doar via PayPal",
    "donate.kofiBtn": "☕ Apoiar no Ko-fi",
    "donate.intlNote": "Sem conta PayPal? O Ko-fi aceita doação avulsa direto pelo navegador. Apoio recorrente também está disponível nos dois.",
    "donate.apoiaP1": "Prefere apoio mensal? Assine no Apoia.se — aceita cartão nacional e internacional, e você acompanha os bastidores do desenvolvimento:",
    "donate.apoiaBtn": "Apoiar no Apoia.se",
    "donate.apoiaNote": "Apoio mensal ajuda a planejar as próximas fases com previsibilidade.",
    "donate.fundsTitle": "O que o seu apoio financia",
    "donate.f1": "🎮 Consoles Xbox 360 (JTAG/RGH) e periféricos usados para desenvolvimento e testes em hardware real",
    "donate.f2": "💾 HDDs, pen drives e cabos para testar as builds no console",
    "donate.f3": "⏰ Horas de desenvolvimento nas noites e fins de semana do projeto",
    "donate.f4": "🔬 Equipamento de teste e medição",
    "donate.f5": "🌐 Hospedagem do site e distribuição do projeto",
    "donate.transparency": "Transparência: cada marco concluído é anunciado aqui, com capturas do console. Quem apoia recebe agradecimento público (no site e nos créditos do jogo) mediante pedido.",
    "donate.notConfigured": "em configuração",

    "legal.title": "Aviso legal",
    "legal.p1": "ArkBox360 é um <strong>projeto homebrew de fã, sem fins lucrativos</strong>. Nenhum asset proprietário é distribuído: ARK: Survival Evolved é marca e propriedade da Studio Wildcard / Grove Street Games, e Xbox 360 é marca da Microsoft. Este projeto <strong>não é afiliado, endossado ou financiado</strong> por nenhuma dessas empresas.",
    "legal.p2": "As doações destinam-se exclusivamente ao desenvolvimento deste projeto homebrew.",

    "footer.tagline": "De um Dodo animado a bosses multi-fase: um console de 2005 sobrevivendo a um mundo aberto de 2015.",
    "footer.docs": "Documentação",
    "footer.donate": "Apoie",
    "footer.copy": "Projeto homebrew BYOA. Nenhum asset proprietário distribuído. Sem afiliação com Studio Wildcard, Grove Street Games ou Microsoft.",

    "toast.copied": "Chave Pix copiada! Cole no app do seu banco.",
    "toast.copyFail": "Não foi possível copiar — copie a chave manualmente.",
  },

  en: {
    "nav.projeto": "The Project",
    "nav.recursos": "Features",
    "nav.galeria": "Gallery",
    "nav.trailers": "Trailers",
    "nav.roadmap": "Roadmap",
    "nav.apoie": "Support",
    "nav.cta": "Support the project",

    "hero.badge1": "Homebrew",
    "hero.badge2": "Xbox 360",
    "hero.badge3": "100% Offline",
    "hero.badge4": "BYOA",
    "hero.title": "ARK: Survival Evolved<br><em>on Xbox 360</em>",
    "hero.sub": "A homebrew project that recreates the ARK survival experience natively on the console — our own engine, no servers, no store. Just you, the dinosaurs and a 2005 console.",
    "hero.cta1": "Support the project",
    "hero.cta2": "See it running",
    "hero.caption": "Real capture of the prototype running on Xbox 360 hardware.",
    "hero.start": "Press START",
    "goal.kicker": "Launch goal",
    "goal.title": "Take ArkBox360 live",
    "goal.heroLabel": "Launch goal",
    "goal.raised": "<b>{raised}</b> raised of {amount}",
    "goal.supporters": " · {n} supporters",
    "goal.updated": "Updated {date}",
    "goal.note": "Once we hit the goal, the project leaves the lab: a public release with a step-by-step install guide. Every contribution brings that day closer.",
    "goal.reached": "Goal reached! Thank you — on to launch.",
    "ach.label": "Achievement unlocked",
    "ach.title": "10 of 18 plan stages complete",

    "progress.label": "of the plan complete",
    "progress.note": "{done} of {total} plan stages validated on real hardware.",

    "stats.m1": "plan stages complete",
    "stats.m2": "playable species",
    "stats.m3": "FPS on real Xbox 360",
    "stats.m4": "native resolution on console",

    "projeto.title": "The Project",
    "projeto.lead": "Why put a 2015 open-world game on a 2005 console?",
    "projeto.p1": "<strong>ArkBox360</strong> is a reimplementation of <em>ARK: Survival Evolved</em> for <strong>Xbox 360</strong>, with <strong>our own engine</strong> written from scratch to get the most out of the console hardware.",
    "projeto.p2": "The result is a <strong>single-player offline</strong> experience with the complete survival loop: gather, build, tame, breed dinosaurs, explore caves and face bosses — all at 30 FPS, with no dependency on any server or online store.",
    "projeto.p3": "Every milestone is only marked as done after running on a <strong>real console</strong>. Technical details stay under wraps until release.",
    "projeto.byoaTitle": "BYOA Model",
    "projeto.byoaP1": "<em>Bring Your Own Assets.</em> The project ships <strong>only the engine and tools</strong>. No proprietary assets are distributed.",
    "projeto.byoaP2": "If you own the original game, a simple tool prepares your own copy for the console. You bring the game; the engine does the rest.",

    "recursos.title": "What's already playable",
    "recursos.lead": "Every feature below already runs on real Xbox 360 hardware.",
    "recursos.c1t": "Survival Loop",
    "recursos.c1p": "Health, stamina, oxygen, hunger, thirst and weight. Campfire, cooking, inventory, hotbar and 1st/3rd person camera with a day/night cycle.",
    "recursos.c2t": "95 Species & Taming",
    "recursos.c2p": "Dozens of creatures with their own behaviors, torpor and knockouts, taming, mounts — including Pteranodon flight — and special abilities.",
    "recursos.c3t": "Full Building",
    "recursos.c3p": "From thatch to metal and Tek: snap-grid, sailable rafts, farming with irrigation and a power grid with generators, fridges and auto-turrets.",
    "recursos.c4t": "Breeding",
    "recursos.c4p": "Mating, eggs with thermal incubation, hatching, growth and imprinting — ARK's full genetic progression.",
    "recursos.c5t": "The Island & Bosses",
    "recursos.c5p": "A map with biomes, caves, collectible artifacts, obelisks and multi-phase boss arenas.",
    "recursos.c6t": "Weather & Temperature",
    "recursos.c6p": "Rain, fog, hypothermia and hyperthermia with real insulation from clothing and shelter — the world reacts to you.",
    "recursos.c7t": "Console Performance",
    "recursos.c7p": "A living open world with dozens of dinosaurs and structures at once, running smoothly on the original hardware.",
    "recursos.c8t": "Save/Load & Menus",
    "recursos.c8p": "Progress saved on the console, a full main menu, difficulty and audio options, and a simple install.",

    "galeria.title": "Gallery: project evolution",
    "galeria.lead": "Real captures of the prototype running on Xbox 360, in evolution order — from the first capture on Dec 7, 2026 to the latest on Dec 10, 2026. No emulator, no marketing render: what you see is real Xenon.",
    "galeria.aria": "Game screenshot gallery",
    "galeria.empty": "No gallery images yet.",

    "trailers.title": "Trailers & Gameplay",
    "trailers.lead": "Gameplay recorded straight from the console. No cuts, no tricks — just 2005 hardware sweating to hold an entire ecosystem.",
    "trailers.soonTitle": "Trailers coming soon",
    "trailers.soonText": "Console-recorded gameplay videos are on the way. Meanwhile, the gallery has real captures.",
    "trailers.watch": "Watch",

    "roadmap.title": "Roadmap",
    "roadmap.lead": "Ten of eighteen stages complete in the full port plan — gameplay validated on console; performance and full parity still in progress.",
    "roadmap.m0t": "Xenos PoC",
    "roadmap.m0p": "First image on the console GPU + first animated Dodo.",
    "roadmap.m1t": "Graphics & Audio",
    "roadmap.m1p": "Graphics and audio foundation running natively on the console.",
    "roadmap.m2t": "Core Survival",
    "roadmap.m2p": "Survival stats, campfire, day/night cycle, 1st/3rd person.",
    "roadmap.m3t": "Crafting & Building",
    "roadmap.m3p": "XP, levels, engrams, crafting and thatch and wood building.",
    "roadmap.m4t": "Creatures, Taming & Riding",
    "roadmap.m4p": "Animated creatures, behavior, torpor, taming, whistles and flight.",
    "roadmap.m5t": "Terrain & Streaming",
    "roadmap.m5p": "Terrain, world streaming, weather and temperature.",
    "roadmap.m6t": "Infrastructure",
    "roadmap.m6p": "Stone and metal, rafts, farming, power grid and persistent save/load.",
    "roadmap.m7t": "100% of Creatures",
    "roadmap.m7p": "Full species roster, special abilities and saddle armor.",
    "roadmap.m8t": "Breeding & Exploration",
    "roadmap.m8p": "Mating, incubation, hatchlings, imprinting, offline Pursuits and Explorer Notes.",
    "roadmap.m9t": "Caves & Bosses",
    "roadmap.m9p": "6 caves, artifacts, 3 obelisks, multi-phase bosses and Tek rewards.",
    "roadmap.m10t": "Performance & Stability",
    "roadmap.m10p": "Optimization and stability under load — the stable 30 FPS target hasn't been reached yet.",
    "roadmap.m11t": "Final UX & 1-Click BYOA",
    "roadmap.m11p": "Menus, pause, controls and options are in; final validation and simplified install still in progress.",
    "status.ok": "Validated",
    "status.wip": "In progress",
    "roadmap.nextTitle": "Next horizons",
    "roadmap.n1": "A bigger world, with more vegetation and detail.",
    "roadmap.n2": "Visual polish and performance: grass, fur, water, shadows, animations and the stable 30 FPS target.",
    "roadmap.n3": "Gameplay parity: biomes, spawns, recipes and pursuits.",
    "roadmap.n4": "Public release with a step-by-step install guide.",
    "future.title": "After launch",
    "future.lead": "Ambitions for once the base game is live. No dates yet — launch comes first.",
    "future.tag": "Planned",
    "future.f1t": "New maps",
    "future.f1p": "More maps from the ARK universe, each with its own biomes, creatures and challenges.",
    "future.f2t": "Local multiplayer",
    "future.f2p": "Survive together on the same console with split screen — the classic Xbox 360 way.",
    "future.f3t": "Online multiplayer",
    "future.f3p": "Tribes with friends in online matches, each on their own console.",

    "tech.title": "Built for the console",
    "tech.lead": "An entire open world inside a 2005 console — no shortcuts, no emulation.",
    "tech.t1": "Written from scratch for Xbox 360. No third-party engine, no compatibility layers.",
    "tech.t2": "Lighting, shadows, terrain, water and UI rendered in native 720p.",
    "tech.t3": "Built so the three Xenon cores work together.",
    "tech.t4": "You bring your own copy of the game; no proprietary files are distributed.",
    "tech.t5": "Native console music and 3D sound effects.",
    "tech.t6": "Every feature is tested on real hardware before it is announced.",

    "donate.title": "Support the project",
    "donate.lead": "This is a stubborn hobby, built in spare time and validated on real hardware. From Brazil or anywhere in the world — every contribution keeps the campfire lit, literally.",
    "donate.flagBR": "Brazil",
    "donate.flagIntl": "International",
    "donate.flagRec": "Recurring",
    "donate.pixTitle": "Pix — direct donation",
    "donate.pixP1": "Instant donation, no middlemen and no fees. Point your bank app camera or copy the key:",
    "donate.qrPlaceholder": "QR code being set up",
    "donate.copyBtn": "Copy key",
    "donate.pixKeyType": "Pix key:",
    "donate.intlTitle": "PayPal & Ko-fi",
    "donate.intlP1": "Outside Brazil? Donate in dollars or euros via PayPal, or buy us a coffee on Ko-fi — works in any country:",
    "donate.paypalBtn": "Donate via PayPal",
    "donate.kofiBtn": "☕ Support on Ko-fi",
    "donate.intlNote": "No PayPal account? Ko-fi accepts one-off donations right in the browser. Recurring support is available on both.",
    "donate.apoiaP1": "Prefer monthly support? Subscribe on Apoia.se — it accepts national and international cards, and you follow the development behind the scenes:",
    "donate.apoiaBtn": "Support on Apoia.se",
    "donate.apoiaNote": "Monthly support helps plan the next phases with predictability.",
    "donate.fundsTitle": "What your support funds",
    "donate.f1": "🎮 Xbox 360 consoles (JTAG/RGH) and peripherals used for development and real-hardware testing",
    "donate.f2": "💾 HDDs, flash drives and cables to test builds on the console",
    "donate.f3": "⏰ Development hours on project nights and weekends",
    "donate.f4": "🔬 Testing and measurement equipment",
    "donate.f5": "🌐 Site hosting and project distribution",
    "donate.transparency": "Transparency: every completed milestone is announced here, with console captures. Supporters get a public thank-you (on the site and in the game credits) on request.",
    "donate.notConfigured": "being set up",

    "legal.title": "Legal notice",
    "legal.p1": "ArkBox360 is a <strong>non-profit fan homebrew project</strong>. No proprietary assets are distributed: ARK: Survival Evolved is a trademark and property of Studio Wildcard / Grove Street Games, and Xbox 360 is a trademark of Microsoft. This project is <strong>not affiliated with, endorsed or funded</strong> by any of these companies.",
    "legal.p2": "Donations go exclusively to the development of this homebrew project.",

    "footer.tagline": "From an animated Dodo to multi-phase bosses: a 2005 console surviving a 2015 open world.",
    "footer.docs": "Documentation",
    "footer.donate": "Support",
    "footer.copy": "BYOA homebrew project. No proprietary assets distributed. No affiliation with Studio Wildcard, Grove Street Games or Microsoft.",

    "toast.copied": "Pix key copied! Paste it in your bank app.",
    "toast.copyFail": "Could not copy — please copy the key manually.",
  },
};

/* ────────────────────────────────────────────────────────────
   Estado e utilidades
   ──────────────────────────────────────────────────────────── */
// Inglês é a primeira opção e o padrão de abertura; a escolha do visitante é lembrada (applyLang).
let lang = localStorage.getItem("arkbox-lang") || "en";

const $ = (sel) => document.querySelector(sel);
const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.pt[key] || key;

function fillTemplate(str, vars) {
  return str.replace(/\{(\w+)\}/g, (_, k) => (vars[k] !== undefined ? vars[k] : `{${k}}`));
}

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => el.classList.remove("show"), 2600);
}

/* ────────────────────────────────────────────────────────────
   i18n — aplica idioma a toda a página
   ──────────────────────────────────────────────────────────── */
function applyLang(newLang) {
  lang = newLang;
  localStorage.setItem("arkbox-lang", lang);
  document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const val = t(key);
    if (key === "progress.note") {
      el.textContent = fillTemplate(val, CONFIG.completion);
    } else {
      el.innerHTML = val;
    }
  });

  const ariaEl = document.querySelector("[data-i18n-attr-aria]");
  if (ariaEl) ariaEl.setAttribute("aria-label", t(ariaEl.getAttribute("data-i18n-attr-aria")));

  document.querySelectorAll(".lang-switch button").forEach((b) => {
    const active = b.dataset.lang === lang;
    b.classList.toggle("active", active);
    b.setAttribute("aria-pressed", String(active));
  });

  renderGallery();
  renderTrailers();
  updateRingNote();
  renderGoal();
}

/* ────────────────────────────────────────────────────────────
   Anel de progresso (indicador de conclusão)
   ──────────────────────────────────────────────────────────── */
const RING_CIRC = 2 * Math.PI * 52; // r = 52 no viewBox

function completionPercent() {
  const { done, total } = CONFIG.completion;
  if (!total) return 0;
  return Math.round((done / total) * 100);
}

function updateRingNote() {
  const note = $("#ringNote");
  if (note) note.textContent = fillTemplate(t("progress.note"), CONFIG.completion);
}

let ringAnimated = false;
function animateRing() {
  if (ringAnimated) return;
  ringAnimated = true;
  const ring = $("#ring");
  const pct = completionPercent();
  ring.dataset.percent = pct;
  const fill = ring.querySelector(".ring-fill");
  const label = $("#ringPercent");

  fill.style.strokeDashoffset = RING_CIRC * (1 - pct / 100);

  // contador sobe junto
  const dur = 1400;
  const t0 = performance.now();
  (function step(now) {
    const p = Math.min(1, (now - t0) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    label.textContent = Math.round(pct * eased) + "%";
    if (p < 1) requestAnimationFrame(step);
  })(t0);
}

function initRing() {
  const ring = $("#ring");
  if (!ring) return;
  const fill = ring.querySelector(".ring-fill");
  fill.style.strokeDasharray = RING_CIRC;
  fill.style.strokeDashoffset = RING_CIRC;
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) { animateRing(); io.disconnect(); }
    }, { threshold: 0.4 });
    io.observe(ring);
  } else {
    animateRing();
  }
}

/* ────────────────────────────────────────────────────────────
   Carrossel da galeria
   ──────────────────────────────────────────────────────────── */
let carIndex = 0;
let carTimer = null;

function renderGallery() {
  const track = $("#carouselTrack");
  const dots = $("#carDots");
  if (!track || !dots) return;

  track.innerHTML = "";
  dots.innerHTML = "";
  carIndex = 0;

  const items = CONFIG.gallery;
  if (!items.length) {
    const div = document.createElement("div");
    div.className = "carousel-slide";
    div.innerHTML = `<div class="trailer-soon" style="border:none;background:transparent;"><span class="big">🦕</span><strong>${t("galeria.empty")}</strong></div>`;
    track.appendChild(div);
    return;
  }

  items.forEach((item, i) => {
    const fig = document.createElement("figure");
    fig.className = "carousel-slide";
    const img = document.createElement("img");
    img.src = item.src;
    img.alt = item[lang] || item.pt;
    img.loading = i === 0 ? "eager" : "lazy";
    const cap = document.createElement("figcaption");
    cap.textContent = item[lang] || item.pt;
    fig.appendChild(img);
    fig.appendChild(cap);
    track.appendChild(fig);

    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", (i + 1) + " / " + items.length);
    dot.addEventListener("click", () => { goTo(i); restartAuto(); });
    dots.appendChild(dot);
  });

  updateCarousel();
  startAuto();
}

function updateCarousel() {
  const track = $("#carouselTrack");
  const items = CONFIG.gallery.length;
  if (!track || !items) return;
  carIndex = Math.max(0, Math.min(items - 1, carIndex));
  track.style.transform = `translateX(-${carIndex * 100}%)`;
  document.querySelectorAll("#carDots button").forEach((d, i) => {
    d.classList.toggle("active", i === carIndex);
  });
}

function goTo(i) { carIndex = i; updateCarousel(); }
function next() { goTo((carIndex + 1) % CONFIG.gallery.length); }
function prev() { goTo((carIndex - 1 + CONFIG.gallery.length) % CONFIG.gallery.length); }

function startAuto() {
  stopAuto();
  if (CONFIG.gallery.length > 1) {
    carTimer = setInterval(next, 6000);
  }
}
function stopAuto() { if (carTimer) { clearInterval(carTimer); carTimer = null; } }
function restartAuto() { startAuto(); }

function initCarousel() {
  const root = $("#carousel");
  if (!root) return;
  $("#carPrev").addEventListener("click", () => { prev(); restartAuto(); });
  $("#carNext").addEventListener("click", () => { next(); restartAuto(); });

  root.addEventListener("mouseenter", stopAuto);
  root.addEventListener("mouseleave", startAuto);
  root.addEventListener("focusin", stopAuto);
  root.addEventListener("focusout", startAuto);
  root.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") { next(); restartAuto(); }
    if (e.key === "ArrowLeft") { prev(); restartAuto(); }
  });

  // swipe (touch/pointer)
  let startX = null;
  root.addEventListener("pointerdown", (e) => { startX = e.clientX; stopAuto(); });
  root.addEventListener("pointerup", (e) => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 48) { dx < 0 ? next() : prev(); }
    startX = null;
    startAuto();
  });
  root.addEventListener("pointercancel", () => { startX = null; startAuto(); });
}

/* ────────────────────────────────────────────────────────────
   Trailers
   ──────────────────────────────────────────────────────────── */
function renderTrailers() {
  const grid = $("#trailersGrid");
  if (!grid) return;
  grid.innerHTML = "";

  if (!CONFIG.trailers.length) {
    const soon = document.createElement("div");
    soon.className = "trailer-soon";
    soon.innerHTML = `<span class="big">🎬</span><strong>${t("trailers.soonTitle")}</strong><p>${t("trailers.soonText")}</p>`;
    grid.appendChild(soon);
    return;
  }

  CONFIG.trailers.forEach((v) => {
    const card = document.createElement("article");
    card.className = "trailer-card";
    const frame = document.createElement("div");
    frame.className = "trailer-frame";

    const play = () => {
      const iframe = document.createElement("iframe");
      iframe.src = `https://www.youtube-nocookie.com/embed/${v.youtube}?autoplay=1&rel=0`;
      iframe.title = v[lang === "pt" ? "titlePt" : "titleEn"] || "Trailer";
      iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
      iframe.allowFullscreen = true;
      frame.innerHTML = "";
      frame.appendChild(iframe);
    };

    if (v.local) {
      const video = document.createElement("video");
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      const vTitle = v[lang === "pt" ? "titlePt" : "titleEn"] || "Trailer";
      video.setAttribute("aria-label", vTitle);
      if (v.poster) video.poster = v.poster;
      const source = document.createElement("source");
      source.src = v.local;
      source.type = "video/mp4";
      video.appendChild(source);
      video.appendChild(document.createTextNode(`${t("trailers.watch")}: ${vTitle}`));
      frame.appendChild(video);
    } else if (v.thumb) {
      const thumb = document.createElement("button");
      thumb.type = "button";
      thumb.className = "trailer-thumb";
      thumb.setAttribute("aria-label", t("trailers.watch"));
      const img = document.createElement("img");
      img.src = v.thumb;
      img.alt = "";
      img.loading = "lazy";
      thumb.appendChild(img);
      thumb.addEventListener("click", play);
      frame.appendChild(thumb);
    } else if (v.youtube) {
      const thumb = document.createElement("button");
      thumb.type = "button";
      thumb.className = "trailer-thumb";
      thumb.style.background = "#000";
      thumb.setAttribute("aria-label", t("trailers.watch"));
      thumb.innerHTML = `<img class="trailer-thumb-img" src="https://i.ytimg.com/vi/${v.youtube}/hqdefault.jpg" alt="" loading="lazy" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.8;">`;
      thumb.addEventListener("click", play);
      frame.appendChild(thumb);
    }

    if (!v.local) {
      const playIcon = document.createElement("span");
      playIcon.className = "trailer-play";
      playIcon.textContent = "▶";
      frame.appendChild(playIcon);
    }

    const info = document.createElement("div");
    info.className = "trailer-info";
    const title = v[lang === "pt" ? "titlePt" : "titleEn"] || v.titlePt || "Trailer";
    const desc = v[lang === "pt" ? "descPt" : "descEn"] || v.descPt || "";
    info.innerHTML = `<h3></h3><p></p>`;
    info.querySelector("h3").textContent = title;
    info.querySelector("p").textContent = desc;

    card.appendChild(frame);
    card.appendChild(info);
    grid.appendChild(card);
  });
}

/* ────────────────────────────────────────────────────────────
   Doações — Pix, PayPal, Ko-fi, Apoia.se
   ──────────────────────────────────────────────────────────── */
function initDonations() {
  // Pix
  const keyText = $("#pixKeyText");
  const copyBtn = $("#copyPixBtn");
  const keyType = $("#pixKeyType");
  const qrBox = $("#pixQr");

  if (CONFIG.pixKey) {
    keyText.textContent = CONFIG.pixKey;
    keyType.textContent = CONFIG.pixKeyType || "—";
    copyBtn.disabled = false;
    copyBtn.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(CONFIG.pixKey);
        toast(t("toast.copied"));
      } catch {
        // fallback para contextos sem Clipboard API
        const ta = document.createElement("textarea");
        ta.value = CONFIG.pixKey;
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand("copy"); toast(t("toast.copied")); }
        catch { toast(t("toast.copyFail")); }
        document.body.removeChild(ta);
      }
    });
    if (CONFIG.pixQr) {
      qrBox.innerHTML = "";
      const img = document.createElement("img");
      img.src = CONFIG.pixQr;
      img.alt = "QR Code Pix";
      qrBox.appendChild(img);
      qrBox.style.border = "1px solid var(--border)";
    }
  } else {
    keyText.textContent = "—";
    copyBtn.title = t("donate.notConfigured");
  }

  // Links externos: só habilita se configurados
  const setupLink = (id, url) => {
    const el = $(id);
    if (!el) return;
    if (url) {
      el.href = url;
    } else {
      el.href = "#apoie";
      el.classList.add("disabled");
      el.addEventListener("click", (e) => e.preventDefault());
      el.title = t("donate.notConfigured");
    }
  };
  setupLink("#paypalBtn", CONFIG.paypalMe ? `https://paypal.me/${CONFIG.paypalMe}` : "");
  setupLink("#kofiBtn", CONFIG.kofi ? `https://ko-fi.com/${CONFIG.kofi}` : "");
  setupLink("#apoiaSeBtn", CONFIG.apoiaSe);

}

/* ────────────────────────────────────────────────────────────
   Meta de doação (barra estilo download do console)
   ──────────────────────────────────────────────────────────── */
function goalPercent() {
  const g = CONFIG.goal;
  if (!g || !g.amountUsd || !(g.brlPerUsd > 0)) return 0;
  return Math.min(100, Math.floor((g.raisedBrl / (g.amountUsd * g.brlPerUsd)) * 100));
}

function renderGoal() {
  const g = CONFIG.goal;
  const box = $("#goal");
  const hero = $("#heroGoal");
  if (!g || !g.amountUsd || !(g.brlPerUsd > 0)) {
    if (box) box.hidden = true;
    if (hero) hero.hidden = true;
    return;
  }
  const locale = lang === "pt" ? "pt-BR" : "en-US";
  // PT: reais (meta convertida, arredondada para centenas). EN: dólares (arrecadado convertido).
  const usd = lang !== "pt";
  const fmt = new Intl.NumberFormat(locale, { style: "currency", currency: usd ? "USD" : "BRL", maximumFractionDigits: 0 });
  const goalTxt = fmt.format(usd ? g.amountUsd : Math.round((g.amountUsd * g.brlPerUsd) / 100) * 100);
  const raisedTxt0 = fmt.format(usd ? Math.floor(g.raisedBrl / g.brlPerUsd) : g.raisedBrl);
  const pct = goalPercent();

  let raisedTxt = fillTemplate(t("goal.raised"), { raised: raisedTxt0, amount: goalTxt });
  if (g.supporters) raisedTxt += fillTemplate(t("goal.supporters"), { n: g.supporters });
  const r = $("#goalRaised");
  if (r) r.innerHTML = pct >= 100 ? `${raisedTxt} — ${t("goal.reached")}` : raisedTxt;

  const u = $("#goalUpdated");
  if (u) {
    if (g.updated) {
      const d = new Date(g.updated + "T12:00:00");
      u.textContent = fillTemplate(t("goal.updated"), { date: d.toLocaleDateString(locale, { day: "2-digit", month: "short", year: "numeric" }) });
    } else u.textContent = "";
  }
  const bar = $("#goalBar");
  if (bar) { bar.setAttribute("aria-valuenow", pct); bar.setAttribute("aria-label", t("goal.title")); }
  $("#goalPct") && ($("#goalPct").textContent = pct + "%");
  $("#heroGoalPct") && ($("#heroGoalPct").textContent = pct + "%");
  // largura mínima visível para a barra não parecer quebrada em 0%
  const w = Math.max(pct, 1.5) + "%";
  $("#goalFill") && ($("#goalFill").style.width = w);
  $("#heroGoalFill") && ($("#heroGoalFill").style.width = w);
  box && box.classList.toggle("reached", pct >= 100);
}

/* ────────────────────────────────────────────────────────────
   Cena do hero — parallax, vaga-lumes, brasas e conquista
   ──────────────────────────────────────────────────────────── */
const REDUCED_MOTION = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function spawnParticles(container, count, cls) {
  if (!container) return;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < count; i++) {
    const p = document.createElement("i");
    p.className = cls;
    p.style.left = (Math.random() * 100).toFixed(1) + "%";
    p.style.top = (Math.random() * 100).toFixed(1) + "%";
    p.style.animationDelay = (-Math.random() * 12).toFixed(2) + "s";
    p.style.animationDuration = (7 + Math.random() * 9).toFixed(2) + "s";
    const s = 0.6 + Math.random() * 0.9;
    p.style.setProperty("--s", s.toFixed(2));
    frag.appendChild(p);
  }
  container.appendChild(frag);
}

function initScene() {
  const hero = $(".hero");
  if (!hero) return;
  // "boot": o anel de luz acende quadrante por quadrante
  requestAnimationFrame(() => hero.classList.add("booted"));

  const small = window.innerWidth < 760;
  spawnParticles($("#fireflies"), small ? 14 : 30, "firefly");
  spawnParticles($("#embers"), small ? 12 : 24, "ember");

  if (REDUCED_MOTION) return;
  const layers = [...hero.querySelectorAll(".layer")].map((el) => ({ el, d: parseFloat(el.dataset.depth) || 0 }));
  let mx = 0, my = 0, sy = 0, ticking = false;
  const render = () => {
    ticking = false;
    if (sy > hero.offsetHeight) return; // fora da tela: não gasta frame
    for (const { el, d } of layers) {
      el.style.transform = `translate3d(${(-mx * d * 40).toFixed(1)}px, ${(sy * d + -my * d * 16).toFixed(1)}px, 0) scale(1.06)`;
    }
  };
  const queue = () => { if (!ticking) { ticking = true; requestAnimationFrame(render); } };
  window.addEventListener("scroll", () => { sy = window.scrollY; queue(); }, { passive: true });
  hero.addEventListener("pointermove", (e) => {
    if (e.pointerType !== "mouse") return;
    mx = e.clientX / window.innerWidth - 0.5;
    my = e.clientY / window.innerHeight - 0.5;
    queue();
  });
  render();
}

function initAchievement() {
  const ach = $("#achievement");
  const target = $("#timeline");
  if (!ach || !target || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => {
    if (!entries[0].isIntersecting) return;
    io.disconnect();
    ach.classList.add("show");
    setTimeout(() => ach.classList.remove("show"), 5200);
  }, { threshold: 0.25 });
  io.observe(target);
}

/* ────────────────────────────────────────────────────────────
   Init
   ──────────────────────────────────────────────────────────── */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".lang-switch button").forEach((b) => {
    b.addEventListener("click", () => applyLang(b.dataset.lang));
  });

  applyLang(lang);
  initRing();
  initCarousel();
  initDonations();
  initScene();
  initAchievement();
});