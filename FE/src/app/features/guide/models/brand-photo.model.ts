/** A product of the shop that stands for its brand. */
export interface BrandPhoto {
  imageUrl: string;
  productName: string;
  productSlug: string;
}

/** By brand slug. Null when the brand has no photo. */
export type BrandPhotos = ReadonlyMap<string, BrandPhoto | null>;
