/* ═══════════════════════════════════════════════════════════
   ArkBox360 — site
   Configuração, i18n (PT/EN), carrossel, progresso e trailers.
   ═══════════════════════════════════════════════════════════ */

/* ────────────────────────────────────────────────────────────
   CONFIGURAÇÃO — edite aqui, não precisa mexer no resto.
   ──────────────────────────────────────────────────────────── */
const CONFIG = {
  /* Doações */
  pixKey: "d7358879-a7de-4cc9-a2ad-6dcec1036945", // Chave Pix aleatória do projeto (pública no site — botão copiar).
  pixKeyType: "Aleatória", // Tipo da chave: "E-mail", "Celular", "CPF", "CNPJ" ou "Aleatória"
  pixQr: "assets/pix-qr.png", // QR estático gerado do código copia-e-cola (valor fixo, sem valor embutido).
  kofi: "aluccca",     // https://ko-fi.com/aluccca
  apoiaSe: "https://apoia.se/alluccca", // URL pública da campanha.

  /* Meta de doação para o lançamento público.
     amountUsd: meta em dólar (EN mostra exatamente esse valor; PT mostra convertida em reais).
     raisedBrl: total arrecadado, somado em reais (Pix, Ko-fi, Apoia.se) — atualize à mão.
     brlPerUsd: quantos R$ valem US$ 1; ajuste quando o câmbio mudar.
     amountUsd: 0 esconde a meta do site. */
  goal: { amountUsd: 1000, raisedBrl: 5, brlPerUsd: 5.5, supporters: 1, updated: "2026-12-16" },

  /* Progresso do projeto (anel de conclusão) */
  completion: { done: 10, total: 18 }, // realista (10/dez/2026): M0–M9 validados no console; M10 (30 FPS sob carga) e M11 (validação final) em andamento; total = M0–M11 + fases P3–P8 de paridade (docs/08)

  /* Galeria — curadoria em assets/gallery-curated/, em ordem de evolução
     do projeto (01 = captura mais antiga, 17 = mais recente). A captura de
     07/dez foi removida (HUD marcava 60 FPS, fora da meta de 30).
     Cada item: { src, pt/en/es/fr/zh/hi: "legenda no idioma" } */
  gallery: [
    { src: "assets/gallery-curated/01_2026-12-08_menu-ilha.jpg",
      pt: "08/dez/2026 · Menu principal sobre a ilha — palmeiras e água turquesa.",
      en: "Dec 8, 2026 · Main menu over the island — palm trees and turquoise water.",
      es: "8 dic 2026 · Menú principal sobre la isla — palmeras y agua turquesa.",
      fr: "8 déc. 2026 · Menu principal sur l'île — palmiers et eau turquoise.",
      zh: "2026年12月8日 · 孤岛上的主菜单——棕榈树与绿松石色海水。",
      hi: "8 दिसंबर 2026 · द्वीप पर मुख्य मेनू — ताड़ के पेड़ और फ़िरोज़ी पानी।" },
    { src: "assets/gallery-curated/02_2026-12-08_dia-selva-lanca-primeira-pessoa.jpg",
      pt: "08/dez/2026 · Selva durante o dia — lança em primeira pessoa e vegetação densa.",
      en: "Dec 8, 2026 · Jungle by day — first-person spear and dense foliage.",
      es: "8 dic 2026 · Selva de día — lanza en primera persona y vegetación densa.",
      fr: "8 déc. 2026 · Jungle de jour — lance à la première personne et végétation dense.",
      zh: "2026年12月8日 · 白天丛林——第一人称长矛与茂密植被。",
      hi: "8 दिसंबर 2026 · दिन में जंगल — प्रथम-व्यक्ति भाला और घनी वनस्पति।" },
    { src: "assets/gallery-curated/03_2026-12-08_por-do-sol-costa-dodo.jpg",
      pt: "08/dez/2026 · Pôr do sol na costa, com dodo entre as palmeiras.",
      en: "Dec 8, 2026 · Sunset on the coast, with a dodo among the palms.",
      es: "8 dic 2026 · Puesta de sol en la costa, con un dodo entre las palmeras.",
      fr: "8 déc. 2026 · Coucher de soleil sur la côte, avec un dodo parmi les palmiers.",
      zh: "2026年12月8日 · 海岸日落，棕榈树间有一只渡渡鸟。",
      hi: "8 दिसंबर 2026 · तट पर सूर्यास्त, ताड़ों के बीच एक Dodo।" },
    { src: "assets/gallery-curated/04_2026-12-08_noite-palmeiras-estrelas.jpg",
      pt: "08/dez/2026 · Noite sob as palmeiras — céu estrelado da ilha.",
      en: "Dec 8, 2026 · Night under the palms — the island's starry sky.",
      es: "8 dic 2026 · Noche bajo las palmeras — el cielo estrellado de la isla.",
      fr: "8 déc. 2026 · Nuit sous les palmiers — le ciel étoilé de l'île.",
      zh: "2026年12月8日 · 棕榈树下的夜晚——孤岛的星空。",
      hi: "8 दिसंबर 2026 · ताड़ों के नीचे रात — द्वीप का तारों भरा आकाश।" },
    { src: "assets/gallery-curated/05_2026-12-08_praia-tarde-limpa.jpg",
      pt: "08/dez/2026 · Praia em tarde limpa — areia e água sem curvas de nível.",
      en: "Dec 8, 2026 · Clean afternoon beach — sand and water without contour bands.",
      es: "8 dic 2026 · Playa en tarde limpia — arena y agua sin bandas de nivel.",
      fr: "8 déc. 2026 · Plage en après-midi claire — sable et eau sans bandes de niveau.",
      zh: "2026年12月8日 · 晴朗午后海滩——沙滩与海水没有等高线条纹。",
      hi: "8 दिसंबर 2026 · साफ़ दोपहर का समुद्र तट — बिना स्तर-धारियों के रेत और पानी।" },
    { src: "assets/gallery-curated/06_2026-12-08_por-do-sol-selva-palmeiras.jpg",
      pt: "08/dez/2026 · Selva ao pôr do sol — céu quente entre palmeiras.",
      en: "Dec 8, 2026 · Jungle at sunset — warm sky between palm trees.",
      es: "8 dic 2026 · Selva al atardecer — cielo cálido entre palmeras.",
      fr: "8 déc. 2026 · Jungle au coucher du soleil — ciel chaud entre les palmiers.",
      zh: "2026年12月8日 · 日落丛林——棕榈间的暖色天空。",
      hi: "8 दिसंबर 2026 · सूर्यास्त पर जंगल — ताड़ों के बीच गर्म आकाश।" },
    { src: "assets/gallery-curated/07_2026-12-08_por-do-sol-praia-sul-terceira-pessoa.jpg",
      pt: "08/dez/2026 · Sobrevivente na praia sul ao pôr do sol, com halo no horizonte.",
      en: "Dec 8, 2026 · Survivor on the south beach at sunset, halo on the horizon.",
      es: "8 dic 2026 · Superviviente en la playa sur al atardecer, con halo en el horizonte.",
      fr: "8 déc. 2026 · Survivant sur la plage sud au coucher du soleil, avec un halo à l'horizon.",
      zh: "2026年12月8日 · 日落时南滩上的幸存者，地平线有光晕。",
      hi: "8 दिसंबर 2026 · सूर्यास्त पर दक्षिण समुद्र तट पर सर्वाइवर, क्षितिज पर प्रभामंडल।" },
    { src: "assets/gallery-curated/08_2026-12-09_praia-sul-primeira-pessoa-espuma.jpg",
      pt: "09/dez/2026 · Praia sul em primeira pessoa — espuma contínua na linha d'água.",
      en: "Dec 9, 2026 · South beach in first person — continuous foam along the waterline.",
      es: "9 dic 2026 · Playa sur en primera persona — espuma continua en la línea de agua.",
      fr: "9 déc. 2026 · Plage sud à la première personne — écume continue le long de la ligne d'eau.",
      zh: "2026年12月9日 · 第一人称南滩——水线处连续的泡沫。",
      hi: "9 दिसंबर 2026 · प्रथम-व्यक्ति में दक्षिण तट — जलरेखा पर लगातार झाग।" },
    { src: "assets/gallery-curated/09_2026-12-09_praia-sul-beira-dagua.jpg",
      pt: "09/dez/2026 · Praia sul na segunda amostra da rodada 44c — beira d'água sem degraus.",
      en: "Dec 9, 2026 · South beach, second 44c sample — smooth waterline, no banding steps.",
      es: "9 dic 2026 · Playa sur en la segunda muestra de la ronda 44c — línea de agua suave, sin escalones.",
      fr: "9 déc. 2026 · Plage sud, deuxième échantillon du round 44c — ligne d'eau lisse, sans marches.",
      zh: "2026年12月9日 · 南滩，44c 轮次第二个样本——水线平滑，无台阶条纹。",
      hi: "9 दिसंबर 2026 · दक्षिण तट, राउंड 44c का दूसरा नमूना — सीधी जलरेखा, बिना सीढ़ीदार धारियों के।" },
    { src: "assets/gallery-curated/10_2026-12-10_praia-entardecer-terceira-pessoa.jpg",
      pt: "10/dez/2026 · Praia ao entardecer em terceira pessoa — captura via HDMI na rodada de 10/dez.",
      en: "Dec 10, 2026 · Beach at dusk in third person — HDMI capture from the Dec 10 run.",
      es: "10 dic 2026 · Playa al anochecer en tercera persona — captura HDMI de la sesión del 10 de diciembre.",
      fr: "10 déc. 2026 · Plage au crépuscule en troisième personne — capture HDMI de la session du 10 décembre.",
      zh: "2026年12月10日 · 黄昏海滩第三人称——12 月 10 日轮次的 HDMI 截图。",
      hi: "10 दिसंबर 2026 · शाम के समय समुद्र तट तृतीय-व्यक्ति में — 10 दिसंबर सत्र की HDMI कैप्चर।" },
    { src: "assets/gallery-curated/11_2026-12-11_por-do-sol-praia-sul-dourado.jpg",
      pt: "11/dez/2026 · Praia sul ao entardecer dourado — margem quente e névoa sobre as palmeiras (17:48 no HUD).",
      en: "Dec 11, 2026 · South beach at golden dusk — warm shoreline and haze over the palms (5:48 PM in-game).",
      es: "11 dic 2026 · Playa sur al atardecer dorado — orilla cálida y neblina sobre las palmeras (17:48 en el HUD).",
      fr: "11 déc. 2026 · Plage sud au crépuscule doré — rivage chaud et brume sur les palmiers (17 h 48 dans le HUD).",
      zh: "2026年12月11日 · 金色黄昏的南滩——温暖的海岸线与棕榈树上的薄雾（游戏时间 17:48）。",
      hi: "11 दिसंबर 2026 · सुनहरी शाम में दक्षिण तट — ताड़ों पर गर्म किनारा और धुंध (गेम HUD में 17:48)।" },
    { src: "assets/gallery-curated/12_2026-12-11_praia-sul-sombra-pteranodonte.jpg",
      pt: "11/dez/2026 · Praia sul ao meio-dia — sombra de pteranodonte atravessando a areia (12:00 no HUD).",
      en: "Dec 11, 2026 · South beach at noon — a pteranodon's shadow crossing the sand (12:00 PM in-game).",
      es: "11 dic 2026 · Playa sur al mediodía — la sombra de un pteranodonte cruzando la arena (12:00 en el HUD).",
      fr: "11 déc. 2026 · Plage sud à midi — l'ombre d'un ptérodactyle traversant le sable (12 h 00 dans le HUD).",
      zh: "2026年12月11日 · 正午南滩——翼龙的影子掠过沙滩（游戏时间 12:00）。",
      hi: "11 दिसंबर 2026 · दोपहर में दक्षिण तट — रेत पर उड़ते Pteranodon की छाया (गेम HUD में 12:00)।" },
    { src: "assets/gallery-curated/13_2026-12-12_menu-ilha-aerea.jpg",
      pt: "12/dez/2026 · Menu principal sobre a baía da ilha — CONTINUAR, HOST/LOCAL, dificuldade, áudio e controles.",
      en: "Dec 12, 2026 · Main menu over the island bay — CONTINUE, HOST/LOCAL, difficulty, audio and controls.",
      es: "12 dic 2026 · Menú principal sobre la bahía de la isla — CONTINUAR, HOST/LOCAL, dificultad, audio y controles.",
      fr: "12 déc. 2026 · Menu principal sur la baie de l'île — CONTINUER, HÔTE/LOCAL, difficulté, audio et commandes.",
      zh: "2026年12月12日 · 海湾上空的主菜单——继续、主机/本地、难度、音频与控制。",
      hi: "12 दिसंबर 2026 · द्वीप खाड़ी पर मुख्य मेनू — जारी रखें, HOST/LOCAL, कठिनाई, ऑडियो और नियंत्रण।" },
    { src: "assets/gallery-curated/14_2026-12-12_por-do-sol-lanca-brilho.jpg",
      pt: "12/dez/2026 · Pôr do sol na praia sul — brilho do sol no caminho d'água e lança em primeiro plano (17:36 no HUD).",
      en: "Dec 12, 2026 · Sunset on the south beach — sun glitter on the water path and spear in the foreground (5:36 PM in-game).",
      es: "12 dic 2026 · Puesta de sol en la playa sur — brillo del sol en el agua y lanza en primer plano (17:36 en el HUD).",
      fr: "12 déc. 2026 · Coucher de soleil sur la plage sud — reflets du soleil sur l'eau et lance au premier plan (17 h 36 dans le HUD).",
      zh: "2026年12月12日 · 南滩日落——水面上的阳光与前景长矛（游戏时间 17:36）。",
      hi: "12 दिसंबर 2026 · दक्षिण तट पर सूर्यास्त — पानी पर सूर्य की चमक और अग्रभूमि में भाला (गेम HUD में 17:36)।" },
    { src: "assets/gallery-curated/15_2026-12-12_selva-beira-rio.jpg",
      pt: "12/dez/2026 · Borda da selva ao meio-dia — samambaias, falésia e o rio levando à praia (12:00 no HUD).",
      en: "Dec 12, 2026 · Jungle edge at noon — ferns, cliff and the river leading to the beach (12:00 PM in-game).",
      es: "12 dic 2026 · Borde de la selva al mediodía — helechos, acantilado y el río hacia la playa (12:00 en el HUD).",
      fr: "12 déc. 2026 · Lisière de jungle à midi — fougères, falaise et la rivière vers la plage (12 h 00 dans le HUD).",
      zh: "2026年12月12日 · 正午丛林边缘——蕨类、悬崖与通向海滩的河流（游戏时间 12:00）。",
      hi: "12 दिसंबर 2026 · दोपहर में जंगल का किनारा — फ़र्न, चट्टान और समुद्र तट की ओर नदी (गेम HUD में 12:00)।" },
    { src: "assets/gallery-curated/16_2026-12-12_noite-praia-sul-lanca.jpg",
      pt: "12/dez/2026 · Noite na praia sul — lança sob céu estrelado e falésia ao luar (20:00 no HUD).",
      en: "Dec 12, 2026 · Night on the south beach — spear under a starry sky and moonlit cliff (8:00 PM in-game).",
      es: "12 dic 2026 · Noche en la playa sur — lanza bajo cielo estrellado y acantilado a la luz de la luna (20:00 en el HUD).",
      fr: "12 déc. 2026 · Nuit sur la plage sud — lance sous un ciel étoilé et falaise au clair de lune (20 h 00 dans le HUD).",
      zh: "2026年12月12日 · 南滩夜晚——星空下的长矛与月光悬崖（游戏时间 20:00）。",
      hi: "12 दिसंबर 2026 · दक्षिण तट पर रात — तारों भरे आकाश के नीचे भाला और चाँदनी चट्टान (गेम HUD में 20:00)।" },
    { src: "assets/gallery-curated/17_2026-12-12_praia-sul-meio-dia-lanca.jpg",
      pt: "12/dez/2026 · Praia sul ao meio-dia com a lança — vegetação e falésias na luz equilibrada (12:00 no HUD).",
      en: "Dec 12, 2026 · South beach at noon with the spear — foliage and cliffs in balanced light (12:00 PM in-game).",
      es: "12 dic 2026 · Playa sur al mediodía con la lanza — vegetación y acantilados con luz equilibrada (12:00 en el HUD).",
      fr: "12 déc. 2026 · Plage sud à midi avec la lance — végétation et falaises en lumière équilibrée (12 h 00 dans le HUD).",
      zh: "2026年12月12日 · 正午持矛南滩——均衡光线下的植被与悬崖（游戏时间 12:00）。",
      hi: "12 दिसंबर 2026 · दोपहर में भाले के साथ दक्षिण तट — संतुलित प्रकाश में वनस्पति और चट्टानें (गेम HUD में 12:00)।" },
  ],

  /* Trailers — cada item: { titles: {pt,en,es,fr,zh,hi}, descs: {...} } + UMA fonte:
     local: "assets/gallery/...mp4" (poster opcional via poster: "...jpg"),
     ou youtube: "ID do vídeo (ex.: dQw4w9WgXcQ)".
     Deixe [] para mostrar o aviso "trailers em breve". */
  trailers: [
    { local: "assets/gallery/gameplay-console-2026-12-07.mp4",
      poster: "assets/gallery/gameplay-console-2026-12-07-poster.jpg",
      titles: {
        pt: "Gameplay no console — selva de dia à noite no oceano (07/dez/2026)",
        en: "Console gameplay — daytime jungle to ocean night (Dec 7, 2026)",
        es: "Gameplay en consola — de la selva de día a la noche en el océano (7 dic 2026)",
        fr: "Gameplay sur console — de la jungle le jour à la nuit sur l'océan (7 déc. 2026)",
        zh: "主机实机演示——从白天丛林到夜晚海洋（2026年12月7日）",
        hi: "कंसोल गेमप्ले — दिन के जंगल से रात के महासागर तक (7 दिसंबर 2026)" },
      descs: {
        pt: "2 minutos e 24 segundos em primeira pessoa com a lança na selva e na praia da ilha, dinossauros ao redor e o ciclo avançando até a noite no oceano. Gravado direto do Xbox 360, sem edição. Protótipo em desenvolvimento: muita coisa ainda a ajustar e melhorar — incluindo o FPS, que ainda não bateu a meta de 30 (o contador aparece no HUD).",
        en: "2 minutes 24 seconds in first person with the spear through the island's jungle and beach, dinosaurs around, and the cycle running into ocean night. Recorded straight from the Xbox 360, unedited. Work-in-progress prototype: plenty still to fix and improve — including FPS, which hasn't hit the 30 FPS target yet (watch the counter in the HUD).",
        es: "2 minutos y 24 segundos en primera persona con la lanza por la selva y la playa de la isla, con dinosaurios alrededor, y el ciclo avanzando hasta la noche en el océano. Grabado directamente de la Xbox 360, sin editar. Prototipo en desarrollo: aún hay mucho que ajustar y mejorar, incluido el FPS, que todavía no ha alcanzado el objetivo de 30 (mira el contador en el HUD).",
        fr: "2 minutes 24 secondes à la première personne avec la lance dans la jungle et sur la plage de l'île, des dinosaures alentour, et le cycle qui avance jusqu'à la nuit sur l'océan. Enregistré directement depuis la Xbox 360, sans montage. Prototype en développement : encore beaucoup à régler et à améliorer — y compris les FPS, qui n'ont pas encore atteint l'objectif de 30 (compteur visible dans le HUD).",
        zh: "2 分 24 秒的第一人称长矛玩法，穿过孤岛的丛林与海滩，恐龙环绕，时间推进到海洋的夜晚。直接录自 Xbox 360，未经剪辑。开发中的原型：还有很多需要调整和改进的地方——包括 FPS，尚未达到 30 FPS 的目标（HUD 角落有计数器）。",
        hi: "2 मिनट 24 सेकंड का प्रथम-व्यक्ति भाला गेमप्ले — द्वीप के जंगल और समुद्र तट से होते हुए, आस-पास डायनासोर, और चक्र महासागर की रात तक बढ़ता हुआ। Xbox 360 से सीधा रिकॉर्ड किया गया, बिना संपादन। विकासाधीन प्रोटोटाइप: अभी बहुत कुछ ठीक और सुधारना बाकी है — FPS सहित, जो अभी 30 FPS लक्ष्य तक नहीं पहुँचा है (HUD कोने में काउंटर देखें)।" },
    },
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
    "hero.badge4": "BYOA",
    "hero.title": "ARK: Survival Evolved<br><em>no Xbox 360</em>",
    "hero.sub": "Um projeto homebrew que recria a experiência de sobrevivência de ARK nativamente no console — engine própria, escrita do zero para o Xbox 360, sem servidor, sem loja. Só você, os dinossauros e um console de 2005.",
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
    "goal.note": "Contribuições financiam o desenvolvimento e os testes em hardware real. O lançamento público segue o plano do projeto (10 de 18 etapas) — cada apoio acelera esse caminho.",
    "goal.reached": "Meta batida! Obrigado — rumo ao lançamento.",
    "ach.label": "Conquista desbloqueada",
    "ach.title": "10 de 18 etapas concluídas",

    "progress.label": "do plano concluído",
    "progress.note": "{done} de {total} etapas do plano de porte validadas em hardware real.",

    "stats.m1": "etapas do plano concluídas",
    "stats.m2": "espécies jogáveis",
    "stats.m3": "FPS alvo no Xbox 360 real",
    "stats.m4": "resolução nativa no console",

    "projeto.title": "O Projeto",
    "projeto.lead": "Por que colocar um jogo de mundo aberto de 2015 num console de 2005?",
    "projeto.p1": "O <strong>ArkBox360</strong> é a reimplementação de <em>ARK: Survival Evolved</em> para <strong>Xbox 360</strong>, com uma <strong>engine própria</strong> escrita do zero para tirar o máximo do hardware do console.",
    "projeto.p2": "O resultado é uma experiência <strong>single-player offline</strong> com o loop completo de sobrevivência: coletar, construir, domesticar, criar dinossauros, explorar cavernas e enfrentar bosses — com meta de 30 FPS estáveis (ainda em otimização), sem depender de nenhum servidor ou loja online.",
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
    "galeria.lead": "Capturas reais do protótipo rodando em Xbox 360, em ordem de evolução — da primeira captura de 08/dez/2026 à mais recente, de 12/dez/2026. Sem emulador, sem render de marketing: o que você vê é o Xenon de verdade.",
    "galeria.aria": "Galeria de capturas do jogo",
    "galeria.empty": "Nenhuma imagem na galeria ainda.",

    "trailers.title": "Trailers & Gameplay",
    "trailers.lead": "Gameplay gravado direto do console, com o contador de FPS visível no HUD do jogo. Sem corte, sem truque — só o hardware de 2005 suando para segurar um ecossistema inteiro.",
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
    "donate.intlTitle": "Ko-fi",
    "donate.intlP1": "De fora do Brasil? Apoie em dólar ou euro pelo Ko-fi — funciona em qualquer país:",
    "donate.kofiBtn": "☕ Apoiar no Ko-fi",
    "donate.intlNote": "O Ko-fi aceita doação avulsa direto pelo navegador, sem precisar de conta. Apoio recorrente também está disponível.",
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
    "hero.badge4": "BYOA",
    "hero.title": "ARK: Survival Evolved<br><em>on Xbox 360</em>",
    "hero.sub": "A homebrew project that recreates the ARK survival experience natively on the console — our own custom engine, written from scratch for the Xbox 360, no servers, no store. Just you, the dinosaurs and a 2005 console.",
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
    "goal.note": "Contributions fund development and real-hardware testing. The public release follows the project roadmap (10 of 18 stages) — every bit of support speeds that path up.",
    "goal.reached": "Goal reached! Thank you — on to launch.",
    "ach.label": "Achievement unlocked",
    "ach.title": "10 of 18 plan stages complete",

    "progress.label": "of the plan complete",
    "progress.note": "{done} of {total} plan stages validated on real hardware.",

    "stats.m1": "plan stages complete",
    "stats.m2": "playable species",
    "stats.m3": "target FPS on real Xbox 360",
    "stats.m4": "native resolution on console",

    "projeto.title": "The Project",
    "projeto.lead": "Why put a 2015 open-world game on a 2005 console?",
    "projeto.p1": "<strong>ArkBox360</strong> is a reimplementation of <em>ARK: Survival Evolved</em> for <strong>Xbox 360</strong>, with <strong>our own engine</strong> written from scratch to get the most out of the console hardware.",
    "projeto.p2": "The result is a <strong>single-player offline</strong> experience with the complete survival loop: gather, build, tame, breed dinosaurs, explore caves and face bosses — targeting stable 30 FPS (still being optimized), with no dependency on any server or online store.",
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
    "galeria.lead": "Real captures of the prototype running on Xbox 360, in evolution order — from the first capture on Dec 8, 2026 to the latest on Dec 12, 2026. No emulator, no marketing render: what you see is real Xenon.",
    "galeria.aria": "Game screenshot gallery",
    "galeria.empty": "No gallery images yet.",

    "trailers.title": "Trailers & Gameplay",
    "trailers.lead": "Gameplay recorded straight from the console, with the FPS counter visible in the game HUD. No cuts, no tricks — just 2005 hardware sweating to hold an entire ecosystem.",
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
    "donate.intlTitle": "Ko-fi",
    "donate.intlP1": "Outside Brazil? Support in dollars or euros on Ko-fi — it works in any country:",
    "donate.kofiBtn": "☕ Support on Ko-fi",
    "donate.intlNote": "Ko-fi accepts one-off donations right in the browser, no account needed. Recurring support is available too.",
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
    "toast.copyFail": "Could not copy — please copy the key manually."
  },
  es: {
    "nav.projeto": "El proyecto",
    "nav.recursos": "Funciones",
    "nav.galeria": "Galería",
    "nav.trailers": "Tráilers",
    "nav.roadmap": "Hoja de ruta",
    "nav.apoie": "Apoya",
    "nav.cta": "Apoya el proyecto",
    "hero.badge1": "Homebrew",
    "hero.badge2": "Xbox 360",
    "hero.badge4": "BYOA",
    "hero.title": "ARK: Survival Evolved<br><em>en Xbox 360</em>",
    "hero.sub": "Un proyecto homebrew que recrea la experiencia de supervivencia de ARK de forma nativa en la consola — motor propio, escrito desde cero para Xbox 360, sin servidores, sin tienda. Solo tú, los dinosaurios y una consola de 2005.",
    "hero.cta1": "Apoya el proyecto",
    "hero.cta2": "Mira el juego en acción",
    "hero.caption": "Captura real del prototipo funcionando en hardware Xbox 360 real.",
    "hero.start": "Pulsa START",
    "goal.kicker": "Meta de lanzamiento",
    "goal.title": "Llevar ArkBox360 al público",
    "goal.heroLabel": "Meta para el lanzamiento",
    "goal.raised": "<b>{raised}</b> recaudados de {amount}",
    "goal.supporters": " · {n} apoyos",
    "goal.updated": "Actualizado el {date}",
    "goal.note": "Las contribuciones financian el desarrollo y las pruebas en hardware real. El lanzamiento público sigue la hoja de ruta del proyecto (10 de 18 etapas): cada apoyo acelera ese camino.",
    "goal.reached": "¡Meta alcanzada! Gracias — rumbo al lanzamiento.",
    "ach.label": "Logro desbloqueado",
    "ach.title": "10 de 18 etapas completadas",
    "progress.label": "del plan completado",
    "progress.note": "{done} de {total} etapas del plan de port validadas en hardware real.",
    "stats.m1": "etapas del plan completadas",
    "stats.m2": "especies jugables",
    "stats.m3": "FPS objetivo en Xbox 360 real",
    "stats.m4": "resolución nativa en la consola",
    "projeto.title": "El proyecto",
    "projeto.lead": "¿Por qué poner un juego de mundo abierto de 2015 en una consola de 2005?",
    "projeto.p1": "El <strong>ArkBox360</strong> es una reimplementación de <em>ARK: Survival Evolved</em> para <strong>Xbox 360</strong>, con un <strong>motor propio</strong> escrito desde cero para aprovechar al máximo el hardware de la consola.",
    "projeto.p2": "El resultado es una experiencia <strong>individual sin conexión</strong> con el ciclo completo de supervivencia: recolectar, construir, domesticar, criar dinosaurios, explorar cuevas y enfrentar jefes — con objetivo de 30 FPS estables (aún en optimización), sin depender de ningún servidor ni tienda en línea.",
    "projeto.p3": "Cada hito solo se da por completado después de funcionar en una <strong>consola real</strong>. Los detalles técnicos se reservan hasta el lanzamiento.",
    "projeto.byoaTitle": "Modelo BYOA",
    "projeto.byoaP1": "<em>Bring Your Own Assets.</em> El proyecto distribuye <strong>solo el motor y las herramientas</strong>. No se distribuye ningún asset propietario.",
    "projeto.byoaP2": "Quien posee el juego original usa una herramienta sencilla para preparar su propia copia para la consola. Tú traes el juego; el motor hace el resto.",
    "recursos.title": "Qué ya es jugable",
    "recursos.lead": "Cada función siguiente ya funciona en Xbox 360 real.",
    "recursos.c1t": "Bucle de supervivencia",
    "recursos.c1p": "Salud, vigor, oxígeno, hambre, sed y peso. Fogata, cocina, inventario, barra rápida y cámara en primera/tercera persona con ciclo día/noche.",
    "recursos.c2t": "95 especies y domesticación",
    "recursos.c2p": "Decenas de criaturas con comportamientos propios, torpor y noqueo, domesticación, monturas —incluido el vuelo del Pteranodon— y habilidades especiales.",
    "recursos.c3t": "Construcción completa",
    "recursos.c3p": "De la paja al metal y Tek: rejilla de encaje, balsas navegables, agricultura con riego y red eléctrica con generadores, frigoríficos y torretas automáticas.",
    "recursos.c4t": "Cría",
    "recursos.c4p": "Apareamiento, huevos con incubación térmica, eclosión, crecimiento e impronta: la progresión genética completa de ARK.",
    "recursos.c5t": "The Island y jefes",
    "recursos.c5p": "Mapa con biomas, cuevas, artefactos coleccionables, obeliscos y arenas de jefes en varias fases.",
    "recursos.c6t": "Clima y temperatura",
    "recursos.c6p": "Lluvia, niebla, hipotermia e hipertermia con aislamiento real por ropa y refugio: el mundo reacciona a ti.",
    "recursos.c7t": "Rendimiento en la consola",
    "recursos.c7p": "Un mundo abierto vivo, con decenas de dinosaurios y estructuras a la vez, funcionando con fluidez en el hardware original.",
    "recursos.c8t": "Guardado/carga y menús",
    "recursos.c8p": "Progreso guardado en la consola, menú principal completo, opciones de dificultad y audio e instalación sencilla.",
    "galeria.title": "Galería: evolución del proyecto",
    "galeria.lead": "Capturas reales del prototipo funcionando en Xbox 360, en orden de evolución —desde la primera captura del 8 de diciembre de 2026 hasta la más reciente, del 12 de diciembre de 2026—. Sin emulador, sin render de marketing: lo que ves es Xenon de verdad.",
    "galeria.aria": "Galería de capturas del juego",
    "galeria.empty": "Aún no hay imágenes en la galería.",
    "trailers.title": "Tráilers y gameplay",
    "trailers.lead": "Gameplay grabado directamente de la consola, con el contador de FPS visible en el HUD del juego. Sin cortes, sin trucos: solo el hardware de 2005 sudando para sostener un ecosistema entero.",
    "trailers.soonTitle": "Tráilers pronto",
    "trailers.soonText": "Los vídeos de gameplay grabados de la consola llegarán pronto. Mientras tanto, la galería tiene capturas reales.",
    "trailers.watch": "Ver",
    "roadmap.title": "Hoja de ruta",
    "roadmap.lead": "Diez de dieciocho etapas completadas en el plan de port completo —jugabilidad validada en consola; rendimiento y paridad total aún en curso.",
    "roadmap.m0t": "Prueba de concepto Xenos",
    "roadmap.m0p": "Primera imagen en la GPU de la consola + primer Dodo animado.",
    "roadmap.m1t": "Gráficos y audio",
    "roadmap.m1p": "Base gráfica y de audio funcionando nativamente en la consola.",
    "roadmap.m2t": "Supervivencia básica",
    "roadmap.m2p": "Estadísticas de supervivencia, fogata, ciclo día/noche, primera/tercera persona.",
    "roadmap.m3t": "Crafteo y construcción",
    "roadmap.m3p": "XP, niveles, engramas, crafteo y construcción en paja y madera.",
    "roadmap.m4t": "Criaturas, doma y montura",
    "roadmap.m4p": "Criaturas animadas, comportamiento, torpor, doma, silbatos y vuelo.",
    "roadmap.m5t": "Terreno y streaming",
    "roadmap.m5p": "Terreno, streaming del mundo, clima y temperatura.",
    "roadmap.m6t": "Infraestructura",
    "roadmap.m6p": "Piedra y metal, balsas, agricultura, red eléctrica y guardado/carga persistente.",
    "roadmap.m7t": "100% de las criaturas",
    "roadmap.m7p": "Catálogo completo de especies, habilidades especiales y armaduras de silla.",
    "roadmap.m8t": "Cría y exploración",
    "roadmap.m8p": "Apareamiento, incubación, crías, impronta, Pursuits sin conexión y Explorer Notes.",
    "roadmap.m9t": "Cuevas y jefes",
    "roadmap.m9p": "6 cuevas, artefactos, 3 obeliscos, jefes en varias fases y recompensas Tek.",
    "roadmap.m10t": "Rendimiento y estabilidad",
    "roadmap.m10p": "Optimización y estabilidad bajo carga: aún no se ha alcanzado el objetivo de 30 FPS estables.",
    "roadmap.m11t": "UX final y BYOA en 1 clic",
    "roadmap.m11p": "Menús, pausa, controles y opciones listos; validación final e instalación simplificada en curso.",
    "status.ok": "Validado",
    "status.wip": "En curso",
    "roadmap.nextTitle": "Próximos horizontes",
    "roadmap.n1": "Un mundo más grande, con más vegetación y detalle.",
    "roadmap.n2": "Pulido visual y rendimiento: hierba, pelaje, agua, sombras, animaciones y el objetivo de 30 FPS estables.",
    "roadmap.n3": "Paridad de jugabilidad: biomas, spawns, recetas y pursuits.",
    "roadmap.n4": "Lanzamiento público con guía de instalación paso a paso.",
    "future.title": "Después del lanzamiento",
    "future.lead": "Ambiciones para cuando la base esté en línea. Sin fecha aún: primero el lanzamiento.",
    "future.tag": "En planificación",
    "future.f1t": "Nuevos mapas",
    "future.f1p": "Otros mapas del universo ARK, cada uno con sus biomas, criaturas y desafíos.",
    "future.f2t": "Multijugador local",
    "future.f2p": "Sobrevivir en pareja en la misma consola con pantalla dividida, como en la época clásica de Xbox 360.",
    "future.f3t": "Multijugador en línea",
    "future.f3p": "Tribus con amigos en partidas en línea, cada uno desde su consola.",
    "tech.title": "Hecho para la consola",
    "tech.lead": "Un mundo abierto entero dentro de una consola de 2005 —sin atajos, sin emulación.",
    "tech.t1": "Escrito desde cero para Xbox 360. Sin motores de terceros, sin capas de compatibilidad.",
    "tech.t2": "Iluminación, sombras, terreno, agua e interfaz renderizados en 720p nativo.",
    "tech.t3": "Hecho para que los tres núcleos del Xenon trabajen juntos.",
    "tech.t4": "Tú traes tu propia copia del juego; ningún archivo propietario se distribuye.",
    "tech.t5": "Música y efectos de sonido 3D nativos de la consola.",
    "tech.t6": "Cada función se prueba en hardware real antes de anunciarse.",
    "donate.title": "Apoya el proyecto",
    "donate.lead": "Este es un proyecto personal, hecho con terquedad en el tiempo libre y validado en hardware real. Desde Brasil o desde cualquier parte del mundo: cada aporte mantiene la fogata encendida, literalmente.",
    "donate.flagBR": "Brasil",
    "donate.flagIntl": "Internacional",
    "donate.flagRec": "Recurrente",
    "donate.pixTitle": "Pix — donación directa",
    "donate.pixP1": "Donación instantánea, sin intermediarios ni tasas. Apunta la cámara de tu banco o copia la clave:",
    "donate.qrPlaceholder": "Código QR en configuración",
    "donate.copyBtn": "Copiar clave",
    "donate.pixKeyType": "Clave Pix:",
    "donate.intlTitle": "Ko-fi",
    "donate.intlP1": "¿Fuera de Brasil? Apoya en dólares o euros en Ko-fi: ¡funciona en cualquier país!",
    "donate.kofiBtn": "☕ Apoyar en Ko-fi",
    "donate.intlNote": "Ko-fi acepta donaciones puntuales directamente en el navegador, sin necesidad de cuenta. El apoyo recurrente también está disponible.",
    "donate.apoiaP1": "¿Prefieres apoyo mensual? Suscríbete en Apoia.se — acepta tarjetas nacionales e internacionales y sigues el desarrollo tras bambalinas:",
    "donate.apoiaBtn": "Apoyar en Apoia.se",
    "donate.apoiaNote": "El apoyo mensual ayuda a planificar las próximas fases con previsibilidad.",
    "donate.fundsTitle": "Qué financia tu apoyo",
    "donate.f1": "🎮 Consolas Xbox 360 (JTAG/RGH) y periféricos usados en desarrollo y pruebas en hardware real",
    "donate.f2": "💾 Discos duros, memorias USB y cables para probar las builds en la consola",
    "donate.f3": "⏰ Horas de desarrollo en las noches y fines de semana del proyecto",
    "donate.f4": "🔬 Equipo de prueba y medición",
    "donate.f5": "🌐 Alojamiento del sitio y distribución del proyecto",
    "donate.transparency": "Transparencia: cada hito completado se anuncia aquí, con capturas de la consola. Quienes apoyan reciben un agradecimiento público (en el sitio y en los créditos del juego) si lo piden.",
    "donate.notConfigured": "en configuración",
    "legal.title": "Aviso legal",
    "legal.p1": "ArkBox360 es un <strong>proyecto homebrew de fans, sin fines de lucro</strong>. No se distribuye ningún asset propietario: ARK: Survival Evolved es marca y propiedad de Studio Wildcard / Grove Street Games, y Xbox 360 es marca de Microsoft. Este proyecto <strong>no está afiliado, respaldado ni financiado</strong> por ninguna de estas empresas.",
    "legal.p2": "Las donaciones se destinan exclusivamente al desarrollo de este proyecto homebrew.",
    "footer.tagline": "De un Dodo animado a jefes en varias fases: una consola de 2005 sobreviviendo a un mundo abierto de 2015.",
    "footer.docs": "Documentación",
    "footer.donate": "Apoya",
    "footer.copy": "Proyecto homebrew BYOA. Ningún asset propietario distribuido. Sin afiliación con Studio Wildcard, Grove Street Games o Microsoft.",
    "toast.copied": "¡Clave Pix copiada! Pégala en la app de tu banco.",
    "toast.copyFail": "No se pudo copiar: copia la clave manualmente."
  },
  fr: {
    "nav.projeto": "Le projet",
    "nav.recursos": "Fonctions",
    "nav.galeria": "Galerie",
    "nav.trailers": "Vidéos",
    "nav.roadmap": "Feuille de route",
    "nav.apoie": "Soutenir",
    "nav.cta": "Soutenir le projet",
    "hero.badge1": "Homebrew",
    "hero.badge2": "Xbox 360",
    "hero.badge4": "BYOA",
    "hero.title": "ARK: Survival Evolved<br><em>sur Xbox 360</em>",
    "hero.sub": "Un projet homebrew qui recrée l'expérience de survie d'ARK nativement sur la console — moteur maison, écrit de zéro pour la Xbox 360, sans serveur, sans boutique. Juste vous, les dinosaures et une console de 2005.",
    "hero.cta1": "Soutenir le projet",
    "hero.cta2": "Voir le jeu tourner",
    "hero.caption": "Capture réelle du prototype tournant sur du vrai matériel Xbox 360.",
    "hero.start": "Appuyez sur START",
    "goal.kicker": "Objectif de lancement",
    "goal.title": "Lancer ArkBox360",
    "goal.heroLabel": "Objectif de lancement",
    "goal.raised": "<b>{raised}</b> récoltés sur {amount}",
    "goal.supporters": " · {n} contributeurs",
    "goal.updated": "Mis à jour le {date}",
    "goal.note": "Les contributions financent le développement et les tests sur matériel réel. La sortie publique suit la feuille de route du projet (10 étapes sur 18) — chaque soutien accélère ce parcours.",
    "goal.reached": "Objectif atteint ! Merci — en route vers le lancement.",
    "ach.label": "Succès débloqué",
    "ach.title": "10 étapes sur 18 terminées",
    "progress.label": "du plan terminé",
    "progress.note": "{done} étapes sur {total} du plan de port validées sur matériel réel.",
    "stats.m1": "étapes du plan terminées",
    "stats.m2": "espèces jouables",
    "stats.m3": "FPS cible sur vraie Xbox 360",
    "stats.m4": "résolution native sur la console",
    "projeto.title": "Le projet",
    "projeto.lead": "Pourquoi mettre un jeu en monde ouvert de 2015 sur une console de 2005 ?",
    "projeto.p1": "<strong>ArkBox360</strong> est une réimplémentation d'<em>ARK: Survival Evolved</em> pour <strong>Xbox 360</strong>, avec un <strong>moteur maison</strong> écrit de zéro pour tirer le maximum du matériel de la console.",
    "projeto.p2": "Le résultat est une expérience <strong>solo hors ligne</strong> avec la boucle de survie complète : récolter, construire, apprivoiser, élever des dinosaures, explorer des grottes et affronter des boss — avec un objectif de 30 FPS stables (encore en optimisation), sans dépendre d'aucun serveur ni boutique en ligne.",
    "projeto.p3": "Chaque étape n'est déclarée terminée qu'après avoir tourné sur une <strong>console réelle</strong>. Les détails techniques restent confidentiels jusqu'à la sortie.",
    "projeto.byoaTitle": "Le modèle BYOA",
    "projeto.byoaP1": "<em>Bring Your Own Assets.</em> Le projet ne distribue que <strong>le moteur et les outils</strong>. Aucun asset propriétaire n'est distribué.",
    "projeto.byoaP2": "Si vous possédez le jeu original, un outil simple prépare votre propre copie pour la console. Vous apportez le jeu ; le moteur fait le reste.",
    "recursos.title": "Ce qui est déjà jouable",
    "recursos.lead": "Chaque fonctionnalité ci-dessous tourne déjà sur une vraie Xbox 360.",
    "recursos.c1t": "Boucle de survie",
    "recursos.c1p": "Santé, endurance, oxygène, faim, soif et poids. Feu de camp, cuisine, inventaire, barre d'action et caméra première/troisième personne avec cycle jour/nuit.",
    "recursos.c2t": "95 espèces et apprivoisement",
    "recursos.c2p": "Des dizaines de créatures aux comportements propres, torpeur et mise hors combat, apprivoisement, montures — y compris le vol du Pteranodon — et capacités spéciales.",
    "recursos.c3t": "Construction complète",
    "recursos.c3p": "De la chaume au métal et au Tek : grille magnétique, radeaux navigables, agriculture avec irrigation et réseau électrique avec générateurs, frigos et tourelles automatiques.",
    "recursos.c4t": "Élevage",
    "recursos.c4p": "Accouplement, œufs avec incubation thermique, éclosion, croissance et imprégnation — la progression génétique complète d'ARK.",
    "recursos.c5t": "The Island et boss",
    "recursos.c5p": "Carte avec biomes, grottes, artefacts à collectionner, obélisques et arènes de boss en plusieurs phases.",
    "recursos.c6t": "Météo et température",
    "recursos.c6p": "Pluie, brouillard, hypothermie et hyperthermie avec isolation réelle par les vêtements et les abris — le monde réagit à vous.",
    "recursos.c7t": "Performances sur console",
    "recursos.c7p": "Un monde ouvert vivant, avec des dizaines de dinosaures et de structures en même temps, tournant avec fluidité sur le matériel d'origine.",
    "recursos.c8t": "Sauvegarde et menus",
    "recursos.c8p": "Progression sauvegardée sur la console, menu principal complet, options de difficulté et d'audio, et installation simple.",
    "galeria.title": "Galerie : l'évolution du projet",
    "galeria.lead": "Captures réelles du prototype tournant sur Xbox 360, dans l'ordre d'évolution — de la première capture du 8 décembre 2026 à la plus récente, du 12 décembre 2026. Sans émulateur, sans rendu marketing : ce que vous voyez, c'est le vrai Xenon.",
    "galeria.aria": "Galerie de captures du jeu",
    "galeria.empty": "Aucune image dans la galerie pour le moment.",
    "trailers.title": "Bandes-annonces et gameplay",
    "trailers.lead": "Gameplay enregistré directement depuis la console, avec le compteur de FPS visible dans le HUD du jeu. Sans coupe, sans trucage — juste le matériel de 2005 qui sue pour tenir un écosystème entier.",
    "trailers.soonTitle": "Bandes-annonces bientôt",
    "trailers.soonText": "Les vidéos de gameplay enregistrées depuis la console arrivent bientôt. En attendant, la galerie contient de vraies captures.",
    "trailers.watch": "Regarder",
    "roadmap.title": "Feuille de route",
    "roadmap.lead": "Dix étapes terminées sur dix-huit dans le plan de port complet — gameplay validé sur console ; performances et parité totale encore en cours.",
    "roadmap.m0t": "PoC Xenos",
    "roadmap.m0p": "Première image sur le GPU de la console + premier Dodo animé.",
    "roadmap.m1t": "Graphismes et audio",
    "roadmap.m1p": "Base graphique et audio tournant nativement sur la console.",
    "roadmap.m2t": "Survie de base",
    "roadmap.m2p": "Statistiques de survie, feu de camp, cycle jour/nuit, première/troisième personne.",
    "roadmap.m3t": "Craft et construction",
    "roadmap.m3p": "XP, niveaux, engrammes, craft et construction en chaume et bois.",
    "roadmap.m4t": "Créatures, apprivoisement et monture",
    "roadmap.m4p": "Créatures animées, comportement, torpeur, apprivoisement, sifflements et vol.",
    "roadmap.m5t": "Terrain et streaming",
    "roadmap.m5p": "Terrain, streaming du monde, météo et température.",
    "roadmap.m6t": "Infrastructure",
    "roadmap.m6p": "Pierre et métal, radeaux, agriculture, réseau électrique et sauvegarde persistante.",
    "roadmap.m7t": "100 % des créatures",
    "roadmap.m7p": "Catalogue complet d'espèces, capacités spéciales et armures de selle.",
    "roadmap.m8t": "Élevage et exploration",
    "roadmap.m8p": "Accouplement, incubation, petits, imprégnation, Pursuits hors ligne et Explorer Notes.",
    "roadmap.m9t": "Grottes et boss",
    "roadmap.m9p": "6 grottes, artefacts, 3 obélisques, boss en plusieurs phases et récompenses Tek.",
    "roadmap.m10t": "Performances et stabilité",
    "roadmap.m10p": "Optimisation et stabilité sous charge — l'objectif de 30 FPS stables n'est pas encore atteint.",
    "roadmap.m11t": "UX finale et BYOA en 1 clic",
    "roadmap.m11p": "Menus, pause, commandes et options en place ; validation finale et installation simplifiée en cours.",
    "status.ok": "Validé",
    "status.wip": "En cours",
    "roadmap.nextTitle": "Prochains horizons",
    "roadmap.n1": "Un monde plus vaste, avec plus de végétation et de détails.",
    "roadmap.n2": "Polish visuel et performances : herbe, pelage, eau, ombres, animations et l'objectif de 30 FPS stables.",
    "roadmap.n3": "Parité de gameplay : biomes, spawns, recettes et poursuites.",
    "roadmap.n4": "Sortie publique avec guide d'installation pas à pas.",
    "future.title": "Après le lancement",
    "future.lead": "Des ambitions pour quand la base sera en ligne. Pas de date pour l'instant — le lancement d'abord.",
    "future.tag": "Prévu",
    "future.f1t": "Nouvelles cartes",
    "future.f1p": "D'autres cartes de l'univers ARK, chacune avec ses biomes, créatures et défis.",
    "future.f2t": "Multijoueur local",
    "future.f2p": "Survivre à deux sur la même console en écran partagé — comme à la grande époque de la Xbox 360.",
    "future.f3t": "Multijoueur en ligne",
    "future.f3p": "Des tribus entre amis en parties en ligne, chacun sur sa console.",
    "tech.title": "Pensé pour la console",
    "tech.lead": "Un monde ouvert entier dans une console de 2005 — sans raccourcis, sans émulation.",
    "tech.t1": "Écrit de zéro pour Xbox 360. Aucun moteur tiers, aucune couche de compatibilité.",
    "tech.t2": "Éclairage, ombres, terrain, eau et interface rendus en 720p natif.",
    "tech.t3": "Conçu pour que les trois cœurs du Xenon travaillent ensemble.",
    "tech.t4": "Vous apportez votre propre copie du jeu ; aucun fichier propriétaire n'est distribué.",
    "tech.t5": "Musique et effets sonores 3D natifs de la console.",
    "tech.t6": "Chaque fonctionnalité est testée sur matériel réel avant d'être annoncée.",
    "donate.title": "Soutenir le projet",
    "donate.lead": "C'est un projet personnel, mené avec acharnement pendant les heures libres et validé sur matériel réel. Depuis le Brésil ou n'importe où dans le monde — chaque contribution maintient le feu allumé, littéralement.",
    "donate.flagBR": "Brésil",
    "donate.flagIntl": "International",
    "donate.flagRec": "Récurrent",
    "donate.pixTitle": "Pix — don direct",
    "donate.pixP1": "Don instantané, sans intermédiaire ni frais. Visez l'appareil photo de votre banque ou copiez la clé :",
    "donate.qrPlaceholder": "QR Code en cours de configuration",
    "donate.copyBtn": "Copier la clé",
    "donate.pixKeyType": "Clé Pix :",
    "donate.intlTitle": "Ko-fi",
    "donate.intlP1": "Hors du Brésil ? Soutenez en dollars ou en euros sur Ko-fi — ça marche partout :",
    "donate.kofiBtn": "☕ Soutenir sur Ko-fi",
    "donate.intlNote": "Ko-fi accepte les dons ponctuels directement dans le navigateur, sans compte. Le soutien récurrent est aussi disponible.",
    "donate.apoiaP1": "Vous préférez un soutien mensuel ? Abonnez-vous sur Apoia.se — cartes nationales et internationales acceptées, et vous suivez les coulisses du développement :",
    "donate.apoiaBtn": "Soutenir sur Apoia.se",
    "donate.apoiaNote": "Le soutien mensuel aide à planifier les prochaines étapes avec prévisibilité.",
    "donate.fundsTitle": "Ce que votre soutien finance",
    "donate.f1": "🎮 Consoles Xbox 360 (JTAG/RGH) et périphériques utilisés pour le développement et les tests sur matériel réel",
    "donate.f2": "💾 Disques durs, clés USB et câbles pour tester les builds sur la console",
    "donate.f3": "⏰ Heures de développement les nuits et week-ends du projet",
    "donate.f4": "🔬 Équipement de test et de mesure",
    "donate.f5": "🌐 Hébergement du site et distribution du projet",
    "donate.transparency": "Transparence : chaque étape terminée est annoncée ici, avec des captures de la console. Les contributeurs reçoivent un remerciement public (sur le site et dans les crédits du jeu) sur demande.",
    "donate.notConfigured": "en configuration",
    "legal.title": "Avis légal",
    "legal.p1": "ArkBox360 est un <strong>projet homebrew de fans, sans but lucratif</strong>. Aucun asset propriétaire n'est distribué : ARK: Survival Evolved est une marque et une propriété de Studio Wildcard / Grove Street Games, et Xbox 360 est une marque de Microsoft. Ce projet <strong>n'est affilié, approuvé ni financé</strong> par aucune de ces entreprises.",
    "legal.p2": "Les dons sont destinés exclusivement au développement de ce projet homebrew.",
    "footer.tagline": "D'un Dodo animé à des boss en plusieurs phases : une console de 2005 qui survit à un monde ouvert de 2015.",
    "footer.docs": "Documentation",
    "footer.donate": "Soutenir",
    "footer.copy": "Projet homebrew BYOA. Aucun asset propriétaire distribué. Aucune affiliation avec Studio Wildcard, Grove Street Games ou Microsoft.",
    "toast.copied": "Clé Pix copiée ! Collez-la dans l'application de votre banque.",
    "toast.copyFail": "Copie impossible — copiez la clé manuellement."
  },
  zh: {
    "nav.projeto": "项目",
    "nav.recursos": "功能",
    "nav.galeria": "画廊",
    "nav.trailers": "预告片",
    "nav.roadmap": "路线图",
    "nav.apoie": "支持",
    "nav.cta": "支持本项目",
    "hero.badge1": "Homebrew",
    "hero.badge2": "Xbox 360",
    "hero.badge4": "BYOA",
    "hero.title": "ARK: Survival Evolved<br><em>在 Xbox 360 上</em>",
    "hero.sub": "一款原生在主机上重现方舟生存体验的自制项目——为 Xbox 360 从零编写的自研引擎、无服务器、无商店。只有你、恐龙和一台 2005 年的游戏机。",
    "hero.cta1": "支持本项目",
    "hero.cta2": "看游戏运行",
    "hero.caption": "原型机在 Xbox 360 真实硬件上运行的实拍截图。",
    "hero.start": "按 START",
    "goal.kicker": "发布目标",
    "goal.title": "让 ArkBox360 上线",
    "goal.heroLabel": "发布目标",
    "goal.raised": "<b>{raised}</b>，目标 {amount}",
    "goal.supporters": " · {n} 位支持者",
    "goal.updated": "更新于 {date}",
    "goal.note": "捐助款项用于资助开发与真实硬件测试。公开版本按项目路线图（18 个阶段已完成 10 个）推进——每一份支持都会加速这一进程。",
    "goal.reached": "目标达成！感谢——向发布进发。",
    "ach.label": "成就解锁",
    "ach.title": "18 个阶段已完成 10 个",
    "progress.label": "计划进度",
    "progress.note": "完整移植计划的 {done}/{total} 个阶段已在真实硬件上验证。",
    "stats.m1": "已完成的计划阶段",
    "stats.m2": "可玩物种",
    "stats.m3": "真实 Xbox 360 目标 FPS",
    "stats.m4": "主机原生分辨率",
    "projeto.title": "项目",
    "projeto.lead": "为什么把 2015 年的开放世界游戏放进 2005 年的主机？",
    "projeto.p1": "<strong>ArkBox360</strong> 是为 <strong>Xbox 360</strong>重新实现的 <em>ARK: Survival Evolved</em>，使用为充分发挥主机硬件性能而从零编写的<strong>自研引擎</strong>。",
    "projeto.p2": "成果是<strong>单人离线</strong>体验，包含完整生存循环：采集、建造、驯服、繁殖恐龙、探索洞穴、挑战首领——以稳定的 30 FPS 为目标（仍在优化中），且不依赖任何服务器或在线商店。",
    "projeto.p3": "每个里程碑只有在<strong>真实主机</strong>上运行后才算完成。技术细节在发布前保密。",
    "projeto.byoaTitle": "BYOA 模式",
    "projeto.byoaP1": "<em>Bring Your Own Assets（自带素材）。</em>本项目<strong>仅分发引擎和工具</strong>。不分发任何专有素材。",
    "projeto.byoaP2": "拥有原版游戏的人可以使用简单工具将自己的副本准备到主机上。你带来游戏；引擎完成其余工作。",
    "recursos.title": "已经可以玩的内容",
    "recursos.lead": "以下每项功能已在真实 Xbox 360 硬件上运行。",
    "recursos.c1t": "生存循环",
    "recursos.c1p": "生命、耐力、氧气、饥饿、口渴和负重。篝火、烹饪、背包、快捷栏，以及带昼夜循环的第一/第三人称相机。",
    "recursos.c2t": "95 个物种与驯服",
    "recursos.c2p": "数十种生物各有行为，含昏迷与击晕、驯服、骑乘——包括翼龙飞行——和特殊能力。",
    "recursos.c3t": "完整建造",
    "recursos.c3p": "从茅草到金属与泰克：卡扣网格、可航行的木筏、带灌溉的农业，以及含发电机、电冰箱和自动炮塔的电网。",
    "recursos.c4t": "繁育",
    "recursos.c4p": "交配、保温孵化、孵化幼崽、成长与印记——ARK 完整的基因进程。",
    "recursos.c5t": "孤岛与首领",
    "recursos.c5p": "带生物群落的地图、洞穴、可收集的神器、方尖碑和多阶段首领竞技场。",
    "recursos.c6t": "天气与温度",
    "recursos.c6p": "雨、雾、低温症与高温症，衣物与庇护所提供真实隔热——世界会对你做出反应。",
    "recursos.c7t": "主机性能",
    "recursos.c7p": "在原始硬件上流畅运行的活世界，数十只恐龙与建筑同时存在。",
    "recursos.c8t": "存档/读取与菜单",
    "recursos.c8p": "保存在主机上的进度、完整主菜单、难度与音频选项，以及简单的安装方式。",
    "galeria.title": "画廊：项目演进",
    "galeria.lead": "原型机在 Xbox 360 上运行的实拍截图，按演进顺序排列——从 2026 年 12 月 8 日的第一张截图到 12 月 12 日的最新一张。没有模拟器，没有营销渲染：你看到的是真实的 Xenon。",
    "galeria.aria": "游戏截图画廊",
    "galeria.empty": "画廊里还没有图片。",
    "trailers.title": "预告片与实机演示",
    "trailers.lead": "直接从主机录制的实机画面，游戏 HUD 里能看到 FPS 计数器。没有剪辑，没有花招——只有 2005 年的硬件在努力撑起一整个生态系统。",
    "trailers.soonTitle": "预告片即将推出",
    "trailers.soonText": "直接从主机录制的实机视频即将到来。与此同时，画廊里有真实截图。",
    "trailers.watch": "观看",
    "roadmap.title": "路线图",
    "roadmap.lead": "完整移植计划 18 个阶段已完成 10 个——玩法已在主机上验证；性能与完整对标仍在进行中。",
    "roadmap.m0t": "Xenos 概念验证",
    "roadmap.m0p": "主机 GPU 上的第一幅画面 + 第一只动画渡渡鸟。",
    "roadmap.m1t": "图形与音频",
    "roadmap.m1p": "在主机原生运行的图形与音频基础。",
    "roadmap.m2t": "核心生存",
    "roadmap.m2p": "生存数值、篝火、昼夜循环、第一/第三人称。",
    "roadmap.m3t": "合成与建造",
    "roadmap.m3p": "XP、等级、印痕、合成，以及茅草与木头建造。",
    "roadmap.m4t": "生物、驯服与骑乘",
    "roadmap.m4p": "动画生物、行为、昏迷、驯服、哨声与飞行。",
    "roadmap.m5t": "地形与流式加载",
    "roadmap.m5p": "地形、世界流式加载、天气与温度。",
    "roadmap.m6t": "基础设施",
    "roadmap.m6p": "石头与金属、木筏、农业、电网和持久存档/读取。",
    "roadmap.m7t": "100% 生物",
    "roadmap.m7p": "完整物种目录、特殊能力和鞍甲。",
    "roadmap.m8t": "繁育与探索",
    "roadmap.m8p": "交配、孵化、幼崽、印记、离线 Pursuits 与探索笔记。",
    "roadmap.m9t": "洞穴与首领",
    "roadmap.m9p": "6 个洞穴、神器、3 座方尖碑、多阶段首领与泰克奖励。",
    "roadmap.m10t": "性能与稳定性",
    "roadmap.m10p": "负载下的优化与稳定性——稳定的 30 FPS 目标尚未达成。",
    "roadmap.m11t": "最终 UX 与一键 BYOA",
    "roadmap.m11p": "菜单、暂停、控制与选项已就绪；最终验证与简化安装仍在进行中。",
    "status.ok": "已验证",
    "status.wip": "进行中",
    "roadmap.nextTitle": "下一个方向",
    "roadmap.n1": "更大的世界，更多植被与细节。",
    "roadmap.n2": "视觉打磨与性能：草地、毛发、水面、阴影、动画，以及稳定的 30 FPS 目标。",
    "roadmap.n3": "玩法对标：生物群落、生成点、配方与任务。",
    "roadmap.n4": "带逐步安装指南的公开版本。",
    "future.title": "发布之后",
    "future.lead": "基础版上线后的愿景。暂无日期——发布优先。",
    "future.tag": "规划中",
    "future.f1t": "新地图",
    "future.f1p": "ARK 世界的其他地图，各有自己的生物群落、生物与挑战。",
    "future.f2t": "本地多人",
    "future.f2p": "在同一台主机上分屏双人求生——回归 Xbox 360 的经典方式。",
    "future.f3t": "在线多人",
    "future.f3p": "与朋友在线组建部落对战，各自使用自己的主机。",
    "tech.title": "为主机而生",
    "tech.lead": "2005 年的主机里塞下一整个开放世界——没有捷径，没有模拟。",
    "tech.t1": "为 Xbox 360 从零编写。无第三方引擎，无兼容层。",
    "tech.t2": "光照、阴影、地形、水面与界面以原生 720p 渲染。",
    "tech.t3": "让 Xenon 的三个核心协同工作。",
    "tech.t4": "你带来自己的游戏副本；不分发任何专有文件。",
    "tech.t5": "主机原生音乐与 3D 音效。",
    "tech.t6": "每项功能在公布前都会在真实硬件上测试。",
    "donate.title": "支持本项目",
    "donate.lead": "这是一个在闲暇时间倔强推进、在真实硬件上验证的个人项目。来自巴西或世界任何地方——每一笔贡献都能让篝火继续燃烧，字面意义上。",
    "donate.flagBR": "巴西",
    "donate.flagIntl": "国际",
    "donate.flagRec": "定期支持",
    "donate.pixTitle": "Pix — 直接捐助",
    "donate.pixP1": "即时捐助，无中间人、无手续费。用银行应用扫描或复制密钥：",
    "donate.qrPlaceholder": "二维码配置中",
    "donate.copyBtn": "复制密钥",
    "donate.pixKeyType": "Pix 密钥：",
    "donate.intlTitle": "Ko-fi",
    "donate.intlP1": "在巴西以外？通过 Ko-fi 以美元或欧元支持——任何国家都适用：",
    "donate.kofiBtn": "☕ 在 Ko-fi 支持",
    "donate.intlNote": "Ko-fi 可直接在浏览器中一次性捐助，无需账户。也支持定期支持。",
    "donate.apoiaP1": "想要每月支持？在 Apoia.se 订阅——接受国内外银行卡，并能了解开发幕后：",
    "donate.apoiaBtn": "在 Apoia.se 支持",
    "donate.apoiaNote": "每月支持有助于可预测地规划后续阶段。",
    "donate.fundsTitle": "您的支持资助什么",
    "donate.f1": "🎮 用于开发与真实硬件测试的 Xbox 360 主机（JTAG/RGH）与外设",
    "donate.f2": "💾 用于在主机上测试构建的硬盘、U 盘和线缆",
    "donate.f3": "⏰ 项目夜晚与周末的开发时间",
    "donate.f4": "🔬 测试与测量设备",
    "donate.f5": "🌐 网站托管与项目分发",
    "donate.transparency": "透明度：每个完成的里程碑都会在此公布，并附主机截图。支持者可根据申请获得公开致谢（在网站与游戏制作名单中）。",
    "donate.notConfigured": "配置中",
    "legal.title": "法律声明",
    "legal.p1": "ArkBox360 是<strong>非营利粉丝自制项目</strong>。不分发任何专有素材：ARK: Survival Evolved 是 Studio Wildcard / Grove Street Games 的商标与财产，Xbox 360 是 Microsoft 的商标。本项目<strong>与这些公司无任何隶属、认可或资助关系</strong>。",
    "legal.p2": "捐助款项仅用于本自制项目的开发。",
    "footer.tagline": "从一只会动的渡渡鸟到多阶段首领：一台 2005 年的主机在 2015 年的开放世界中生存。",
    "footer.docs": "文档",
    "footer.donate": "支持",
    "footer.copy": "BYOA 自制项目。不分发专有素材。与 Studio Wildcard、Grove Street Games 或 Microsoft 无隶属关系。",
    "toast.copied": "Pix 密钥已复制！请粘贴到银行应用中。",
    "toast.copyFail": "无法复制——请手动复制密钥。"
  },
  hi: {
    "nav.projeto": "परियोजना",
    "nav.recursos": "सुविधाएँ",
    "nav.galeria": "गैलरी",
    "nav.trailers": "ट्रेलर",
    "nav.roadmap": "रोडमैप",
    "nav.apoie": "समर्थन करें",
    "nav.cta": "परियोजना का समर्थन करें",
    "hero.badge1": "Homebrew",
    "hero.badge2": "Xbox 360",
    "hero.badge4": "BYOA",
    "hero.title": "ARK: Survival Evolved<br><em>Xbox 360 पर</em>",
    "hero.sub": "एक होमब्रू प्रोजेक्ट जो ARK के सर्वाइवल अनुभव को कंसोल पर मूल रूप से फिर से बनाता है — Xbox 360 के लिए शून्य से लिखा गया अपना इंजन, कोई सर्वर नहीं, कोई स्टोर नहीं। बस आप, डायनासोर और 2005 का कंसोल।",
    "hero.cta1": "परियोजना का समर्थन करें",
    "hero.cta2": "गेम को चलते देखें",
    "hero.caption": "Xbox 360 हार्डवेयर पर चल रहे प्रोटोटाइप की असली कैप्चर।",
    "hero.start": "START दबाएँ",
    "goal.kicker": "लॉन्च लक्ष्य",
    "goal.title": "ArkBox360 को लाइव करें",
    "goal.heroLabel": "लॉन्च लक्ष्य",
    "goal.raised": "<b>{raised}</b> एकत्रित, लक्ष्य {amount}",
    "goal.supporters": " · {n} समर्थक",
    "goal.updated": "{date} को अपडेट किया गया",
    "goal.note": "योगदान विकास और वास्तविक हार्डवेयर परीक्षण को वित्तपोषित करता है। सार्वजनिक रिलीज़ प्रोजेक्ट रोडमैप (18 में से 10 चरण) के अनुसार होगी — हर समर्थन इस राह को तेज़ करता है।",
    "goal.reached": "लक्ष्य पूरा! धन्यवाद — लॉन्च की ओर।",
    "ach.label": "उपलब्धि अनलॉक हुई",
    "ach.title": "18 में से 10 चरण पूरे",
    "progress.label": "योजना पूर्ण",
    "progress.note": "{total} में से {done} पोर्ट योजना चरण वास्तविक हार्डवेयर पर सत्यापित।",
    "stats.m1": "पूर्ण योजना चरण",
    "stats.m2": "खेलने योग्य प्रजातियाँ",
    "stats.m3": "असली Xbox 360 पर लक्ष्य FPS",
    "stats.m4": "कंसोल पर मूल रेज़ोल्यूशन",
    "projeto.title": "परियोजना",
    "projeto.lead": "2015 के ओपन-वर्ल्ड गेम को 2005 के कंसोल पर क्यों रखें?",
    "projeto.p1": "<strong>ArkBox360</strong> <em>ARK: Survival Evolved</em> का <strong>Xbox 360</strong> के लिए पुनःकार्यान्वयन है, जिसमें कंसोल हार्डवेयर का अधिकतम उपयोग करने के लिए शून्य से लिखा गया <strong>अपना इंजन</strong> है।",
    "projeto.p2": "परिणाम है पूर्ण सर्वाइवल लूप के साथ <strong>सिंगल-प्लेयर ऑफ़लाइन</strong> अनुभव: इकट्ठा करना, बनाना, पालतू बनाना, डायनासोर पालना, गुफाएँ खोजना और बॉस से लड़ना — स्थिर 30 FPS के लक्ष्य के साथ (अभी ऑप्टिमाइज़ेशन जारी है), बिना किसी सर्वर या ऑनलाइन स्टोर पर निर्भर हुए।",
    "projeto.p3": "हर माइलस्टोन तभी पूरा माना जाता है जब वह <strong>असली कंसोल</strong> पर चले। तकनीकी विवरण रिलीज़ तक गोपनीय रहेंगे।",
    "projeto.byoaTitle": "BYOA मॉडल",
    "projeto.byoaP1": "<em>Bring Your Own Assets।</em> प्रोजेक्ट <strong>केवल इंजन और टूल</strong> वितरित करता है। कोई मालिकाना एसेट वितरित नहीं किया जाता।",
    "projeto.byoaP2": "मूल गेम रखने वाले एक सरल टूल से अपनी कॉपी को कंसोल के लिए तैयार करते हैं। आप गेम लाएँ; इंजन बाकी करेगा।",
    "recursos.title": "जो पहले से खेला जा सकता है",
    "recursos.lead": "नीचे की हर विशेषता पहले से असली Xbox 360 पर चलती है।",
    "recursos.c1t": "सर्वाइवल लूप",
    "recursos.c1p": "स्वास्थ्य, स्टैमिना, ऑक्सीजन, भूख, प्यास और वज़न। अलाव, खाना पकाना, इन्वेंटरी, हॉटबार और दिन/रात चक्र के साथ प्रथम/तृतीय-व्यक्ति कैमरा।",
    "recursos.c2t": "95 प्रजातियाँ और पालतू बनाना",
    "recursos.c2p": "अपने व्यवहारों वाली दर्जनों जीव-प्रजातियाँ, टॉरपर और नॉकआउट, पालतू बनाना, सवारियाँ — Pteranodon की उड़ान सहित — और विशेष क्षमताएँ।",
    "recursos.c3t": "पूरा निर्माण",
    "recursos.c3p": "फूस से धातु और Tek तक: स्नैप-ग्रिड, चलने योग्य राफ्ट, सिंचाई के साथ खेती, और जनरेटर, फ्रिज व ऑटो-टुरेट के साथ पावर ग्रिड।",
    "recursos.c4t": "प्रजनन",
    "recursos.c4p": "मेल, थर्मल इनक्यूबेशन के साथ अंडे, बच्चों का निकलना, वृद्धि और इंप्रिंटिंग — ARK की पूरी आनुवंशिक प्रगति।",
    "recursos.c5t": "The Island और बॉस",
    "recursos.c5p": "बायोम, गुफाएँ, संग्रहणीय कलाकृतियाँ, ओबेलिस्क और बहु-चरण बॉस एरिना वाला नक्शा।",
    "recursos.c6t": "मौसम और तापमान",
    "recursos.c6p": "बारिश, कोहरा, हाइपोथर्मिया और हाइपरथर्मिया, कपड़े और आश्रय से वास्तविक इन्सुलेशन के साथ — दुनिया आप पर प्रतिक्रिया देती है।",
    "recursos.c7t": "कंसोल पर प्रदर्शन",
    "recursos.c7p": "एक जीवंत ओपन वर्ल्ड, एक साथ दर्जनों डायनासोर और संरचनाओं के साथ, मूल हार्डवेयर पर सहजता से चलता है।",
    "recursos.c8t": "सेव/लोड और मेनू",
    "recursos.c8p": "कंसोल पर सहेजी प्रगति, पूर्ण मुख्य मेनू, कठिनाई और ऑडियो विकल्प, और सरल इंस्टॉल।",
    "galeria.title": "गैलरी: प्रोजेक्ट का विकास",
    "galeria.lead": "Xbox 360 पर चल रहे प्रोटोटाइप की असली कैप्चर, विकास क्रम में — 8 दिसंबर 2026 की पहली कैप्चर से लेकर 12 दिसंबर 2026 की नवीनतम तक। कोई एमुलेटर नहीं, कोई मार्केटिंग रेंडर नहीं: जो आप देखते हैं वह असली Xenon है।",
    "galeria.aria": "गेम स्क्रीनशॉट गैलरी",
    "galeria.empty": "गैलरी में अभी कोई छवि नहीं है।",
    "trailers.title": "ट्रेलर और गेमप्ले",
    "trailers.lead": "कंसोल से सीधा रिकॉर्ड किया गया गेमप्ले, गेम HUD में FPS काउंटर दिखाई देता है। कोई कट नहीं, कोई तरकीब नहीं — बस 2005 का हार्डवेयर पूरे इकोसिस्टम को थामने के लिए पसीना बहा रहा है।",
    "trailers.soonTitle": "ट्रेलर जल्द आ रहे हैं",
    "trailers.soonText": "कंसोल से रिकॉर्ड किए गए गेमप्ले वीडियो जल्द आएँगे। तब तक गैलरी में असली कैप्चर हैं।",
    "trailers.watch": "देखें",
    "roadmap.title": "रोडमैप",
    "roadmap.lead": "पूर्ण पोर्ट योजना के 18 में से 10 चरण पूरे — गेमप्ले कंसोल पर सत्यापित; प्रदर्शन और पूर्ण समता अभी प्रगति पर है।",
    "roadmap.m0t": "Xenos PoC",
    "roadmap.m0p": "कंसोल GPU पर पहली छवि + पहला एनिमेटेड Dodo।",
    "roadmap.m1t": "ग्राफ़िक्स और ऑडियो",
    "roadmap.m1p": "कंसोल पर मूल रूप से चलने वाला ग्राफ़िक्स और ऑडियो आधार।",
    "roadmap.m2t": "कोर सर्वाइवल",
    "roadmap.m2p": "सर्वाइवल आँकड़े, अलाव, दिन/रात चक्र, प्रथम/तृतीय व्यक्ति।",
    "roadmap.m3t": "क्राफ्टिंग और निर्माण",
    "roadmap.m3p": "XP, स्तर, एन्ग्राम, क्राफ्टिंग और फूस व लकड़ी का निर्माण।",
    "roadmap.m4t": "जीव, पालतू बनाना और सवारी",
    "roadmap.m4p": "एनिमेटेड जीव, व्यवहार, टॉरपर, पालतू बनाना, सीटी और उड़ान।",
    "roadmap.m5t": "भूभाग और स्ट्रीमिंग",
    "roadmap.m5p": "भूभाग, वर्ल्ड स्ट्रीमिंग, मौसम और तापमान।",
    "roadmap.m6t": "इंफ्रास्ट्रक्चर",
    "roadmap.m6p": "पत्थर और धातु, राफ्ट, खेती, पावर ग्रिड और स्थायी सेव/लोड।",
    "roadmap.m7t": "100% जीव",
    "roadmap.m7p": "पूर्ण प्रजाति सूची, विशेष क्षमताएँ और सैडल कवच।",
    "roadmap.m8t": "प्रजनन और अन्वेषण",
    "roadmap.m8p": "मेल, इनक्यूबेशन, बच्चे, इंप्रिंटिंग, ऑफ़लाइन Pursuits और Explorer Notes।",
    "roadmap.m9t": "गुफाएँ और बॉस",
    "roadmap.m9p": "6 गुफाएँ, कलाकृतियाँ, 3 ओबेलिस्क, बहु-चरण बॉस और Tek पुरस्कार।",
    "roadmap.m10t": "प्रदर्शन और स्थिरता",
    "roadmap.m10p": "लोड के तहत ऑप्टिमाइज़ेशन और स्थिरता — स्थिर 30 FPS लक्ष्य अभी प्राप्त नहीं हुआ है।",
    "roadmap.m11t": "अंतिम UX और 1-क्लिक BYOA",
    "roadmap.m11p": "मेनू, पॉज़, नियंत्रण और विकल्प तैयार हैं; अंतिम सत्यापन और सरल इंस्टॉल प्रगति पर है।",
    "status.ok": "सत्यापित",
    "status.wip": "प्रगति पर",
    "roadmap.nextTitle": "अगले क्षितिज",
    "roadmap.n1": "और अधिक वनस्पति और विवरण के साथ बड़ी दुनिया।",
    "roadmap.n2": "दृश्य पॉलिश और प्रदर्शन: घास, फर, पानी, छायाएँ, एनीमेशन और स्थिर 30 FPS लक्ष्य।",
    "roadmap.n3": "गेमप्ले समता: बायोम, स्पॉन, रेसिपी और pursuits।",
    "roadmap.n4": "चरण-दर-चरण इंस्टॉल गाइड के साथ सार्वजनिक रिलीज़।",
    "future.title": "लॉन्च के बाद",
    "future.lead": "आधार के लाइव होने के बाद की महत्वाकांक्षाएँ। कोई तारीख़ तय नहीं — लॉन्च पहले आएगा।",
    "future.tag": "योजना में",
    "future.f1t": "नए नक्शे",
    "future.f1p": "ARK ब्रह्मांड के अन्य नक्शे, प्रत्येक के अपने बायोम, जीव और चुनौतियाँ।",
    "future.f2t": "स्थानीय मल्टीप्लेयर",
    "future.f2p": "एक ही कंसोल पर स्प्लिट स्क्रीन के साथ साथ में सर्वाइव करें — क्लासिक Xbox 360 अंदाज़ में।",
    "future.f3t": "ऑनलाइन मल्टीप्लेयर",
    "future.f3p": "दोस्तों के साथ ऑनलाइन मैचों में जनजातियाँ, प्रत्येक अपने कंसोल पर।",
    "tech.title": "कंसोल के लिए निर्मित",
    "tech.lead": "2005 के कंसोल के अंदर पूरी ओपन वर्ल्ड — कोई शॉर्टकट नहीं, कोई एमुलेशन नहीं।",
    "tech.t1": "Xbox 360 के लिए शून्य से लिखा गया। कोई तृतीय-पक्ष इंजन नहीं, कोई संगतता परत नहीं।",
    "tech.t2": "लाइटिंग, छायाएँ, भूभाग, पानी और UI मूल 720p में रेंडर होते हैं।",
    "tech.t3": "तीन Xenon कोर मिलकर काम करें, इसके लिए बनाया गया।",
    "tech.t4": "आप अपनी गेम कॉपी लाएँ; कोई मालिकाना फ़ाइल वितरित नहीं की जाती।",
    "tech.t5": "कंसोल का मूल संगीत और 3D ध्वनि प्रभाव।",
    "tech.t6": "हर सुविधा घोषित होने से पहले असली हार्डवेयर पर परखी जाती है।",
    "donate.title": "परियोजना का समर्थन करें",
    "donate.lead": "यह एक व्यक्तिगत प्रोजेक्ट है, खाली समय में जिद के साथ बनाया गया और असली हार्डवेयर पर सत्यापित। ब्राज़ील से या दुनिया में कहीं से भी — हर योगदान अलाव को जलाए रखता है, सच में।",
    "donate.flagBR": "ब्राज़ील",
    "donate.flagIntl": "अंतर्राष्ट्रीय",
    "donate.flagRec": "आवर्ती",
    "donate.pixTitle": "Pix — सीधा दान",
    "donate.pixP1": "त्वरित दान, कोई बिचौलिया नहीं, कोई शुल्क नहीं। अपने बैंक ऐप का कैमरा लगाएँ या कुंजी कॉपी करें:",
    "donate.qrPlaceholder": "QR कोड सेट किया जा रहा है",
    "donate.copyBtn": "कुंजी कॉपी करें",
    "donate.pixKeyType": "Pix कुंजी:",
    "donate.intlTitle": "Ko-fi",
    "donate.intlP1": "ब्राज़ील से बाहर? Ko-fi पर डॉलर या यूरो में समर्थन करें — किसी भी देश में काम करता है:",
    "donate.kofiBtn": "☕ Ko-fi पर समर्थन करें",
    "donate.intlNote": "Ko-fi ब्राउज़र में ही बिना खाते के एक-बार दान स्वीकार करता है। आवर्ती समर्थन भी उपलब्ध है।",
    "donate.apoiaP1": "मासिक समर्थन पसंद है? Apoia.se पर सब्सक्राइब करें — राष्ट्रीय और अंतर्राष्ट्रीय कार्ड स्वीकार करता है, और आप विकास की पर्दे-पीछे की झलकें देखते हैं:",
    "donate.apoiaBtn": "Apoia.se पर समर्थन करें",
    "donate.apoiaNote": "मासिक समर्थन अगले चरणों की योजना पूर्वानुमेयता के साथ बनाने में मदद करता है।",
    "donate.fundsTitle": "आपका समर्थन किसलिए है",
    "donate.f1": "🎮 विकास और असली-हार्डवेयर परीक्षण के लिए Xbox 360 कंसोल (JTAG/RGH) और पेरिफ़ेरल",
    "donate.f2": "💾 कंसोल पर बिल्ड परखने के लिए HDD, पेन ड्राइव और केबल",
    "donate.f3": "⏰ प्रोजेक्ट की रातों और सप्ताहांतों में विकास के घंटे",
    "donate.f4": "🔬 परीक्षण और मापन उपकरण",
    "donate.f5": "🌐 साइट होस्टिंग और प्रोजेक्ट वितरण",
    "donate.transparency": "पारदर्शिता: हर पूरा माइलस्टोन यहाँ कंसोल कैप्चर के साथ घोषित किया जाता है। समर्थकों को अनुरोध पर सार्वजनिक धन्यवाद (साइट पर और गेम क्रेडिट में) मिलता है।",
    "donate.notConfigured": "सेट किया जा रहा है",
    "legal.title": "कानूनी नोटिस",
    "legal.p1": "ArkBox360 एक <strong>गैर-लाभकारी फ़ैन होमब्रू प्रोजेक्ट</strong> है। कोई मालिकाना एसेट वितरित नहीं किया जाता: ARK: Survival Evolved Studio Wildcard / Grove Street Games का ट्रेडमार्क और संपत्ति है, और Xbox 360 Microsoft का ट्रेडमार्क है। यह प्रोजेक्ट इनमें से किसी भी कंपनी से <strong>संबद्ध, समर्थित या वित्तपोषित नहीं</strong> है।",
    "legal.p2": "दान केवल इस होमब्रू प्रोजेक्ट के विकास के लिए हैं।",
    "footer.tagline": "एनिमेटेड Dodo से बहु-चरण बॉस तक: 2005 का कंसोल 2015 की ओपन वर्ल्ड में जीवित रहता है।",
    "footer.docs": "दस्तावेज़",
    "footer.donate": "समर्थन करें",
    "footer.copy": "BYOA होमब्रू प्रोजेक्ट। कोई मालिकाना एसेट वितरित नहीं किया जाता। Studio Wildcard, Grove Street Games या Microsoft से कोई संबंध नहीं।",
    "toast.copied": "Pix कुंजी कॉपी हुई! इसे अपने बैंक ऐप में चिपकाएँ।",
    "toast.copyFail": "कॉपी विफल — कृपया कुंजी मैन्युअली कॉपी करें।"
  }
};

