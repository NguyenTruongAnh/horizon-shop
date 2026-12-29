import { IsActiveMatchOptions, Params } from '@angular/router';

interface NavItem {
  path: string;
  queryParams?: Params;
  activeMatch: IsActiveMatchOptions;
}

const PATH_MATCH: IsActiveMatchOptions = {
  paths: 'subset',
  queryParams: 'ignored',
  matrixParams: 'ignored',
  fragment: 'ignored',
};

export const MAIN_NAV: readonly (NavItem & { labelKey: string })[] = [
  { path: '/', labelKey: 'common.nav.home', activeMatch: { ...PATH_MATCH, paths: 'exact' } },
  { path: '/products', labelKey: 'common.nav.products', activeMatch: PATH_MATCH },
  { path: '/contact', labelKey: 'common.nav.contact', activeMatch: PATH_MATCH },
];

/** Shortcuts to filtered product lists. Brand and series names are not translated. */
export const SHORTCUT_NAV: readonly (NavItem & { name: string })[] = [
  {
    path: '/products',
    queryParams: { series: 'gundam' },
    name: 'Gundam',
    activeMatch: { ...PATH_MATCH, queryParams: 'subset' },
  },
  {
    path: '/products',
    queryParams: { brand: 'kotobukiya' },
    name: 'Kotobukiya',
    activeMatch: { ...PATH_MATCH, queryParams: 'subset' },
  },
];
