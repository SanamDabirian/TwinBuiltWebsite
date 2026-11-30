import { getCollection } from "astro:content";
import { splitEntryId, type Lang } from "./index";

/** Static paths for blog posts in one language ("<lang>/<slug>.md" -> slug). */
export async function blogPaths(lang: Lang) {
  const posts = await getCollection("blog");
  return posts
    .filter((post) => splitEntryId(post.id).lang === lang)
    .map((post) => ({ params: { slug: splitEntryId(post.id).slug }, props: { post } }));
}

/** Static paths for portfolio studies in one language. */
export async function portfolioPaths(lang: Lang) {
  const studies = await getCollection("portfolio");
  return studies
    .filter((study) => splitEntryId(study.id).lang === lang)
    .map((study) => ({ params: { slug: splitEntryId(study.id).slug }, props: { study } }));
}
