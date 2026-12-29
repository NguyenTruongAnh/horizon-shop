import { CatalogFilters, CatalogGroup } from '../../models/catalog.model';

const FILTER_KEYS = ['category', 'brand', 'series', 'grade'] as const;

export function hasSameFilters(a: CatalogFilters, b: CatalogFilters): boolean {
  return FILTER_KEYS.every((key) => a[key] === b[key]);
}

/** The group that contains the current filters, even if no entry matches exactly. */
export function findActiveGroup(
  groups: readonly CatalogGroup[],
  current: CatalogFilters,
): CatalogGroup | undefined {
  return groups.find((group) =>
    FILTER_KEYS.every((key) => !group.filters[key] || group.filters[key] === current[key]),
  );
}
