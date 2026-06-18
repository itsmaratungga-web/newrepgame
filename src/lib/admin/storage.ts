import fs from "fs";
import path from "path";
import { Redis } from "@upstash/redis";

const DATA_DIR = path.join(process.cwd(), "data");

function ensureDir() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
}

function readJson(filename: string): any {
  ensureDir();
  const filePath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filePath)) return [];
  try {
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
  } catch {
    return [];
  }
}

function writeJson(filename: string, data: any) {
  ensureDir();
  fs.writeFileSync(path.join(DATA_DIR, filename), JSON.stringify(data, null, 2));
}

function readJsonObj(filename: string, fallback: any): any {
  ensureDir();
  const filePath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filePath)) return fallback;
  try {
    return { ...fallback, ...JSON.parse(fs.readFileSync(filePath, "utf-8")) };
  } catch {
    return fallback;
  }
}

let redis: Redis | null = null;
const KV_URL = process.env.KV_REST_API_URL || process.env.KV_URL || "";
const KV_TOKEN = process.env.KV_REST_API_TOKEN || process.env.KV_TOKEN || "";
const USE_KV = !!(KV_URL && KV_TOKEN);

function getRedis(): Redis {
  if (!redis) {
    redis = new Redis({ url: KV_URL, token: KV_TOKEN });
  }
  return redis;
}

// --- Blog ---

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  content: string;
  excerpt: string;
  image?: string;
  published: boolean;
  scheduledAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export async function getPosts(): Promise<BlogPost[]> {
  if (USE_KV) {
    const data = await getRedis().get<BlogPost[]>("posts");
    return data || [];
  }
  return readJson("posts.json");
}

export async function getPost(id: string): Promise<BlogPost | undefined> {
  const posts = await getPosts();
  return posts.find((p) => p.id === id);
}

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getPosts();
  const now = new Date().toISOString();
  return posts.filter((p) => {
    if (!p.published) return false;
    if (!p.scheduledAt) return true;
    return p.scheduledAt <= now;
  });
}

export async function getPostBySlug(slug: string): Promise<BlogPost | undefined> {
  const posts = await getPublishedPosts();
  return posts.find((p) => p.slug === slug);
}

export async function createPost(
  data: Omit<BlogPost, "id" | "createdAt" | "updatedAt">
): Promise<BlogPost> {
  const post: BlogPost = {
    ...data,
    id: Date.now().toString(36),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  if (USE_KV) {
    const posts = await getPosts();
    posts.push(post);
    await getRedis().set("posts", JSON.stringify(posts));
    return post;
  }

  const posts = await getPosts();
  posts.push(post);
  writeJson("posts.json", posts);
  return post;
}

export async function updatePost(id: string, data: Partial<BlogPost>): Promise<BlogPost | null> {
  if (USE_KV) {
    const posts = await getPosts();
    const idx = posts.findIndex((p) => p.id === id);
    if (idx === -1) return null;
    posts[idx] = { ...posts[idx], ...data, updatedAt: new Date().toISOString() };
    await getRedis().set("posts", JSON.stringify(posts));
    return posts[idx];
  }

  const posts = await getPosts();
  const idx = posts.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  posts[idx] = { ...posts[idx], ...data, updatedAt: new Date().toISOString() };
  writeJson("posts.json", posts);
  return posts[idx];
}

export async function deletePost(id: string): Promise<boolean> {
  if (USE_KV) {
    const posts = await getPosts();
    const filtered = posts.filter((p) => p.id !== id);
    if (filtered.length === posts.length) return false;
    await getRedis().set("posts", JSON.stringify(filtered));
    return true;
  }

  const posts = await getPosts();
  const filtered = posts.filter((p) => p.id !== id);
  if (filtered.length === posts.length) return false;
  writeJson("posts.json", filtered);
  return true;
}

export function generateSlug(title: string): string {
  return title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    || "post";
}

// --- Ads Management ---

export interface AdPlacement {
  enabled: boolean;
  code: string;
  paragraphTargets: string;
}

export interface AdConfig {
  adsTxt: string;
  headScripts: string;
  bodyScripts: string;
  footerScripts: string;
  placements: {
    belowHeader: AdPlacement;
    beforeContent: AdPlacement;
    afterParagraph: AdPlacement;
    sidebar: AdPlacement;
    beforeFooter: AdPlacement;
  };
}

const defaultAds: AdConfig = {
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

export async function getAdsConfig(): Promise<AdConfig> {
  if (USE_KV) {
    const data = await getRedis().get<AdConfig>("ads");
    return { ...defaultAds, ...data };
  }
  return readJsonObj("ads.json", defaultAds);
}

export async function saveAdsConfig(data: Partial<AdConfig>): Promise<AdConfig> {
  if (USE_KV) {
    const current = await getAdsConfig();
    const merged = { ...current, ...data };
    await getRedis().set("ads", JSON.stringify(merged));
    return merged;
  }

  const current = await getAdsConfig();
  const merged = { ...current, ...data };
  writeJson("ads.json", merged);
  return merged;
}

export async function getAdsTxtContent(): Promise<string> {
  const cfg = await getAdsConfig();
  return cfg.adsTxt || "";
}
