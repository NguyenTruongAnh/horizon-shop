import { PRODUCT_CATEGORY_LABELS } from '../../config/product-category';
import { PRODUCT_STATUS_CONFIG } from '../../config/product-status';
import { ProductFilterOptions } from '../../models/product-list.model';
import { FilterKey } from '../../models/product-filters.model';
import { NamedSlug, PRODUCT_CATEGORIES, PRODUCT_STATUSES } from '../../models/product.model';

export interface FilterOption {
  value: string;
  /** A translation key, or a name from the API that stays as it is. */
  labelKey?: string;
  labelParams?: Record<string, string>;
  name?: string;
}

export interface FilterGroup {
  key: FilterKey;
  labelKey: string;
  /** Empty for the price, which has a slider. */
  options: readonly FilterOption[];
}

export function buildFilterGroups(options: ProductFilterOptions | undefined): FilterGroup[] {
  const groups: FilterGroup[] = [
    {
      key: 'status',
      labelKey: 'product.filter.status',
      options: PRODUCT_STATUSES.map((value) => ({
        value,
        labelKey: PRODUCT_STATUS_CONFIG[value].labelKey,
      })),
    },
    {
      key: 'category',
      labelKey: 'product.filter.category',
      options: PRODUCT_CATEGORIES.map((value) => ({
        value,
        labelKey: PRODUCT_CATEGORY_LABELS[value],
      })),
    },
    { key: 'price', labelKey: 'product.filter.price', options: [] },
    {
      key: 'grade',
      labelKey: 'product.filter.grade',
      options: (options?.grades ?? []).map((name) => ({ value: name.toLowerCase(), name })),
    },
    { key: 'brand', labelKey: 'product.filter.brand', options: toOptions(options?.brands) },
    { key: 'series', labelKey: 'product.filter.series', options: toOptions(options?.series) },
  ];
  return groups.filter(({ key, options: values }) => key === 'price' || values.length > 0);
}

function toOptions(items: readonly NamedSlug[] = []): FilterOption[] {
  return items.map(({ slug, name }) => ({ value: slug, name }));
}
