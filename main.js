(() => {
  "use strict";

  /* ======================================================= utils */
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = (ms) => new Promise((r) => setTimeout(r, RM ? 0 : ms));
  const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const fmt = (s, o) => s.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? "");
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const track = $("#track");
  const panels = $$(".panel");
  const isH = () => matchMedia("(min-width: 901px) and (min-height: 561px)").matches;

  /* ======================================================= data */
  const PATH = [
    { y: "2011 → 2012", co: "Sambaiba Transportes" },
    { y: "2013 → 2015", co: "WG Informática" },
    { y: "2014 → 2019", co: "Antunes Tech", key: 1 },
    { y: "2015 → 2018", co: "Levy Informática", key: 1 },
    { y: "2019", co: "Penso Tecnologia" },
    { y: "2019 → 2022", co: "Neon" },
    { y: "2022 → 2023", co: "Neon", key: 1 },
    { y: "2022 → 2023", co: "Neon", key: 1 },
    { y: "2023", co: "Neon" },
    { y: "2023 → 2026", co: "Auvo Tecnologia", key: 1 },
    { y: "2026 → ", co: "Inmetrics", now: 1 }
  ];

  const CERTS = [
    { n: "Introduction to Model Context Protocol", by: "Anthropic", d: "2026-10", c: "ai" },
    { n: "Claude Code in Action", by: "Anthropic", d: "2026-10", c: "ai" },
    { n: "Building with the Claude API", by: "Anthropic", d: "2026-10", c: "ai" },
    { n: "Introduction to Agent Skills", by: "Anthropic", d: "2026-10", c: "ai" },
    { n: "Engenharia de Prompt: ChatGPT, Gemini, Meta AI, Grok e mais", by: "Udemy", d: "2026-07", c: "ai" },
    { n: "Claude Code Crash Course: Claude Code in a Day", by: "Udemy", d: "2026-01", c: "ai" },
    { n: "Introduction to AI", by: "Google", d: "2025-11", c: "ai" },
    { n: "Playwright: Web Automation Testing From Zero to Hero", by: "Udemy", d: "2024-11", c: "qa" },
    { n: "Angular: implemente testes de unidade com Jest", by: "Alura", d: "2024-11", c: "qa" },
    { n: "Lean Six Sigma Green Belt", by: "", d: "", c: "qa" },
    { n: "Voxy Proficiency Achievement, Intermediate", by: "Voxy", d: "2023-08", c: "other" },
    { n: "ITIL Foundation V3", by: "", d: "", c: "other" },
    { n: "Básico de Redes", by: "", d: "", c: "other" }
  ];

  const STACK = {
    auto: ["Robot Framework", "Playwright", "TypeScript", "JavaScript", "Appium", "Jest", "Ruby"],
    ai: ["GitHub Copilot", "Claude Code", "Gemini", "MCP", "Multi-LLM orchestration", "Context engineering", "Agent Skills", "Agentic QA"],
    api: ["Bruno", "Postman", "Swagger / OpenAPI", "SQL Server", "MongoDB", "RabbitMQ", "DBeaver"],
    ci: ["CI/CD", "Jenkins", "Git", "Grafana", "Zabbix"],
    dev: ["C#", ".NET", "Python", "AWS Lambda", "Android Studio", "Xcode"],
    mgmt: ["Jira", "Zephyr", "Confluence", "Scrum", "Lean Six Sigma", "ITIL"]
  };

  const RULES = [
    { api: "POST /v1/transfers", file: "transfer-2fa.spec.ts", bug: 1042, code:
`import { test, expect } from '@playwright/test';
import { login, transfer, otpHeader } from './flows';

test.describe('Transfer · 2FA threshold', () => {
  test.beforeEach(async ({ page }) => login(page, users.standard));

  test('R$ 999,99 skips 2FA', async ({ page }) => {
    await transfer(page, { amount: 999.99 });
    await expect(page.getByTestId('otp-modal')).toBeHidden();
  });

  test('R$ 1.000,00 requires 2FA', async ({ page }) => {
    await transfer(page, { amount: 1000 });
    await expect(page.getByTestId('otp-modal')).toBeVisible();
  });

  test('expired OTP blocks the transfer', async ({ request }) => {
    const res = await request.post('/v1/transfers', {
      data: payload, headers: otpHeader({ expired: true }),
    });
    expect(res.status()).toBe(401);
  });

  // regression: resume flow
  test('resume after app close still asks 2FA', async ({ page }) => {
    await transfer(page, { amount: 1500, closeBeforeConfirm: true });
    await page.reload();
    await expect(page.getByTestId('otp-modal')).toBeVisible();
  });
});` },
    { api: "PATCH /v1/work-orders/{id}/close", file: "work-order-close.spec.ts", bug: 2317, code:
`import { test, expect } from '@playwright/test';
import { seedOrder, closeOrder } from './fixtures';

test.describe('Work order · close rules', () => {
  test('blocks close without signature', async ({ request }) => {
    const os = await seedOrder(request, { photo: true });
    const res = await closeOrder(request, os.id);
    expect(res.status()).toBe(422);
    expect(await res.json()).toMatchObject({ error: 'SIGNATURE_REQUIRED' });
  });

  test('blocks close without site photo', async ({ request }) => {
    const os = await seedOrder(request, { signature: true });
    expect((await closeOrder(request, os.id)).status()).toBe(422);
  });

  test('syncs when technician is back online', async ({ page, context }) => {
    await context.setOffline(true);
    await page.getByRole('button', { name: 'Finalizar OS' }).click();
    await context.setOffline(false);
    await expect(page.getByTestId('sync-status')).toHaveText('Sincronizado');
  });

  // regression: offline signature
  test('offline signature survives sync', async ({ page, context }) => {
    await context.setOffline(true);
    await page.getByTestId('signature-pad').click({ position: { x: 40, y: 20 } });
    await context.setOffline(false);
    await expect(page.getByTestId('signature-preview')).toBeVisible();
  });
});` },
    { api: "POST /v1/orders", file: "coupon-usage.spec.ts", bug: 3188, code:
`import { test, expect } from '@playwright/test';
import { createCoupon, order } from './api';

test.describe('Coupon · validity and usage', () => {
  test('still valid on day 7', async ({ request }) => {
    const c = await createCoupon(request, { createdDaysAgo: 7 });
    expect((await order(request, { coupon: c.code })).status()).toBe(201);
  });

  test('rejected on day 8', async ({ request }) => {
    const c = await createCoupon(request, { createdDaysAgo: 8 });
    expect((await order(request, { coupon: c.code })).status()).toBe(422);
  });

  test('one use per customer', async ({ request }) => {
    const c = await createCoupon(request);
    await order(request, { coupon: c.code, cpf: CPF });
    expect((await order(request, { coupon: c.code, cpf: CPF })).status()).toBe(409);
  });

  // regression: race condition
  test('two simultaneous orders, same coupon', async ({ request }) => {
    const c = await createCoupon(request);
    const [a, b] = await Promise.all([
      order(request, { coupon: c.code, cpf: CPF }),
      order(request, { coupon: c.code, cpf: CPF }),
    ]);
    expect([a.status(), b.status()].sort()).toEqual([201, 409]);
  });
});` }
  ];

  /* ======================================================= i18n */
  const LOC = { pt: "pt-BR", en: "en", es: "es" };
  let lang = localStorage.getItem("lang") || (navigator.language || "pt").slice(0, 2).toLowerCase();
  if (!window.I18N[lang]) lang = "pt";
  const t = (k) => window.I18N[lang][k] ?? window.I18N.pt[k] ?? "";

  function applyLang(next) {
    lang = next;
    localStorage.setItem("lang", lang);
    document.documentElement.lang = LOC[lang];
    document.title = t("meta.title");
    $$("[data-i18n]").forEach((el) => {
      const k = el.dataset.i18n;
      if (k.endsWith(".h")) el.innerHTML = t(k); else el.textContent = t(k);
    });
    $$("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    renderAll();
    updateRail();
  }
  $$("[data-lang]").forEach((b) => b.addEventListener("click", () => applyLang(b.dataset.lang)));

  /* ---------- menu (mobile sheet) + tooltips ---------- */
  const menu = $("#menu"), menuBtn = $("#menu-btn");
  function renderMenu() {
    $$("#nav a").forEach((a) => { a.title = t(`nav.${a.dataset.go}`); });
    menu.innerHTML = panels.map((p, i) =>
      `<a href="#${p.id}" data-mi="${i}"><b>${p.dataset.label}</b>${esc(t(p.dataset.i18nLabel))}</a>`).join("");
    $$("a", menu).forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault(); closeMenu(); goTo(Number(a.dataset.mi));
    }));
  }
  function closeMenu() { menu.hidden = true; menuBtn.setAttribute("aria-expanded", "false"); }
  menuBtn.addEventListener("click", () => {
    const open = menu.hidden;
    menu.hidden = !open;
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) closeMenu(); });
  document.addEventListener("click", (e) => { if (!menu.hidden && !e.target.closest("#menu, #menu-btn")) closeMenu(); });

  function renderAll() {
    renderMenu();
    renderRules();
    resetAgent();
    renderOffline();
    renderNow();
    renderAuvo();
    renderRecords();
    renderPath();
    renderStack();
    renderMethod();
    renderCerts();
    resetGame();
  }

  /* ======================================================= horizontal scroll */
  let targetX = 0, anim = null;
  const maxX = () => track.scrollWidth - track.clientWidth;

  function animate() {
    const d = targetX - track.scrollLeft;
    if (Math.abs(d) < 0.6) { track.scrollLeft = targetX; anim = null; return; }
    track.scrollLeft += d * (RM ? 1 : 0.16);
    anim = requestAnimationFrame(animate);
  }
  function scrollToX(x) {
    targetX = clamp(x, 0, maxX());
    if (!anim) anim = requestAnimationFrame(animate);
  }
  function canScrollInside(el, dy) {
    while (el && el !== track) {
      const cs = getComputedStyle(el);
      if (/(auto|scroll)/.test(cs.overflowY) && el.scrollHeight > el.clientHeight + 1) {
        if (dy > 0 && el.scrollTop + el.clientHeight < el.scrollHeight - 1) return true;
        if (dy < 0 && el.scrollTop > 0) return true;
      }
      el = el.parentElement;
    }
    return false;
  }
  track.addEventListener("wheel", (e) => {
    if (!isH()) return;
    const d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    if (Math.abs(e.deltaY) > Math.abs(e.deltaX) && canScrollInside(e.target, e.deltaY)) return;
    e.preventDefault();
    const mult = e.deltaMode === 1 ? 32 : e.deltaMode === 2 ? innerWidth : 1;
    scrollToX((anim ? targetX : track.scrollLeft) + d * mult * 1.1);
  }, { passive: false });
  track.addEventListener("scroll", () => { if (!anim) targetX = track.scrollLeft; updateRail(); }, { passive: true });
  addEventListener("scroll", updateRail, { passive: true });

  function current() {
    if (isH()) {
      const x = track.scrollLeft + innerWidth * 0.42;
      let i = 0;
      panels.forEach((p, k) => { if (p.offsetLeft <= x) i = k; });
      return i;
    }
    const y = scrollY + innerHeight * 0.35;
    let i = 0;
    panels.forEach((p, k) => { if (p.offsetTop <= y) i = k; });
    return i;
  }
  function goTo(i) {
    i = clamp(i, 0, panels.length - 1);
    if (isH()) scrollToX(panels[i].offsetLeft);
    else panels[i].scrollIntoView({ behavior: RM ? "auto" : "smooth" });
  }
  $$("[data-go]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); goTo(Number(a.dataset.go)); }));

  let lastIdx = -1;
  function updateRail() {
    const i = current();
    const p = panels[i];
    const last = i === panels.length - 1;
    $("#rail-label").textContent = `${p.dataset.label} ${t(p.dataset.i18nLabel)}`;
    const prog = isH() ? track.scrollLeft / Math.max(1, maxX()) : 0;
    $("#rail-fill").style.width = `${(prog * 100).toFixed(2)}%`;
    $("#rail-next").innerHTML = last ? `${esc(t("rail.end"))} ← ${esc(t("rail.back"))}` : `${esc(t("rail.next"))} →`;
    if (i !== lastIdx) {
      $$("#nav a").forEach((a) => a.classList.toggle("on", Number(a.dataset.go) === i));
      lastIdx = i;
    }
    $$("#menu a").forEach((a) => a.classList.toggle("on", Number(a.dataset.mi) === i));
  }
  $("#rail-next").addEventListener("click", () => {
    const i = current();
    goTo(i === panels.length - 1 ? 0 : i + 1);
  });

  addEventListener("keydown", (e) => {
    const tg = e.target instanceof Element ? e.target : document.body;
    if (tg.closest("input, textarea") || !$("#term").hidden) return;
    if (e.key === "/" || e.code === "Slash" || e.code === "IntlRo") { e.preventDefault(); openTerm(); return; }
    if (!isH()) return;
    const i = current();
    if (["ArrowRight", "PageDown"].includes(e.key) || (e.key === " " && !tg.closest("button, a"))) { e.preventDefault(); goTo(i + 1); }
    else if (["ArrowLeft", "PageUp"].includes(e.key)) { e.preventDefault(); goTo(i - 1); }
    else if (e.key === "Home") { e.preventDefault(); goTo(0); }
    else if (e.key === "End") { e.preventDefault(); goTo(panels.length - 1); }
  });
  addEventListener("resize", () => { if (isH()) { targetX = track.scrollLeft; } updateRail(); });

  // run something the first time a panel is seen
  const onSeen = new Map();
  const seenIO = new IntersectionObserver((ents) => {
    ents.forEach((en) => {
      const fn = onSeen.get(en.target);
      if (en.isIntersecting && en.intersectionRatio > 0.45 && fn) { onSeen.delete(en.target); fn(); }
    });
  }, { threshold: [0.45, 0.6] });
  function whenSeen(el, fn) { onSeen.set(el, fn); seenIO.observe(el); }

  // visibility flags for canvas loops
  const visible = new Map();
  const visIO = new IntersectionObserver((ents) => ents.forEach((en) => visible.set(en.target, en.isIntersecting)), { threshold: 0 });

  /* ======================================================= clock */
  const clockFmt = new Intl.DateTimeFormat("pt-BR", { timeZone: "America/Sao_Paulo", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false });
  const tick = () => { $("#clock").textContent = clockFmt.format(new Date()); };
  tick(); setInterval(tick, 1000);

  /* ======================================================= 00 pyramid */
  (function pyramid() {
    const cv = $("#pyramid");
    const ctx = cv.getContext("2d");
    const host = $(".hello-art");
    visIO.observe(host);
    let W = 0, Hh = 0, dpr = 1;
    let yaw = 0.6, vel = 0, drag = false, lastX = 0, runs = 0;
    const pitch = -0.36, H = 1.5, D = 4.2;
    const arcs = [];

    function size() {
      dpr = Math.min(2, devicePixelRatio || 1);
      W = cv.clientWidth; Hh = cv.clientHeight;
      cv.width = W * dpr; cv.height = Hh * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    new ResizeObserver(size).observe(cv);
    size();

    function proj([x, y, z]) {
      y -= H * 0.42;
      const c = Math.cos(yaw), s = Math.sin(yaw);
      const x1 = x * c - z * s, z1 = x * s + z * c;
      const cp = Math.cos(pitch), sp = Math.sin(pitch);
      const y2 = y * cp - z1 * sp, z2 = y * sp + z1 * cp;
      const f = D / (D + z2);
      const sc = Math.min(W * 0.8, Hh) * 0.27;
      return [W * 0.42 + x1 * f * sc, Hh * 0.47 - y2 * f * sc, z2];
    }
    const ink = (a) => `rgba(15,15,13,${a})`;
    const acc = (a) => `rgba(255,79,31,${a})`;

    function line(a, b, alpha, dash) {
      const p = proj(a), q = proj(b);
      const back = (p[2] + q[2]) / 2 > 0.15;
      ctx.strokeStyle = ink(back ? alpha * 0.35 : alpha);
      ctx.setLineDash(dash || []);
      ctx.beginPath(); ctx.moveTo(p[0], p[1]); ctx.lineTo(q[0], q[1]); ctx.stroke();
    }
    const lvl = (k) => ({ y: (H * k) / 6, s: 1 - k / 6 });
    const sq = (s, y) => [[-s, y, -s], [s, y, -s], [s, y, s], [-s, y, s]];
    const apex = [0, H, 0];

    function spawn() {
      const k = Math.floor(Math.random() * 6);
      const L = lvl(k + 0.5);
      const side = Math.floor(Math.random() * 4), u = Math.random() * 2 - 1;
      const pt = [[u * L.s, L.y, -L.s], [L.s, L.y, u * L.s], [u * L.s, L.y, L.s], [-L.s, L.y, u * L.s]][side];
      arcs.push({ to: pt, t: 0, sp: 0.006 + Math.random() * 0.008, done: 0 });
    }

    function draw() {
      ctx.clearRect(0, 0, W, Hh);
      ctx.lineWidth = 1;
      // halo
      const c0 = proj([0, H * 0.42, 0]);
      ctx.setLineDash([2, 5]); ctx.strokeStyle = ink(0.22);
      ctx.beginPath(); ctx.arc(c0[0], c0[1], Math.min(W * 0.8, Hh) * 0.44, 0, Math.PI * 2); ctx.stroke();
      // orbit ring
      ctx.setLineDash([]);
      for (const [r, y, a] of [[1.7, 0, 0.18], [1.35, H * 0.55, 0.1]]) {
        ctx.strokeStyle = ink(a); ctx.beginPath();
        for (let i = 0; i <= 64; i++) {
          const th = (i / 64) * Math.PI * 2, p = proj([Math.cos(th) * r, y, Math.sin(th) * r]);
          i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
        }
        ctx.stroke();
      }
      // meridians
      const base = sq(1, 0);
      for (let e = 0; e < 4; e++) {
        const a = base[e], b = base[(e + 1) % 4];
        for (const f of [0.25, 0.5, 0.75]) line([a[0] + (b[0] - a[0]) * f, 0, a[2] + (b[2] - a[2]) * f], apex, 0.22);
      }
      // slices
      for (let k = 1; k < 6; k++) {
        const L = lvl(k), q = sq(L.s, L.y);
        for (let e = 0; e < 4; e++) line(q[e], q[(e + 1) % 4], 0.42);
      }
      // main edges
      for (let e = 0; e < 4; e++) { line(base[e], base[(e + 1) % 4], 0.95); line(base[e], apex, 0.95); }

      // arcs (test runs) from CI hub at base centre
      const hub = [0, 0, 0];
      for (let i = arcs.length - 1; i >= 0; i--) {
        const a = arcs[i];
        if (!a.done) { a.t += RM ? 1 : a.sp; if (a.t >= 1) { a.t = 1; a.done = 1; runs++; } }
        else { a.done += 0.02; if (a.done > 1.8) { arcs.splice(i, 1); continue; } }
        const ctrl = [a.to[0] * 0.5, Math.max(a.to[1], 0.3) + 0.9, a.to[2] * 0.5];
        const fade = a.done ? Math.max(0, 1.8 - a.done) / 0.8 : 1;
        ctx.setLineDash([]); ctx.strokeStyle = acc(0.55 * Math.min(1, fade)); ctx.lineWidth = 1;
        ctx.beginPath();
        const N = 28, end = Math.round(N * a.t);
        let head = null;
        for (let j = 0; j <= end; j++) {
          const u = j / N, v = 1 - u;
          const P = [v * v * hub[0] + 2 * v * u * ctrl[0] + u * u * a.to[0], v * v * hub[1] + 2 * v * u * ctrl[1] + u * u * a.to[1], v * v * hub[2] + 2 * v * u * ctrl[2] + u * u * a.to[2]];
          const p = proj(P); head = p;
          j ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
        }
        ctx.stroke();
        if (head) {
          ctx.fillStyle = acc(Math.min(1, fade));
          ctx.beginPath(); ctx.arc(head[0], head[1], a.done ? 2 : 2.6, 0, 7); ctx.fill();
          if (a.done) { ctx.strokeStyle = acc(fade * 0.6); ctx.beginPath(); ctx.arc(head[0], head[1], 3 + a.done * 6, 0, 7); ctx.stroke(); }
        }
      }
      // hub
      const h = proj(hub);
      ctx.fillStyle = acc(1); ctx.beginPath(); ctx.arc(h[0], h[1], 5, 0, 7); ctx.fill();
      ctx.strokeStyle = ink(0.9); ctx.beginPath(); ctx.arc(h[0], h[1], 8, 0, 7); ctx.stroke();
      ctx.font = "600 10.5px 'JetBrains Mono', monospace"; ctx.fillStyle = ink(0.9);
      ctx.fillText("CI", h[0] + 12, h[1] + 4);

      // layer labels on the right-most visible corner
      const labels = t("pyr.layers");
      ctx.font = "10.5px 'JetBrains Mono', monospace";
      for (let k = 0; k < 6; k++) {
        const L = lvl(k + 0.5);
        const pts = sq(L.s, L.y).map(proj);
        const r = pts.reduce((m, p) => (p[0] > m[0] ? p : m));
        ctx.fillStyle = "#F1EFE8"; ctx.strokeStyle = ink(0.85);
        ctx.beginPath(); ctx.arc(r[0], r[1], 3, 0, 7); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = ink(0.25); ctx.setLineDash([2, 3]);
        const lx = Math.max(r[0] + 22, W * 0.42 + Math.min(W * 0.8, Hh) * 0.36);
        ctx.beginPath(); ctx.moveTo(r[0] + 4, r[1]); ctx.lineTo(lx - 6, r[1]); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = ink(0.75);
        const txt = labels[k].toUpperCase();
        if (lx + ctx.measureText(txt).width < W - 4) ctx.fillText(txt, lx, r[1] + 3.5);
      }
      $("#pyr-yaw").textContent = `YAW ${(((yaw * 180) / Math.PI) % 360 + 360) % 360 | 0}°`;
      $("#pyr-runs").textContent = `RUNS ${runs}`;
    }

    let frame = 0;
    function loop() {
      if (visible.get(host) !== false) {
        if (!drag) { yaw += vel; vel *= 0.94; if (!RM) yaw += 0.0025; }
        if (!RM && frame++ % 22 === 0 && arcs.length < 14) spawn();
        draw();
      }
      requestAnimationFrame(loop);
    }
    cv.addEventListener("pointerdown", (e) => { drag = true; lastX = e.clientX; cv.setPointerCapture(e.pointerId); });
    cv.addEventListener("pointermove", (e) => { if (!drag) return; const dx = e.clientX - lastX; lastX = e.clientX; yaw += dx * 0.008; vel = dx * 0.002; });
    const up = () => { drag = false; };
    cv.addEventListener("pointerup", up); cv.addEventListener("pointercancel", up);
    if (RM) for (let i = 0; i < 8; i++) spawn();
    document.fonts && document.fonts.ready.then(draw);
    loop();
  })();

  /* ======================================================= 01 agent */
  let ruleIdx = 0, agentBusy = false, agentToken = 0;

  function renderRules() {
    $("#rules").innerHTML = t("agent.rules").map((r, i) =>
      `<button type="button" class="rule" role="radio" aria-checked="${i === ruleIdx}" data-i="${i}">${esc(r)}</button>`).join("");
    $$("#rules .rule").forEach((b) => b.addEventListener("click", () => {
      ruleIdx = Number(b.dataset.i);
      $$("#rules .rule").forEach((x) => x.setAttribute("aria-checked", String(x === b)));
      resetAgent();
    }));
  }
  function hl(src) {
    return esc(src).replace(/(\/\/.*$)|('(?:[^'\\]|\\.)*')|\b(import|from|const|await|async|return|true|false|new)\b|\b(test|expect|describe|beforeEach)\b/gm,
      (m, c, s, k, f) => c ? `<span class="c">${c}</span>` : s ? `<span class="s">${s}</span>` : k ? `<span class="k">${k}</span>` : `<span class="f">${f}</span>`);
  }
  function setK(sc, sp, ok, ko, tt) {
    $("#k-sc").textContent = sc; $("#k-sp").textContent = sp; $("#k-ok").textContent = ok; $("#k-ko").textContent = ko; $("#k-t").textContent = `${tt.toFixed(1)}s`;
  }
  function resetAgent() {
    agentToken++; agentBusy = false;
    setK(0, 0, 0, 0, 0);
    $("#agent-log").innerHTML = `<b>$</b> quality-agent --rule ${ruleIdx + 1}\n${esc(t("agent.idle"))}`;
    $("#code-file").textContent = RULES[ruleIdx].file;
    $("#agent-code").innerHTML = `<span class="c">// ${esc(t("agent.idle"))}</span>`;
    $("#agent-bug").hidden = true;
    $("#agent-run").disabled = false;
    $("#agent-run").textContent = t("agent.run");
  }
  async function runAgent() {
    if (agentBusy) return;
    agentBusy = true;
    const tok = ++agentToken;
    const R = RULES[ruleIdx], logs = t("agent.log");
    const alive = () => tok === agentToken;
    const log = $("#agent-log"), code = $("#agent-code");
    $("#agent-run").disabled = true;
    $("#agent-bug").hidden = true;
    log.innerHTML = `<b>$</b> quality-agent --rule ${ruleIdx + 1} --target ${esc(R.api)}\n`;
    code.innerHTML = "";
    setK(0, 0, 0, 0, 0);
    const vars = { api: R.api, n: 4, file: R.file };
    const put = (s, cls) => { log.insertAdjacentHTML("beforeend", (cls ? `<span class="${cls}">` : "") + esc(fmt(s, vars)) + (cls ? "</span>" : "") + "\n"); log.scrollTop = log.scrollHeight; };

    put(logs[0]); await wait(700); if (!alive()) return;
    put(logs[1]); setK(4, 0, 0, 0, 0); await wait(600); if (!alive()) return;
    // write spec line by line
    const lines = hl(R.code).split("\n");
    for (let i = 0; i < lines.length; i++) {
      if (!alive()) return;
      code.innerHTML = lines.slice(0, i + 1).join("\n") + '<span class="cur"></span>';
      code.scrollTop = code.scrollHeight;
      await wait(55);
    }
    put(logs[2]); setK(4, 1, 0, 0, 0); await wait(400); if (!alive()) return;
    put(logs[3]);
    let el = 0;
    for (let i = 0; i < 4; i++) {
      await wait(520); if (!alive()) return;
      el += 2.6 + Math.random() * 3;
      const fail = i === 3;
      put(`  ${fail ? "✗" : "✓"} test ${i + 1}/4 (${(el).toFixed(1)}s)`, fail ? "ko" : "ok");
      setK(4, 1, fail ? 3 : i + 1, fail ? 1 : 0, el);
    }
    await wait(300); if (!alive()) return;
    put(logs[4], "ko");
    code.innerHTML = lines.join("\n");
    $("#bug-id").textContent = R.bug;
    $("#bug-title").textContent = t("agent.bugs")[ruleIdx];
    $("#agent-bug").hidden = false;
    $("#agent-run").disabled = false;
    $("#agent-run").textContent = t("agent.again");
    agentBusy = false;
  }
  $("#agent-run").addEventListener("click", runAgent);
  whenSeen($("#agent"), runAgent);

  /* ======================================================= 02 game */
  const SPECS = ["auth.spec.ts:18", "checkout.spec.ts:42", "pix-2fa.spec.ts:7", "os-sync.mobile.ts:31", "coupon.api.ts:12", "signup.spec.ts:55", "search.spec.ts:23", "profile.spec.ts:9", "push.mobile.ts:64", "login.mobile.ts:14", "orders.api.ts:88", "users.api.ts:27", "webhook.api.ts:5", "export.spec.ts:71", "upload.spec.ts:36", "dashboard.spec.ts:19"];
  const tiles = $("#tests");
  tiles.innerHTML = SPECS.map((s, i) => `<button type="button" class="tile" data-i="${i}" data-st="" tabindex="-1">${s}</button>`).join("");
  const T = $$(".tile", tiles);
  let g = { on: false, score: 0, time: 30, good: 0, clicks: 0, spawn: null, clock: null, ran: false };
  let best = Number(localStorage.getItem("flakyBest") || 0);

  function glog(html) {
    const el = $("#game-log");
    const lines = el.innerHTML ? el.innerHTML.split("\n") : [];
    lines.push(html);
    el.innerHTML = lines.slice(-4).join("\n");
  }
  function resetGame() {
    $("#g-best").textContent = best;
    $("#game-start").textContent = t(g.ran ? "game.again" : "game.start");
    if (!g.on) $("#game-log").innerHTML = esc(t("game.idle"));
  }
  function clearTile(el) { el.dataset.st = ""; el.tabIndex = -1; clearTimeout(el._t); }
  function spawnTile() {
    if (!g.on) return;
    const free = T.filter((x) => !x.dataset.st);
    if (free.length) {
      const el = free[(Math.random() * free.length) | 0];
      el.dataset.st = "RUN";
      el._t = setTimeout(() => {
        const r = Math.random();
        const st = r < 0.52 ? "FAIL" : r < 0.7 ? "FLAKY" : "PASS";
        el.dataset.st = st; el.tabIndex = 0;
        const life = (st === "FLAKY" ? 750 : 1300) - (30 - g.time) * 14;
        el._t = setTimeout(() => clearTile(el), Math.max(420, life));
      }, 260);
    }
    g.spawn = setTimeout(spawnTile, Math.max(300, 640 - (30 - g.time) * 11));
  }
  function bump(el, cls) { el.classList.remove("hit", "miss"); void el.offsetWidth; el.classList.add(cls); }
  T.forEach((el) => el.addEventListener("click", () => {
    if (!g.on) return;
    const st = el.dataset.st;
    if (!st || st === "RUN") return;
    g.clicks++;
    const W = { pt: ["triado", "quarentena", "alarme falso"], en: ["triaged", "quarantined", "false alarm"], es: ["triado", "cuarentena", "falsa alarma"] }[lang];
    if (st === "FAIL") { g.score += 1; g.good++; bump(el, "hit"); glog(`<span class="ko">✗ FAIL</span>  ${SPECS[el.dataset.i]} · ${W[0]} +1`); }
    else if (st === "FLAKY") { g.score += 2; g.good++; bump(el, "hit"); glog(`<span class="am">~ FLAKY</span> ${SPECS[el.dataset.i]} · ${W[1]} +2`); }
    else { g.score = Math.max(0, g.score - 1); bump(el, "miss"); glog(`<span class="ok">✓ PASS</span>  ${SPECS[el.dataset.i]} · ${W[2]} −1`); }
    $("#g-score").textContent = g.score;
    $("#g-acc").textContent = `${Math.round((g.good / g.clicks) * 100)}%`;
    clearTile(el);
  }));
  function endGame() {
    g.on = false; clearTimeout(g.spawn); clearInterval(g.clock);
    T.forEach(clearTile);
    let msg = fmt(t("game.end"), { n: g.score });
    if (g.score > best) { best = g.score; localStorage.setItem("flakyBest", best); msg += " " + t("game.rec"); }
    $("#g-best").textContent = best;
    glog(`> ${esc(msg)}`);
    $("#game-start").disabled = false;
    $("#game-start").textContent = t("game.again");
  }
  $("#game-start").addEventListener("click", () => {
    g = { ...g, on: true, score: 0, time: 30, good: 0, clicks: 0, ran: true };
    $("#g-score").textContent = 0; $("#g-time").textContent = "30s"; $("#g-acc").textContent = "–";
    $("#run-id").textContent = `#${(1000 + Math.random() * 8999) | 0}`;
    $("#game-log").innerHTML = "";
    glog("> pipeline started · 16 specs · 4 workers");
    $("#game-start").disabled = true;
    spawnTile();
    g.clock = setInterval(() => { g.time--; $("#g-time").textContent = `${g.time}s`; if (g.time <= 0) endGame(); }, 1000);
  });

  /* ======================================================= 03 offline */
  function renderOffline() {
    $("#offline-list").innerHTML = t("off.items").map(([n, d], i) => `
      <div class="off-row">
        <code>drwxr-xr-x  0${i + 1}</code>
        <h3>${esc(n)}</h3>
        <p>${esc(d)}</p>
      </div>`).join("");
  }

  /* ======================================================= 04 now / map */
  function renderNow() {
    $("#now-steps").innerHTML = t("now.s").map((s) => `<li>${esc(s)}</li>`).join("");
    const nodes = t("now.nodes");
    // [x%, y%, kind]
    const pos = [[18, 16, "in"], [14, 50, "in"], [50, 9, "out"], [84, 20, "out"], [86, 52, "out"], [74, 85, "out"], [44, 91, "out"], [16, 82, "in"]];
    const lines = pos.map(([x, y], i) => `
      <line x1="50%" y1="50%" x2="${x}%" y2="${y}%" stroke="rgba(15,15,13,.45)" stroke-width="1" ${pos[i][2] === "in" ? 'stroke-dasharray="4 4"' : ""}/>
      <line class="pulse" x1="${pos[i][2] === "in" ? x : 50}%" y1="${pos[i][2] === "in" ? y : 50}%" x2="${pos[i][2] === "in" ? 50 : x}%" y2="${pos[i][2] === "in" ? 50 : y}%" stroke="#FF4F1F" stroke-width="2" stroke-dasharray="10 400" style="animation-delay:${(i * 0.45).toFixed(2)}s"/>`).join("");
    $("#map").innerHTML = `
      <svg aria-hidden="true">
        <style>.pulse{animation:dash 3.2s linear infinite}@keyframes dash{from{stroke-dashoffset:410}to{stroke-dashoffset:0}}@media (prefers-reduced-motion: reduce){.pulse{animation:none;display:none}}</style>
        <circle cx="50%" cy="50%" r="120" fill="none" stroke="rgba(15,15,13,.25)" stroke-dasharray="3 5"/>
        <circle cx="50%" cy="50%" r="190" fill="none" stroke="rgba(15,15,13,.14)" stroke-dasharray="3 5"/>
        ${lines}
      </svg>
      <div class="hub">${esc(t("now.center"))}</div>
      ${nodes.map((n, i) => `<div class="node ${pos[i][2]}" style="left:${pos[i][0]}%;top:${pos[i][1]}%">${esc(n)}</div>`).join("")}`;
  }

  /* ======================================================= 05 auvo pipeline */
  let pipeTok = 0;
  function renderAuvo() {
    $("#auvo-k").innerHTML = t("auvo.k").map((s) => `<li>${esc(s)}</li>`).join("");
    pipeTok++;
    $("#pipe").innerHTML = t("auvo.stages").map((s, i) => `<div class="stage" data-s=""><b>0${i + 1} ${esc(s)}</b><span>·</span></div>`).join("");
    $("#metrics").innerHTML = t("auvo.metrics").map((m) => `<div class="metric"><span>${esc(m)}</span><b>–</b></div>`).join("");
    $("#pipe-log").innerHTML = '<span class="ac">$</span> auvo-ci replay --last-release';
  }
  async function runPipe() {
    renderAuvo();
    const tok = pipeTok;
    const alive = () => tok === pipeTok;
    const st = $$("#pipe .stage"), mt = $$("#metrics .metric"), log = $("#pipe-log");
    const put = (h) => { const L = log.innerHTML.split("\n"); L.push(h); log.innerHTML = L.slice(-5).join("\n"); };
    const names = t("auvo.stages");
    for (let i = 0; i < st.length; i++) {
      if (!alive()) return;
      st[i].dataset.s = "run"; st[i].querySelector("span").textContent = t("auvo.running");
      put(`<span class="ac">▸</span> ${esc(names[i])} …`);
      await wait(900);
      if (!alive()) return;
      st[i].dataset.s = "ok"; st[i].querySelector("span").textContent = "✓ ok";
      put(`<span class="ok">✓</span> ${esc(names[i])}`);
    }
    for (let i = 0; i < mt.length; i++) {
      await wait(350); if (!alive()) return;
      mt[i].classList.add("on"); mt[i].querySelector("b").textContent = t("auvo.measured");
    }
    put(`<span class="ok">● ${esc(t("auvo.done"))}</span>`);
  }
  $("#auvo-replay").addEventListener("click", runPipe);
  whenSeen($("#auvo"), runPipe);

  /* ======================================================= 06 records + waves */
  function renderRecords() {
    const grid = $("#rec-grid");
    $$(".rec:not(.big)", grid).forEach((n) => n.remove());
    grid.insertAdjacentHTML("beforeend", t("rec.items").map(([b, p]) => `<article class="rec"><b>${esc(b)}</b><p>${esc(p)}</p></article>`).join(""));
  }
  (function waves() {
    const cv = $("#waves"), ctx = cv.getContext("2d"), host = $("#records");
    visIO.observe(host);
    let W = 0, H = 0, ph = 0;
    function size() { const d = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * d; cv.height = H * d; ctx.setTransform(d, 0, 0, d, 0, 0); }
    new ResizeObserver(size).observe(cv); size();
    function draw() {
      ctx.clearRect(0, 0, W, H);
      const N = 26;
      for (let i = 0; i < N; i++) {
        const y0 = (H / (N + 1)) * (i + 1);
        const hot = i === 9 || i === 17;
        ctx.strokeStyle = hot ? "rgba(255,79,31,.55)" : "rgba(241,239,232,.09)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (let x = 0; x <= W; x += 12) {
          const y = y0 + Math.sin(x * 0.004 + ph + i * 0.35) * 14 + Math.sin(x * 0.0013 - ph * 0.6 + i) * 22;
          x ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
        }
        ctx.stroke();
      }
    }
    function loop() { if (visible.get(host)) { if (!RM) ph += 0.006; draw(); } requestAnimationFrame(loop); }
    draw(); loop();
  })();

  /* ======================================================= 07 path */
  function renderPath() {
    const roles = t("path");
    $("#timeline").innerHTML = PATH.map((p, i) => `
      <div class="tl${p.key ? " key" : ""}${p.now ? " now" : ""}">
        <article class="card">
          ${p.now ? `<span class="badge">● ${esc(t("path.now").toUpperCase())}</span>` : ""}
          <h3>${esc(p.co)}</h3>
          <p class="role">${esc(roles[i][0])}</p>
          <p>${esc(roles[i][1])}</p>
          <p class="where">São Paulo</p>
        </article>
        <div class="mark"><i></i><span>${esc(p.y)}${p.now ? esc(t("path.now")) : ""}</span></div>
      </div>`).join("");
  }

  /* ======================================================= 08 stack */
  function renderStack() {
    const gname = t("stack.g");
    $("#stack-grid").innerHTML = Object.entries(STACK).map(([k, items], i) => `
      <div class="sg"><h3>0${i + 1} · ${esc(gname[k])}</h3><ul>${items.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>`).join("");
  }

  /* ======================================================= 09 method (isometric icons) */
  function iso(cx, cy, s, h, dash) {
    const d = dash ? ' stroke-dasharray="3 3"' : "";
    const top = `${cx},${cy - s / 2} ${cx + s},${cy} ${cx},${cy + s / 2} ${cx - s},${cy}`;
    const left = `${cx - s},${cy} ${cx},${cy + s / 2} ${cx},${cy + s / 2 + h} ${cx - s},${cy + h}`;
    const right = `${cx + s},${cy} ${cx},${cy + s / 2} ${cx},${cy + s / 2 + h} ${cx + s},${cy + h}`;
    return `<polygon points="${left}" fill="#E8E5DC" stroke="#0F0F0D"${d}/><polygon points="${right}" fill="#F1EFE8" stroke="#0F0F0D"${d}/><polygon points="${top}" fill="#F1EFE8" stroke="#0F0F0D"${d}/>`;
  }
  const ICONS = [
    `<line x1="46" y1="4" x2="46" y2="34" stroke="#0F0F0D" stroke-dasharray="2 3"/><circle cx="46" cy="30" r="3" fill="#FF4F1F"/>${iso(46, 48, 30, 12)}`,
    `${iso(46, 22, 26, 10, true)}${iso(46, 44, 30, 12)}<line x1="46" y1="8" x2="46" y2="0" stroke="#FF4F1F"/>`,
    `${iso(46, 54, 32, 10)}${iso(46, 38, 26, 10)}${iso(46, 22, 20, 10)}<circle cx="46" cy="22" r="2.5" fill="#FF4F1F"/>`,
    `${iso(46, 52, 32, 12)}<line x1="30" y1="44" x2="30" y2="20" stroke="#0F0F0D"/><line x1="42" y1="48" x2="42" y2="12" stroke="#FF4F1F" stroke-width="2"/><line x1="54" y1="44" x2="54" y2="26" stroke="#0F0F0D"/><line x1="66" y1="40" x2="66" y2="16" stroke="#0F0F0D"/>`
  ];
  function renderMethod() {
    $("#method-row").innerHTML = t("method").map(([h, p], i) => `
      <article class="mstep">
        <svg viewBox="0 0 92 82" aria-hidden="true">${ICONS[i]}</svg>
        <p class="n">0${i + 1}</p>
        <h3>${esc(h)}</h3>
        <p>${esc(p)}</p>
      </article>`).join("");
  }

  /* ======================================================= 10 certs */
  let filter = "all";
  function fmtD(d) {
    if (!d) return "—";
    const [y, m] = d.split("-").map(Number);
    return new Intl.DateTimeFormat(LOC[lang], { month: "short", year: "numeric" }).format(new Date(y, m - 1, 1)).replace(".", "");
  }
  function renderCerts() {
    const f = t("certs.f");
    const count = (c) => (c === "all" ? CERTS.length : CERTS.filter((x) => x.c === c).length);
    $("#filters").innerHTML = Object.keys(f).map((k) => `<button type="button" data-f="${k}" aria-pressed="${k === filter}">${esc(f[k])}<b>${count(k)}</b></button>`).join("");
    $$("#filters button").forEach((b) => b.addEventListener("click", () => { filter = b.dataset.f; renderCerts(); }));
    const list = CERTS.filter((c) => filter === "all" || c.c === filter);
    $("#cert-n").textContent = list.length;
    $("#ledger").innerHTML = list.map((c) => `
      <li class="${c.c}"><span class="d">${esc(fmtD(c.d))}</span><span class="c ${c.c}">${esc(f[c.c])}</span><span class="n">${esc(c.n)}</span><span class="by">${esc(c.by)}</span></li>`).join("");
  }

  /* ======================================================= 11 contact target */
  (function target() {
    let s = "";
    for (let i = 0; i < 13; i++) {
      const k = i / 12, r = 190 * (1 - k) + 6, cx = 200 + 40 * k, cy = 200 + 20 * k;
      s += `<polygon points="${cx},${cy - r} ${cx + r},${cy} ${cx},${cy + r} ${cx - r},${cy}" fill="none" stroke="rgba(15,15,13,${0.12 + k * 0.5})"/>`;
    }
    s += `<line x1="200" y1="10" x2="240" y2="220" stroke="rgba(15,15,13,.35)" stroke-dasharray="2 4"/><line x1="10" y1="200" x2="240" y2="220" stroke="rgba(15,15,13,.35)" stroke-dasharray="2 4"/><line x1="390" y1="200" x2="240" y2="220" stroke="rgba(15,15,13,.35)" stroke-dasharray="2 4"/><line x1="200" y1="390" x2="240" y2="220" stroke="rgba(15,15,13,.35)" stroke-dasharray="2 4"/>`;
    s += `<circle cx="240" cy="220" r="5" fill="#FF4F1F"/><circle cx="240" cy="220" r="11" fill="none" stroke="#FF4F1F" stroke-dasharray="2 3"/>`;
    $("#target").innerHTML = s;
  })();

  /* ======================================================= terminal */
  const term = $("#term"), out = $("#term-out"), input = $("#term-input");
  const tp = (h) => { out.insertAdjacentHTML("beforeend", h + "\n"); out.scrollTop = out.scrollHeight; };
  function openTerm() {
    term.hidden = false;
    if (!out.innerHTML) tp(`<span class="dim">${esc(t("term.hello"))}</span>`);
    input.focus();
  }
  function closeTerm() { term.hidden = true; $("#term-open").focus(); }
  $("#term-open").addEventListener("click", openTerm);
  $("#term-close").addEventListener("click", closeTerm);
  term.addEventListener("click", (e) => { if (e.target === term) closeTerm(); });
  term.addEventListener("keydown", (e) => { if (e.key === "Escape") closeTerm(); });
  $("#term-form").addEventListener("submit", async (e) => {
    e.preventDefault();
    const raw = input.value.trim(); input.value = "";
    if (!raw) return;
    tp(`<span class="p">&gt;</span> ${esc(raw)}`);
    const [cmd, arg] = raw.toLowerCase().split(/\s+/);
    if (cmd === "help") tp(esc(t("term.help")));
    else if (cmd === "whoami") tp(esc(t("term.whoami")));
    else if (cmd === "skills") Object.entries(STACK).forEach(([k, v]) => tp(`<span class="ok">${esc(t("stack.g")[k])}</span>  ${esc(v.join(", "))}`));
    else if (cmd === "certs") CERTS.filter((c) => c.c === "ai").forEach((c) => tp(`<span class="dim">${esc(fmtD(c.d))}</span>  ${esc(c.n)} · ${esc(c.by)}`));
    else if (["contato", "contact", "contacto"].includes(cmd)) { tp("email     luizrantunes@outlook.com"); tp("linkedin  linkedin.com/in/luizrantunes"); tp("whatsapp  +55 11 98150-5033"); tp("site      antunesti.com"); }
    else if (["ir", "go"].includes(cmd) && arg && !isNaN(arg)) { tp(esc(fmt(t("term.go"), { n: arg }))); closeTerm(); goTo(Number(arg)); }
    else if (cmd === "test") {
      tp('<span class="dim">Running 3 tests using 3 workers</span>');
      for (const s of ["curiosity.spec.ts", "learning.spec.ts", "quality.spec.ts"]) { await wait(260); tp(`  <span class="ok">✓</span> ${s}`); }
      tp('<span class="ok">  3 passed</span>');
    }
    else if (cmd === "clear") out.innerHTML = "";
    else if (cmd === "exit") closeTerm();
    else tp(esc(fmt(t("term.unknown"), { c: cmd })));
  });

  /* ======================================================= boot */
  applyLang(lang);
})();
