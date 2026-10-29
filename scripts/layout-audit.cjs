/*
 * Auditoria de layout da home (29/10/26).
 * Uso: node scripts/layout-audit.cjs [baseURL] [saida]
 *   baseURL padrão: http://localhost:3123
 *   saida padrão:   ./layout-audit-out
 * Variáveis: VIEWPORTS="1440x900,390x844"  LOCALES="pt,en"  MODES="full,simple"  SHOTS=0
 *
 * Para cada janela x idioma x modo x tela mede:
 *  - overlap     : texto visível cruzando outro texto visível
 *  - decor       : texto cruzando elemento decorativo (forma, bloco, chip) que não é seu ancestral
 *  - covered     : texto coberto por outro elemento (elementFromPoint)
 *  - clipped     : texto que passa do próprio contêiner (card, chat, botão) ou da janela
 *  - offscreen   : conteúdo da tela fora da janela (vertical ou horizontal)
 *  - hscroll     : página com rolagem horizontal
 *  - tight       : irmãos de texto/controle a menos de 8 px um do outro
 *  - touch       : alvo de toque menor que 44 px (só abaixo de 1024 px)
 */
const { chromium } = require("playwright");
const fs = require("fs");
const path = require("path");

const BASE = process.argv[2] || "http://localhost:3123";
const OUT = path.resolve(process.argv[3] || "layout-audit-out");
const VIEWPORTS = (process.env.VIEWPORTS ||
  "1920x1080,1440x900,1366x768,1280x720,1024x768,768x1024,430x932,390x844,360x740")
  .split(",")
  .map((s) => s.split("x").map(Number));
const LOCALES = (process.env.LOCALES || "pt,en").split(",");
const MODES = (process.env.MODES || "full,simple").split(",");
const SHOTS = process.env.SHOTS !== "0";
const SCENES = [
  ["hero", "#topo"],
  ["work", "#trabalho"],
  ["path", "#trajetoria"],
  ["talk", "#palestras"],
  ["fb", "#feedbacks"],
  ["end", "#contato"],
];

