// @ts-check
/**
 * Fetch note and Zenn articles via their official feeds
 * and update lib/articles.json.
 *
 * - Some feeds contain only recent items, so existing articles are always
 *   preserved; new items are appended.
 * - Existing articles keep their manually assigned category.
 * - New articles get category inferred from tags + title.
 *
 * Usage: node scripts/fetch-articles.mjs
 */

import { readFileSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";
import { load } from "cheerio";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ARTICLES_PATH = join(__dirname, "../lib/articles.json");
const NOTE_USERNAME = "sugitlab";
const ZENN_USERNAME = "sugitlab";

// Keyword lists for category inference (lowercase)
const PM_KEYWORDS = [
  "pm", "プロダクトマネージャー", "プロダクト管理", "プロダクトマネジメント",
  "マネジメント", "事業", "越境",
];
const TECH_KEYWORDS = [
  "エンジニア", "技術", "プログラミング", "開発", "flutter", "dart",
  "tech", "programming", "software", "keyboard", "キーボード",
];
const LIFEHACK_KEYWORDS = [
  "ライフハック", "lifehack", "ガジェット", "買ってよかった", "生活",
  "健康", "icl", "レーシック",
];

/**
 * @param {string[]} tags
 * @param {string} title
 */
function inferCategory(tags, title) {
  const targets = [...tags.map((t) => t.toLowerCase()), title.toLowerCase()];
  const hit = (kws) => targets.some((t) => kws.some((kw) => t.includes(kw)));
  if (hit(PM_KEYWORDS)) return "PM";
  if (hit(TECH_KEYWORDS)) return "Tech";
  if (hit(LIFEHACK_KEYWORDS)) return "LifeHack";
  return "Other";
}

/**
 * Canonicalize article links to avoid duplicates from feed tracking URLs.
 * @param {string} link
 */
function canonicalUrl(link) {
  if (!URL.canParse(link)) return null;
  const url = new URL(link);
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  return url.origin + url.pathname.replace(/\/$/, "");
}

/**
 * @param {string} feedUrl
 * @param {string} articleOrigin
 */
async function fetchFeed(feedUrl, articleOrigin) {
  const response = await fetch(feedUrl, {
    headers: { "User-Agent": "portfolio-fetch-bot/1.0" },
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error("HTTP " + response.status + ": " + feedUrl);

  const $ = load(await response.text(), { xmlMode: true });
  if ($("rss > channel, feed").length !== 1) {
    throw new Error("Invalid feed: " + feedUrl);
  }

  const items = $("rss > channel > item, feed > entry");
  const articles = items.toArray().flatMap((element) => {
    const item = $(element);
    const title = item.children("title").text().trim();
    const links = item.children("link");
    const href =
      links.filter('[rel="alternate"]').first().attr("href") ??
      links.first().attr("href") ??
      links.first().text().trim();
    const url = canonicalUrl(href);
    const published = Date.parse(item.children("pubDate, published").first().text().trim());
    if (!title || !url || !url.startsWith(articleOrigin + "/") || !Number.isFinite(published)) {
      return [];
    }

    const tags = item.children("category").map((_, element) => {
      const category = $(element);
      return category.attr("term") ?? category.text();
    }).get();
    return [{ title, url, published: new Date(published).toISOString(), tags }];
  });

  if (items.length > 0 && articles.length === 0) {
    throw new Error("Feed contains no valid articles: " + feedUrl);
  }
  return articles;
}

async function main() {
  const current = JSON.parse(readFileSync(ARTICLES_PATH, "utf8"));
  /** @type {Array<{ type: string; title: string; published: string; url: string; category: string }>} */
  const articles = current.articles;
  const knownUrls = new Set(articles.map(({ url }) => canonicalUrl(url)));
  const sources = [
    { type: "note", origin: "https://note.com", url: "https://note.com/" + NOTE_USERNAME + "/rss" },
    { type: "Zenn", origin: "https://zenn.dev", url: "https://zenn.dev/" + ZENN_USERNAME + "/feed?all=1" },
  ];
  const results = await Promise.allSettled(sources.map(({ url, origin }) => fetchFeed(url, origin)));

  if (results.every((result) => result.status === "rejected")) {
    throw new AggregateError(results.map((result) => result.reason), "Both article feeds failed");
  }

  let totalAdded = 0;
  for (const [index, result] of results.entries()) {
    const { type } = sources[index];
    if (result.status === "rejected") {
      console.warn("[" + type + "] Feed unavailable:", result.reason);
      continue;
    }

    let added = 0;
    for (const { title, url, published, tags } of result.value) {
      if (knownUrls.has(url)) continue;
      articles.push({ type, title, published, url, category: inferCategory(tags, title) });
      knownUrls.add(url);
      added += 1;
    }
    totalAdded += added;
    console.log("[" + type + "] +" + added + " new articles.");
  }

  if (totalAdded > 0) {
    writeFileSync(ARTICLES_PATH, JSON.stringify({ ...current, articles }, null, 2) + "\n", "utf8");
  }
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
