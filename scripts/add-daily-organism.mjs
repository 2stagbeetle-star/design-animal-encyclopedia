import { readFile, writeFile } from "node:fs/promises";
import { existsSync } from "node:fs";
import {
  generatedAt,
  groupOrder,
  organisms,
  redListDescriptions,
  sourceName,
  sourceUrl,
  statusOrder,
} from "../src/data/organisms.js";

const DATA_FILE = new URL("../src/data/organisms.js", import.meta.url);
const TODAY = new Date().toISOString().slice(0, 10);
const EXTRA_GROUPS = ["植物", "菌類", "原生生物", "細菌", "古細菌"];

const seedCandidates = [
  {
    id: "ginkgo-biloba",
    japaneseName: "イチョウ",
    englishName: "Ginkgo",
    scientificName: "Ginkgo biloba",
    kingdom: "Plantae",
    group: "植物",
    classification: "植物界・イチョウ綱・イチョウ目・イチョウ科",
    ecology: {
      habitat: "温帯の樹木として生育する。",
      distribution: "中国浙江省原産とされ、世界各地で植栽される。",
      food: "光合成により有機物をつくる。",
      behavior: "落葉高木で、扇形の葉をつける。",
      lifeHistory: "裸子植物で雌雄異株。種子で次世代を残す。",
      size: "高木。大きな個体は数十mに達する。",
      conservation: "IUCN評価はENとして扱われる。",
    },
    redList: { code: "EN", label: "危機", text: "IUCN：EN" },
    primarySources: [
      {
        title: "Ginkgo biloba L. | Plants of the World Online",
        url: "https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A262125-1",
        type: "public-database",
        publisher: "Royal Botanic Gardens, Kew",
        accessedAt: TODAY,
        usedFor: ["taxonomy", "distribution", "habitat"],
      },
      {
        title: "Ginkgo biloba L. | Plants of the World Online - General information",
        url: "https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A262125-1/general-information",
        type: "public-database",
        publisher: "Royal Botanic Gardens, Kew",
        accessedAt: TODAY,
        usedFor: ["ecology", "conservation", "lifeHistory"],
      },
    ],
  },
  {
    id: "wollemia-nobilis",
    japaneseName: "ウォレミア",
    englishName: "Wollemi Pine",
    scientificName: "Wollemia nobilis",
    kingdom: "Plantae",
    group: "植物",
    classification: "植物界・マツ綱・ナンヨウスギ目・ナンヨウスギ科",
    ecology: {
      habitat: "湿った温帯雨林の渓谷環境に残る希少な針葉樹。",
      distribution: "オーストラリアのニューサウスウェールズ州に局所的に分布する。",
      food: "光合成により有機物をつくる。",
      behavior: "常緑の針葉樹で、枝葉を伸ばして成長する。",
      lifeHistory: "種子と栄養繁殖で次世代を残す。",
      size: "高木。栽培下では大きく育つ。",
      conservation: "野生個体群が極めて限られる。",
    },
    redList: { code: "CR", label: "深刻な危機", text: "IUCN：CR" },
    primarySources: [
      {
        title: "Wollemia nobilis | Plants of the World Online",
        url: "https://powo.science.kew.org/taxon/urn%3Alsid%3Aipni.org%3Anames%3A986236-1",
        type: "public-database",
        publisher: "Royal Botanic Gardens, Kew",
        accessedAt: TODAY,
        usedFor: ["taxonomy", "distribution", "habitat"],
      },
    ],
  },
  {
    id: "danio-rerio",
    japaneseName: "ゼブラフィッシュ",
    englishName: "Zebrafish",
    scientificName: "Danio rerio",
    kingdom: "Animalia",
    group: "魚類",
    classification: "動物界・条鰭綱・コイ目・コイ科",
    ecology: {
      habitat: "淡水域にすむ小型魚。",
      distribution: "南アジアに分布する。",
      food: "小型の水生動物や昆虫などを食べる。",
      behavior: "群れで泳ぐことが多い。",
      lifeHistory: "卵を産み、短い世代時間で成長する。",
      size: "全長数cmの小型魚。",
      conservation: "公的DBの評価に従って確認する。",
    },
    redList: { code: "LC", label: "低懸念", text: "IUCN：LC" },
    primarySources: [
      {
        title: "Danio rerio summary page",
        url: "https://www.fishbase.se/summary/Danio-rerio.html",
        type: "public-database",
        publisher: "FishBase",
        accessedAt: TODAY,
        usedFor: ["taxonomy", "distribution", "habitat", "food", "size"],
      },
    ],
  },
];

