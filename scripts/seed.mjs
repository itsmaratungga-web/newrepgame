import { Redis } from "@upstash/redis";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = path.join(__dirname, "..", "data");

const KV_URL = process.env.KV_REST_API_URL || process.env.KV_URL;
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.KV_TOKEN;

if (!KV_URL || !KV_TOKEN) {
  console.error("Missing KV_REST_API_URL or KV_REST_API_TOKEN env vars");
  process.exit(1);
}

const redis = new Redis({ url: KV_URL, token: KV_TOKEN });

async function main() {
  // Seed posts
  const postsPath = path.join(DATA_DIR, "posts.json");
  if (fs.existsSync(postsPath)) {
    const posts = JSON.parse(fs.readFileSync(postsPath, "utf-8"));
    await redis.set("posts", JSON.stringify(posts));
    console.log(`Seeded ${posts.length} posts`);
  } else {
    console.log("No posts.json found, skipping posts seed");
  }

  // Seed ads config
  const adsPath = path.join(DATA_DIR, "ads.json");
  const defaultAds = {
    adsTxt: "",
    headScripts: "",
    bodyScripts: "",
    footerScripts: "",
    placements: {
      belowHeader: { enabled: false, code: "", paragraphTargets: "" },
      beforeContent: { enabled: false, code: "", paragraphTargets: "" },
      afterParagraph: { enabled: false, code: "", paragraphTargets: "3" },
      sidebar: { enabled: false, code: "", paragraphTargets: "" },
      beforeFooter: { enabled: false, code: "", paragraphTargets: "" },
    },
  };
  const ads = fs.existsSync(adsPath)
    ? { ...defaultAds, ...JSON.parse(fs.readFileSync(adsPath, "utf-8")) }
    : defaultAds;
  await redis.set("ads", JSON.stringify(ads));
  console.log("Seeded ads config");

  console.log("Seed complete!");
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
