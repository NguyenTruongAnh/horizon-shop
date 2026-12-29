/** Filters a catalog menu entry can set. Same names as the query params of /products. */
export interface CatalogFilters {
  category?: string;
  brand?: string;
  series?: string;
  grade?: string;
}

export interface CatalogItem {
  /** Brand, series or grade name: shown as is, not translated. */
  name: string;
  filters: CatalogFilters;
}

export interface CatalogGroup {
  id: string;
  labelKey: string;
  /** Filters of the whole group, used by its "All ..." link. */
  filters: CatalogFilters;
  items: readonly CatalogItem[];
}