// Roda dentro da página: devolve a lista de problemas da tela visível.
function measure(args) {
  const { sel, simple, vw, vh, flip, pval } = args;
  const sec = document.querySelector(sel);
  if (!sec) return [{ kind: "missing", msg: "seção não encontrada " + sel }];
  const scope = sec.querySelector(".hv-screen") || sec;
  const issues = [];
  const R = (r) => ({ x: Math.round(r.left), y: Math.round(r.top), w: Math.round(r.width), h: Math.round(r.height) });
  const name = (el) => {
    let s = el.tagName.toLowerCase();
    if (el.className && typeof el.className === "string") s += "." + el.className.trim().split(/\s+/).slice(0, 2).join(".");
    const t = (el.textContent || "").trim().replace(/\s+/g, " ").slice(0, 28);
    return t ? `${s}("${t}")` : s;
  };
  const visible = (el) => {
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      const cs = getComputedStyle(n);
      if (cs.display === "none" || cs.visibility === "hidden" || parseFloat(cs.opacity) < 0.05) return false;
    }
    return true;
  };
  const ignoreStack = (el) => !simple && el.closest(".hv-card:not(.is-front)"); // cartas de trás ficam sob a da frente

  // Retângulos de texto reais, uma entrada por linha, encolhidos à entrelinha (o retângulo do
  // navegador inclui ascendente e descendente e passa da entrelinha em títulos apertados).
  const old = document.getElementById("hv-audit-style");
  if (old) old.remove();
  const style = document.createElement("style");
  style.id = "hv-audit-style";
  style.textContent = ".hv-shape,.hv-block,.hv-chip,.hv-c,.hv-clock,.hv-rec{pointer-events:auto !important} .hv-scene{--p:" + (pval === undefined ? 1 : pval) + " !important}";
  document.head.appendChild(style);
  const texts = [];
  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (!node.nodeValue.trim()) continue;
    const el = node.parentElement;
    if (!el || !visible(el) || ignoreStack(el)) continue;
    if (el.closest("[hidden], .hv-sr, .sr-only")) continue;
    if (!simple && !flip && el.closest(".hv-card-back")) continue; // verso só aparece no hover
    if (!simple && flip && el.closest(".hv-card-front")) continue;
    const cs = getComputedStyle(el);
    const fs = parseFloat(cs.fontSize) || 16;
    const lh = parseFloat(cs.lineHeight) || fs * 1.2;
    const range = document.createRange();
    range.selectNodeContents(node);
    const rects = [...range.getClientRects()].filter((r) => r.width > 1 && r.height > 1);
    for (const r of rects) {
      const h = Math.min(r.height, lh);
      const top = r.top + (r.height - h) / 2;
      const rect = { left: r.left, right: r.right, top, bottom: top + h, width: r.width, height: h };
      const body = el.closest(".hv-chat-body");
      if (body) {
        const b = body.getBoundingClientRect();
        if (rect.bottom < b.top || rect.top > b.bottom) continue;
      }
      texts.push({ el, rect, name: name(el) });
    }
  }

  const inter = (a, b) => {
    const w = Math.min(a.right, b.right) - Math.max(a.left, b.left);
    const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
    return w > 2 && h > 2 ? { w, h } : null;
  };
  const related = (a, b) => a === b || a.contains(b) || b.contains(a);

  // 1) texto x texto
  for (let i = 0; i < texts.length; i++) {
    for (let j = i + 1; j < texts.length; j++) {
      const a = texts[i], b = texts[j];
      if (related(a.el, b.el)) continue;
      if (vw < 1024 && (!!a.el.closest(".hv-frame-col") !== !!b.el.closest(".hv-frame-col"))) continue;
      const k = inter(a.rect, b.rect);
      if (k) issues.push({ kind: "overlap", a: a.name, b: b.name, at: R(a.rect), size: `${Math.round(k.w)}x${Math.round(k.h)}` });
    }
  }

  // Um elemento só cobre o texto se pinta algo no ponto: fundo, imagem, borda ou o próprio texto.
  const paints = (el, x, y) => {
    const cs = getComputedStyle(el);
    const bg = cs.backgroundColor.match(/[\d.]+/g) || [];
    const alpha = bg.length > 3 ? parseFloat(bg[3]) : bg.length ? 1 : 0;
    if (alpha > 0.05 || cs.backgroundImage !== "none") return true;
    if (/^(IMG|VIDEO|SVG|CANVAS)$/i.test(el.tagName)) return true;
    if (parseFloat(cs.borderTopWidth) > 0 && cs.borderTopStyle !== "none") return true;
    return texts.some((t) => (t.el === el || el.contains(t.el)) && x >= t.rect.left && x <= t.rect.right && y >= t.rect.top && y <= t.rect.bottom);
  };

  // 2b) decorativo contra decorativo (etiqueta batendo no símbolo)
  const dd = [...scope.querySelectorAll(".hv-shape, .hv-chip:not(.hv-chip-logo)")].filter(visible);
  for (let i = 0; i < dd.length && (pval === undefined || pval === 1); i++) {
    for (let j = i + 1; j < dd.length; j++) {
      const k = inter(dd[i].getBoundingClientRect(), dd[j].getBoundingClientRect());
      if (k) issues.push({ kind: "decor", a: name(dd[i]), b: name(dd[j]), size: `${Math.round(k.w)}x${Math.round(k.h)}` });
    }
  }

  // 3) texto coberto
  for (const t of texts) {
    const r = t.rect;
    const pts = [
      [r.left + r.width / 2, r.top + r.height / 2],
      [r.left + 3, r.top + 3],
      [r.right - 3, r.top + 3],
      [r.left + 3, r.bottom - 3],
      [r.right - 3, r.bottom - 3],
    ].filter(([x, y]) => x >= 0 && y >= 0 && x < vw && y < vh);
    if (!pts.length) continue;
    let covered = 0;
    let by = null;
    for (const [x, y] of pts) {
      const top = document.elementFromPoint(x, y);
      if (top && !related(top, t.el) && paints(top, x, y) && !top.closest(".privacy-banner") && !(top.closest(".hv-card-back") && t.el.closest(".hv-card-front")) && !(vw < 1024 && (top.closest(".hv-frame-col") || t.el.closest(".hv-frame-col")))) {
        covered++;
        by = by || top;
      }
    }
    if (covered >= 2) issues.push({ kind: "covered", a: t.name, b: name(by), at: R(r) });
  }

  // 4) texto passando do contêiner
  for (const t of texts) {
    const box = t.el.closest(".hv-card-face, .hv-chat-body, .hv-btn, .hv-chip, .hv-folder-btn");
    if (box) {
      const b = box.getBoundingClientRect();
      const slack = 1;
      if (t.rect.right > b.right + slack || t.rect.left < b.left - slack || t.rect.bottom > b.bottom + slack || t.rect.top < b.top - slack) {
        if (box.classList.contains("hv-chat-body")) continue;
        issues.push({ kind: "clipped", a: t.name, b: name(box), at: R(t.rect), box: R(b) });
      }
    }
    if (t.el.scrollWidth > t.el.clientWidth + 2 && getComputedStyle(t.el).overflow !== "visible") {
      issues.push({ kind: "clipped", a: t.name, b: "scrollWidth>clientWidth", at: R(t.rect) });
    }
  }

  const decor = [...scope.querySelectorAll(".hv-shape, .hv-block, .hv-chip:not(.hv-chip-logo), .hv-c")].filter(visible);

  // 5) conteúdo fora da janela
  if (!simple && vw >= 1024) {
    for (const t of texts) {
      if (t.el.closest(".hv-frame-col")) continue;
      const r = t.rect;
      if (r.right > vw + 1 || r.left < -1 || r.bottom > vh + 1 || r.top < -1) {
        issues.push({ kind: "offscreen", a: t.name, at: R(r), win: `${vw}x${vh}` });
      }
    }
  }
  for (const d of decor) {
    if (d.classList.contains("hv-c")) continue;
    const r = d.getBoundingClientRect();
    if (!simple && vw >= 1024 && (pval === undefined || pval === 1) && (r.left < -1 || r.right > vw + 1)) issues.push({ kind: "offscreen", a: name(d), at: R(r), win: `${vw}x${vh}` });
  }

  // 6) rolagem horizontal
  const de = document.documentElement;
  if (de.scrollWidth > vw + 1) issues.push({ kind: "hscroll", a: "documentElement", at: { w: de.scrollWidth, vw } });

  // 7) irmãos muito juntos (texto/controles dentro da copy)
  const copy = scope.querySelector(".hv-copy");
  if (copy) {
    const kids = [...copy.children].filter(visible);
    for (let i = 0; i < kids.length - 1; i++) {
      const a = kids[i].getBoundingClientRect();
      const b = kids[i + 1].getBoundingClientRect();
      const gap = b.top - a.bottom;
      if (gap < 8 && gap > -2 && a.height > 0 && b.height > 0) {
        issues.push({ kind: "tight", a: name(kids[i]), b: name(kids[i + 1]), gap: Math.round(gap) });
      }
    }
  }

  // 8) alvos de toque
  if (vw < 1024) {
    const targets = [...scope.querySelectorAll("a, button")].filter(visible);
    for (const el of targets) {
      const r = el.getBoundingClientRect();
      if (r.width && (r.height < 44 || r.width < 44) && !el.closest(".hv-frame-col")) {
        issues.push({ kind: "touch", a: name(el), at: R(r) });
      }
    }
  }
  return issues;
}

