import fs from "fs";
import path from "path";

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

export function getPosts(): BlogPost[] {
  return readJson("posts.json");
}

export function getPost(id: string): BlogPost | undefined {
  return getPosts().find((p) => p.id === id);
}

export function getPublishedPosts(): BlogPost[] {
  const now = new Date().toISOString();
  return getPosts().filter((p) => {
    if (!p.published) return false;
    if (!p.scheduledAt) return true;
    return p.scheduledAt <= now;
  });
}

export function getPostBySlug(slug: string): BlogPost | undefined {
  return getPublishedPosts().find((p) => p.slug === slug);
}

export function createPost(
  data: Omit<BlogPost, "id" | "createdAt" | "updatedAt">
): BlogPost {
  const posts = getPosts();
  const post: BlogPost = {
    ...data,
    id: Date.now().toString(36),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  posts.push(post);
  writeJson("posts.json", posts);
  return post;
}

export function updatePost(id: string, data: Partial<BlogPost>): BlogPost | null {
  const posts = getPosts();
  const idx = posts.findIndex((p) => p.id === id);
  if (idx === -1) return null;
  posts[idx] = { ...posts[idx], ...data, updatedAt: new Date().toISOString() };
  writeJson("posts.json", posts);
  return posts[idx];
}

export function deletePost(id: string): boolean {
  const posts = getPosts();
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

export function getAdsConfig(): AdConfig {
  return readJsonObj("ads.json", defaultAds);
}

export function saveAdsConfig(data: Partial<AdConfig>): AdConfig {
  const current = getAdsConfig();
  const merged = { ...current, ...data };
  writeJson("ads.json", merged);
  return merged;
}

export function getAdsTxtContent(): string {
  return getAdsConfig().adsTxt || "";
}
