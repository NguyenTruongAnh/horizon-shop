import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { LucideSearch } from '@lucide/angular';
import { TranslocoPipe } from '@jsverse/transloco';
import { filter, map } from 'rxjs';

@Component({
  selector: 'app-search-form',
  imports: [LucideSearch, TranslocoPipe],
  templateUrl: './search-form.component.html',
  styleUrl: './search-form.component.scss',
})
export class SearchFormComponent {
  private readonly router = inject(Router);

  /** The search in the URL, so the box shows what the page lists. */
  protected readonly currentQuery = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map(() => this.queryInUrl()),
    ),
    { initialValue: this.queryInUrl() },
  );

  protected search(event: Event, query: string): void {
    event.preventDefault();
    const q = query.trim();
    void this.router.navigate(['/products'], { queryParams: q ? { q } : {} });
  }

  private queryInUrl(): string {
    return this.router.parseUrl(this.router.url).queryParamMap.get('q')?.trim() ?? '';
  }
}
