/*
 * Oásis Beauty: catálogo de serviços
 * ------------------------------------------------------------
 * ⚠ VALORES ILUSTRATIVOS. Substituir pela tabela oficial do salão.
 * price: número em reais (null = "sob avaliação")
 * from:  true = "a partir de" (varia por comprimento/volume)
 * duration: minutos (usado na soma da seleção e, no futuro, na agenda do SaaS)
 * tag: selo opcional ("Mais pedido", "Assinatura Oásis", "Novidade"...)
 */
window.OASIS_CATALOG = [
  {
    id: "cortes",
    name: "Cortes & Escovas",
    short: "Cortes",
    lead: "Cortes desenhados para o seu rosto, os seus fios e a sua rotina, com a finalização que faz a diferença.",
    img: "1522337360788-8b13dee7a37e",
    items: [
      { id: "corte-curto", name: "Corte feminino curto", desc: "Inclui lavagem, corte e finalização simples.", price: 120, duration: 60 },
      { id: "corte-longo", name: "Corte feminino médio / longo", desc: "Visagismo, lavagem, corte e finalização.", price: 150, duration: 75, tag: "Mais pedido" },
      { id: "pixie", name: "Corte pixie", desc: "Curtíssimo, moderno e cheio de personalidade.", price: 130, duration: 60 },
      { id: "franja", name: "Franja", desc: "Ajuste ou criação de franja (cortina, reta ou lateral).", price: 40, duration: 20 },
      { id: "escova", name: "Escova modelada", desc: "Lisa ou com movimento. O valor varia pelo comprimento.", price: 70, from: true, duration: 45 },
      { id: "ondas", name: "Ondas / babyliss", desc: "Ondas soltas e duradouras para o dia a dia ou para eventos.", price: 90, from: true, duration: 50 },
    ],
  },
  {
    id: "coloracao",
    name: "Coloração",
    short: "Coloração",
    lead: "Loiras luminosas, morenas iluminadas e cor com brilho de verdade, sempre com os fios protegidos.",
    img: "1562322140-8baeececf3df",
    items: [
      { id: "loiras", name: "Loiras: mechas & luzes", desc: "Técnicas de clareamento com proteção da fibra, tonalização inclusa.", price: 650, from: true, duration: 300, tag: "Assinatura Oásis" },
      { id: "morena", name: "Morena iluminada", desc: "Luz natural e transição suave, que cresce bonito e pede pouca manutenção.", price: 550, from: true, duration: 240, tag: "Mais pedido" },
      { id: "raiz", name: "Retoque de raiz", desc: "Cobertura de brancos ou manutenção da cor.", price: 180, from: true, duration: 90 },
      { id: "global", name: "Coloração global", desc: "Cor uniforme do comprimento às pontas.", price: 250, from: true, duration: 120 },
      { id: "tonalizacao", name: "Tonalização / matização", desc: "Refresca o tom do loiro e devolve o brilho.", price: 150, duration: 60 },
      { id: "correcao", name: "Correção de cor", desc: "Avaliação personalizada antes do orçamento.", price: null, duration: 240 },
    ],
  },
  {
    id: "tratamentos",
    name: "Tratamentos Kérastase",
    short: "Tratamentos",
    lead: "Rituais de cuidado com diagnóstico capilar e a linha profissional Kérastase.",
    img: "1516975080664-ed2fc6a32937",
    items: [
      { id: "diagnostico", name: "Diagnóstico capilar", desc: "Análise dos fios e do couro cabeludo para indicar o ritual ideal.", price: 0, duration: 20, tag: "Cortesia" },
      { id: "fusio", name: "Ritual Fusio-Dose", desc: "Tratamento sob medida em minutos, para brilho e força imediatos.", price: 180, duration: 45 },
      { id: "reconstrucao", name: "Reconstrução profunda", desc: "Repõe massa capilar em fios danificados pela química.", price: 160, from: true, duration: 60 },
      { id: "hidratacao", name: "Hidratação", desc: "Maciez, movimento e controle do frizz.", price: 110, duration: 45 },
      { id: "cronograma", name: "Cronograma capilar · 4 sessões", desc: "Hidratação, nutrição e reconstrução ao longo de um mês.", price: 560, duration: 60, tag: "Pacote" },
    ],
  },
  {
    id: "noivas",
    name: "Penteados & Noivas",
    short: "Noivas",
    lead: "Para o grande dia e para todos os dias que merecem ser lembrados.",
    img: "1492106087820-71f1a00d2b11",
    items: [
      { id: "penteado", name: "Penteado social", desc: "Coques, semi-presos e ondas para eventos.", price: 220, duration: 75 },
      { id: "madrinha", name: "Penteado madrinha / formanda", desc: "Inclui teste de estrutura e fixação para longa duração.", price: 250, duration: 90 },
      { id: "noiva", name: "Dia da noiva", desc: "Penteado + maquiagem + prova + acompanhamento. Pacote sob medida.", price: 1200, from: true, duration: 240, tag: "Experiência" },
    ],
  },
  {
    id: "make",
    name: "Maquiagem",
    short: "Make",
    lead: "Da pele iluminada do dia a dia à make de festa com acabamento impecável.",
    img: "1487412947147-5cebf100ffc2",
    items: [
      { id: "make-social", name: "Maquiagem social", desc: "Pele leve e natural, valorizando os seus traços.", price: 200, duration: 60 },
      { id: "make-festa", name: "Maquiagem de festa", desc: "Alta fixação, cílios inclusos.", price: 250, duration: 75, tag: "Mais pedido" },
      { id: "auto-make", name: "Aula de automaquiagem", desc: "Aprenda a fazer a sua make com os produtos que já tem.", price: 350, duration: 120 },
    ],
  },
  {
    id: "unhas",
    name: "Unhas",
    short: "Unhas",
    lead: "Cuidado minucioso, esterilização rigorosa e esmaltações que duram.",
    img: "1604654894610-df63bc536371",
    items: [
      { id: "mao", name: "Manicure", desc: "Cutilagem e esmaltação tradicional.", price: 40, duration: 40 },
      { id: "pe", name: "Pedicure", desc: "Cutilagem, lixamento e esmaltação.", price: 45, duration: 45 },
      { id: "pe-mao", name: "Pé + mão", desc: "O combo clássico com valor especial.", price: 80, duration: 80, tag: "Combo" },
      { id: "gel", name: "Esmaltação em gel", desc: "Brilho de vitrine por até 3 semanas.", price: 110, duration: 60 },
      { id: "fibra", name: "Alongamento em fibra", desc: "Unhas longas, leves e naturais.", price: 250, duration: 150 },
      { id: "spa-pes", name: "Spa dos pés", desc: "Esfoliação, hidratação e massagem relaxante.", price: 90, duration: 50 },
    ],
  },
  {
    id: "olhar",
    name: "Sobrancelhas & Olhar",
    short: "Olhar",
    lead: "Um olhar desenhado com precisão, que valoriza a sua expressão.",
    img: "1519699047748-de8e457a634e",
    items: [
      { id: "design", name: "Design de sobrancelhas", desc: "Mapeamento facial e design personalizado.", price: 55, duration: 30 },
      { id: "henna", name: "Design com henna", desc: "Preenchimento natural com duração de até 10 dias.", price: 75, duration: 40 },
      { id: "brow-lam", name: "Brow lamination", desc: "Fios alinhados e efeito volumoso por semanas.", price: 160, duration: 60, tag: "Novidade" },
      { id: "lash-lift", name: "Lash lifting", desc: "Curvatura e volume nos cílios naturais.", price: 150, duration: 60 },
    ],
  },
];

/* Pacotes em destaque (exemplos) */
window.OASIS_PACKAGES = [
  { id: "ritual", name: "Ritual Oásis", desc: "Diagnóstico + Fusio-Dose + corte + escova", price: 380, old: 440, duration: 150, img: "1600948836101-f9ffda59d250" },
  { id: "renove", name: "Renove-se", desc: "Pé + mão + design de sobrancelhas", price: 120, old: 135, duration: 110, img: "1604654894610-df63bc536371" },
  { id: "evento", name: "Pronta para o evento", desc: "Penteado social + maquiagem de festa", price: 430, old: 470, duration: 150, img: "1487412947147-5cebf100ffc2" },
];