function parseArgs(argv) {
  const args = {
    dryRun: argv.includes("--dry-run"),
    normalizeOnly: argv.includes("--normalize-only"),
    fromJson: "",
  };
  const fromJsonIndex = argv.indexOf("--from-json");
  if (fromJsonIndex >= 0) {
    args.fromJson = argv[fromJsonIndex + 1] || "";
  }
  return args;
}

function uniq(values) {
  return [...new Set(values.filter(Boolean))];
}

function statusLabel(code) {
  const labels = {
    EX: "絶滅",
    EW: "野生絶滅",
    CR: "深刻な危機",
    EN: "危機",
    VU: "危急",
    NT: "準絶滅危惧",
    LC: "低懸念",
    DD: "データ不足",
    LP: "地域個体群",
    NE: "未掲載",
  };
  return labels[code] || "未掲載";
}

function normalizeSources(organism) {
  if (Array.isArray(organism.primarySources) && organism.primarySources.length > 0) {
    return organism.primarySources.map((source) => ({
      title: source.title || source.publisher || "一次資料",
      url: source.url,
      type: source.type || "primary-source",
      publisher: source.publisher || "",
      accessedAt: source.accessedAt || TODAY,
      usedFor: Array.isArray(source.usedFor) ? source.usedFor : ["ecology"],
    }));
  }

  return [
    {
      title: `${sourceName}: ${organism.japaneseName}`,
      url: organism.officialUrl || sourceUrl,
      type: "official-source",
      publisher: "公益財団法人東京動物園協会",
      accessedAt: generatedAt || TODAY,
      usedFor: ["taxonomy", "distribution", "habitat", "size", "food", "conservation"],
    },
  ];
}

function normalizeEcology(organism) {
  const ecology = organism.ecology || {};
  return {
    habitat: ecology.habitat || organism.habitat || "",
    distribution: ecology.distribution || organism.distribution || "",
    food: ecology.food || organism.food || "",
    behavior: ecology.behavior || "",
    lifeHistory: ecology.lifeHistory || "",
    size: ecology.size || organism.size || "",
    conservation: ecology.conservation || organism.redList?.text || "",
  };
}

function normalizeOrganism(organism) {
  const ecology = normalizeEcology(organism);
  const primarySources = normalizeSources(organism);
  const redListCode = organism.redList?.code || "NE";
  const redList = {
    code: redListCode,
    label: organism.redList?.label || statusLabel(redListCode),
    text: organism.redList?.text || ecology.conservation || "未掲載",
  };
  const officialUrl = organism.officialUrl || primarySources[0]?.url || "";

  return {
    id: organism.id,
    japaneseName: organism.japaneseName,
    scientificName: organism.scientificName,
    englishName: organism.englishName || "",
    kingdom: organism.kingdom || "Animalia",
    group: organism.group || "その他",
    classification: organism.classification || "",
    distribution: organism.distribution || ecology.distribution,
    habitat: organism.habitat || ecology.habitat,
    size: organism.size || ecology.size,
    food: organism.food || ecology.food,
    ecology,
    redList,
    exhibitArea: Array.isArray(organism.exhibitArea) && organism.exhibitArea.length > 0
      ? organism.exhibitArea
      : [{ name: "野外・資料収録", url: "" }],
    officialUrl,
    summary: organism.summary || buildSummary(organism, ecology),
    primarySources,
    sourceTier: organism.sourceTier || "official-primary",
    addedAt: organism.addedAt || generatedAt || TODAY,
    reviewStatus: organism.reviewStatus || "verified",
  };
}

