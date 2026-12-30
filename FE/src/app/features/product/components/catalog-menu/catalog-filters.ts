import { CatalogFilters, CatalogGroup } from '../../models/catalog.model';
import { ProductFilters } from '../../models/product-filters.model';

const CATALOG_KEYS = ['category', 'brand', 'series', 'grade'] as const;

/** Whether the list shows exactly what a menu entry links to. */
export function isExactMatch(entry: CatalogFilters, current: ProductFilters): boolean {
  const hasOtherFilters = current.q !== '' || current.status.length > 0 || current.price.length > 0;
  return !hasOtherFilters && CATALOG_KEYS.every((key) => isOnlyValue(entry[key], current[key]));
}

/** The group that contains the current filters, even if no entry matches exactly. */
export function findActiveGroup(
  groups: readonly CatalogGroup[],
  current: ProductFilters,
): CatalogGroup | undefined {
  return groups.find((group) =>
    CATALOG_KEYS.every(
      (key) => !group.filters[key] || isOnlyValue(group.filters[key], current[key]),
    ),
  );
}

function isOnlyValue(value: string | undefined, selected: readonly string[]): boolean {
  return value ? selected.length === 1 && selected[0] === value : selected.length === 0;
}
