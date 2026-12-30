import { HttpParams } from '@angular/common/http';

import { PagedResult } from '../../../core/api/paged-result.model';
import { PriceRange, parsePriceRange } from '../models/price-range';
import { ProductFilterOptions } from '../models/product-list.model';
import { NamedSlug, PRODUCT_CATEGORIES, PRODUCT_STATUSES, Product } from '../models/product.model';

/** Does what the API will do for GET /products (docs/api-contract.md). */
export function searchProducts(
  products: readonly Product[],
  params: HttpParams,
): PagedResult<Product> {
  const wanted = knownFilterValues(products, params);
  const priceRange = parsePriceRange(params.get('price') ?? undefined);
  const isFeaturedOnly = params.get('featured') === 'true';
  const matches = products.filter(
    (product) =>
      matchesFilters(product, wanted) &&
      isInRange(product.price, priceRange) &&
      matchesSearch(product, params.get('q') ?? '') &&
      (product.isFeatured || !isFeaturedOnly),
  );
  const sorted = sortProducts(matches, params.get('sort'));

  const pageSize = Number(params.get('pageSize')) || 12;
  const pageCount = Math.max(1, Math.ceil(sorted.length / pageSize));
  const page = Math.min(Math.max(1, Number(params.get('page')) || 1), pageCount);
  const start = (page - 1) * pageSize;

  return {
    items: sorted.slice(start, start + pageSize),
    page,
    pageSize,
    totalCount: sorted.length,
  };
}

const MAX_RELATED = 4;

/** Same series first, then same category, newest first; undefined for an unknown slug. */
export function findRelatedProducts(
  products: readonly Product[],
  slug: string,
): readonly Product[] | undefined {
  const current = products.find((product) => product.slug === slug);
  if (!current) {
    return undefined;
  }
  const others = sortProducts(products, null).filter((product) => product !== current);
  const isSameSeries = (product: Product) =>
    current.series !== undefined && product.series?.slug === current.series.slug;
  const sameCategory = others.filter(
    (product) => product.category === current.category && !isSameSeries(product),
  );
  return [...others.filter(isSameSeries), ...sameCategory].slice(0, MAX_RELATED);
}

export function listFilterOptions(products: readonly Product[]): ProductFilterOptions {
  const grades = products.flatMap((product) => product.grade ?? []);
  return {
    brands: uniqueByName(products.map((product) => product.brand)),
    series: uniqueByName(products.flatMap((product) => product.series ?? [])),
    grades: [...new Set(grades)].sort(),
    maxPrice: Math.max(...products.map((product) => product.price)),
  };
}

/** The wanted values of each filter, without the ones that do not exist. */
function knownFilterValues(
  products: readonly Product[],
  params: HttpParams,
): Record<string, readonly string[]> {
  const { brands, series, grades } = listFilterOptions(products);
  const known: Record<string, readonly string[]> = {
    category: PRODUCT_CATEGORIES,
    brand: brands.map(({ slug }) => slug),
    series: series.map(({ slug }) => slug),
    grade: grades.map((grade) => grade.toLowerCase()),
    status: PRODUCT_STATUSES,
  };
  return Object.fromEntries(
    Object.entries(known).map(([key, values]) => [
      key,
      values.filter((value) => params.getAll(key)?.includes(value)),
    ]),
  );
}

/** Any value within one filter, all filters combined. */
function matchesFilters(product: Product, wanted: Record<string, readonly string[]>): boolean {
  const values: Record<string, string | undefined> = {
    category: product.category,
    brand: product.brand.slug,
    series: product.series?.slug,
    grade: product.grade?.toLowerCase(),
    status: product.status,
  };
  return Object.entries(values).every(([key, value]) => {
    return wanted[key].length === 0 || (value !== undefined && wanted[key].includes(value));
  });
}

function isInRange(price: number, range: PriceRange | undefined): boolean {
  return !range || (price >= range.from && price <= (range.to ?? Infinity));
}

function matchesSearch(product: Product, search: string): boolean {
  const text = simplify([product.name, product.brand.name, product.series?.name].join(' '));
  return simplify(search)
    .split(/\s+/)
    .every((word) => text.includes(word));
}

/** Lowercase, without Vietnamese accents. */
function simplify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replaceAll('đ', 'd')
    .trim();
}

function sortProducts(products: readonly Product[], sort: string | null): Product[] {
  switch (sort) {
    case 'price_asc':
      return [...products].sort((a, b) => a.price - b.price);
    case 'price_desc':
      return [...products].sort((a, b) => b.price - a.price);
    default:
      return [...products].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
}

function uniqueByName(items: readonly NamedSlug[]): NamedSlug[] {
  return [...new Map(items.map((item) => [item.slug, item])).values()].sort((a, b) =>
    a.name.localeCompare(b.name),
  );
}
