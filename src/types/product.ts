export type ProductCategory =
  | "Household Cleaning"
  | "Home Fragrance"
  | "Disinfecting and Cleaning"
  | "Personal Care"
  | "Hair Care";

export interface Product {
  id: string;
  name: string;
  slug: string;
  category: ProductCategory;
  shortDescription: string;
  description: string;
  images: {
    studio: string;
    lifestyle: string;
    alt: string;
  };
  availableSizes: string[];
  price?: number;
  currency?: string;
  usageInstructions?: string;
  highlights: string[];
}
