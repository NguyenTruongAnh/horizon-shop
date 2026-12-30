import { Injectable, inject } from '@angular/core';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { Subscription, combineLatest, of } from 'rxjs';

import { PageMetaService } from './page-meta.service';

/**
 * Sets the page title and meta description from translation keys: the route
 * `title` and `data.descriptionKey`. Updates them when the language changes.
 * A route with `data.hasOwnMeta` calls PageMetaService itself, once it has its data.
 */
@Injectable({ providedIn: 'root' })
export class PageMetaStrategy extends TitleStrategy {
  private readonly pageMeta = inject(PageMetaService);
  private readonly transloco = inject(TranslocoService);
  private translations?: Subscription;

  override updateTitle(snapshot: RouterStateSnapshot): void {
    this.translations?.unsubscribe();
    const route = findActiveRoute(snapshot.root);
    if (route.data['hasOwnMeta']) {
      return;
    }
    const isUnknownPage = route.routeConfig?.path === '**';
    const path = isUnknownPage ? undefined : snapshot.url.split(/[?#]/)[0];
    this.translations = combineLatest([
      this.translate(this.buildTitle(snapshot)),
      this.translate(route.data['descriptionKey']),
    ]).subscribe(([title, description]) => this.pageMeta.set({ title, description, path }));
  }

  private translate(key: string | undefined) {
    return key ? this.transloco.selectTranslate<string>(key) : of(undefined);
  }
}

function findActiveRoute(root: ActivatedRouteSnapshot): ActivatedRouteSnapshot {
  let route = root;
  while (route.firstChild) {
    route = route.firstChild;
  }
  return route;
}
