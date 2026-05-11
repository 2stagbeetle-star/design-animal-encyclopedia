import { writeFile } from "node:fs/promises";

const SITEMAP_URL = "https://www.tokyo-zoo.net/sitemap.xml";
const BASE_URL = "https://www.tokyo-zoo.net";
const OUTPUT_FILE = new URL("../src/data/organisms.js", import.meta.url);

const redListDescriptions = {
  EX: "絶滅。最後の個体がいなくなったと考えられています。",
  EW: "野生絶滅。飼育下などでのみ残っている状態です。",
  CR: "深刻な危機。野生で絶滅する危険が極めて高い状態です。",
  EN: "危機。野生で絶滅する危険が非常に高い状態です。",
  VU: "危急。野生で絶滅する危険が高い状態です。",
  NT: "準絶滅危惧。将来、絶滅危惧に近づく可能性があります。",
  LC: "低懸念。現時点では絶滅の危険度が比較的低い状態です。",
  DD: "データ不足。評価に必要な情報が十分ではありません。",
  LP: "絶滅のおそれのある地域個体群です。",
  NE: "未掲載。目録内にIUCNの評価が確認できません。",
};

const statusOrder = ["EX", "EW", "CR", "EN", "VU", "NT", "LC", "DD", "LP", "NE"];

const groupOrder = [
  "哺乳類",
  "鳥類",
  "爬虫類",
  "両生類",
  "魚類",
  "昆虫類",
  "無脊椎動物",
  "その他",
];

function decodeEntities(value = "") {
  return value
    .replace(/&nbsp;/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(Number.parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, dec) => String.fromCodePoint(Number.parseInt(dec, 10)));
}

