import { PRODUCT_CATEGORY_LABELS } from '../../config/product-category';
import { GRADE_NAMES } from '../../config/product-grade';
import { Product } from '../../models/product.model';

export interface ProductSpec {
  labelKey: string;
  /** A name from the API, or a translation key. */
  value?: string;
  valueKey?: string;
  /** Lists the products that share this value. */
  queryParams?: Record<string, string>;
}

/** Rows of the specs table. Fields the product does not have are left out. */
export function listSpecs({ brand, series, grade, scale, category }: Product): ProductSpec[] {
  const gradeName = grade && GRADE_NAMES[grade];
  const specs: (ProductSpec | undefined)[] = [
    {
      labelKey: 'product.filter.brand',
      value: brand.name,
      queryParams: { brand: brand.slug },
    },
    series && {
      labelKey: 'product.filter.series',
      value: series.name,
      queryParams: { series: series.slug },
    },
    grade
      ? {
          labelKey: 'product.filter.grade',
          value: gradeName ? `${grade} (${gradeName})` : grade,
          queryParams: { grade: grade.toLowerCase() },
        }
      : undefined,
    scale ? { labelKey: 'product.detail.scale', value: scale } : undefined,
    {
      labelKey: 'product.filter.category',
      valueKey: PRODUCT_CATEGORY_LABELS[category],
      queryParams: { category },
    },
  ];
  return specs.filter((spec) => spec !== undefined);
}
