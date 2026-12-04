import { z } from "zod";

export const CompanySchema = z.object({
  brand: z.string().min(1),
  legalName: z.string().min(1),
  tagline: z.string().min(1),
  descriptor: z.string().min(1),
  services: z.array(z.string().min(1)).min(1),
  address: z.string().min(1),
  addressParts: z.object({
    street: z.string().min(1),
    locality: z.string().min(1),
    city: z.string().min(1),
    state: z.string().min(1),
    postalCode: z.string().min(1),
    country: z.string().min(1),
  }),
  phone: z.string().min(1),
  whatsappNumber: z.string().regex(/^\d+$/),
  emails: z.array(z.string().email()).min(1),
  domain: z.string().min(1),
  alternateDomains: z.array(z.string().min(1)).optional().default([]),
  gstin: z.string().min(1),
  mdLicenceNumber: z.string().optional().default(""),
  businessHours: z.string().optional().default(""),
  heroHeadline: z.string().min(1),
  heroSubline: z.string().min(1),
  professionalNotice: z.string().min(1),
});

export type CompanyInfo = z.infer<typeof CompanySchema>;

export const CertificationSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  subtitle: z.string().min(1),
  description: z.string().min(1),
  badgeText: z.string().min(1),
  image: z.string().startsWith("/"),
  imageAlt: z.string().min(1),
});

export type CertificationItem = z.infer<typeof CertificationSchema>;
export const CertificationsListSchema = z.array(CertificationSchema).min(1);

export const CategorySchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  shortDescription: z.string().min(1),
  description: z.string().min(1),
  image: z.string().startsWith("/"),
  imageAlt: z.string().min(1),
  iconName: z.string().min(1),
  productLines: z.array(z.string().min(1)).min(1),
});

export type Category = z.infer<typeof CategorySchema>;
export const CategoriesListSchema = z.array(CategorySchema).min(1);

export const ProductImageSchema = z.object({
  sm: z.string().startsWith("/"),
  lg: z.string().startsWith("/"),
  alt: z.string().min(1),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  isPlaceholder: z.boolean().default(false),
});

export type ProductImage = z.infer<typeof ProductImageSchema>;

export const SpecItemSchema = z.object({
  label: z.string().min(1),
  value: z.string().min(1),
});

export const VariantColumnSchema = z.object({
  key: z.string().min(1),
  label: z.string().min(1),
  type: z.enum(["text", "color"]).default("text"),
});

export const ProductVariantSchema = z.object({
  internalKey: z.string().min(1),
  code: z.string(),
  enquiryLabel: z.string().min(1),
  lumen: z.string().optional().default(""),
  type: z.string().optional().default(""),
  colorName: z.string().optional().default(""),
  colorHex: z.string().optional().default(""),
  attributes: z.record(z.string(), z.string()),
});

export type ProductVariant = z.infer<typeof ProductVariantSchema>;

export const ProductLineEnum = z.enum([
  "Altracath",
  "AltraFlow",
  "AltraCore",
  "ALTRANIX",
]);

export type ProductLine = z.infer<typeof ProductLineEnum>;

export const ProductSchema = z.object({
  id: z.string().min(1),
  slug: z.string().min(1),
  name: z.string().min(1),
  displayTitle: z.string().min(1),
  productLine: ProductLineEnum,
  categorySlug: z.string().min(1),
  featured: z.boolean(),
  shortDescription: z.string().min(1),
  overview: z.string().min(1),
  features: z.array(z.string().min(1)).min(1),
  indications: z.array(z.string().min(1)).optional().default([]),
  clinicalClaims: z.array(z.string().min(1)).optional().default([]),
  kitContents: z.array(z.string().min(1)).optional().default([]),
  packContents: z.array(z.string().min(1)).optional().default([]),
  storageInfo: z.string().optional().default(""),
  sterilization: z.string().optional().default(""),
  packaging: z.string().optional().default(""),
  codeFormat: z.string().optional().default(""),
  masterConfirmNote: z.string().optional().default(""),
  tags: z.array(z.string().min(1)).min(1),
  images: z.array(ProductImageSchema).min(1),
  specs: z.array(SpecItemSchema).min(1),
  variantColumns: z.array(VariantColumnSchema).min(1),
  variants: z.array(ProductVariantSchema).min(1),
});

export type Product = z.infer<typeof ProductSchema>;
export const ProductsListSchema = z.array(ProductSchema).min(1);

export const CustomerTypeValues = [
  "Hospital",
  "Dialysis Centre",
  "Distributor",
  "Pharmacy",
  "Other",
] as const;

export const UrgencyValues = [
  "Standard (7–14 days)",
  "Urgent (2–5 days)",
  "Bulk / Institutional Tender",
] as const;

export const EnquiryItemSchema = z.object({
  internalKey: z.string().min(1),
  productSlug: z.string().min(1),
  productName: z.string().min(1),
  productLine: z.string().min(1),
  variantCode: z.string(),
  variantLabel: z.string().min(1),
  quantity: z.number().int().min(1).max(100000),
});

export type EnquiryItem = z.infer<typeof EnquiryItemSchema>;

export const EnquiryRequestSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your full name (at least 2 characters).")
    .max(120, "Name must be 120 characters or fewer."),
  organisation: z
    .string()
    .trim()
    .min(2, "Please enter your hospital, clinic, or organisation name.")
    .max(180, "Organisation name must be 180 characters or fewer."),
  customerType: z.enum(CustomerTypeValues, {
    errorMap: () => ({ message: "Please select an organisation type." }),
  }),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d\s()-]{8,20}$/, "Please enter a valid contact phone number."),
  email: z.string().trim().email("Please enter a valid email address."),
  city: z
    .string()
    .trim()
    .min(2, "Please enter your city.")
    .max(100, "City name must be 100 characters or fewer."),
  pincode: z
    .string()
    .trim()
    .regex(/^\d{6}$/, "Please enter a valid 6-digit Indian pincode."),
  urgency: z.enum(UrgencyValues, {
    errorMap: () => ({ message: "Please select a requirement timeline." }),
  }),
  message: z
    .string()
    .trim()
    .max(2000, "Message must be 2000 characters or fewer.")
    .optional()
    .default(""),
  items: z.array(EnquiryItemSchema).max(200).optional().default([]),
  enquiryType: z.enum(["quote", "contact"]).optional().default("quote"),
  website: z.string().max(200).optional().default(""),
});

export type EnquiryRequestInput = z.infer<typeof EnquiryRequestSchema>;
