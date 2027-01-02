import { IsActiveMatchOptions } from '@angular/router';

export interface NavItem {
  path: string;
  labelKey: string;
  activeMatch: IsActiveMatchOptions;
  /** Another page of the same section: the item is marked there too. */
  relatedPath?: string;
}

export const PATH_MATCH: IsActiveMatchOptions = {
  paths: 'subset',
  queryParams: 'ignored',
  matrixParams: 'ignored',
  fragment: 'ignored',
};

export const MAIN_NAV: readonly NavItem[] = [
  { path: '/', labelKey: 'common.nav.home', activeMatch: { ...PATH_MATCH, paths: 'exact' } },
  { path: '/products', labelKey: 'common.nav.products', activeMatch: PATH_MATCH },
  {
    path: '/guide',
    labelKey: 'common.nav.guide',
    activeMatch: PATH_MATCH,
    relatedPath: '/brands',
  },
  { path: '/contact', labelKey: 'common.nav.contact', activeMatch: PATH_MATCH },
];
