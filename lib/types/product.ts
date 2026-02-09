export type ScentFamily =
  | "oud"
  | "floral"
  | "citrus"
  | "vanilla"
  | "oriental"
  | "woody"
  | "gourmand"
  | "fresh";

export interface Product {
  id: string;
  slug: string;
  name: string;
  brand: string;
  family: ScentFamily;
  category: string[];
  launchYear?: number;
  perfumer?: string;
  description: string;

  topNotes: string[];
  middleNotes: string[];
  baseNotes: string[];

  price: number;
  originalPrice?: number;
  stock: number;
  isNew: boolean;
  isLimited: boolean;

  images: {
    bottle: string;
    packaging: string;
    artistic: string;
    inBox: string;
    aura: string;
    video?: string;
  };

  collection?: string;
  featured: boolean;
}

export type CollectionType = "brand" | "scent-family" | "occasion" | "seasonal";

export interface Collection {
  id: string;
  name: string;
  type: CollectionType;
  description: string;
  products: string[];
  images: {
    hero: string;
    thumbnail: string;
    video?: string;
  };
}

