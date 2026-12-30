import { ApplicationInitStatus } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { provideI18n } from '../../../../core/i18n/provide-i18n';
import { PreferencesService } from '../../../../core/preferences/preferences.service';
import { PRODUCTS } from '../../mocks/products';
import { Product } from '../../models/product.model';
import { ProductCardComponent } from './product-card.component';

describe('ProductCardComponent', () => {
  async function show(changes: Partial<Product>) {
    const fixture = TestBed.createComponent(ProductCardComponent);
    fixture.componentRef.setInput('product', { ...PRODUCTS[0], ...changes });
    await fixture.whenStable();
    return { fixture, element: fixture.nativeElement as HTMLElement };
  }

  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideI18n()] });
    // TestBed does not wait for app initializers, which load the translations.
    await TestBed.inject(ApplicationInitStatus).donePromise;
  });

  it.each([
    ['in_stock', undefined, 'Liên hệ mua'],
    ['pre_order', 'Đặt trước', 'Đặt trước ngay'],
    ['sold_out', 'Hết hàng', 'Hỏi khi có hàng'],
  ] as const)('shows the badge and button of %s', async (status, badge, action) => {
    const { element } = await show({ status });
    const button = element.querySelector('button')!;

    expect(element.querySelector('.product-card__badge')?.textContent).toBe(badge);
    expect(button.textContent?.trim()).toBe(action);
    expect(button.disabled).toBe(false);
  });

  it.each([
    ['grade', { grade: 'HG' }, 'HG High Grade'],
    ['code of an unknown grade', { grade: 'XG' }, 'XG'],
    ['series', { grade: undefined }, 'Gundam'],
    ['category', { grade: undefined, series: undefined }, 'Mô hình lắp ráp'],
  ])('shows the %s on the corner plate', async (_case, changes, expected) => {
    const { element } = await show(changes);

    expect(element.querySelector('.product-card__plate')?.textContent?.trim()).toBe(expected);
  });

  it('shows the scale beside the brand, only when there is one', async () => {
    const scale = (element: HTMLElement) =>
      element.querySelector('.product-card__scale')?.textContent;

    expect(scale((await show({ scale: '1/144' })).element)).toBe('1/144');
    expect(scale((await show({ scale: undefined })).element)).toBeUndefined();
  });

  it('links the name to the product page and formats the price by language', async () => {
    const { fixture, element } = await show({ price: 1_250_000 });
    const price = () => element.querySelector('.product-card__price')?.textContent;

    expect(element.querySelector('h2 a')?.getAttribute('href')).toBe('/products/hg-gundam-exia');
    expect(price()).toMatch(/^1\.250\.000\s₫$/);

    TestBed.inject(PreferencesService).setLanguage('en');
    await fixture.whenStable();
    expect(price()).toBe('₫1,250,000');
  });

  it('asks to contact about its product', async () => {
    const { fixture, element } = await show({});
    const contacted: Product[] = [];
    fixture.componentInstance.contact.subscribe((product) => contacted.push(product));

    element.querySelector('button')!.click();

    expect(contacted.map((product) => product.slug)).toEqual(['hg-gundam-exia']);
  });

  it('shows a fallback when the image fails or is missing', async () => {
    const { fixture, element } = await show({});
    element.querySelector('img')!.dispatchEvent(new Event('error'));
    await fixture.whenStable();
    expect(element.querySelector('[role=img]')).not.toBeNull();

    expect((await show({ images: [] })).element.querySelector('[role=img]')).not.toBeNull();
  });
});
