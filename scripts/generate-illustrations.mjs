import { existsSync } from "node:fs";
import {
  ensureIllustrationAsset,
  illustrationAssetPath,
  illustrationFor,
} from "./illustration-utils.mjs";
import { organisms } from "../src/data/organisms.js";

function parseArgs(argv) {
  const args = {
    force: argv.includes("--force"),
    limit: Number.POSITIVE_INFINITY,
  };

  const limitArg = argv.find((item) => item.startsWith("--limit="));
  const limitIndex = argv.indexOf("--limit");
  const rawLimit = limitArg ? limitArg.split("=")[1] : argv[limitIndex + 1];
  if (rawLimit && Number.isFinite(Number(rawLimit))) {
    args.limit = Number(rawLimit);
  }

  return args;
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const targets = organisms
    .map((organism) => ({
      ...organism,
      illustration: illustrationFor(organism, organism.illustration?.createdAt),
    }))
    .filter((organism) => args.force || !existsSync(illustrationAssetPath(organism.illustration)))
    .slice(0, args.limit);

  if (targets.length === 0) {
    console.log("All illustration assets already exist.");
    return;
  }

  const results = [];
  for (const organism of targets) {
    const result = await ensureIllustrationAsset(organism, { force: args.force });
    results.push(result);
    console.log(`${result.created ? "generated" : "kept"} ${organism.id}`);
  }

  console.log(
    JSON.stringify(
      {
        requested: targets.length,
        generated: results.filter((result) => result.created).length,
      },
      null,
      2
    )
  );
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
