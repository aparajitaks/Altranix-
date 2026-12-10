export function getProductBrandName(productLine: string): string {
  if (productLine === "ALTRANIX") return "ALTRANIX®";
  if (productLine === "Altracath") return "AltraCath™";
  return `${productLine}™`;
}

export function getProductTitleWithoutBrand(title: string, productLine: string): string {
  const prefix = new RegExp(`^${productLine}(?:™|®)?\\s*`, "i");
  return title.replace(prefix, "") || title;
}
