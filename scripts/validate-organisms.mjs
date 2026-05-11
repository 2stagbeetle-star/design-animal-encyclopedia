import { existsSync, readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { organisms } from "../src/data/organisms.js";
import { illustrationAssetPath } from "./illustration-utils.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA_FILE = path.join(ROOT, "src", "data", "organisms.js");
const MIN_INITIAL_COUNT = 106;
const BANNED_PATTERNS = [/tokyo-zoo\.net/i, /上野動物園/];
const REQUIRED_TOP_LEVEL = [
  "id",
  "japaneseName",
  "scientificName",
  "englishName",
  "kingdom",
  "group",
  "classification",
  "distribution",
  "habitat",
  "size",
  "food",
  "ecology",
  "redList",
  "summary",
  "primarySources",
  "sourceTier",
  "addedAt",
  "reviewStatus",
  "illustration",
];
const REQUIRED_ECOLOGY = [
  "habitat",
  "distribution",
  "food",
  "behavior",
  "lifeHistory",
  "size",
  "conservation",
];
const REQUIRED_ILLUSTRATION = ["src", "alt", "prompt", "style", "createdAt", "licenseNote"];

function hasBannedText(value) {
  const text = typeof value === "string" ? value : JSON.stringify(value);
  return BANNED_PATTERNS.some((pattern) => pattern.test(text));
}

function validateSource(organism, source, index, errors) {
  const prefix = `${organism.id}.primarySources[${index}]`;
  for (const key of ["title", "url", "type", "publisher", "accessedAt", "usedFor"]) {
    if (!source[key] || (Array.isArray(source[key]) && source[key].length === 0)) {
      errors.push(`${prefix}.${key} is required`);
    }
  }
  if (source.url && !/^https?:\/\//.test(source.url)) {
    errors.push(`${prefix}.url must be an HTTP(S) URL`);
  }
  if (hasBannedText(source)) {
    errors.push(`${prefix} contains removed Ueno Zoo source data`);
  }
}

function validateOrganism(organism, errors) {
  for (const key of REQUIRED_TOP_LEVEL) {
    if (!(key in organism)) {
      errors.push(`${organism.id || "unknown"} missing ${key}`);
    }
  }

  for (const key of REQUIRED_ECOLOGY) {
    if (!(key in (organism.ecology || {}))) {
      errors.push(`${organism.id}.ecology missing ${key}`);
    }
  }

  if (organism.officialUrl) {
    errors.push(`${organism.id}.officialUrl must be empty after removing Ueno links`);
  }
  if (Array.isArray(organism.exhibitArea) && organism.exhibitArea.length > 0) {
    errors.push(`${organism.id}.exhibitArea must be empty after removing Ueno exhibit data`);
  }
  if (!Array.isArray(organism.primarySources) || organism.primarySources.length === 0) {
    errors.push(`${organism.id}.primarySources must include at least one source`);
  }
  (organism.primarySources || []).forEach((source, index) =>
    validateSource(organism, source, index, errors)
  );

  for (const key of REQUIRED_ILLUSTRATION) {
    if (!organism.illustration?.[key]) {
      errors.push(`${organism.id}.illustration.${key} is required`);
    }
  }
  if (/^https?:\/\//.test(organism.illustration?.src || "")) {
    errors.push(`${organism.id}.illustration.src must be a local saved asset`);
  }
  const assetPath = illustrationAssetPath(organism.illustration);
  if (!assetPath || !existsSync(assetPath)) {
    errors.push(`${organism.id}.illustration asset is missing: ${organism.illustration?.src}`);
  }

  if (hasBannedText(organism)) {
    errors.push(`${organism.id} contains removed Ueno Zoo data`);
  }
}

function main() {
  const errors = [];
  const rawData = readFileSync(DATA_FILE, "utf8");

  if (organisms.length < MIN_INITIAL_COUNT) {
    errors.push(`organism count dropped below ${MIN_INITIAL_COUNT}: ${organisms.length}`);
  }
  if (hasBannedText(rawData)) {
    errors.push("data module contains removed Ueno Zoo text or URLs");
  }

  const ids = new Set();
  const scientificNames = new Set();
  for (const organism of organisms) {
    if (ids.has(organism.id)) {
      errors.push(`duplicate id: ${organism.id}`);
    }
    ids.add(organism.id);

    const scientificName = String(organism.scientificName || "").toLowerCase();
    if (scientificNames.has(scientificName)) {
      errors.push(`duplicate scientificName: ${organism.scientificName}`);
    }
    scientificNames.add(scientificName);

    validateOrganism(organism, errors);
  }

  if (errors.length > 0) {
    console.error(errors.join("\n"));
    process.exit(1);
  }

  console.log(`Validated ${organisms.length} organisms with local illustrations and non-Ueno sources.`);
}

main();
