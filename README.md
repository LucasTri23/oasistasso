# Oásis Beauty by James Tasso: site

Site institucional do **Oásis Beauty**, salão de beleza em Divinópolis (MG). Versão de apresentação (mockup) para o cliente.

- HTML, CSS e JS puros, **sem build**: abra o `index.html` ou publique no GitHub Pages
- Animações com bibliotecas gratuitas via CDN: [GSAP](https://gsap.com) (ScrollTrigger e SplitText) e [Lenis](https://lenis.darkroom.engineering) (scroll suave). É o mesmo stack que o [brief2motion](https://github.com/qualixar/brief2motion) usa.
- Respeita `prefers-reduced-motion` e continua funcionando se as CDNs falharem

## Seções
Preloader com o logo · Hero · Faixa de serviços · Manifesto com números · Serviços (scroll horizontal) · A experiência (4 etapas) · Galeria · Depoimentos do Google · **Agendamento em 4 etapas (envia pelo WhatsApp)** · Mapa e horários · Rodapé

## Estrutura
```
index.html
css/style.css
js/data.js     ← conteúdo editável: serviços, equipe, horários, depoimentos, galeria
js/main.js     ← animações e lógica do agendamento
assets/img/    ← logo e (futuramente) fotos reais
servicos.html  ← catálogo com valores (abas, busca, seleção → WhatsApp)
js/catalog-data.js ← categorias, serviços, preços e pacotes (VALORES ILUSTRATIVOS)
js/catalog.js  ← animações e lógica do catálogo
ROADMAP-SAAS.md ← plano do painel de gestão (fase 2)
```

## Rodar localmente
```bash
npx serve .        # ou: python -m http.server 8080
```

## Publicar no GitHub Pages
1. Crie o repositório e envie os arquivos (`git push`)
2. Vá em **Settings → Pages → Build and deployment**, escolha *Deploy from a branch*, depois `main` e `/ (root)`
3. O site fica em `https://SEU-USUARIO.github.io/NOME-DO-REPO/`

## Pendências com o cliente
- [ ] **Fotos reais**: as fotos atuais são do Unsplash (gratuitas) e só servem de exemplo. Coloque as do Instagram em `assets/img/` e troque os IDs em `js/data.js` (por exemplo `"assets/img/galeria-1.jpg"`), além das imagens do hero e da seção "A experiência" no `index.html`
- [ ] **Logo em alta resolução** (de preferência SVG ou PNG transparente)
- [ ] **Horário de funcionamento** completo (o Google mostra apenas "fecha às 18h")
- [ ] **Nomes e fotos da equipe**
- [ ] **Tabela de preços oficial**: trocar os valores ilustrativos em `js/catalog-data.js` (preço fixo ou "a partir de")
- [ ] Domínio próprio (ex.: oasisbeauty.com.br)
