import { Game, GameFeedParams } from "@/types/game";

const FEED_URL =
  "https://www.h5games4u.com/api/gamesFeed?number=60&order=Hot&page=1&cid=777595378200";

const FETCH_TIMEOUT = 8000;
const CACHE_TTL = 3600;

let cachedGames: Game[] | null = null;
let cacheTimestamp = 0;

interface RawFeedGame {
  id: number;
  name: string;
  nameid: string;
  file: string;
  tags: string;
  shortDesc?: string;
  desc?: string;
  thumb320x240?: string;
  thumb300x300?: string;
  thumb240x180?: string;
  control?: string;
  size?: string;
  width?: number;
  height?: number;
  publishDate?: string;
}

interface FeedResponse {
  code: number;
  msg: string;
  data: {
    list: RawFeedGame[];
    pagesize: number;
    count: number;
  };
}

function parseTags(tags: string): string[] {
  return tags
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
}

function getFirstTag(tags: string): string {
  const parsed = parseTags(tags);
  return parsed.length > 0 ? parsed[0] : "General";
}

function sanitizeGame(raw: RawFeedGame): Game {
  return {
    id: String(raw.id),
    name: raw.name,
    slug: raw.nameid,
    thumb: raw.thumb320x240 || raw.thumb300x300 || raw.thumb240x180 || "",
    description: raw.desc || raw.shortDesc || "",
    category: getFirstTag(raw.tags),
    tags: parseTags(raw.tags),
    url: raw.file,
  };
}

export async function fetchGames(params?: GameFeedParams): Promise<Game[]> {
  const now = Date.now();
  if (cachedGames && now - cacheTimestamp < CACHE_TTL * 1000) {
    return cachedGames;
  }

  const url = new URL(FEED_URL);
  if (params?.number) url.searchParams.set("number", String(params.number));
  if (params?.order) url.searchParams.set("order", params.order);
  if (params?.page) url.searchParams.set("page", String(params.page));
  if (params?.cid) url.searchParams.set("cid", params.cid);

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), FETCH_TIMEOUT);

    const res = await fetch(url.toString(), {
      signal: controller.signal,
      next: { revalidate: CACHE_TTL },
    });
    clearTimeout(timeout);

    if (!res.ok) {
      console.warn(`API returned ${res.status}: ${res.statusText}`);
      return cachedGames || [];
    }

    const json: FeedResponse = await res.json();

    if (json.code !== 0 || !json.data?.list) {
      console.warn(`API error: ${json.msg || "Unknown"}`);
      return cachedGames || [];
    }

    cachedGames = json.data.list.map(sanitizeGame);
    cacheTimestamp = now;
    return cachedGames;
  } catch (err: any) {
    if (err?.name === "AbortError") {
      console.warn("API request timed out");
    } else {
      console.warn("API request failed:", err?.message);
    }
    return cachedGames || [];
  }
}

export async function fetchGamesByPage(
  page: number,
  order: GameFeedParams["order"] = "Hot"
): Promise<{ games: Game[]; total: number }> {
  const games = await fetchGames({ number: 60, order, page });
  return { games, total: games.length };
}

export async function fetchGameBySlug(slug: string): Promise<Game | null> {
  const games = await fetchGames({ number: 200 });
  return games.find((g) => g.slug === slug) || null;
}

export async function fetchRelatedGames(
  currentSlug: string,
  category?: string,
  limit = 6
): Promise<Game[]> {
  const games = await fetchGames({ number: 200 });
  let related = games.filter((g) => g.slug !== currentSlug);
  if (category) {
    const byCategory = related.filter(
      (g) => g.category.toLowerCase() === category.toLowerCase()
    );
    if (byCategory.length >= 4) {
      return byCategory.slice(0, limit);
    }
  }
  return related.slice(0, limit);
}

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

export async function fetchCategories(): Promise<
  { name: string; slug: string; count: number }[]
> {
  const games = await fetchGames({ number: 200 });
  const categoryMap = new Map<string, number>();

  for (const game of games) {
    for (const tag of game.tags) {
      categoryMap.set(tag, (categoryMap.get(tag) || 0) + 1);
    }
  }

  return Array.from(categoryMap.entries())
    .map(([name, count]) => ({
      name,
      slug: slugify(name),
      count,
    }))
    .sort((a, b) => b.count - a.count);
}

export async function fetchGamesByCategory(
  categorySlug: string
): Promise<Game[]> {
  const games = await fetchGames({ number: 200 });
  return games.filter((g) =>
    g.tags.some((t) => slugify(t) === categorySlug)
  );
}

export async function searchGames(query: string): Promise<Game[]> {
  const games = await fetchGames({ number: 200 });
  const q = query.toLowerCase();
  return games.filter(
    (g) =>
      g.name.toLowerCase().includes(q) ||
      g.description.toLowerCase().includes(q) ||
      g.category.toLowerCase().includes(q) ||
      g.tags.some((t) => t.toLowerCase().includes(q))
  );
}
