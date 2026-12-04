import type { MetadataRoute } from "next";
import { getCategories, getProducts, getSiteUrl } from "@/lib/data";

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();
  const categories = getCategories();
  const products = getProducts();
  const now = new Date();

  const staticRoutes = [
    "",
    "/products",
    "/all-categories",
    "/enquiry",
    "/about",
    "/quality",
    "/contact",
    "/privacy-policy",
    "/terms-conditions",
    "/disclaimer",
  ].map((route) => ({
    url: `${siteUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1.0 : route === "/products" ? 0.9 : 0.7,
  }));

  const categoryRoutes = categories.map((cat) => ({
    url: `${siteUrl}/products/category/${cat.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const productRoutes = products.map((product) => ({
    url: `${siteUrl}/products/${product.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.85,
  }));

  return [...staticRoutes, ...categoryRoutes, ...productRoutes];
}
