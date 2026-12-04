import fs from "node:fs";
import path from "node:path";
import {
  CategoriesListSchema,
  CertificationsListSchema,
  CompanySchema,
  ProductsListSchema,
} from "../src/lib/schemas";

const rootDir = process.cwd();
const dataDir = path.join(rootDir, "data");
const publicDir = path.join(rootDir, "public");

function readJson(filename: string): unknown {
  const filePath = path.join(dataDir, filename);
  const raw = fs.readFileSync(filePath, "utf-8");
  return JSON.parse(raw) as unknown;
}

function assertFileExists(publicPath: string, context: string): void {
  const rel = publicPath.startsWith("/") ? publicPath.slice(1) : publicPath;
  const fullPath = path.join(publicDir, rel);
  if (!fs.existsSync(fullPath)) {
    throw new Error(`Missing public asset "${publicPath}" referenced by ${context}`);
  }
}

function main(): void {
  const company = CompanySchema.parse(readJson("company.json"));
  const categories = CategoriesListSchema.parse(readJson("categories.json"));
  const certifications = CertificationsListSchema.parse(readJson("certifications.json"));
  const products = ProductsListSchema.parse(readJson("products.json"));

  // Ensure unique category slugs
  const categorySlugs = new Set<string>();
  for (const cat of categories) {
    if (categorySlugs.has(cat.slug)) {
      throw new Error(`Duplicate category slug: "${cat.slug}"`);
    }
    categorySlugs.add(cat.slug);
    assertFileExists(cat.image, `category:${cat.slug}`);
  }

  // Ensure certification image assets exist
  const certIds = new Set<string>();
  for (const cert of certifications) {
    if (certIds.has(cert.id)) {
      throw new Error(`Duplicate certification id: "${cert.id}"`);
    }
    certIds.add(cert.id);
    assertFileExists(cert.image, `certification:${cert.id}`);
  }

  // Ensure unique product slugs, known categories, unique internalKeys, valid images
  const productSlugs = new Set<string>();
  const categoryCounts = new Map<string, number>();
  for (const slug of categorySlugs) {
    categoryCounts.set(slug, 0);
  }

  // Track duplicate variant codes across variants (warning only per specification)
  const codeOccurrences = new Map<string, string[]>();

  for (const product of products) {
    if (productSlugs.has(product.slug)) {
      throw new Error(`Duplicate product slug: "${product.slug}"`);
    }
    productSlugs.add(product.slug);

    if (!categorySlugs.has(product.categorySlug)) {
      throw new Error(
        `Product "${product.slug}" references unknown categorySlug "${product.categorySlug}"`
      );
    }
    categoryCounts.set(
      product.categorySlug,
      (categoryCounts.get(product.categorySlug) ?? 0) + 1
    );

    for (const img of product.images) {
      assertFileExists(img.sm, `product:${product.slug}:sm`);
      assertFileExists(img.lg, `product:${product.slug}:lg`);
    }

    const internalKeys = new Set<string>();
    for (const variant of product.variants) {
      if (internalKeys.has(variant.internalKey)) {
        throw new Error(
          `Duplicate internalKey "${variant.internalKey}" inside product "${product.slug}"`
        );
      }
      internalKeys.add(variant.internalKey);

      if (variant.code.trim().length > 0) {
        const list = codeOccurrences.get(variant.code) ?? [];
        list.push(`${product.slug} [${variant.internalKey}]`);
        codeOccurrences.set(variant.code, list);
      }
    }
  }

  for (const [slug, count] of categoryCounts.entries()) {
    if (count === 0) {
      throw new Error(
        `Category "${slug}" has zero products. Hide or remove empty categories.`
      );
    }
  }

  assertFileExists("/images/placeholder-product.svg", "fallback placeholder");

  // Emit build-time warning (not failure) for duplicate variant codes (e.g. P1 Single/Double/Triple collisions)
  const collisions = Array.from(codeOccurrences.entries()).filter(
    ([, refs]) => refs.length > 1
  );
  if (collisions.length > 0) {
    console.warn(
      `\n[DATA WARNING] ${collisions.length} duplicate variant product code(s) detected (expected per catalogue P1 matrix without lumen letter; keyed internally by lumen + code):`
    );
    for (const [code, refs] of collisions) {
      console.warn(`  - ${code}: ${refs.join(", ")}`);
    }
    console.warn(
      "  TODO: Confirm unique product codes with client against approved product master.\n"
    );
  }

  console.info(
    `[validate-data] OK — ${company.brand} | ${categories.length} categories | ${products.length} products | ${certifications.length} certifications.`
  );
}

main();