function stripTags(value = "") {
  return decodeEntities(
    value
      .replace(/<br\s*\/?>/gi, "\n")
      .replace(/<\/p>/gi, "\n")
      .replace(/<script[\s\S]*?<\/script>/gi, "")
      .replace(/<style[\s\S]*?<\/style>/gi, "")
      .replace(/<[^>]+>/g, " ")
  )
    .replace(/\r/g, "")
    .replace(/[ \t]+\n/g, "\n")
    .replace(/\n[ \t]+/g, "\n")
    .replace(/[ \t]{2,}/g, " ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function compact(value = "") {
  return value.replace(/\s+/g, " ").trim();
}

function truncate(value = "", max = 46) {
  const clean = compact(value);
  if (clean.length <= max) {
    return clean;
  }
  return `${clean.slice(0, max)}…`;
}

function firstMatch(html, pattern) {
  const match = html.match(pattern);
  return match ? stripTags(match[1]) : "";
}

function tableValue(tableHtml, label) {
  const pattern = new RegExp(`<tr>\\s*<th>\\s*${label}\\s*<\\/th>\\s*<td>([\\s\\S]*?)<\\/td>\\s*<\\/tr>`, "i");
  return firstMatch(tableHtml, pattern);
}

function slugFromUrl(url) {
  const match = url.match(/\/encyclopedia\/([^/]+)\/index\.html$/);
  return match ? match[1] : url;
}

function groupFromClassification(classification) {
  if (/哺乳綱/.test(classification)) return "哺乳類";
  if (/鳥綱/.test(classification)) return "鳥類";
  if (/爬虫綱/.test(classification)) return "爬虫類";
  if (/両生綱/.test(classification)) return "両生類";
  if (/条鰭綱|軟骨魚綱|肉鰭綱|魚/.test(classification)) return "魚類";
  if (/昆虫綱/.test(classification)) return "昆虫類";
  if (/腹足綱|二枚貝綱|甲殻綱|軟体|節足|サンゴ|クモ/.test(classification)) return "無脊椎動物";
  return "その他";
}

function parseRedList(raw) {
  const iucnMatch = raw.match(/IUCN[：:]\s*([A-Z＋+]+|LC・○|○)(?:（([^）]+)）)?/);
  const code = normalizeStatusCode(iucnMatch?.[1] || "");
  const label = iucnMatch?.[2] || redListDescriptions[code] || "未掲載";
  return {
    code,
    label,
    text: compact(raw) || "未掲載",
  };
}

function normalizeStatusCode(value) {
  const clean = value.replace("+", "＋").trim();
  if (!clean) return "NE";
  if (clean.includes("CR") && clean.includes("EN")) return "CR";
  if (clean.includes("LC") || clean === "○" || clean.includes("○")) return "LC";
  const direct = statusOrder.find((code) => clean === code);
  return direct || "NE";
}

function parseExhibitArea(html) {
  const detailStart = html.indexOf('<div class="el-detail-list" data="in-encyclopedia">');
  const nextButton = detailStart >= 0 ? html.indexOf('<div class="el-btn"', detailStart) : -1;
  const areaBlock = detailStart >= 0 && nextButton > detailStart
    ? html.slice(detailStart, nextButton)
    : "";
  const areaItem = [...areaBlock.matchAll(/<div class="el-detail-list__item">([\s\S]*?)<\/div>\s*<\/div>/gi)]
    .map((match) => match[1])
    .find((block) => stripTags(block).includes("上野動物園の展示エリア")) || "";
  const links = [...areaItem.matchAll(/<a[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/gi)]
    .map((match) => ({
      name: stripTags(match[2]),
      url: new URL(match[1], BASE_URL).href,
    }))
    .filter((item) => item.name);
  return links.length ? links : [{ name: "展示エリア未掲載", url: "" }];
}

function buildSummary({ japaneseName, group, distribution, habitat, food, exhibitArea }) {
  const placePhrase = habitat
    ? `${truncate(habitat, 34)}を主なすみかとする`
    : distribution
      ? `${truncate(distribution, 34)}に分布する`
      : "さまざまな環境でくらす";
  const foodPhrase = food ? `主な食べ物は${truncate(food, 34)}です` : "食べ物は公式ページで確認できます";
  const area = exhibitArea?.[0]?.name && exhibitArea[0].name !== "展示エリア未掲載"
    ? `${exhibitArea[0].name.replace(/^上野動物園・/, "")}で紹介されています`
    : "公式ページで展示情報を確認できます";

  return `${japaneseName}は${placePhrase}${group}です。${foodPhrase}。${area}。`;
}

async function fetchText(url) {
  const response = await fetch(url, {
    headers: {
      "user-agent": "CodexAnimalFieldGuide/1.0",
    },
  });
  if (!response.ok) {
    throw new Error(`${response.status} ${response.statusText}: ${url}`);
  }
  return response.text();
}

async function parsePage(url) {
  const html = await fetchText(url);
  const sectionStart = html.indexOf("上野動物園の生き物");
  const content = sectionStart >= 0 ? html.slice(sectionStart) : html;
  const japaneseName = firstMatch(content, /<p class="el-heading-lv2__main">([\s\S]*?)<\/p>/i);
  const scientificName = firstMatch(content, /<span class="el-heading-lv2__sub wovn-ignore">([\s\S]*?)<\/span>/i);
  const tableHtml = content.match(/<div class="el-table" data-color="gray" data="in-encyclopedia">([\s\S]*?)<\/table>\s*<\/div>/i)?.[1] || "";
  const classification = tableValue(tableHtml, "分類");
  const englishName = tableValue(tableHtml, "英名");
  const distribution = tableValue(tableHtml, "分布");
  const habitat = tableValue(tableHtml, "すみか");
  const size = tableValue(tableHtml, "大きさ");
  const food = tableValue(tableHtml, "食べ物");
  const redList = parseRedList(tableValue(tableHtml, "レッドリスト"));
  const exhibitArea = parseExhibitArea(content);
  const group = groupFromClassification(classification);
  const id = slugFromUrl(url);
  const summary = buildSummary({
    japaneseName,
    group,
    distribution,
    habitat,
    food,
    exhibitArea,
  });

  return {
    id,
    japaneseName,
    scientificName,
    englishName,
    group,
    classification,
    distribution,
    habitat,
    size,
    food,
    redList,
    exhibitArea,
    officialUrl: url,
    summary,
  };
}

async function main() {
  const sitemap = await fetchText(SITEMAP_URL);
  const urls = [
    ...new Set(
      [...sitemap.matchAll(/https:\/\/www\.tokyo-zoo\.net\/ueno\/encyclopedia\/[^<]+\/index\.html/g)].map(
        (match) => match[0]
      )
    ),
  ].sort((a, b) => slugFromUrl(a).localeCompare(slugFromUrl(b)));

  const organisms = [];
  const failures = [];
  for (let index = 0; index < urls.length; index += 1) {
    const url = urls[index];
    try {
      const organism = await parsePage(url);
      if (!organism.japaneseName || !organism.classification) {
        throw new Error("required fields missing");
      }
      organisms.push(organism);
      console.log(`${index + 1}/${urls.length} ${organism.japaneseName}`);
    } catch (error) {
      failures.push({ url, error: error.message });
      console.error(`FAILED ${url}: ${error.message}`);
    }
  }

  if (failures.length > 0) {
    console.error(JSON.stringify(failures, null, 2));
    process.exitCode = 1;
    return;
  }

  const content = `export const generatedAt = "2026-05-10";
export const sourceName = "上野動物園 生き物図鑑";
export const sourceUrl = "https://www.tokyo-zoo.net/ueno/encyclopedia/index.html";

export const redListDescriptions = ${JSON.stringify(redListDescriptions, null, 2)};

export const statusOrder = ${JSON.stringify(statusOrder, null, 2)};

export const groupOrder = ${JSON.stringify(groupOrder, null, 2)};

export const organisms = ${JSON.stringify(organisms, null, 2)};
`;

  await writeFile(OUTPUT_FILE, content, "utf8");
  console.log(`Wrote ${organisms.length} organisms to ${OUTPUT_FILE.pathname}`);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
