import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { ActivatedRouteSnapshot, RouterStateSnapshot, TitleStrategy } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import { Subscription, combineLatest, of } from 'rxjs';

const SITE_NAME = 'Horizon';

/**
 * Sets the page title and meta description from translation keys: the route
 * `title` and `data.descriptionKey`. Updates them when the language changes.
 */
@Injectable({ providedIn: 'root' })
export class PageMetaStrategy extends TitleStrategy {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly transloco = inject(TranslocoService);
  private translations?: Subscription;

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const titleKey = this.buildTitle(snapshot);
    const descriptionKey = findDescriptionKey(snapshot.root);

    this.translations?.unsubscribe();
    this.translations = combineLatest([
      this.translate(titleKey),
      this.translate(descriptionKey),
    ]).subscribe(([title, description]) => {
      this.title.setTitle(title ? `${title} | ${SITE_NAME}` : SITE_NAME);
      this.setDescription(description);
    });
  }

  private translate(key: string | undefined) {
    return key ? this.transloco.selectTranslate<string>(key) : of(undefined);
  }

  private setDescription(description: string | undefined): void {
    if (description) {
      this.meta.updateTag({ name: 'description', content: description });
    } else {
      this.meta.removeTag('name="description"');
    }
  }
}

function findDescriptionKey(root: ActivatedRouteSnapshot): string | undefined {
  let route = root;
  while (route.firstChild) {
    route = route.firstChild;
  }
  return route.data['descriptionKey'];
}
