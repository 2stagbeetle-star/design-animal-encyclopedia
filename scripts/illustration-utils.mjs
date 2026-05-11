import { existsSync } from "node:fs";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const ILLUSTRATION_DIR = path.join(ROOT, "public", "illustrations");

function stableSeed(text) {
  return String(text || "")
    .split("")
    .reduce((acc, char) => (acc * 31 + char.charCodeAt(0)) % 100000, 173);
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function buildIllustrationPrompt(organism) {
  const commonName = organism.englishName || organism.japaneseName;
  const scientificName = organism.scientificName ? ` (${organism.scientificName})` : "";
  const group = organism.group || "organism";

  return [
    `Realistic natural history illustration of ${commonName}${scientificName}`,
    `accurate ${group} anatomy and colors`,
    "full body or complete visible organism",
    "museum field guide plate",
    "soft natural light",
    "plain warm off-white background",
    "no text, no labels, no watermark, no logo",
  ].join(", ");
}

export function illustrationFor(organism, createdAt) {
  const prompt = organism.illustration?.prompt || buildIllustrationPrompt(organism);

  return {
    src: organism.illustration?.src || `illustrations/${organism.id}.svg`,
    alt:
      organism.illustration?.alt ||
      `${organism.japaneseName}（${organism.englishName || organism.scientificName}）のリアルな生物イラスト`,
    prompt,
    style: organism.illustration?.style || "realistic natural history illustration",
    createdAt: organism.illustration?.createdAt || createdAt,
    licenseNote:
      organism.illustration?.licenseNote ||
      "AI-generated original illustration saved in this project; no official photo is used.",
  };
}

export function illustrationAssetPath(illustration) {
  const src = illustration?.src || "";
  if (!src || /^https?:\/\//.test(src)) {
    return "";
  }

  const normalized = src.replace(/^\.?\//, "").replaceAll("/", path.sep);
  return path.join(ROOT, "public", normalized);
}

function pollinationsUrl(prompt, id) {
  const params = new URLSearchParams({
    width: "768",
    height: "576",
    model: "flux",
    nologo: "true",
    seed: String(stableSeed(id)),
  });

  return `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?${params}`;
}

function hashNumber(text, mod) {
  return String(text || "")
    .split("")
    .reduce((acc, char) => (acc * 33 + char.charCodeAt(0)) % mod, 97);
}

function paletteFor(organism) {
  const palettes = {
    哺乳類: ["#8f6f50", "#5f4632", "#d2b798"],
    鳥類: ["#2f6f86", "#d9a441", "#f2ead2"],
    爬虫類: ["#5e7f3e", "#2f4f34", "#c9d6a7"],
    両生類: ["#4b8b78", "#2e5e68", "#c7e1d3"],
    魚類: ["#2c7895", "#1f4e67", "#bfd9e6"],
    昆虫類: ["#8a6a22", "#2d2720", "#e7ca78"],
    無脊椎動物: ["#725d7f", "#463555", "#d9c7de"],
    植物: ["#3f7c45", "#285331", "#c8dda8"],
    菌類: ["#9a6a43", "#67422b", "#ead0ad"],
    原生生物: ["#52749a", "#354a68", "#cbd8ea"],
    細菌: ["#8d5378", "#5b3350", "#ead0e0"],
    古細菌: ["#7d6041", "#4e3c2a", "#ead8bf"],
  };
  const base = palettes[organism.group] || ["#6d6258", "#403932", "#ded3c4"];
  const shift = hashNumber(organism.id, 18) - 9;
  return base.map((color) => shiftColor(color, shift));
}

function shiftColor(hex, amount) {
  const value = hex.replace("#", "");
  const channels = [0, 2, 4].map((index) =>
    Math.max(0, Math.min(255, parseInt(value.slice(index, index + 2), 16) + amount))
  );
  return `#${channels.map((channel) => channel.toString(16).padStart(2, "0")).join("")}`;
}

function commonDefs(primary, dark, light) {
  return `
    <defs>
      <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fffdf6"/>
        <stop offset="1" stop-color="#eadfce"/>
      </linearGradient>
      <radialGradient id="body" cx="42%" cy="35%" r="70%">
        <stop offset="0" stop-color="${light}"/>
        <stop offset="0.62" stop-color="${primary}"/>
        <stop offset="1" stop-color="${dark}"/>
      </radialGradient>
      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="12" stdDeviation="10" flood-color="#33291f" flood-opacity="0.18"/>
      </filter>
      <filter id="grain">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="3" seed="8"/>
        <feColorMatrix type="saturate" values="0"/>
        <feComponentTransfer>
          <feFuncA type="table" tableValues="0 0.11"/>
        </feComponentTransfer>
      </filter>
    </defs>`;
}

function mammalShape(id) {
  const tail = hashNumber(id, 60) + 250;
  return `
    <ellipse cx="362" cy="332" rx="190" ry="86" fill="url(#body)" filter="url(#soft)"/>
    <circle cx="198" cy="282" r="68" fill="url(#body)"/>
    <ellipse cx="154" cy="225" rx="20" ry="42" fill="url(#body)" transform="rotate(-26 154 225)"/>
    <ellipse cx="210" cy="218" rx="18" ry="38" fill="url(#body)" transform="rotate(20 210 218)"/>
    <path d="M518 307 C610 292 ${tail} 224 710 258" fill="none" stroke="url(#body)" stroke-width="34" stroke-linecap="round"/>
    <path d="M260 392 L230 502 M344 404 L322 510 M450 398 L470 510" stroke="#3b2d24" stroke-width="28" stroke-linecap="round"/>
    <circle cx="174" cy="270" r="8" fill="#211b17"/>
    <path d="M170 304 C198 320 236 315 258 296" fill="none" stroke="#3b2d24" stroke-width="10" stroke-linecap="round"/>
  `;
}

function birdShape() {
  return `
    <ellipse cx="382" cy="332" rx="155" ry="96" fill="url(#body)" filter="url(#soft)" transform="rotate(-8 382 332)"/>
    <path d="M342 314 C420 256 492 278 536 348 C458 380 394 374 342 314Z" fill="#ffffff" opacity="0.36"/>
    <circle cx="246" cy="268" r="58" fill="url(#body)"/>
    <path d="M190 268 L102 238 L183 306 Z" fill="#d49b36"/>
    <circle cx="232" cy="250" r="7" fill="#171411"/>
    <path d="M512 322 L640 246 L598 365 Z" fill="url(#body)"/>
    <path d="M326 414 L294 506 M398 414 L424 506" stroke="#443429" stroke-width="12" stroke-linecap="round"/>
  `;
}

function fishShape() {
  return `
    <path d="M156 330 C250 216 475 218 590 330 C475 442 250 444 156 330Z" fill="url(#body)" filter="url(#soft)"/>
    <path d="M586 330 L710 236 L690 330 L710 424 Z" fill="url(#body)"/>
    <path d="M344 237 C392 176 455 180 492 244 C440 260 390 260 344 237Z" fill="url(#body)" opacity="0.8"/>
    <path d="M350 423 C402 486 466 482 502 418 C446 398 396 400 350 423Z" fill="url(#body)" opacity="0.8"/>
    <circle cx="242" cy="300" r="11" fill="#151515"/>
    <path d="M298 268 C382 296 464 296 548 266" fill="none" stroke="#ffffff" stroke-width="10" opacity="0.32"/>
  `;
}

function reptileShape() {
  return `
    <ellipse cx="390" cy="335" rx="178" ry="64" fill="url(#body)" filter="url(#soft)"/>
    <ellipse cx="218" cy="313" rx="72" ry="45" fill="url(#body)"/>
    <path d="M550 336 C628 325 662 276 716 246" fill="none" stroke="url(#body)" stroke-width="36" stroke-linecap="round"/>
    <path d="M300 384 L218 464 M352 386 L302 484 M452 384 L520 470 M502 378 L612 442" stroke="#314026" stroke-width="20" stroke-linecap="round"/>
    <circle cx="190" cy="298" r="8" fill="#121612"/>
    <path d="M264 286 C360 250 454 250 548 286" fill="none" stroke="#d7e2b4" stroke-width="9" opacity="0.42"/>
  `;
}

function insectShape() {
  return `
    <ellipse cx="304" cy="312" rx="118" ry="76" fill="url(#body)" filter="url(#soft)"/>
    <ellipse cx="452" cy="312" rx="114" ry="78" fill="url(#body)" filter="url(#soft)"/>
    <circle cx="184" cy="312" r="55" fill="url(#body)"/>
    <path d="M275 244 C310 154 404 158 430 250" fill="#ffffff" opacity="0.42"/>
    <path d="M430 250 C466 154 560 154 590 244" fill="#ffffff" opacity="0.42"/>
    <path d="M248 382 L176 484 M330 392 L306 512 M448 392 L474 512 M532 380 L612 484" stroke="#221d18" stroke-width="12" stroke-linecap="round"/>
    <path d="M162 272 C128 228 104 214 70 204 M166 262 C144 216 136 194 114 164" stroke="#221d18" stroke-width="8" stroke-linecap="round"/>
    <circle cx="166" cy="298" r="7" fill="#111"/>
  `;
}

function plantShape() {
  return `
    <path d="M384 520 C374 420 374 320 402 210" fill="none" stroke="url(#body)" stroke-width="28" stroke-linecap="round" filter="url(#soft)"/>
    <ellipse cx="302" cy="318" rx="96" ry="42" fill="url(#body)" transform="rotate(-30 302 318)"/>
    <ellipse cx="468" cy="284" rx="106" ry="46" fill="url(#body)" transform="rotate(24 468 284)"/>
    <ellipse cx="306" cy="222" rx="76" ry="34" fill="url(#body)" transform="rotate(34 306 222)"/>
    <ellipse cx="470" cy="404" rx="112" ry="44" fill="url(#body)" transform="rotate(-24 470 404)"/>
    <circle cx="410" cy="178" r="36" fill="#e1be58"/>
    <circle cx="382" cy="154" r="23" fill="#f0d987"/>
    <circle cx="442" cy="154" r="23" fill="#f0d987"/>
  `;
}

function fungusShape() {
  return `
    <path d="M308 512 C336 424 340 336 376 256 L444 256 C468 344 466 430 498 512 Z" fill="url(#body)" filter="url(#soft)"/>
    <path d="M172 270 C232 134 548 134 612 270 C548 338 234 336 172 270Z" fill="url(#body)"/>
    <circle cx="302" cy="238" r="22" fill="#fff7e8" opacity="0.7"/>
    <circle cx="412" cy="214" r="18" fill="#fff7e8" opacity="0.7"/>
    <circle cx="506" cy="258" r="20" fill="#fff7e8" opacity="0.7"/>
  `;
}

function microbeShape(id) {
  const count = 7 + (hashNumber(id, 5) % 4);
  return Array.from({ length: count }, (_, index) => {
    const x = 120 + ((index * 97 + hashNumber(id, 300)) % 560);
    const y = 140 + ((index * 71 + hashNumber(id, 260)) % 340);
    const rx = 34 + (index % 3) * 12;
    const ry = 20 + (index % 4) * 8;
    const angle = (index * 29) % 180;
    return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="url(#body)" opacity="0.86" transform="rotate(${angle} ${x} ${y})" filter="url(#soft)"/>`;
  }).join("");
}

function shapeFor(organism) {
  if (organism.group === "鳥類") return birdShape(organism.id);
  if (organism.group === "魚類") return fishShape(organism.id);
  if (organism.group === "爬虫類" || organism.group === "両生類") return reptileShape(organism.id);
  if (organism.group === "昆虫類") return insectShape(organism.id);
  if (organism.group === "植物") return plantShape(organism.id);
  if (organism.group === "菌類") return fungusShape(organism.id);
  if (organism.group === "細菌" || organism.group === "古細菌" || organism.group === "原生生物") {
    return microbeShape(organism.id);
  }
  if (organism.group === "無脊椎動物") return insectShape(organism.id);
  return mammalShape(organism.id);
}

function vectorIllustration(organism) {
  const [primary, dark, light] = paletteFor(organism);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 768 576" role="img" aria-label="${escapeXml(
    organism.illustration?.alt || organism.japaneseName
  )}">
  ${commonDefs(primary, dark, light)}
  <rect width="768" height="576" fill="url(#paper)"/>
  <ellipse cx="384" cy="518" rx="270" ry="34" fill="#8a7b66" opacity="0.16"/>
  <g>${shapeFor(organism)}</g>
  <rect width="768" height="576" filter="url(#grain)" opacity="0.28"/>
</svg>
`;
}

function escapeXml(text) {
  return String(text || "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

async function writeVectorIllustrationAsset(organism, assetPath) {
  await mkdir(path.dirname(assetPath), { recursive: true });
  await writeFile(assetPath, vectorIllustration(organism), "utf8");
  return { id: organism.id, path: assetPath, created: true, type: "svg" };
}

function looksLikeImage(buffer) {
  if (buffer.length < 12) return false;
  const jpg = buffer[0] === 0xff && buffer[1] === 0xd8;
  const png =
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47;
  const webp = buffer.toString("ascii", 8, 12) === "WEBP";
  return jpg || png || webp;
}

export async function ensureIllustrationAsset(organism, options = {}) {
  const { force = false, retries = 2 } = options;
  const illustration = illustrationFor(organism, new Date().toISOString().slice(0, 10));
  const assetPath = illustrationAssetPath(illustration);

  if (!assetPath) {
    throw new Error(`${organism.id}: illustration src must be a local public asset path`);
  }
  if (!force && existsSync(assetPath)) {
    return { id: organism.id, path: assetPath, created: false };
  }

  if (path.extname(assetPath).toLowerCase() === ".svg") {
    return writeVectorIllustrationAsset(organism, assetPath);
  }

  await mkdir(path.dirname(assetPath), { recursive: true });
  const url = pollinationsUrl(illustration.prompt, organism.id);
  let lastError;

  for (let attempt = 0; attempt <= retries; attempt += 1) {
    try {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error(`image service returned HTTP ${response.status}`);
      }
      const buffer = Buffer.from(await response.arrayBuffer());
      if (!looksLikeImage(buffer)) {
        throw new Error("image service did not return an image payload");
      }
      await writeFile(assetPath, buffer);
      return { id: organism.id, path: assetPath, created: true };
    } catch (error) {
      lastError = error;
      if (attempt < retries) {
        await sleep(1500 * (attempt + 1));
      }
    }
  }

  throw new Error(`${organism.id}: failed to generate illustration: ${lastError.message}`);
}
