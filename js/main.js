/* ==========================================================
   Oásis Beauty — interações e animações
   Libs (CDN, gratuitas): GSAP + ScrollTrigger + SplitText, Lenis
   ========================================================== */
(() => {
  const D = window.OASIS;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasGsap = !!window.gsap;

  /* ---------------- RENDER DE CONTEÚDO ---------------- */
  $("#servicesTrack").innerHTML = D.services.map((s, i) => `
    <article class="card" data-service="${s.id}">
      <img src="${D.img(s.img, 700)}" alt="${s.name}" loading="lazy" />
      <span class="card__n">${String(i + 1).padStart(2, "0")}</span>
      <div class="card__body">
        <span class="card__cat">${s.category}</span>
        <h3>${s.name}</h3>
        <p>${s.desc}</p>
      </div>
    </article>`).join("");

  $("#galleryGrid").innerHTML = D.gallery.map((id) => `
    <figure class="g"><img src="${D.img(id, 800)}" alt="Trabalho do Oásis Beauty" loading="lazy" /></figure>`).join("");

  $("#reviews").innerHTML = D.testimonials.map((t) => `
    <figure class="review"><blockquote>${t.text}</blockquote><cite>${t.name} · Google</cite></figure>`).join("");
  $("#reviewDots").innerHTML = D.testimonials.map((_, i) => `<button aria-label="Depoimento ${i + 1}"></button>`).join("");

  $("#hours").innerHTML = D.hours.map((h) => `<div class="hours-row"><span>${h.day}</span><span>${h.time}</span></div>`).join("");
  $("#year").textContent = new Date().getFullYear();

  // palavras do manifesto
  const man = $("[data-words]");
  man.innerHTML = man.textContent.trim().split(/\s+/).map((w) => `<span class="w">${w}</span>`).join(" ");

  /* ---------------- MENU MOBILE ---------------- */
  const burger = $(".nav__burger"), menu = $(".menu"), nav = $(".nav");
  const toggleMenu = (open) => {
    burger.setAttribute("aria-expanded", open);
    menu.classList.toggle("is-open", open);
    menu.setAttribute("aria-hidden", !open);
    nav.classList.toggle("menu-open", open);
  };
  burger.addEventListener("click", () => toggleMenu(burger.getAttribute("aria-expanded") !== "true"));
  $$(".menu a").forEach((a) => a.addEventListener("click", () => toggleMenu(false)));

  /* ---------------- SERVIÇOS: carrossel livre (não trava a página) ---------------- */
  initServicesCarousel();

  /* ---------------- AGENDAMENTO (prévia do SaaS) ---------------- */
  initBooking();

  /* ---------------- DEPOIMENTOS ---------------- */
  initReviews();

  // Sem GSAP (CDN bloqueado) ou movimento reduzido: mostra tudo e encerra.
  if (!hasGsap || reduce) {
    $(".loader")?.remove();
    document.body.classList.remove("is-loading");
    $$(".w").forEach((w) => (w.style.opacity = 1));
    $$("[data-count]").forEach((el) => (el.textContent = fmt(el, +el.dataset.count)));
    $$(".step").forEach((s) => s.classList.add("is-active"));
    initRitualFallback();
    return;
  }

  gsap.registerPlugin(ScrollTrigger, SplitText);

  /* ---------------- SMOOTH SCROLL (Lenis) ---------------- */
  const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  lenis.stop();
  window.__oasisLenis = lenis;

  $$('a[href^="#"]').forEach((a) =>
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href");
      const target = id === "#top" ? 0 : $(id);
      if (target === null) return;
      e.preventDefault();
      lenis.scrollTo(target, { offset: id === "#top" ? 0 : -40, duration: 1.6 });
    })
  );

  /* ---------------- NAV ---------------- */
  let lastY = 0;
  lenis.on("scroll", ({ scroll }) => {
    nav.classList.toggle("is-scrolled", scroll > 40);
    nav.classList.toggle("is-hidden", scroll > lastY && scroll > 600 && !menu.classList.contains("is-open"));
    lastY = scroll;
  });

  /* ---------------- BOTÕES MAGNÉTICOS ---------------- */
  if (matchMedia("(hover: hover)").matches) {
    $$(".magnetic").forEach((el) => {
      const mx = gsap.quickTo(el, "x", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      const my = gsap.quickTo(el, "y", { duration: 0.6, ease: "elastic.out(1, 0.4)" });
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        mx((e.clientX - r.left - r.width / 2) * 0.35);
        my((e.clientY - r.top - r.height / 2) * 0.35);
      });
      el.addEventListener("mouseleave", () => { mx(0); my(0); });
    });
  }

  /* ---------------- PRELOADER → HERO ---------------- */
  const heroSplit = new SplitText(".hero__title .line", { type: "words" });
  gsap.set(heroSplit.words, { yPercent: 115 });
  gsap.set([".hero__eyebrow", ".hero__lead", ".hero__ctas > *"], { y: 30, autoAlpha: 0 });
  gsap.set(".arch--hero", { clipPath: "inset(100% 0% 0% 0%)" });
  gsap.set([".hero__badge", ".hero__ring"], { scale: 0.6, autoAlpha: 0 });
  gsap.set(".nav", { yPercent: -100, autoAlpha: 0 });

  const counter = { v: 0 };
  const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
  intro
    .to(".loader__arc circle", { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut" })
    .from(".loader__word", { yPercent: 60, autoAlpha: 0, duration: 1.1 }, 0.2)
    .from(".loader__sub", { letterSpacing: "1.2em", autoAlpha: 0, duration: 1.2 }, 0.4)
    .to(".loader__palm", { autoAlpha: 1, rotate: -8, duration: 1, ease: "back.out(2)" }, 0.9)
    .to(counter, { v: 100, duration: 1.6, ease: "power2.inOut", onUpdate: () => ($(".loader__count span").textContent = Math.round(counter.v)) }, 0)
    .to(".loader__mark", { scale: 0.85, autoAlpha: 0, duration: 0.8, ease: "power3.in" }, "+=0.25")
    .to(".loader", { clipPath: "inset(0% 0% 100% 0%)", duration: 1.1, ease: "expo.inOut" }, "-=0.2")
    .add(() => { $(".loader").remove(); document.body.classList.remove("is-loading"); lenis.start(); })
    .to(".nav", { yPercent: 0, autoAlpha: 1, duration: 1 }, "-=0.5")
    .to(heroSplit.words, { yPercent: 0, duration: 1.4, stagger: 0.07 }, "-=0.9")
    .to(".arch--hero", { clipPath: "inset(0% 0% 0% 0%)", duration: 1.6, ease: "expo.inOut" }, "<")
    .to(".arch--hero img", { scale: 1.08, duration: 2.2 }, "<")
    .to([".hero__eyebrow", ".hero__lead", ".hero__ctas > *"], { y: 0, autoAlpha: 1, duration: 1.1, stagger: 0.08 }, "-=1.4")
    .to([".hero__badge", ".hero__ring"], { scale: 1, autoAlpha: 1, duration: 1.2, stagger: 0.15, ease: "back.out(1.7)" }, "-=1");

  /* ---------------- HERO: parallax e palmeiras ---------------- */
  gsap.to(".hero__palm--a", { rotate: 4, duration: 5, ease: "sine.inOut", yoyo: true, repeat: -1 });
  gsap.to(".hero__palm--b", { rotate: -6, duration: 4, ease: "sine.inOut", yoyo: true, repeat: -1 });
  gsap.to(".hero__badge", { y: -14, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1 });

  gsap.timeline({ scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } })
    .to(".arch--hero img", { yPercent: 12 }, 0)
    .to(".hero__visual", { yPercent: -10 }, 0)
    .to(".hero__text", { yPercent: 18, autoAlpha: 0.2 }, 0);

  /* ---------------- MARQUEE (reage à velocidade do scroll) ---------------- */
  const track = $(".marquee__track");
  const loop = gsap.to(track, { xPercent: -50, duration: 38, ease: "none", repeat: -1 });
  ScrollTrigger.create({
    onUpdate: (self) => {
      const v = self.getVelocity() / 300;
      gsap.to(loop, { timeScale: self.direction * Math.max(1, Math.min(Math.abs(v), 5)), duration: 0.4, overwrite: true });
    },
  });

  /* ---------------- MANIFESTO palavra a palavra ---------------- */
  gsap.to(".about__manifesto .w", {
    opacity: 1, stagger: 0.1, ease: "none",
    scrollTrigger: { trigger: ".about__manifesto", start: "top 80%", end: "bottom 45%", scrub: true },
  });

  /* ---------------- CONTADORES ---------------- */
  $$("[data-count]").forEach((el) => {
    const o = { v: 0 };
    gsap.to(o, {
      v: +el.dataset.count, duration: 2.2, ease: "power3.out",
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
      onUpdate: () => (el.textContent = fmt(el, o.v)),
    });
  });

  /* ---------------- REVEALS DE TÍTULOS ---------------- */
  $$(".title").forEach((t) => {
    if (t.closest(".hero")) return;
    const s = new SplitText(t, { type: "lines,words", linesClass: "split-line" });
    gsap.set(s.lines, { overflow: "hidden", paddingBottom: "0.06em" });
    gsap.from(s.words, { yPercent: 110, duration: 1.2, stagger: 0.05, ease: "expo.out", scrollTrigger: { trigger: t, start: "top 85%" } });
  });
  $$(".eyebrow:not(.hero__eyebrow)").forEach((e) =>
    gsap.from(e, { x: -30, autoAlpha: 0, duration: 1, ease: "expo.out", scrollTrigger: { trigger: e, start: "top 90%" } })
  );

  /* ---------------- SERVIÇOS: entrada dos cards ---------------- */
  gsap.from(".card", { y: 60, autoAlpha: 0, stagger: 0.1, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".services__track", start: "top 85%" } });

  /* ---------------- RITUAL: troca de imagem por etapa ---------------- */
  const imgs = $$(".ritual__img");
  $$(".step").forEach((step, i) => {
    ScrollTrigger.create({
      trigger: step, start: "top 60%", end: "bottom 40%",
      onToggle: (self) => {
        if (!self.isActive) return;
        $$(".step").forEach((s) => s.classList.toggle("is-active", s === step));
        imgs.forEach((im, j) => im.classList.toggle("is-active", j === i));
      },
    });
  });

  /* ---------------- GALERIA: reveal + parallax ---------------- */
  $$(".g").forEach((g, i) => {
    gsap.from(g, { clipPath: "inset(100% 0 0 0)", duration: 1.4, ease: "expo.inOut", delay: (i % 3) * 0.08, scrollTrigger: { trigger: g, start: "top 90%" } });
    gsap.fromTo($("img", g), { yPercent: -10 }, { yPercent: 0, ease: "none", scrollTrigger: { trigger: g, scrub: true } });
  });

  /* ---------------- AGENDAMENTO / VISITE ---------------- */
  gsap.from(".booker", { y: 80, autoAlpha: 0, duration: 1.4, ease: "expo.out", scrollTrigger: { trigger: ".booker", start: "top 85%" } });
  gsap.from(".arch--map", { clipPath: "inset(100% 0 0 0)", duration: 1.6, ease: "expo.inOut", scrollTrigger: { trigger: ".arch--map", start: "top 85%" } });
  gsap.from(".visit__list > div", { y: 30, autoAlpha: 0, stagger: 0.1, duration: 1, ease: "expo.out", scrollTrigger: { trigger: ".visit__list", start: "top 85%" } });

  /* ---------------- FOOTER ---------------- */
  gsap.from(".footer__big span", { yPercent: 60, autoAlpha: 0, duration: 1.6, ease: "expo.out", scrollTrigger: { trigger: ".footer", start: "top 80%" } });
  gsap.from(".footer__palm", { rotate: -25, scale: 0.4, autoAlpha: 0, duration: 1.6, ease: "back.out(1.6)", scrollTrigger: { trigger: ".footer", start: "top 80%" } });

  addEventListener("load", () => ScrollTrigger.refresh());

  /* ========================================================
     helpers
     ======================================================== */
  function fmt(el, v) {
    const dec = +(el.dataset.decimals || 0);
    const n = v.toLocaleString("pt-BR", { minimumFractionDigits: dec, maximumFractionDigits: dec });
    return (el.dataset.prefix || "") + n + (el.dataset.suffix || "");
  }

  function initRitualFallback() {
    if (!("IntersectionObserver" in window)) return;
    const imgs = $$(".ritual__img");
    const io = new IntersectionObserver((es) => es.forEach((e) => {
      if (e.isIntersecting) imgs.forEach((im, j) => im.classList.toggle("is-active", j === +e.target.dataset.step));
    }), { rootMargin: "-45% 0px -45% 0px" });
    $$(".step").forEach((s) => io.observe(s));
  }

  function initServicesCarousel() {
    const tr = $("#servicesTrack"), prevB = $("#svcPrev"), nextB = $("#svcNext"), bar = $("#svcBar");
    const step = () => ($(".card", tr)?.offsetWidth || 300) + 32;
    const sync = () => {
      const max = tr.scrollWidth - tr.clientWidth;
      const p = max > 0 ? tr.scrollLeft / max : 1;
      bar.style.transform = `scaleX(${Math.max(0.08, p)})`;
      prevB.disabled = tr.scrollLeft < 8;
      nextB.disabled = tr.scrollLeft > max - 8;
    };
    prevB.addEventListener("click", () => tr.scrollBy({ left: -step() }));
    nextB.addEventListener("click", () => tr.scrollBy({ left: step() }));
    tr.addEventListener("scroll", sync, { passive: true });
    addEventListener("resize", sync);
    tr.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight") { e.preventDefault(); tr.scrollBy({ left: step() }); }
      if (e.key === "ArrowLeft") { e.preventDefault(); tr.scrollBy({ left: -step() }); }
    });

    // arrastar com o mouse (no toque o scroll nativo já resolve)
    let down = false, moved = false, x0 = 0, s0 = 0;
    tr.addEventListener("pointerdown", (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      e.preventDefault();
      down = true; moved = false; x0 = e.clientX; s0 = tr.scrollLeft;
    });
    addEventListener("pointermove", (e) => {
      if (!down) return;
      const dx = e.clientX - x0;
      if (!moved && Math.abs(dx) > 6) { moved = true; tr.classList.add("is-dragging"); }
      if (moved) tr.scrollLeft = s0 - dx;
    });
    addEventListener("pointerup", () => {
      if (!down) return;
      down = false;
      if (moved) {
        tr.classList.remove("is-dragging");
        const w = step();
        tr.scrollTo({ left: Math.round(tr.scrollLeft / w) * w });
      }
    });

    // clicar num card leva ao agendamento já com o serviço escolhido
    tr.addEventListener("click", (e) => {
      const c = e.target.closest(".card");
      if (!c || moved) return;
      window.__oasisPickService?.(c.dataset.service);
      const target = $("#agendar");
      window.__oasisLenis ? window.__oasisLenis.scrollTo(target, { offset: -40, duration: 1.6 }) : target.scrollIntoView({ behavior: "smooth" });
    });
    sync();
  }

  function initReviews() {
    const items = $$(".review"), dots = $$("#reviewDots button");
    let i = -1, timer;
    const show = (n) => {
      if (n === i) return;
      const prev = items[i];
      i = (n + items.length) % items.length;
      dots.forEach((d, k) => d.classList.toggle("is-active", k === i));
      if (window.gsap && !reduce) {
        if (prev) gsap.to(prev, { autoAlpha: 0, y: -20, duration: 0.6, ease: "power2.in" });
        gsap.fromTo(items[i], { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1, delay: prev ? 0.5 : 0, ease: "expo.out" });
      } else {
        items.forEach((it, k) => { it.style.opacity = k === i ? 1 : 0; it.style.visibility = k === i ? "visible" : "hidden"; });
      }
      clearTimeout(timer);
      timer = setTimeout(() => show(i + 1), 6000);
    };
    dots.forEach((d, k) => d.addEventListener("click", () => show(k)));
    show(0);
  }

  /* Agendamento em 4 etapas (mesmo fluxo do hairbooking-saas).
     Hoje: monta a mensagem e abre o WhatsApp.
     SaaS: trocar `finish()` por POST /api/appointments e ler horários livres de GET /api/availability. */
  function initBooking() {
    const state = { service: null, pro: null, date: null, time: null };
    let step = 0;
    const panes = $$(".pane"), prog = $$(".booker__progress li");
    const prev = $("#prevStep"), next = $("#nextStep"), form = $("#booker");
    const WEEK = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
    const closedDays = [0, 1]; // dom, seg — confirmar com o cliente

    $("#chipServices").innerHTML = D.services.map((s) =>
      `<button type="button" class="chip" data-v="${s.id}"><strong>${s.name}</strong><small>${s.category} · ~${s.duration >= 60 ? s.duration / 60 + "h" : s.duration + "min"}</small></button>`).join("");
    $("#chipPros").innerHTML = D.professionals.map((p) =>
      `<button type="button" class="chip" data-v="${p.id}"><strong>${p.name}</strong><small>${p.role}</small></button>`).join("");

    const today = new Date();
    const days = Array.from({ length: 14 }, (_, k) => { const d = new Date(today); d.setDate(d.getDate() + k + 1); return d; });
    $("#days").innerHTML = days.map((d) =>
      `<button type="button" class="day" data-v="${d.toISOString().slice(0, 10)}" ${closedDays.includes(d.getDay()) ? "disabled" : ""}><small>${WEEK[d.getDay()]}</small><strong>${d.getDate()}</strong></button>`).join("");

    const renderTimes = () => {
      const seed = state.date ? [...state.date].reduce((a, c) => a + c.charCodeAt(0), 0) : 0;
      const slots = [];
      for (let h = 9; h < 18; h++) for (const m of [0, 30]) slots.push(`${String(h).padStart(2, "0")}:${m ? "30" : "00"}`);
      // horários "ocupados" fictícios — na versão SaaS virão da agenda real
      $("#times").innerHTML = state.date
        ? slots.map((t, k) => `<button type="button" class="chip" data-v="${t}" ${(k * 7 + seed) % 5 === 0 ? "disabled" : ""}>${t}</button>`).join("")
        : `<p style="color:var(--ink-2);margin:0">Selecione um dia acima.</p>`;
    };
    renderTimes();

    const select = (container, key, onPick) =>
      container.addEventListener("click", (e) => {
        const b = e.target.closest("button[data-v]");
        if (!b || b.disabled) return;
        $$("button", container).forEach((x) => x.classList.toggle("is-selected", x === b));
        state[key] = b.dataset.v;
        onPick?.();
        update();
      });
    select($("#chipServices"), "service");
    select($("#chipPros"), "pro");
    select($("#days"), "date", () => { state.time = null; renderTimes(); });
    select($("#times"), "time");

    const valid = () => [state.service, state.pro, state.date && state.time, form.nome.value.trim()][step];
    const fmtDate = (iso) => new Date(iso + "T12:00").toLocaleDateString("pt-BR", { weekday: "long", day: "2-digit", month: "long" });
    const summary = () => {
      const s = D.services.find((x) => x.id === state.service), p = D.professionals.find((x) => x.id === state.pro);
      return { s, p, text: `<b>${s?.name}</b> com <b>${p?.name}</b><br/>${state.date ? fmtDate(state.date) : ""} às <b>${state.time}</b>` };
    };

    function update() {
      panes.forEach((p, k) => p.classList.toggle("is-active", k === step));
      prog.forEach((p, k) => { p.classList.toggle("is-active", k === step); p.classList.toggle("is-done", k < step); });
      prev.disabled = step === 0;
      next.textContent = step === 3 ? "Confirmar no WhatsApp" : "Continuar";
      next.disabled = !valid();
      if (step === 3) $("#summary").innerHTML = summary().text;
    }

    function finish() {
      const { s, p } = summary();
      const msg = [
        "Olá, Oásis! ✨ Gostaria de agendar:",
        `• Serviço: ${s.name}`,
        `• Profissional: ${p.name}`,
        `• Data: ${fmtDate(state.date)} às ${state.time}`,
        `• Nome: ${form.nome.value.trim()}`,
        form.tel.value.trim() && `• WhatsApp: ${form.tel.value.trim()}`,
        form.obs.value.trim() && `• Obs.: ${form.obs.value.trim()}`,
      ].filter(Boolean).join("\n");
      window.open(`https://wa.me/${D.business.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank", "noopener");
    }

    next.addEventListener("click", () => { if (!valid()) return; step === 3 ? finish() : (step++, update()); });
    prev.addEventListener("click", () => { if (step > 0) { step--; update(); } });
    form.addEventListener("input", update);
    form.addEventListener("submit", (e) => e.preventDefault());

    window.__oasisPickService = (id) => {
      const b = $(`#chipServices [data-v="${id}"]`);
      if (!b) return;
      step = 0;
      b.click();
      step = 1;
      update();
    };
    update();
  }
})();
