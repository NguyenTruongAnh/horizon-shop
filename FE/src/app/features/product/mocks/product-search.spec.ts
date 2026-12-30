import { HttpParams } from '@angular/common/http';

import { CATALOG_MENU } from '../config/catalog-menu';
import { NO_FILTERS, keepKnownFilters } from '../models/product-filters.model';
import { PRODUCT_CATEGORIES, PRODUCT_STATUSES } from '../models/product.model';
import { findRelatedProducts, listFilterOptions, searchProducts } from './product-search';
import { PRODUCTS } from './products';

describe('product mock data', () => {
  const search = (query: string) => searchProducts(PRODUCTS, new HttpParams({ fromString: query }));
  const slugs = (query: string) => search(query).items.map((product) => product.slug);

  it('has 30 products with every category and status', () => {
    expect(PRODUCTS).toHaveLength(30);
    expect(new Set(PRODUCTS.map((product) => product.slug)).size).toBe(30);
    expect(new Set(PRODUCTS.map((product) => product.category)).size).toBe(
      PRODUCT_CATEGORIES.length,
    );
    expect(new Set(PRODUCTS.map((product) => product.status)).size).toBe(PRODUCT_STATUSES.length);
  });

  it('returns the newest 12 products first', () => {
    const { items, totalCount } = search('');

    expect(items).toHaveLength(12);
    expect(items[0].slug).toBe('figma-link');
    expect(totalCount).toBe(30);
  });

  it('returns only featured products on request, newest first', () => {
    const { items } = search('featured=true&pageSize=8');

    expect(items.length).toBeGreaterThan(0);
    expect(items.every((product) => product.isFeatured)).toBe(true);
    const dates = items.map((product) => product.createdAt);
    expect(dates).toEqual([...dates].sort().reverse());
  });

  it('accepts any value within a filter and combines the filters', () => {
    const { items } = search('grade=hg&grade=rg&status=sold_out');

    expect(items.map((product) => product.grade).sort()).toEqual(['HG', 'RG']);
  });

  it('filters by price, both ends included', () => {
    const prices = (query: string) =>
      search(`${query}&pageSize=50`).items.map((product) => product.price);

    expect(prices('price=420000-1050000')).toEqual(expect.arrayContaining([420_000, 1_050_000]));
    expect(prices('price=2000000-').every((price) => price >= 2_000_000)).toBe(true);
    expect(prices('price=0-500000').every((price) => price <= 500_000)).toBe(true);
  });

  it.each(['abc', '5', '2-1', '0-'])('ignores the price range %s', (range) => {
    expect(search(`price=${range}`).totalCount).toBe(30);
  });

  it('ignores filter values that do not exist', () => {
    expect(search('brand=khongco&grade=xx&status=foo').totalCount).toBe(30);
    expect(search('grade=hg&grade=xx').totalCount).toBe(search('grade=hg').totalCount);
  });

  // An unknown value would be ignored, so the entry would show other products.
  it('knows every value of the catalog menu', () => {
    const options = listFilterOptions(PRODUCTS);
    const entries = CATALOG_MENU.flatMap((group) => [group, ...group.items]);

    for (const { filters } of entries) {
      const { brand = [], series = [], grade = [] } = filters;
      const wanted = {
        ...NO_FILTERS,
        brand: [brand].flat(),
        series: [series].flat(),
        grade: [grade].flat(),
      };
      expect(keepKnownFilters(wanted, options)).toEqual(wanted);
    }
  });

  it('searches the name, brand and series without case or accents', () => {
    expect(slugs('q=DANBOARD kaiyodo')).toEqual(['revoltech-danboard']);
    expect(slugs('q=éxia').sort()).toEqual(['hg-gundam-exia', 'rg-gundam-exia']);
  });

  it('sorts by price', () => {
    expect(slugs('sort=price_asc')[0]).toBe('gundam-decal-sheet');
    expect(slugs('sort=price_desc')[0]).toBe('pg-unicorn-gundam');
  });

  it('returns the last page when the page is past the end', () => {
    const { page, items } = search('page=99');

    expect(page).toBe(3);
    expect(items).toHaveLength(6);
  });

  it('relates products of the same series first, then of the same category', () => {
    const related = (slug: string) =>
      findRelatedProducts(PRODUCTS, slug)?.map((product) => product.slug);

    // The only other MAFEX first, then the newest action figures.
    expect(related('mafex-batman')).toEqual([
      'mafex-amazing-spider-man-2',
      'figma-link',
      'sh-figuarts-super-saiyan-trunks',
      'revoltech-danboard',
    ]);
    expect(related('gundam-decal-sheet')).toEqual([]);
    expect(related('khong-co')).toBeUndefined();
  });

  it('lists each filter option once', () => {
    const { brands, grades } = listFilterOptions(PRODUCTS);

    expect(brands.filter((brand) => brand.slug === 'bandai')).toHaveLength(1);
    expect(grades).toEqual(['HG', 'MG', 'PG', 'RG', 'SD']);
  });
});
