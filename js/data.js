/*
 * Oásis Beauty — dados do site
 * ------------------------------------------------------------
 * Tudo que é "conteúdo" fica aqui. Hoje é um arquivo estático;
 * na fase SaaS (ver ROADMAP-SAAS.md) estes mesmos objetos virão
 * da API do painel (tabelas services, professionals, business_hours).
 * Mantenha os nomes dos campos para facilitar a migração.
 */
window.OASIS = {
  business: {
    name: "Oásis Beauty by James Tasso",
    whatsapp: "5537988144512",
    phoneLabel: "(37) 98814-4512",
    instagram: "oasistasso",
    address: "Rua Mato Grosso, 1709 — Centro",
    city: "Divinópolis — MG, 35500-067",
    mapsQuery: "Oásis Beauty by James Tasso, R. Mato Grosso, 1709 - Centro, Divinópolis - MG",
    rating: 5.0,
    reviews: 132,
    followers: 10800,
    posts: 1026,
  },

  // TODO confirmar com o cliente (Google mostra apenas "Fecha 18:00")
  hours: [
    { day: "Terça a Sexta", time: "09h — 18h" },
    { day: "Sábado", time: "08h — 18h" },
    { day: "Domingo e Segunda", time: "Fechado" },
  ],

  // duration em minutos: será usado pela agenda do SaaS
  services: [
    { id: "corte", category: "Cabelo", name: "Cortes & Visagismo", desc: "Curtos, médios, longos e pixie — desenhados para o seu rosto e a sua rotina.", duration: 60, img: "1522337360788-8b13dee7a37e" },
    { id: "loiras", category: "Coloração", name: "Loiras", desc: "Mechas, platinados e tonalizações com brilho de verdade e fios saudáveis.", duration: 240, img: "1562322140-8baeececf3df" },
    { id: "morena", category: "Coloração", name: "Morena Iluminada", desc: "Luz natural nos fios, transição suave e um dourado que conversa com a sua pele.", duration: 210, img: "1595476108010-b4d1f102b1b1" },
    { id: "tratamento", category: "Tratamento", name: "Rituais Kérastase", desc: "Diagnóstico capilar e rituais de reconstrução, nutrição e brilho.", duration: 60, img: "1516975080664-ed2fc6a32937" },
    { id: "penteado", category: "Cabelo", name: "Penteados & Noivas", desc: "Ondas, coques e penteados para casamentos, formaturas e grandes dias.", duration: 90, img: "1492106087820-71f1a00d2b11" },
    { id: "maquiagem", category: "Make", name: "Maquiagem", desc: "Da pele iluminada do dia a dia à make de festa com acabamento impecável.", duration: 60, img: "1487412947147-5cebf100ffc2" },
    { id: "unhas", category: "Unhas", name: "Manicure & Pedicure", desc: "Esmaltação, cutilagem cuidadosa e nail art em um espaço só para elas.", duration: 60, img: "1604654894610-df63bc536371" },
    { id: "sobrancelhas", category: "Olhar", name: "Design de Sobrancelhas", desc: "Design personalizado que valoriza o olhar e respeita a sua expressão.", duration: 30, img: "1519699047748-de8e457a634e" },
  ],

  // Profissionais: nomes reais a preencher com o cliente
  professionals: [
    { id: "james", name: "James Tasso", role: "Fundador · Hair Stylist" },
    { id: "equipe-cabelo", name: "Equipe de Cabelo", role: "Cortes · Coloração" },
    { id: "equipe-unhas", name: "Equipe de Unhas", role: "Manicure · Pedicure" },
    { id: "equipe-make", name: "Equipe de Make", role: "Maquiagem · Sobrancelhas" },
    { id: "qualquer", name: "Sem preferência", role: "Primeira disponível" },
  ],

  testimonials: [
    { name: "Stella Peixoto", text: "Lugar com ótimos profissionais, ambiente acolhedor e calmo!" },
    { name: "Jéssica Oliveira", text: "Eu amei o resultado do meu cabelo, com certeza vou voltar mais vezes!" },
    { name: "Leonardo Lopes", text: "Toda vez que a minha esposa vai, volta cada vez mais linda." },
  ],

  // Galeria: troque pelos arquivos locais (assets/img/galeria-*.jpg) com fotos do Instagram do salão
  gallery: [
    "1522337360788-8b13dee7a37e",
    "1633681926022-84c23e8cb2d6",
    "1487412947147-5cebf100ffc2",
    "1604654894610-df63bc536371",
    "1562322140-8baeececf3df",
    "1600948836101-f9ffda59d250",
    "1519699047748-de8e457a634e",
  ],
};

// helper de imagem (Unsplash agora, arquivos locais depois)
window.OASIS.img = (id, w = 900) =>
  id.includes("/") ? id : `https://images.unsplash.com/photo-${id}?w=${w}&q=75&auto=format&fit=crop`;