/* ────────────────────────────────────────────────────────────
   Estado e utilidades
   ──────────────────────────────────────────────────────────── */
// Inglês é a primeira opção e o padrão de abertura; a escolha do visitante é lembrada (applyLang).
let lang = localStorage.getItem("arkbox-lang") || "en";
if (!I18N[lang]) lang = "en"; // valor salvo desconhecido → padrão EN

const $ = (sel) => document.querySelector(sel);
const t = (key) => (I18N[lang] && I18N[lang][key]) || I18N.en[key] || I18N.pt[key] || key;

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
  document.documentElement.lang = { pt: "pt-BR", en: "en", es: "es", fr: "fr", zh: "zh-CN", hi: "hi" }[lang] || "en";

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
    img.alt = item[lang] || item.en || item.pt;
    img.loading = i === 0 ? "eager" : "lazy";
    const cap = document.createElement("figcaption");
    cap.textContent = item[lang] || item.en || item.pt;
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
      iframe.title = (v.titles && (v.titles[lang] || v.titles.en)) || "Trailer";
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
      const vTitle = (v.titles && (v.titles[lang] || v.titles.en)) || "Trailer";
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
    const title = (v.titles && (v.titles[lang] || v.titles.en)) || "Trailer";
    const desc = (v.descs && (v.descs[lang] || v.descs.en)) || "";
    info.innerHTML = `<h3></h3><p></p>`;
    info.querySelector("h3").textContent = title;
    info.querySelector("p").textContent = desc;

    card.appendChild(frame);
    card.appendChild(info);
    grid.appendChild(card);
  });
}

