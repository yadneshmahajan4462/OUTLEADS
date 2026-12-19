/** Per-page head tags: title, description and their share-card twins. */
export function pageMeta(title: string, description: string, options?: { noindex?: boolean }) {
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(options?.noindex ? [{ name: "robots", content: "noindex" }] : []),
    ],
  };
}
