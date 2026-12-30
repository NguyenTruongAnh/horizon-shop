import { DOCUMENT, inject } from '@angular/core';
import { ActivatedRouteSnapshot, ViewTransitionInfo } from '@angular/router';

const SAME_PAGE_CLASS = 'is-same-page';

/**
 * No animation when only the query params change, such as a filter. The class is
 * used in _base.scss: skipTransition() would log an error in development.
 */
export function disableSamePageTransition({ transition, from, to }: ViewTransitionInfo): void {
  if (toPath(from) === toPath(to)) {
    const { classList } = inject(DOCUMENT).documentElement;
    classList.add(SAME_PAGE_CLASS);
    void transition.finished.finally(() => classList.remove(SAME_PAGE_CLASS));
  }
}

function toPath(root: ActivatedRouteSnapshot): string {
  const segments: string[] = [];
  for (let route: ActivatedRouteSnapshot | null = root; route; route = route.firstChild) {
    segments.push(...route.url.map((segment) => segment.path));
  }
  return segments.join('/');
}
