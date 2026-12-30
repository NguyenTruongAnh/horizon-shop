import { provideHttpClient } from '@angular/common/http';
import { ApplicationInitStatus, RESPONSE_INIT } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { TitleStrategy, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { throwError } from 'rxjs';

import { MOCK_PROVIDERS } from '../../../../core/api/mock.providers.mock';
import { provideI18n } from '../../../../core/i18n/provide-i18n';
import { PreferencesService } from '../../../../core/preferences/preferences.service';
import { PageMetaStrategy } from '../../../../core/seo/page-meta.strategy';
import { PRODUCT_ROUTES } from '../../product.routes';
import { ProductApi } from '../../services/product.api';

describe('ProductDetailPageComponent', () => {
  let harness: RouterTestingHarness;
  let page: HTMLElement;
  let responseInit: ResponseInit;

  async function openUrl(url: string): Promise<void> {
    await harness.navigateByUrl(url);
    await harness.fixture.whenStable();
    page = harness.routeNativeElement!;
  }

  beforeEach(async () => {
    localStorage.clear();
    responseInit = {};
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          [{ path: 'products', children: PRODUCT_ROUTES }],
          withComponentInputBinding(),
        ),
        provideHttpClient(),
        MOCK_PROVIDERS,
        provideI18n(),
        { provide: TitleStrategy, useExisting: PageMetaStrategy },
        { provide: RESPONSE_INIT, useValue: responseInit },
      ],
    });
    // TestBed does not wait for app initializers, which load the translations.
    await TestBed.inject(ApplicationInitStatus).donePromise;
    harness = await RouterTestingHarness.create();
  });

  const text = (selector: string) => page.querySelector(selector)?.textContent?.trim();
  const texts = (selector: string) =>
    [...page.querySelectorAll(selector)].map((element) => element.textContent?.trim());
  const canonical = () => document.querySelector('link[rel=canonical]')?.getAttribute('href');
  const jsonLd = () => document.querySelector('script[type="application/ld+json"]')?.textContent;

  it('shows the product, its specs and related products', async () => {
    await openUrl('/products/mg-sazabi-ver-ka');

    expect(text('h1')).toBe('MG 1/100 Sazabi Ver.Ka');
    expect(text('.product-detail__badge')).toBe('Đặt trước');
    expect(text('.product-detail__buy')).toBe('Đặt trước ngay');
    expect(texts('dd')).toEqual([
      'Bandai',
      'Gundam',
      'MG (Master Grade)',
      '1/100',
      'Mô hình lắp ráp',
    ]);
    expect(page.querySelectorAll('app-product-card')).toHaveLength(4);
    expect(responseInit.status).toBeUndefined();
  });

  it('leaves out specs, description and related products that do not exist', async () => {
    await openUrl('/products/gundam-decal-sheet');

    expect(texts('dt')).toEqual(['Hãng', 'Loại sản phẩm']);
    expect(page.querySelector('app-product-description')).toBeNull();
    expect(page.querySelector('app-related-products')).toBeNull();
    expect(page.querySelector('.product-gallery__thumbnails')).toBeNull();
    expect(page.querySelector('.product-gallery__arrow')).toBeNull();
  });

  it('describes the product to search engines, in the current language', async () => {
    await openUrl('/products/mg-sazabi-ver-ka');

    expect(TestBed.inject(Title).getTitle()).toBe('MG 1/100 Sazabi Ver.Ka | Horizon');
    expect(canonical()).toMatch(/^http.*\/products\/mg-sazabi-ver-ka$/);
    expect(JSON.parse(jsonLd()!)).toMatchObject({
      '@type': 'Product',
      offers: { price: 2_350_000, availability: 'https://schema.org/PreOrder' },
    });
    const description = () =>
      document.querySelector('meta[name=description]')?.getAttribute('content');
    expect(description()).toContain('Đặt trước');

    TestBed.inject(PreferencesService).setLanguage('en');
    // The other language is a lazy chunk.
    await vi.waitFor(() => expect(description()).toContain('Pre-order'));
  });

  it('removes the data of the product when leaving it', async () => {
    await openUrl('/products/mg-sazabi-ver-ka');
    await openUrl('/products?page=2');

    expect(TestBed.inject(Title).getTitle()).toBe('Sản phẩm | Horizon');
    expect(canonical()).toMatch(/\/products$/);
    expect(jsonLd()).toBeUndefined();
  });

  it('answers 404 for an unknown product', async () => {
    await openUrl('/products/khong-co');

    expect(text('h1')).toBe('Không tìm thấy trang');
    expect(responseInit.status).toBe(404);
    expect(canonical()).toBeUndefined();
  });

  it('offers a retry when loading fails', async () => {
    await openUrl('/products/mock:500');

    expect(text('app-state-message h2')).toBe('Không tải được dữ liệu');
    expect(text('app-state-message button')).toBe('Thử lại');
    expect(responseInit.status).toBeUndefined();
  });

  it('does not keep the data of the previous product when loading fails', async () => {
    await openUrl('/products/mg-sazabi-ver-ka');
    await openUrl('/products/mock:500');

    expect(TestBed.inject(Title).getTitle()).toBe('Không tải được dữ liệu | Horizon');
    expect(canonical()).toBeUndefined();
    expect(jsonLd()).toBeUndefined();
  });

  it('shows progress during a retry, then the product and the related ones', async () => {
    const api = TestBed.inject(ProductApi);
    const failure = () => throwError(() => new Error('offline'));
    const getProduct = vi.spyOn(api, 'getProduct').mockImplementation(failure);
    const getRelated = vi.spyOn(api, 'getRelatedProducts').mockImplementation(failure);
    await openUrl('/products/mg-sazabi-ver-ka');
    getProduct.mockRestore();
    getRelated.mockRestore();

    page.querySelector<HTMLButtonElement>('.product-detail__retry')!.click();
    harness.fixture.detectChanges();
    expect(page.querySelector('app-state-message')).toBeNull();
    expect(page.querySelector('app-product-detail-skeleton')).not.toBeNull();

    await harness.fixture.whenStable();
    expect(text('h1')).toBe('MG 1/100 Sazabi Ver.Ka');
    expect(page.querySelectorAll('app-product-card')).toHaveLength(4);
  });

  it('answers 404 for the old address of the filter options', async () => {
    await openUrl('/products/filter-options');

    expect(text('h1')).toBe('Không tìm thấy trang');
    expect(responseInit.status).toBe(404);
  });

  it('follows the scroll after choosing the image that is already shown', async () => {
    const current = () =>
      page.querySelector('.product-gallery__thumbnail[aria-current]')?.getAttribute('aria-label');
    await openUrl('/products/figma-link');
    const slides = page.querySelector<HTMLElement>('.product-gallery__slides')!;
    Object.defineProperty(slides, 'clientWidth', { value: 100 });

    page.querySelector<HTMLButtonElement>('.product-gallery__thumbnail')!.click();
    slides.scrollLeft = 100;
    slides.dispatchEvent(new Event('scroll'));
    await harness.fixture.whenStable();
    expect(current()).toBe('Xem ảnh 2');
  });

  it('marks the image where an interrupted move stopped', async () => {
    const current = () =>
      page.querySelector('.product-gallery__thumbnail[aria-current]')?.getAttribute('aria-label');
    await openUrl('/products/figma-link');
    const slides = page.querySelector<HTMLElement>('.product-gallery__slides')!;
    Object.defineProperty(slides, 'clientWidth', { value: 100 });

    page.querySelectorAll<HTMLButtonElement>('.product-gallery__thumbnail')[3].click();
    slides.scrollLeft = 100;
    slides.dispatchEvent(new Event('scrollend'));
    await harness.fixture.whenStable();
    expect(current()).toBe('Xem ảnh 2');
  });

  it('marks the chosen thumbnail and starts over for another product', async () => {
    const current = () =>
      page.querySelector('.product-gallery__thumbnail[aria-current]')?.getAttribute('aria-label');
    await openUrl('/products/figma-link');
    expect(current()).toBe('Xem ảnh 1');

    page.querySelectorAll<HTMLButtonElement>('.product-gallery__thumbnail')[2].click();
    await harness.fixture.whenStable();
    expect(current()).toBe('Xem ảnh 3');

    await openUrl('/products/full-mechanics-gundam-aerial');
    expect(current()).toBe('Xem ảnh 1');
  });

  it('moves with the arrows, around the ends', async () => {
    const current = () =>
      page.querySelector('.product-gallery__thumbnail[aria-current]')?.getAttribute('aria-label');
    const press = async (label: string) => {
      page.querySelector<HTMLButtonElement>(`[aria-label="${label}"]`)!.click();
      await harness.fixture.whenStable();
    };
    await openUrl('/products/figma-link');

    await press('Ảnh sau');
    expect(current()).toBe('Xem ảnh 2');
    await press('Ảnh trước');
    await press('Ảnh trước');
    expect(current()).toBe('Xem ảnh 5');
    await press('Ảnh sau');
    expect(current()).toBe('Xem ảnh 1');
  });

  it('keeps only the current image in the tab order', async () => {
    const tabStops = () =>
      [...page.querySelectorAll<HTMLElement>('.product-gallery__zoom')].map(
        (button) => button.tabIndex,
      );
    await openUrl('/products/figma-link');
    expect(tabStops()).toEqual([0, -1, -1, -1, -1]);

    page.querySelector<HTMLButtonElement>('.product-gallery__arrow--next')!.click();
    await harness.fixture.whenStable();
    expect(tabStops()).toEqual([-1, 0, -1, -1, -1]);
  });

  it('does not offer to zoom a broken image', async () => {
    await openUrl('/products/mg-sazabi-ver-ka');
    const zoom = page.querySelector<HTMLButtonElement>('.product-gallery__zoom')!;
    expect(zoom.disabled).toBe(false);

    zoom.querySelector('img')!.dispatchEvent(new Event('error'));
    await harness.fixture.whenStable();
    expect(zoom.disabled).toBe(true);
    expect(zoom.querySelector('.product-gallery__zoom-icon')).toBeNull();
  });

  it.each([
    ['figma-link', 'Liên hệ mua hàng', 'Còn hàng'],
    ['mg-sazabi-ver-ka', 'Liên hệ đặt trước', 'Đặt trước'],
    ['hatsune-miku-tell-your-world', 'Hỏi khi có hàng', 'Hết hàng'],
  ])('says in the dialog what to ask for: %s', async (slug, heading, status) => {
    await openUrl(`/products/${slug}`);
    page.querySelector<HTMLButtonElement>('.product-detail__buy')!.click();
    await harness.fixture.whenStable();

    const dialog = document.querySelector('[role=dialog]')!;
    expect(dialog.querySelector('h2')?.textContent).toBe(heading);
    expect(dialog.querySelector('.contact-dialog__status')?.textContent?.trim()).toBe(status);
    dialog.querySelector<HTMLButtonElement>('.contact-dialog__close')!.click();
    await harness.fixture.whenStable();
  });

  it('opens the contact dialog with the product', async () => {
    await openUrl('/products/mg-sazabi-ver-ka');

    page.querySelector<HTMLButtonElement>('.product-detail__buy')!.click();
    await harness.fixture.whenStable();

    const dialog = document.querySelector('[role=dialog]')!;
    expect(dialog.textContent).toContain('MG 1/100 Sazabi Ver.Ka');
    expect(dialog.textContent).toContain('2.350.000');
    dialog.querySelector<HTMLButtonElement>('.contact-dialog__close')!.click();
    await harness.fixture.whenStable();
  });
});
