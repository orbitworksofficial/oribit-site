import { notFound, permanentRedirect } from "next/navigation";

import { getPost } from "@/lib/public-blogs";

/**
 * Old root-level blog URLs -> /blogs/<slug>.
 *
 * Posts used to live at the site root (orb-itworks.com/<slug>) and now live
 * under /blogs/. Google still holds links to the old addresses and reported
 * them as 404s in Search Console, e.g.
 *   /what-is-n8n-and-how-is-it-used-for-ai-automation
 *   /is-keyword-cannibalization-hurting-your-seo
 *
 * This catch-all only ever sees single-segment paths that no real route claims:
 * static routes (/about, /blogs, /contact...) and files in public/ always win
 * over a dynamic segment. If the segment is a published post's slug it answers
 * with a 308 permanent redirect, which passes the old URL's ranking to the new
 * one; anything else is the same 404 it was before this file existed.
 *
 * Looked up against the live posts rather than a hardcoded list, so every post
 * published in future is covered without touching this file.
 */
export default async function LegacyBlogRedirect({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPost(decodeURIComponent(slug));
  if (!post) notFound();
  permanentRedirect(`/blogs/${post.slug}`);
}
