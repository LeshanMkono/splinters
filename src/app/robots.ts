import { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/admin/",
          "/dashboard/",
          "/login",
          "/register",
          "/auth/",
          "/api/",
        ],
      },
      {
        userAgent: "Googlebot",
        allow: "/",
        disallow: ["/admin/", "/dashboard/", "/login", "/register", "/auth/", "/api/"],
        crawlDelay: 0,
      },
    ],
    sitemap: "https://splinters.co.ke/sitemap.xml",
    host: "https://splinters.co.ke",
  };
}
