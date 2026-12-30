import { provideHttpClient } from '@angular/common/http';
import { ApplicationInitStatus } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of, throwError } from 'rxjs';

import { MOCK_PROVIDERS } from '../../../../core/api/mock.providers.mock';
import { provideI18n } from '../../../../core/i18n/provide-i18n';
import { ProductApi } from '../../../product/public-api';
import { HomePageComponent } from './home-page.component';

describe('HomePageComponent', () => {
  let fixture: ComponentFixture<HomePageComponent>;
  let page: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideHttpClient(), MOCK_PROVIDERS, provideI18n()],
    });
    // TestBed does not wait for app initializers, which load the translations.
    await TestBed.inject(ApplicationInitStatus).donePromise;
  });

  async function openPage(): Promise<void> {
    fixture = TestBed.createComponent(HomePageComponent);
    page = fixture.nativeElement;
    await fixture.whenStable();
  }

  const headings = () =>
    [...page.querySelectorAll('.home-page__heading')].map((el) => el.textContent?.trim());
  const links = (section: string) =>
    [...page.querySelectorAll(`[aria-labelledby=${section}-heading] a.product-card__link`)].map(
      (link) => link.getAttribute('href'),
    );

  it('shows the banner, the 6 newest products and the featured ones', async () => {
    await openPage();

    expect(page.querySelector('app-home-banner a')?.getAttribute('href')).toBe('/products');
    expect(headings()).toEqual(['Sản phẩm mới', 'Sản phẩm nổi bật']);
    expect(links('newest')).toHaveLength(6);
    expect(links('newest')[0]).toBe('/products/figma-link');
    expect(links('featured')).toHaveLength(6);
    // Featured too, but already among the newest.
    expect(links('newest')).toContain('/products/mg-sazabi-ver-ka');
    expect(links('featured')).not.toContain('/products/mg-sazabi-ver-ka');
  });

  it('hides a list without products', async () => {
    vi.spyOn(TestBed.inject(ProductApi), 'getFeaturedProducts').mockReturnValue(of([]));
    await openPage();

    expect(headings()).toEqual(['Sản phẩm mới']);
  });

  it('shows one retry when loading fails, then progress and the products', async () => {
    const newest = vi
      .spyOn(TestBed.inject(ProductApi), 'getNewestProducts')
      .mockReturnValue(throwError(() => new Error('offline')));
    await openPage();
    expect(page.querySelectorAll('app-state-message')).toHaveLength(1);
    expect(page.querySelector('app-home-banner')).not.toBeNull();
    newest.mockRestore();

    page.querySelector<HTMLButtonElement>('.home-page__retry')!.click();
    fixture.detectChanges();
    expect(page.querySelector('app-state-message')).toBeNull();
    expect(page.querySelectorAll('app-product-card-skeleton')).toHaveLength(12);

    await fixture.whenStable();
    expect(links('newest')).toHaveLength(6);
  });

  it('opens the contact dialog with the product', async () => {
    await openPage();

    page.querySelector<HTMLButtonElement>('.product-card__button')!.click();
    await fixture.whenStable();

    const dialog = document.querySelector('[role=dialog]')!;
    expect(dialog.textContent).toContain('figma Link');
    dialog.querySelector<HTMLButtonElement>('.contact-dialog__close')!.click();
    await fixture.whenStable();
  });
});
