import { getAllPostsInfo } from "../../../lib/posts";
import { generateRssXml } from "../../../lib/rss";

export const dynamic = "force-static";

export async function GET() {
  const posts = await getAllPostsInfo();

  return new Response(generateRssXml(posts), {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
