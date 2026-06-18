import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/games", "/categories", "/blog", "/about", "/contact"],
        disallow: ["/api/", "/admin/"],
      },
    ],
    sitemap: "https://gameportal.vercel.app/sitemap.xml",
  };
}
