/** API values. Add a new category or status here. */
export const PRODUCT_CATEGORIES = ['model_kit', 'figure', 'action_figure', 'other'] as const;
export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export const PRODUCT_STATUSES = ['in_stock', 'pre_order', 'sold_out'] as const;
export type ProductStatus = (typeof PRODUCT_STATUSES)[number];

/** A brand or a series. */
export interface NamedSlug {
  slug: string;
  name: string;
}

export interface ProductImage {
  url: string;
  alt: string;
  width: number;
  height: number;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  /** Whole VND. */
  price: number;
  /** The first one is the cover. */
  images: readonly ProductImage[];
  category: ProductCategory;
  brand: NamedSlug;
  series?: NamedSlug;
  /** As shown: HG. The filter uses it in lowercase. */
  grade?: string;
  scale?: string;
  status: ProductStatus;
  /** ISO 8601. */
  createdAt: string;
  isFeatured: boolean;
  /** Markdown. */
  description?: string;
}
