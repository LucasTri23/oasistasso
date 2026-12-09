/* ==========================================================
   Oásis Beauty: catálogo de serviços
   Libs (CDN, gratuitas): GSAP + ScrollTrigger + SplitText + Flip, Lenis
   ========================================================== */
(() => {
  const D = window.OASIS, CATS = window.OASIS_CATALOG, PACKS = window.OASIS_PACKAGES;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const G = !!window.gsap && !reduce;

  const brl = (v) => "R$ " + v.toLocaleString("pt-BR");
  const dur = (m) => (m < 60 ? `${m} min` : `${Math.floor(m / 60)}h${m % 60 ? String(m % 60).padStart(2, "0") : ""}`);
  const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
  const pad = (n) => String(n).padStart(2, "0");
  const priceHTML = (it) =>
    it.price === null ? `<small>sob</small>avaliação`
    : it.price === 0 ? `Cortesia`
    : `${it.from ? "<small>a partir de</small>" : ""}R$ <span data-price="${it.price}">${it.price.toLocaleString("pt-BR")}</span>`;
  const icons = `<svg class="i-plus" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg><svg class="i-check" viewBox="0 0 24 24"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>`;

  /* ---------------- índice de itens ---------------- */
  const ITEMS = new Map();
  CATS.forEach((c) => c.items.forEach((it) => ITEMS.set(it.id, { ...it, cat: c.name })));
  PACKS.forEach((p) => ITEMS.set("pack-" + p.id, { ...p, id: "pack-" + p.id, cat: "Pacote" }));

  /* ---------------- render ---------------- */
  $("#tabs").insertAdjacentHTML("beforeend", CATS.map((c, i) =>
    `<button type="button" class="tab" role="tab" data-i="${i}">${c.short}<sup>${c.items.length}</sup></button>`).join(""));

  $("#list").innerHTML = CATS.map((c, i) => `
    <section class="group" id="cat-${c.id}" data-i="${i}">
      <div class="group__mob"><img src="${D.img(c.img, 900)}" alt="" loading="lazy" /></div>
      <header class="group__head">
        <span class="group__n">${pad(i + 1)}</span>
        <h2 class="group__name">${c.name}</h2>
        <span class="group__count">${c.items.length} serviços</span>
      </header>
      ${c.items.map((it) => `
        <article class="row" data-id="${it.id}" data-q="${norm(it.name + " " + it.desc + " " + c.name)}">
          <div class="row__top">
            <h3 class="row__name">${it.name}</h3>
            <i class="row__lead" aria-hidden="true"></i>
            <span class="row__price ${it.price === 0 ? "is-free" : ""}">${priceHTML(it)}</span>
          </div>
          <p class="row__desc">${it.desc}</p>
          <div class="row__meta">
            <span class="meta-time">${dur(it.duration)}</span>
            ${it.tag ? `<span class="tagpill ${/Cortesia|Pacote|Combo/.test(it.tag) ? "tagpill--soft" : ""}">${it.tag}</span>` : ""}
          </div>
          <button type="button" class="add" data-add="${it.id}" aria-label="Adicionar ${it.name} à seleção" aria-pressed="false">${icons}</button>
        </article>`).join("")}
    </section>`).join("");

  $("#asideArch").innerHTML = CATS.map((c, i) => `<img src="${D.img(c.img, 900)}" alt="" data-i="${i}" style="opacity:${i ? 0 : 1}" />`).join("");

  $("#packs").innerHTML = PACKS.map((p) => `
    <article class="pack">
      <img src="${D.img(p.img, 900)}" alt="" loading="lazy" />
      <span class="pack__save">Economize ${brl(p.old - p.price)}</span>
      <h3>${p.name}</h3>
      <p>${p.desc} · ${dur(p.duration)}</p>
      <div class="pack__foot">
        <span class="pack__price"><s>${brl(p.old)}</s>${brl(p.price)}</span>
        <button type="button" class="add" data-add="pack-${p.id}" aria-label="Adicionar pacote ${p.name}" aria-pressed="false">${icons}</button>
      </div>
    </article>`).join("");

  const totalServices = CATS.reduce((a, c) => a + c.items.length, 0);
  $("#year").textContent = new Date().getFullYear();

  /* ---------------- menu mobile ---------------- */
  const nav = $(".nav"), burger = $(".nav__burger"), menu = $(".menu");
  const toggleMenu = (open) => {
    burger.setAttribute("aria-expanded", open);
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", !open);
    nav.classList.toggle("menu-open", open);
  };
  burger.addEventListener("click", () => toggleMenu(burger.getAttribute("aria-expanded") !== "true"));

  /* ---------------- seleção (sacola) ---------------- */
  const sel = new Map();
  const bag = $("#bag"), panel = $("#bagPanel"), backdrop = $("#bagBackdrop");
  let bagOpen = false, shownTotal = 0;

  function toggleItem(id, btn) {
    const on = !sel.has(id);
    on ? sel.set(id, ITEMS.get(id)) : sel.delete(id);
    $$(`[data-add="${id}"]`).forEach((b) => {
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", on);
      b.closest(".row")?.classList.toggle("is-on", on);
    });
    if (on && btn) flyToBag(btn);
    renderBag(on);
  }

  function renderBag(added) {
    const list = [...sel.values()];
    const priced = list.filter((x) => x.price);
    const total = priced.reduce((a, x) => a + x.price, 0);
    const fromAny = list.some((x) => x.from || x.price === null);
    const time = list.reduce((a, x) => a + x.duration, 0);

    bag.classList.toggle("is-visible", list.length > 0);
    if (!list.length) setBag(false);
    $("#bagCount").textContent = list.length;
    $("#bagTime").textContent = `≈ ${dur(time)} de atendimento${fromAny ? " · valor a partir de" : ""}`;

    const totalEl = $("#bagTotal");
    if (G) {
      const o = { v: shownTotal };
      gsap.to(o, { v: total, duration: 0.8, ease: "power3.out", onUpdate: () => (totalEl.textContent = brl(Math.round(o.v))) });
      if (added) gsap.fromTo("#bagCount", { scale: 1.6 }, { scale: 1, duration: 0.7, ease: "elastic.out(1, 0.4)", delay: 0.45 });
    } else totalEl.textContent = brl(total);
    shownTotal = total;

    $("#bagItems").innerHTML = list.map((x) => `
      <li><span>${x.name}<small>${x.cat} · ${dur(x.duration)}</small></span>
      <b>${x.price === null ? "avaliação" : x.price === 0 ? "cortesia" : (x.from ? "a partir de " : "") + brl(x.price)}</b>
      <button type="button" data-remove="${x.id}" aria-label="Remover ${x.name}">✕</button></li>`).join("");

    const msg = [
      "Olá, Oásis! ✨ Vim pelo catálogo do site e gostaria de agendar:",
      ...list.map((x) => `• ${x.name}${x.price ? ` (${x.from ? "a partir de " : ""}${brl(x.price)})` : ""}`),
      "",
      `Total estimado: ${fromAny ? "a partir de " : ""}${brl(total)} · ≈ ${dur(time)}`,
      "Quais horários vocês têm disponíveis?",
    ].join("\n");
    $("#bagSend").href = `https://wa.me/${D.business.whatsapp}?text=${encodeURIComponent(msg)}`;
  }

  function setBag(open) {
    if (open === bagOpen) return;
    bagOpen = open;
    bag.classList.toggle("is-open", open);
    $("#bagToggle").setAttribute("aria-expanded", open);
    backdrop.classList.toggle("is-on", open);
    if (G) {
      gsap.to(panel, open
        ? { clipPath: "inset(0% 0 0 0 round 24px)", autoAlpha: 1, duration: 0.7, ease: "expo.out" }
        : { clipPath: "inset(100% 0 0 0 round 24px)", autoAlpha: 0, duration: 0.5, ease: "expo.in" });
      if (open) gsap.from("#bagItems li", { y: 20, autoAlpha: 0, stagger: 0.05, duration: 0.6, ease: "expo.out", delay: 0.1 });
    } else {
      panel.style.visibility = open ? "visible" : "hidden";
      panel.style.clipPath = open ? "none" : "";
    }
  }

  function flyToBag(btn) {
    if (!G) return;
    const a = btn.getBoundingClientRect();
    const dot = document.createElement("span");
    dot.className = "fly";
    document.body.appendChild(dot);
    // a sacola pode estar entrando agora: mira na posição final
    const bc = $("#bagCount").getBoundingClientRect();
    const finalY = bag.classList.contains("is-visible") && bc.top < innerHeight ? bc.top + bc.height / 2 : innerHeight - 50;
    const x0 = a.left + a.width / 2 - 7, y0 = a.top + a.height / 2 - 7;
    const x1 = bc.left + bc.width / 2 - 7, y1 = finalY - 7;
    gsap.set(dot, { x: x0, y: y0 });
    gsap.timeline({ onComplete: () => dot.remove() })
      .to(dot, { x: x1, duration: 0.6, ease: "power1.inOut" }, 0)
      .to(dot, { y: Math.min(y0, y1) - 120, duration: 0.25, ease: "power2.out" }, 0)
      .to(dot, { y: y1, duration: 0.35, ease: "power2.in" }, 0.25)
      .to(dot, { scale: 0.3, autoAlpha: 0, duration: 0.15 }, 0.5);
  }

  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add]");
    if (add) return toggleItem(add.dataset.add, add);
    const rm = e.target.closest("[data-remove]");
    if (rm) return toggleItem(rm.dataset.remove);
  });
  $("#bagToggle").addEventListener("click", () => setBag(!bagOpen));
  backdrop.addEventListener("click", () => setBag(false));
  addEventListener("keydown", (e) => e.key === "Escape" && setBag(false));

  /* ---------------- categoria ativa (abas + painel lateral) ---------------- */
  const tabs = $$(".tab"), asideImgs = $$("#asideArch img");
  let active = -1;
  function setActive(i, instant) {
    if (i === active || i < 0) return;
    const prev = active;
    active = i;
    tabs.forEach((t, k) => { t.classList.toggle("is-active", k === i); t.setAttribute("aria-selected", k === i); });
    const t = tabs[i], wrap = $("#tabs");
    wrap.scrollTo({ left: t.offsetLeft - wrap.clientWidth / 2 + t.offsetWidth / 2, behavior: instant ? "auto" : "smooth" });
    const c = CATS[i];
    if (G && !instant) {
      gsap.to("#tabInd", { x: t.offsetLeft, width: t.offsetWidth, duration: 0.6, ease: "expo.out" });
      const down = i > prev;
      const img = asideImgs[i];
      gsap.set(img, { zIndex: 2, opacity: 1 });
      gsap.fromTo(img, { clipPath: down ? "inset(100% 0 0 0)" : "inset(0 0 100% 0)", scale: 1.15 },
        { clipPath: "inset(0% 0 0% 0)", scale: 1, duration: 1.1, ease: "expo.inOut",
          onComplete: () => asideImgs.forEach((im, k) => gsap.set(im, { zIndex: k === i ? 1 : 0, opacity: k === i ? 1 : 0 })) });
      gsap.timeline()
        .to(["#asideN", "#asideName", "#asideLead"], { y: down ? -16 : 16, autoAlpha: 0, duration: 0.25, stagger: 0.04, ease: "power2.in" })
        .add(() => fillAside(c, i))
        .fromTo(["#asideN", "#asideName", "#asideLead"], { y: down ? 20 : -20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, stagger: 0.06, ease: "expo.out" });
    } else {
      $("#tabInd").style.cssText = `transform:translateX(${t.offsetLeft}px);width:${t.offsetWidth}px`;
      asideImgs.forEach((im, k) => (im.style.opacity = k === i ? 1 : 0));
      fillAside(c, i);
    }
  }
  function fillAside(c, i) {
    $("#asideN").textContent = pad(i + 1);
    $("#asideName").textContent = c.name;
    $("#asideLead").textContent = c.lead;
  }

  /* ---------------- busca ---------------- */
  const search = $("#search"), empty = $("#empty");
  let searchT;
  search.addEventListener("input", () => { clearTimeout(searchT); searchT = setTimeout(runSearch, 120); });
  $("#clearSearch").addEventListener("click", () => { search.value = ""; runSearch(); search.focus(); });

  function runSearch() {
    const q = norm(search.value.trim());
    const state = G && window.Flip ? Flip.getState(".row, .group, .packs") : null;
    let shown = 0;
    $$(".group").forEach((g) => {
      let n = 0;
      $$(".row", g).forEach((r) => {
        const ok = !q || r.dataset.q.includes(q);
        r.hidden = !ok;
        if (ok) n++;
        highlight($(".row__name", r), q);
      });
      g.hidden = n === 0;
      $(".group__count", g).textContent = q ? `${n} de ${CATS[g.dataset.i].items.length}` : `${CATS[g.dataset.i].items.length} serviços`;
      shown += n;
    });
    tabs.forEach((t, k) => t.classList.toggle("is-dim", !!q && $$(".group")[k].hidden));
    empty.hidden = shown > 0;
    $("span", empty).textContent = search.value;
    if (state) {
      Flip.from(state, {
        duration: 0.6, ease: "expo.out", nested: true,
        onEnter: (els) => gsap.fromTo(els, { autoAlpha: 0, y: 20 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.03 }),
        onComplete: () => ScrollTrigger.refresh(),
      });
    }
    const first = $(".group:not([hidden])");
    if (q && first) setActive(+first.dataset.i);
  }
  function highlight(el, q) {
    const raw = el.dataset.raw || (el.dataset.raw = el.textContent);
    if (!q) return (el.textContent = raw);
    const n = norm(raw), i = n.indexOf(q);
    el.innerHTML = i < 0 ? raw : `${raw.slice(0, i)}<mark>${raw.slice(i, i + q.length)}</mark>${raw.slice(i + q.length)}`;
  }

  /* ---------------- sem GSAP / movimento reduzido ---------------- */
  if (!G) {
    $(".curtain")?.remove();
    $("#numServices").textContent = totalServices;
    $("#numCats").textContent = CATS.length;
    tabs.forEach((t, i) => t.addEventListener("click", () => $(`#cat-${CATS[i].id}`).scrollIntoView({ behavior: "smooth" })));
    const io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(+e.target.dataset.i, true)), { rootMargin: "-45% 0px -50% 0px" });
    $$(".group").forEach((g) => io.observe(g));
    setActive(0, true);
    return;
  }

  /* ================= ANIMAÇÕES ================= */
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip);

  const lenis = new Lenis({ lerp: 0.09 });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);

  // abas → rolar até a categoria
  const catBar = $("#catBar");
  const offset = () => -(catBar.offsetHeight + nav.offsetHeight + 16);
  tabs.forEach((t, i) => t.addEventListener("click", () => {
    if (search.value) { search.value = ""; runSearch(); }
    lenis.scrollTo(`#cat-${CATS[i].id}`, { offset: offset(), duration: 1.4 });
  }));

  // nav fica fixo e compacto; a barra de categorias gruda logo abaixo dele
  const setNavH = () => document.documentElement.style.setProperty("--navh", nav.offsetHeight + "px");
  new ResizeObserver(setNavH).observe(nav);
  const onScroll = () => nav.classList.toggle("is-scrolled", scrollY > 40);
  addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // botões magnéticos
  if (matchMedia("(hover: hover)").matches) {
    $$(".magnetic").forEach((el) => {
      const mx = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      const my = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      el.addEventListener("mousemove", (e) => { const r = el.getBoundingClientRect(); mx((e.clientX - r.left - r.width / 2) * 0.35); my((e.clientY - r.top - r.height / 2) * 0.35); });
      el.addEventListener("mouseleave", () => { mx(0); my(0); });
    });
    // inclinação 3D dos pacotes
    $$(".pack").forEach((p) => {
      const rx = gsap.quickTo(p, "rotationX", { duration: 0.8, ease: "power3" });
      const ry = gsap.quickTo(p, "rotationY", { duration: 0.8, ease: "power3" });
      gsap.set(p, { transformPerspective: 900 });
      p.addEventListener("mousemove", (e) => { const r = p.getBoundingClientRect(); ry(((e.clientX - r.left) / r.width - 0.5) * 10); rx(-((e.clientY - r.top) / r.height - 0.5) * 10); });
      p.addEventListener("mouseleave", () => { rx(0); ry(0); });
    });
  }

  // transição ao sair para a página inicial
  $$('a[href^="index.html"]').forEach((a) => a.addEventListener("click", (e) => {
    if (e.metaKey || e.ctrlKey) return;
    e.preventDefault();
    toggleMenu(false);
    gsap.timeline({ onComplete: () => (location.href = a.href) })
      .set(".curtain", { yPercent: 100, autoAlpha: 1 })
      .to(".curtain", { yPercent: 0, duration: 0.7, ease: "expo.inOut" })
      .fromTo(".curtain__palm", { scale: 0.5, rotate: -20, autoAlpha: 0 }, { scale: 1, rotate: 0, autoAlpha: 1, duration: 0.5 }, "-=0.3");
  }));

  /* ---- entrada da página ---- */
  const split = new SplitText(".cat-hero__title .line", { type: "words" });
  gsap.set(split.words, { yPercent: 115 });
  gsap.set([".cat-hero__eyebrow", ".cat-hero__lead", ".cat-hero__nums li", ".demo-note"], { y: 30, autoAlpha: 0 });
  gsap.set(".cat-bar", { y: 40, autoAlpha: 0 });

  const nums = { s: 0, c: 0 };
  gsap.timeline({ defaults: { ease: "expo.out" } })
    .to(".curtain__palm", { rotate: 12, scale: 0.8, duration: 0.5, ease: "power2.in" })
    .to(".curtain", { yPercent: -100, duration: 1, ease: "expo.inOut" }, "-=0.1")
    .set(".curtain", { autoAlpha: 0 })
    .to(split.words, { yPercent: 0, duration: 1.3, stagger: 0.07 }, "-=0.45")
    .to([".cat-hero__eyebrow", ".cat-hero__lead", ".cat-hero__nums li", ".demo-note"], { y: 0, autoAlpha: 1, duration: 1, stagger: 0.08 }, "-=1")
    .to(nums, { s: totalServices, c: CATS.length, duration: 1.6, ease: "power3.out",
      onUpdate: () => { $("#numServices").textContent = Math.round(nums.s); $("#numCats").textContent = Math.round(nums.c); } }, "<")
    .to(".cat-bar", { y: 0, autoAlpha: 1, duration: 1 }, "-=1.2")
    .add(() => setActive(0, true), "<");

  gsap.to(".cat-hero__palm", { rotate: 5, duration: 5, ease: "sine.inOut", yoyo: true, repeat: -1 });
  gsap.to(".cat-hero__palm", { yPercent: 25, ease: "none", scrollTrigger: { trigger: ".cat-hero", start: "top top", end: "bottom top", scrub: true } });

  /* ---- scrollspy: categoria ativa ---- */
  $$(".group").forEach((g, i) => ScrollTrigger.create({
    trigger: g, start: "top 55%", end: "bottom 55%",
    onToggle: (self) => self.isActive && setActive(i),
  }));

  /* ---- títulos das categorias ---- */
  $$(".group__head").forEach((h) => {
    gsap.from($$(".group__n, .group__name, .group__count", h), { y: 30, autoAlpha: 0, stagger: 0.06, duration: 1, ease: "expo.out", scrollTrigger: { trigger: h, start: "top 88%" } });
  });
  $$(".group__mob img").forEach((im) =>
    gsap.fromTo(im, { yPercent: -15 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: im.parentElement, scrub: true } }));

  /* ---- linhas: entrada, pontilhado e preço contando ---- */
  gsap.set(".row", { autoAlpha: 0, y: 30 });
  gsap.set(".row__lead", { scaleX: 0 });
  ScrollTrigger.batch(".row", {
    start: "top 92%", once: true,
    onEnter: (rows) => {
      gsap.to(rows, { autoAlpha: 1, y: 0, stagger: 0.07, duration: 0.9, ease: "expo.out", overwrite: true });
      gsap.to(rows.map((r) => $(".row__lead", r)), { scaleX: 1, stagger: 0.07, duration: 1.2, ease: "expo.inOut", delay: 0.15 });
      rows.forEach((r, k) => {
        const el = $("[data-price]", r);
        if (!el) return;
        const o = { v: 0 }, to = +el.dataset.price;
        gsap.to(o, { v: to, duration: 1.2, delay: 0.1 + k * 0.07, ease: "power3.out", onUpdate: () => (el.textContent = Math.round(o.v).toLocaleString("pt-BR")) });
      });
    },
  });

  /* ---- pacotes ---- */
  gsap.from(".pack", { y: 100, autoAlpha: 0, rotate: (i) => (i - 1) * 4, stagger: 0.12, duration: 1.3, ease: "expo.out", scrollTrigger: { trigger: ".packs__grid", start: "top 85%" } });
  const pt = new SplitText(".packs .title", { type: "words" });
  gsap.from(pt.words, { yPercent: 100, autoAlpha: 0, stagger: 0.06, duration: 1.1, ease: "expo.out", scrollTrigger: { trigger: ".packs .title", start: "top 85%" } });

  /* ---- rodapé ---- */
  gsap.from(".footer__big span", { yPercent: 60, autoAlpha: 0, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: ".footer", start: "top 80%" } });
  gsap.from(".footer__palm", { rotate: -25, scale: 0.4, autoAlpha: 0, duration: 1.6, ease: "back.out(1.6)", scrollTrigger: { trigger: ".footer", start: "top 80%" } });

  addEventListener("resize", () => { const t = tabs[active]; if (t) gsap.set("#tabInd", { x: t.offsetLeft, width: t.offsetWidth }); });
  addEventListener("load", () => ScrollTrigger.refresh());

  // abrir já numa categoria: servicos.html#cat-coloracao
  if (location.hash.startsWith("#cat-") && $(location.hash)) setTimeout(() => lenis.scrollTo(location.hash, { offset: offset(), duration: 1.6 }), 1600);
})();
