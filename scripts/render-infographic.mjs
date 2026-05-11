import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { basename, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { generatedOrganisms20260502 as organisms } from "../src/data/generated-2026-05-02.js";

const today = new Date().toISOString().slice(0, 10);
const outputDir = resolve(process.env.INFOGRAPHIC_OUTPUT_DIR || `outputs/infographics/${today}`);
const baseName = process.env.INFOGRAPHIC_BASENAME || "生物インフォグラフィック_10種";
const htmlPath = resolve(outputDir, `${baseName}.html`);
const pngPath = resolve(outputDir, `${baseName}.png`);

const redListTone = {
  LC: "#dfe9d9",
  NT: "#e9ead0",
  VU: "#efe0b6",
  EN: "#ead0ad",
  CR: "#ddb2a0",
  EW: "#d7c7d6",
  EX: "#d6d3cc",
  DD: "#e2e4df",
  NE: "#e2e4df",
};

function escapeHtml(value = "") {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function chips(items = []) {
  return items
    .slice(0, 3)
    .map((item) => `<span class="chip">${escapeHtml(item)}</span>`)
    .join("");
}

function card(organism) {
  const tone = redListTone[organism.redList?.code] || redListTone.NE;

  return `
    <article class="card">
      <div class="card-head">
        <div class="visual">${escapeHtml(organism.icon || "✦")}</div>
        <div class="identity">
          <div class="group">${escapeHtml(organism.group)}</div>
          <h2>${escapeHtml(organism.japaneseName)}</h2>
          <p class="english">${escapeHtml(organism.englishName)}</p>
          <p class="scientific">${escapeHtml(organism.scientificName)}</p>
        </div>
      </div>

      <div class="conservation">
        <div class="red" style="background:${tone}">
          <span>レッドリスト</span>
          <strong>${escapeHtml(organism.redList?.code)} / ${escapeHtml(organism.redList?.label)}</strong>
        </div>
        <div class="threat">
          <span>減少要因</span>
          <div>${chips(organism.threats)}</div>
        </div>
      </div>

      <div class="grid">
        <section>
          <b>🍽 栄養・食性</b>
          <p>${escapeHtml(organism.nutrition?.type)}</p>
          <small>${escapeHtml((organism.nutrition?.foods || []).join(" / "))}</small>
        </section>
        <section>
          <b>🌿 生息・生育環境</b>
          <p>${escapeHtml(organism.habitat?.type)}</p>
          <small>${escapeHtml(organism.habitat?.description)}</small>
        </section>
        <section>
          <b>🗺 分布</b>
          <p>${escapeHtml((organism.distribution || []).join(" / "))}</p>
        </section>
        <section>
          <b>📏 大きさ</b>
          <p>${escapeHtml(organism.size?.length)}</p>
          <small>${escapeHtml(organism.size?.comparison)}</small>
        </section>
      </div>

      <footer>${escapeHtml(organism.actionMessage)}</footer>
    </article>
  `;
}

const html = `<!doctype html>
<html lang="ja">
<head>
  <meta charset="utf-8" />
  <title>生物インフォグラフィック10種</title>
  <style>
    * { box-sizing: border-box; }
    body {
      margin: 0;
      background: #f1eee4;
      color: #29251f;
      font-family: "Yu Gothic UI", "Yu Gothic", "Meiryo", "Noto Sans JP", system-ui, sans-serif;
    }
    .page {
      width: 1600px;
      min-height: 2400px;
      padding: 58px 64px 64px;
      background:
        linear-gradient(135deg, rgba(220,232,212,.7), transparent 36%),
        linear-gradient(315deg, rgba(215,229,232,.55), transparent 34%),
        #f1eee4;
    }
    header {
      display: grid;
      grid-template-columns: 1fr auto;
      gap: 28px;
      align-items: end;
      margin-bottom: 34px;
      border-bottom: 3px solid #c8bdab;
      padding-bottom: 26px;
    }
    .eyebrow {
      color: #285342;
      font-weight: 900;
      letter-spacing: .04em;
      font-size: 26px;
      margin: 0 0 8px;
    }
    h1 {
      margin: 0;
      font-size: 58px;
      line-height: 1.08;
      font-weight: 950;
    }
    .lead {
      margin: 14px 0 0;
      width: 1060px;
      font-size: 26px;
      line-height: 1.62;
      color: #5f594f;
      font-weight: 650;
    }
    .date {
      border-radius: 18px;
      background: rgba(255,255,255,.78);
      border: 2px solid #d5cec0;
      padding: 18px 24px;
      font-weight: 900;
      font-size: 24px;
      color: #4a443c;
    }
    .cards {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 24px;
    }
    .card {
      min-height: 405px;
      border: 2px solid #d6cebf;
      border-radius: 22px;
      background: rgba(255, 254, 248, .96);
      padding: 24px;
      box-shadow: 0 18px 34px rgba(58, 48, 34, .12);
      display: flex;
      flex-direction: column;
      gap: 16px;
      overflow: hidden;
    }
    .card-head {
      display: grid;
      grid-template-columns: 118px 1fr;
      gap: 20px;
      align-items: center;
    }
    .visual {
      height: 118px;
      border-radius: 18px;
      display: grid;
      place-items: center;
      background: linear-gradient(135deg, #ece8da, #dce8d4 55%, #d9ddda);
      font-size: 66px;
    }
    .group {
      display: inline-block;
      padding: 6px 14px;
      border-radius: 999px;
      background: #dce8d4;
      color: #1f3d32;
      font-size: 20px;
      font-weight: 950;
      margin-bottom: 6px;
    }
    h2 {
      margin: 0;
      font-size: 34px;
      line-height: 1.12;
      font-weight: 950;
    }
    .english {
      margin: 3px 0;
      color: #2d604f;
      font-size: 20px;
      font-weight: 850;
    }
    .scientific {
      margin: 0;
      color: #736a5e;
      font-size: 18px;
      font-style: italic;
      font-weight: 650;
    }
    .conservation {
      display: grid;
      grid-template-columns: 1fr 1.2fr;
      gap: 12px;
    }
    .red, .threat {
      border-radius: 16px;
      border: 2px solid rgba(91, 73, 49, .14);
      padding: 14px 16px;
    }
    .red span, .threat span {
      display: block;
      font-size: 16px;
      font-weight: 950;
      color: #51483d;
      margin-bottom: 6px;
    }
    .red strong {
      font-size: 23px;
      line-height: 1.15;
      font-weight: 950;
    }
    .threat {
      background: #f1e4d7;
    }
    .chip {
      display: inline-block;
      margin: 0 6px 6px 0;
      padding: 6px 10px;
      border-radius: 999px;
      background: #e6c8b8;
      font-size: 15px;
      font-weight: 850;
      color: #372b24;
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 10px;
    }
    section {
      border-radius: 15px;
      background: #f8f6ee;
      border: 1.5px solid #ded6c8;
      padding: 12px 14px;
      min-height: 88px;
    }
    section b {
      display: block;
      font-size: 16px;
      font-weight: 950;
      margin-bottom: 4px;
    }
    section p {
      margin: 0;
      font-size: 18px;
      line-height: 1.35;
      font-weight: 850;
    }
    section small {
      display: block;
      margin-top: 3px;
      font-size: 14px;
      line-height: 1.35;
      color: #5e564d;
      font-weight: 650;
    }
    footer {
      margin-top: auto;
      border-radius: 16px;
      background: #1f3d32;
      color: #f4fbf5;
      padding: 12px 16px;
      font-size: 17px;
      line-height: 1.5;
      font-weight: 800;
    }
  </style>
</head>
<body>
  <main class="page">
    <header>
      <div>
        <p class="eyebrow">Biodiversity Education Panel</p>
        <h1>生物の生態紹介インフォグラフィック</h1>
        <p class="lead">レッドリスト、栄養・食性、生息環境、分布、減少要因、私たちにできることを、展示パネルとして読みやすく整理しました。</p>
      </div>
      <div class="date">2026-05-02<br />10 species</div>
    </header>
    <section class="cards">
      ${organisms.map(card).join("")}
    </section>
  </main>
</body>
</html>`;

mkdirSync(outputDir, { recursive: true });
writeFileSync(htmlPath, html, "utf8");

const chromeCandidates = [
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
  "C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe",
];

const browser = chromeCandidates.find((candidate) => existsSync(candidate));

if (browser) {
  execFileSync(browser, [
    "--headless=new",
    "--disable-gpu",
    "--hide-scrollbars",
    "--window-size=1600,4600",
    `--screenshot=${pngPath}`,
    pathToFileURL(htmlPath).href,
  ]);
}

console.log(`HTML: ${htmlPath}`);
console.log(browser ? `PNG: ${pngPath}` : "PNG: browser not found; HTML only");
console.log(`Output folder: ${basename(outputDir)}`);
