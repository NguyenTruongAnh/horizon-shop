import { IsActiveMatchOptions } from '@angular/router';

interface NavItem {
  path: string;
  labelKey: string;
  activeMatch: IsActiveMatchOptions;
}

const PATH_MATCH: IsActiveMatchOptions = {
  paths: 'subset',
  queryParams: 'ignored',
  matrixParams: 'ignored',
  fragment: 'ignored',
};

export const MAIN_NAV: readonly NavItem[] = [
  { path: '/', labelKey: 'common.nav.home', activeMatch: { ...PATH_MATCH, paths: 'exact' } },
  { path: '/products', labelKey: 'common.nav.products', activeMatch: PATH_MATCH },
  { path: '/guide', labelKey: 'common.nav.guide', activeMatch: PATH_MATCH },
  { path: '/contact', labelKey: 'common.nav.contact', activeMatch: PATH_MATCH },
];
