import type { MetaDescriptor } from "react-router";
import type { PageInfo } from "../content/pages";
import { SITE_URL } from "./config";

export function pageMeta(page: PageInfo, jsonLd?: object): MetaDescriptor[] {
  const url = SITE_URL + page.path;
  const image = `${SITE_URL}/og/${page.og}.png`;
  return [
    { title: page.title },
    { name: "description", content: page.description },
    { property: "og:type", content: "website" },
    { property: "og:locale", content: "cs_CZ" },
    { property: "og:site_name", content: "Invest4Future" },
    { property: "og:title", content: page.title },
    { property: "og:description", content: page.description },
    { name: "twitter:card", content: "summary_large_image" },
    ...(SITE_URL
      ? [
          { tagName: "link" as const, rel: "canonical", href: url },
          { property: "og:url", content: url },
          { property: "og:image", content: image },
          { property: "og:image:width", content: "1200" },
          { property: "og:image:height", content: "630" },
        ]
      : []),
    ...(page.noindex || !SITE_URL ? [{ name: "robots", content: "noindex" }] : []),
    ...(jsonLd ? [{ "script:ld+json": jsonLd } as MetaDescriptor] : []),
  ];
}