// Cabeçalho e menu (presentes em toda tela).
function measureChrome(args) {
  const { vw } = args;
  const issues = [];
  const header = document.querySelector(".hv-header");
  if (header) {
    const kids = [...header.querySelectorAll("a, button")].filter((e) => e.getBoundingClientRect().width);
    for (const k of kids) {
      const r = k.getBoundingClientRect();
      if (r.right > vw + 1 || r.left < -1) {
        issues.push({ kind: "offscreen", a: (k.textContent || k.tagName).trim().slice(0, 24), at: { x: Math.round(r.left), w: Math.round(r.width) }, win: vw });
      }
    }
    for (let i = 0; i < kids.length; i++) {
      for (let j = i + 1; j < kids.length; j++) {
        const a = kids[i].getBoundingClientRect(), b = kids[j].getBoundingClientRect();
        const w = Math.min(a.right, b.right) - Math.max(a.left, b.left);
        const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top);
        if (w > 2 && h > 2 && !kids[i].contains(kids[j]) && !kids[j].contains(kids[i])) {
          issues.push({ kind: "overlap", a: (kids[i].textContent || "").trim().slice(0, 20), b: (kids[j].textContent || "").trim().slice(0, 20), at: "cabeçalho" });
        }
      }
    }
  }
  return issues;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const browser = await chromium.launch();
  const report = [];
  for (const [w, h] of VIEWPORTS) {
    for (const loc of LOCALES) {
      for (const mode of MODES) {
        const ctx = await browser.newContext({ viewport: { width: w, height: h }, reducedMotion: mode === "simple" ? "reduce" : "no-preference" });
        await ctx.addInitScript((m) => {
          try {
            localStorage.setItem("hv-simple", m === "simple" ? "1" : "0");
            sessionStorage.setItem("hv-banner", "closed");
          } catch (e) {}
        }, mode);
        const page = await ctx.newPage();
        const url = BASE + (loc === "en" ? "/en" : "/");
        await page.goto(url, { waitUntil: "load", timeout: 30000 }).catch(() => {});
        await page.evaluate(() => document.fonts && document.fonts.ready).catch(() => {});
        await page.waitForTimeout(1500);
        const tag = `${w}x${h}_${loc}_${mode}`;
        let hs = 0;
        for (const [key, sel] of SCENES) {
          await page.evaluate((s) => {
            const el = document.querySelector(s);
            if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
          }, sel);
          await page.waitForTimeout(key === "fb" ? 4500 : 900);
          const simple = mode === "simple";
          let issues = await page.evaluate(measure, { sel, simple, vw: w, vh: h });
          if (key === "hero") issues = issues.concat(await page.evaluate(measureChrome, { vw: w }));
          const PS = (process.env.PSTATES || "").split(",").filter(Boolean).map(Number);
          if (!simple) {
            for (const pv of PS) {
              const pi = await page.evaluate(measure, { sel, simple, vw: w, vh: h, pval: pv });
              report.push({ viewport: `${w}x${h}`, locale: loc, mode, scene: `${key}@p${pv}`, count: pi.length, issues: pi });
            }
          }
          if (SHOTS) await page.screenshot({ path: path.join(OUT, `${tag}_${key}.png`) });
          if (key === "talk" && !simple) {
            const card = page.locator(".hv-card.is-front").first();
            if (await card.count()) {
              await card.hover({ timeout: 3000 }).catch(() => {});
              await page.waitForTimeout(1000);
              const fi = await page.evaluate(measure, { sel, simple, vw: w, vh: h, flip: true });
              if (SHOTS) await page.screenshot({ path: path.join(OUT, `${tag}_talk-flip.png`) });
              report.push({ viewport: `${w}x${h}`, locale: loc, mode, scene: "talk-flip", count: fi.length, issues: fi });
              await page.mouse.move(2, 2);
            }
          }
          if (key === "work") {
            const btns = page.locator(".hv-folder-btn");
            if ((await btns.count()) > 1) {
              await btns.nth(1).click({ timeout: 3000 }).catch(() => {});
              await page.waitForTimeout(700);
              const wi = await page.evaluate(measure, { sel, simple, vw: w, vh: h });
              if (SHOTS) await page.screenshot({ path: path.join(OUT, `${tag}_work-open.png`) });
              report.push({ viewport: `${w}x${h}`, locale: loc, mode, scene: "work-open", count: wi.length, issues: wi });
            }
          }
          report.push({ viewport: `${w}x${h}`, locale: loc, mode, scene: key, count: issues.length, issues });
          hs++;
        }
        await ctx.close();
        const n = report.filter((r) => r.viewport === `${w}x${h}` && r.locale === loc && r.mode === mode).reduce((s, r) => s + r.count, 0);
        console.log(`${tag}: ${n} problema(s)`);
      }
    }
  }
  await browser.close();
  fs.writeFileSync(path.join(OUT, "report.json"), JSON.stringify(report, null, 2));

  // Resumo legível.
  const kinds = {};
  let md = "# Relatório de layout\n\n";
  for (const r of report) for (const i of r.issues) kinds[i.kind] = (kinds[i.kind] || 0) + 1;
  md += "Total por tipo: " + Object.entries(kinds).map(([k, v]) => `${k}=${v}`).join(", ") + "\n\n";
  for (const r of report) {
    if (!r.count) continue;
    md += `## ${r.viewport} ${r.locale} ${r.mode} / ${r.scene} (${r.count})\n`;
    for (const i of r.issues.slice(0, 25)) md += "- " + JSON.stringify(i) + "\n";
    md += "\n";
  }
  fs.writeFileSync(path.join(OUT, "report.md"), md);
  console.log("\nTotal por tipo:", kinds);
  console.log("Relatório em", OUT);
})();
