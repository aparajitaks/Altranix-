import companyRaw from "@data/company.json";
import categoriesRaw from "@data/categories.json";
import certificationsRaw from "@data/certifications.json";
import productsRaw from "@data/products.json";
import {
  CategoriesListSchema,
  CertificationsListSchema,
  CompanySchema,
  ProductsListSchema,
  type Category,
  type CertificationItem,
  type CompanyInfo,
  type Product,
} from "./schemas";

const companyData: CompanyInfo = CompanySchema.parse(companyRaw);
const categoriesData: Category[] = CategoriesListSchema.parse(categoriesRaw);
const certificationsData: CertificationItem[] =
  CertificationsListSchema.parse(certificationsRaw);
const productsData: Product[] = ProductsListSchema.parse(productsRaw);

export function getCompany(): CompanyInfo {
  return companyData;
}

export function getCategories(): Category[] {
  const counts = getCategoryProductCounts();
  // Defensive rule: hide any category with zero products
  return categoriesData.filter((c) => (counts.get(c.slug) ?? 0) > 0);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  return getCategories().find((c) => c.slug === slug);
}

export function getCertifications(): CertificationItem[] {
  return certificationsData;
}

export function getProducts(): Product[] {
  return productsData;
}

export function getFeaturedProducts(): Product[] {
  return productsData.filter((p) => p.featured);
}

export function getProductBySlug(slug: string): Product | undefined {
  return productsData.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return productsData.filter((p) => p.categorySlug === categorySlug);
}

export function getCategoryProductCounts(): Map<string, number> {
  const map = new Map<string, number>();
  for (const product of productsData) {
    map.set(product.categorySlug, (map.get(product.categorySlug) ?? 0) + 1);
  }
  return map;
}

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (raw && raw.length > 0) {
    return raw.replace(/\/+$/, "");
  }
  return `https://${companyData.domain}`;
}

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${companyData.whatsappNumber}?text=${encoded}`;
}

export interface SearchableEntry {
  productSlug: string;
  productName: string;
  productLine: string;
  categorySlug: string;
  categoryName: string;
  image: string;
  imageAlt: string;
  shortDescription: string;
  variantCodes: string[];
  tags: string[];
}

export function getSearchIndex(): SearchableEntry[] {
  const catMap = new Map(categoriesData.map((c) => [c.slug, c.name]));
  return productsData.map((p) => {
    const primaryImage = p.images[0];
    const codes = Array.from(
      new Set(p.variants.map((v) => v.code).filter((c) => c.trim().length > 0))
    );
    return {
      productSlug: p.slug,
      productName: p.name,
      productLine: p.productLine,
      categorySlug: p.categorySlug,
      categoryName: catMap.get(p.categorySlug) ?? p.categorySlug,
      image: primaryImage?.sm ?? "/images/placeholder-product.svg",
      imageAlt: primaryImage?.alt ?? p.name,
      shortDescription: p.shortDescription,
      variantCodes: codes,
      tags: p.tags,
    };
  });
}