/* ────────────────────────────────────────────────────────────
   Doações — Pix, Ko-fi, Apoia.se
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
  setupLink("#kofiBtn", CONFIG.kofi ? `https://ko-fi.com/${CONFIG.kofi}` : "");
  setupLink("#apoiaSeBtn", CONFIG.apoiaSe);

}

/* ────────────────────────────────────────────────────────────
   Meta de doação (barra estilo download do console)
   ──────────────────────────────────────────────────────────── */
function goalPercent() {
  const g = CONFIG.goal;
  if (!g || !g.amountUsd || !(g.brlPerUsd > 0)) return 0;
  const raisedBase = g.raisedBaseBrl != null ? g.raisedBaseBrl : g.raisedBrl;
  return Math.min(100, Math.round((raisedBase / (g.amountUsd * g.brlPerUsd)) * 100));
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
  const locale = { pt: "pt-BR", en: "en-US", es: "es-ES", fr: "fr-FR", zh: "zh-CN", hi: "hi-IN" }[lang] || "en-US";
  const usd = lang !== "pt";
  // Base comum: BRL. raisedBaseBrl (opcional) já soma doações em USD convertidas no câmbio do CONFIG;
  // se ausente, cai no comportamento antigo (raisedBrl puro).
  const raisedBase = g.raisedBaseBrl != null ? g.raisedBaseBrl : g.raisedBrl;
  const fmtMain = new Intl.NumberFormat(locale, { style: "currency", currency: usd ? "USD" : "BRL", maximumFractionDigits: 0 });
  const fmtOther = new Intl.NumberFormat(locale, { style: "currency", currency: usd ? "BRL" : "USD", maximumFractionDigits: 0 });
  const goalMain = usd ? g.amountUsd : Math.round((g.amountUsd * g.brlPerUsd) / 100) * 100;
  const goalOther = usd ? Math.round((g.amountUsd * g.brlPerUsd) / 100) * 100 : g.amountUsd;
  const raisedMain = usd ? raisedBase / g.brlPerUsd : raisedBase;
  const raisedOther = usd ? raisedBase : raisedBase / g.brlPerUsd;
  const goalTxt = fmtMain.format(goalMain) + " · " + fmtOther.format(goalOther);
  const raisedTxt0 = fmtMain.format(raisedMain) + " · " + fmtOther.format(raisedOther);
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