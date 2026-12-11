# ArkBox360-site

Site público do projeto **ArkBox360** — ARK: Survival Evolved no Xbox 360
(homebrew BYOA). Online em **https://aluccca.github.io/ArkBox360-site/**.

Este repositório é só o site (HTML/CSS/JS puro, sem build). O código da
engine e a documentação do projeto ficam no repositório `ArkBox360`.

## Estrutura (raiz do repo = site publicado)

```
index.html            # página única (todas as seções)
css/style.css         # tema selva pré-histórica + Xbox 360
js/main.js            # ⚙️ CONFIG (galeria, trailers, doações, progresso) + i18n EN/PT/ES/FR/ZH/HI
assets/
├── img/              # ilustrações de fundo (hero, fogueira, fóssil, og-card)
├── art/              # artes vetoriais (pteranodonte, cipós, franjas, T-Rex)
├── gallery/          # vídeo de gameplay (MP4 otimizado ~30 MB) + poster
└── gallery-curated/  # capturas do console em ordem de evolução
```

Notas de conteúdo:

- **Inglês é o idioma padrão** (botão EN primeiro); a escolha de idioma do
  visitante é lembrada (EN/PT/ES/FR/ZH/HI).
- Vídeo: gameplay real de 07/dez/2026 já transcodificado para web
  (720p, faststart, ~30 MB — arquivo >100 MB não passa no GitHub Pages).
- Fora deste repo de propósito: PNGs originais de `timeline/` e buffers de
  debug (albedo/sombra) — ficam no repositório `ArkBox360`.

## Rodar localmente

```bash
python3 -m http.server 8080
# abra http://localhost:8080
```

## Publicar

GitHub Pages a partir da branch `main`, diretório raiz (`/`), sem build:
basta dar push na `main`. Configuração de galeria, trailers, doações e
progresso fica no bloco `CONFIG` em `js/main.js`.