function buildSummary(organism, ecology) {
  const place = ecology.habitat || ecology.distribution || "確認された環境";
  const food = ecology.food || "一次資料で確認できる資源";
  return `${organism.japaneseName}は${place}に関わる生物です。主な栄養・食性は${food}として記録しています。`;
}

function validateCandidate(candidate) {
  const required = ["id", "japaneseName", "scientificName", "kingdom", "group", "classification"];
  const missing = required.filter((key) => !candidate[key]);
  if (missing.length > 0) {
    throw new Error(`candidate missing required fields: ${missing.join(", ")}`);
  }
  const normalized = normalizeOrganism(candidate);
  if (!normalized.primarySources.some((source) => source.url && /^https?:\/\//.test(source.url))) {
    throw new Error("candidate must include at least one primarySources URL");
  }
  if (!normalized.ecology.habitat && !normalized.ecology.distribution) {
    throw new Error("candidate must include habitat or distribution");
  }
  return normalized;
}

async function loadCandidate(path) {
  if (!path) {
    return null;
  }
  if (!existsSync(path)) {
    throw new Error(`candidate JSON not found: ${path}`);
  }
  return JSON.parse(await readFile(path, "utf8"));
}

function findNextCandidate(existing, explicitCandidate) {
  const existingIds = new Set(existing.map((organism) => organism.id));
  const existingScientific = new Set(existing.map((organism) => organism.scientificName.toLowerCase()));
  const candidates = explicitCandidate ? [explicitCandidate] : seedCandidates;

  for (const candidate of candidates) {
    const normalized = validateCandidate(candidate);
    if (!existingIds.has(normalized.id) && !existingScientific.has(normalized.scientificName.toLowerCase())) {
      return normalized;
    }
  }

  return null;
}

function renderDataModule(nextOrganisms) {
  const nextGroups = uniq([...groupOrder, ...EXTRA_GROUPS, ...nextOrganisms.map((organism) => organism.group)]);
  return `export const generatedAt = ${JSON.stringify(TODAY)};
export const sourceName = ${JSON.stringify(sourceName)};
export const sourceUrl = ${JSON.stringify(sourceUrl)};
export const sourcePolicy = "一次資料ベース。各カードの primarySources に使用出典を記録します。";

export const redListDescriptions = ${JSON.stringify(redListDescriptions, null, 2)};

export const statusOrder = ${JSON.stringify(statusOrder, null, 2)};

export const groupOrder = ${JSON.stringify(nextGroups, null, 2)};

export const organisms = ${JSON.stringify(nextOrganisms, null, 2)};
`;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const normalizedExisting = organisms.map(normalizeOrganism);

  if (args.normalizeOnly) {
    if (!args.dryRun) {
      await writeFile(DATA_FILE, renderDataModule(normalizedExisting), "utf8");
    }
    console.log(`Normalized ${normalizedExisting.length} organisms`);
    return;
  }

  const explicitCandidate = await loadCandidate(args.fromJson);
  const candidate = findNextCandidate(normalizedExisting, explicitCandidate);
  if (!candidate) {
    throw new Error("No new candidate available. Add a researched candidate JSON with --from-json.");
  }

  const nextOrganisms = [...normalizedExisting, candidate].sort((a, b) =>
    a.japaneseName.localeCompare(b.japaneseName, "ja")
  );

  if (!args.dryRun) {
    await writeFile(DATA_FILE, renderDataModule(nextOrganisms), "utf8");
  }

  console.log(JSON.stringify({
    added: candidate.japaneseName,
    scientificName: candidate.scientificName,
    countBefore: normalizedExisting.length,
    countAfter: nextOrganisms.length,
    dryRun: args.dryRun,
    sources: candidate.primarySources.map((source) => source.url),
  }, null, 2));
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
