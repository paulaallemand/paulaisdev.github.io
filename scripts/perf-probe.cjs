/*
 * Sonda de desempenho da home.
 * Uso: node scripts/perf-probe.cjs [baseURL]
 * Para cada tela mede, durante 3 s: quadros por segundo (rAF), pior quadro, tarefas longas (>50 ms)
 * e quantas vezes o React re-renderizou (via MutationObserver no DOM). Também lista o peso transferido.
 */
const { chromium } = require("playwright");

const BASE = process.argv[2] || "http://localhost:3123";
const SCENES = [["hero", "#topo"], ["work", "#trabalho"], ["path", "#trajetoria"], ["talk", "#palestras"], ["fb", "#feedbacks"], ["end", "#contato"]];

(async () => {
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  await ctx.addInitScript(() => {
    try {
      localStorage.setItem("hv-simple", "0");
      sessionStorage.setItem("hv-banner", "closed");
    } catch (e) {}
  });
  const page = await ctx.newPage();
  let bytes = 0;
  const big = [];
  page.on("response", async (r) => {
    try {
      const len = Number(r.headers()["content-length"] || 0);
      bytes += len;
      if (len > 300000) big.push([Math.round(len / 1024) + " KB", r.url().split("/").slice(-2).join("/")]);
    } catch (e) {}
  });
  const t0 = Date.now();
  await page.goto(BASE, { waitUntil: "load", timeout: 60000 });
  const loadMs = Date.now() - t0;
  await page.waitForTimeout(1500);
  console.log(`load: ${loadMs} ms, ~${Math.round(bytes / 1024)} KB declarados`);
  console.log("arquivos grandes:", JSON.stringify(big));

  for (const [key, sel] of SCENES) {
    await page.evaluate((s) => {
      const el = document.querySelector(s);
      if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
    }, sel);
    await page.waitForTimeout(600);
    const r = await page.evaluate(
      () =>
        new Promise((resolve) => {
          const frames = [];
          let long = 0;
          let mut = 0;
          try {
            new PerformanceObserver((l) => {
              long += l.getEntries().length;
            }).observe({ entryTypes: ["longtask"] });
          } catch (e) {}
          const mo = new MutationObserver((m) => (mut += m.length));
          mo.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true });
          let last = performance.now();
          const start = last;
          const tick = (now) => {
            frames.push(now - last);
            last = now;
            if (now - start < 3000) requestAnimationFrame(tick);
            else {
              mo.disconnect();
              frames.shift();
              const sum = frames.reduce((a, b) => a + b, 0);
              resolve({ fps: Math.round((frames.length / sum) * 1000), worst: Math.round(Math.max(...frames)), long, mut });
            }
          };
          requestAnimationFrame(tick);
        }),
    );
    console.log(`${key.padEnd(5)} ${r.fps} fps | pior quadro ${r.worst} ms | tarefas longas ${r.long} | mutações DOM ${r.mut}`);
  }
  await browser.close();
})();
