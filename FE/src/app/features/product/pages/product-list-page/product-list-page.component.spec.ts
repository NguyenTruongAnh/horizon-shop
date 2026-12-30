import { provideHttpClient } from '@angular/common/http';
import { ApplicationInitStatus } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { throwError } from 'rxjs';

import { MOCK_PROVIDERS } from '../../../../core/api/mock.providers.mock';
import { provideI18n } from '../../../../core/i18n/provide-i18n';
import { ProductApi } from '../../services/product.api';
import { ProductListPageComponent } from './product-list-page.component';

describe('ProductListPageComponent', () => {
  let harness: RouterTestingHarness;
  let page: HTMLElement;
  let sidebar: HTMLElement;

  async function openUrl(url: string): Promise<void> {
    await harness.navigateByUrl(url);
    await harness.fixture.whenStable();
    page = harness.routeNativeElement!;
    sidebar = page.querySelector<HTMLElement>('app-catalog-menu')!;
  }

  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          [{ path: 'products', component: ProductListPageComponent }],
          withComponentInputBinding(),
        ),
        provideHttpClient(),
        MOCK_PROVIDERS,
        provideI18n(),
      ],
    });
    // TestBed does not wait for app initializers, which load the translations.
    await TestBed.inject(ApplicationInitStatus).donePromise;
    harness = await RouterTestingHarness.create();
  });

  const texts = (selector: string) =>
    [...sidebar.querySelectorAll(selector)].map((el) =>
      (el.querySelector('.catalog-menu__label') ?? el).textContent?.trim(),
    );
  const openGroups = () => texts('[aria-expanded=true]');
  const currentLinks = () => texts('[aria-current=page]');

  async function toggleGroup(label: string): Promise<void> {
    const toggle = [...sidebar.querySelectorAll('button')].find(
      (button) => button.querySelector('.catalog-menu__label')?.textContent?.trim() === label,
    );
    toggle!.click();
    await harness.fixture.whenStable();
  }

  it.each([
    '/products',
    '/products?q=',
    '/products?q=%20&brand=',
    '/products?status=foo',
    '/products?category=foo',
  ])('opens the first group and marks "all products" for %s', async (url) => {
    await openUrl(url);

    expect(openGroups()).toEqual(['Gundam']);
    expect(currentLinks()).toEqual(['Tất cả sản phẩm']);
  });

  it('marks the entry of the filters in the URL', async () => {
    await openUrl('/products?category=figure&brand=alter');

    expect(openGroups()).toEqual(['Figure']);
    expect(currentLinks()).toEqual(['Alter']);
  });

  it('keeps the group open when several of its entries are selected', async () => {
    await openUrl('/products?category=model_kit&series=gundam&grade=hg&grade=rg');

    expect(openGroups()).toEqual(['Gundam']);
    expect(currentLinks()).toEqual([]);
  });

  it.each([
    ['several values that span groups', '/products?category=figure&category=action_figure'],
    ['a brand without category', '/products?brand=kotobukiya'],
    ['a category without a group', '/products?category=other'],
    ['a search', '/products?q=zaku'],
    ['a status', '/products?status=in_stock'],
    ['a price range', '/products?price=0-500000'],
  ])('opens no group and marks no entry for %s', async (_case, url) => {
    await openUrl(url);

    expect(openGroups()).toEqual([]);
    expect(currentLinks()).toEqual([]);
  });

  it('does not mark an entry while a search narrows it', async () => {
    await openUrl('/products?category=figure&brand=alter&q=miku');

    expect(openGroups()).toEqual(['Figure']);
    expect(currentLinks()).toEqual([]);
  });

  it('ignores an unknown status next to valid filters', async () => {
    await openUrl('/products?category=figure&brand=alter&status=foo');

    expect(currentLinks()).toEqual(['Alter']);
  });

  // The filters are below the menu: a group that opens or closes moves them away.
  it.each([
    ['/products', '/products?status=in_stock', 'Gundam'],
    ['/products?status=in_stock', '/products', undefined],
    ['/products?category=figure', '/products', 'Figure'],
    ['/products', '/products?category=figure', 'Gundam'],
    ['/products', '/products?q=zaku', 'Gundam'],
  ])('leaves the groups alone when going from %s to %s', async (from, to, group) => {
    await openUrl(from);
    await openUrl(to);

    expect(openGroups()).toEqual(group ? [group] : []);
  });

  it('keeps a group opened by hand when the filters change', async () => {
    await openUrl('/products');
    await toggleGroup('Figure');
    await openUrl('/products?category=model_kit&series=gundam&grade=hg');

    expect(openGroups()).toEqual(['Figure']);
  });

  const stable = () => harness.fixture.whenStable();
  const cardNames = () =>
    [...page.querySelectorAll('.product-card__name')].map((name) => name.textContent?.trim());
  const count = () => page.querySelector('[role=status]')?.textContent?.trim();
  const url = () => TestBed.inject(Router).url;

  async function clickButton(text: string): Promise<void> {
    const buttons = [...page.querySelectorAll('button')];
    buttons.find((button) => button.textContent?.trim() === text)!.click();
    await stable();
  }

  it('lists a page of products with the total and the page links', async () => {
    await openUrl('/products?page=3');

    expect(cardNames()).toHaveLength(6);
    expect(count()).toBe('30 sản phẩm');
    expect(page.querySelector('app-pagination [aria-current=page]')?.textContent).toBe('3');
  });

  it('applies the chosen filters together and goes back to page 1', async () => {
    await openUrl('/products?sort=price_asc&page=2');

    await clickButton('RG');
    await clickButton('HG');
    expect(url()).toBe('/products?sort=price_asc&page=2');
    await clickButton('Áp dụng');
    expect(url()).toBe('/products?sort=price_asc&grade=rg&grade=hg');
    expect(count()).toBe('7 sản phẩm');

    await clickButton('RG');
    await clickButton('Áp dụng');
    expect(url()).toBe('/products?sort=price_asc&grade=hg');
  });

  const pressed = () =>
    [...page.querySelectorAll('.filter-panel__option[aria-pressed=true]')].map((option) =>
      option.textContent?.trim(),
    );

  it('keeps the choices that are not applied when the sort changes', async () => {
    await openUrl('/products?brand=bandai&brand=alter');
    await clickButton('MG');
    await openUrl('/products?brand=bandai&brand=alter&sort=price_asc');

    expect(pressed()).toEqual(['MG', 'Alter', 'Bandai']);
  });

  it('removes only the filter of the chip from the choices', async () => {
    await openUrl('/products?grade=hg');
    await clickButton('Bandai');
    page.querySelector<HTMLButtonElement>('[aria-label="Bỏ lọc HG"]')!.click();
    await stable();

    expect(url()).toBe('/products');
    expect(pressed()).toEqual(['Bandai']);
  });

  it.each([
    ['Xóa bộ lọc', () => clickButton('Xóa bộ lọc'), []],
    [
      'a catalog entry',
      async () => {
        [...sidebar.querySelectorAll('a')]
          .find((link) => link.querySelector('.catalog-menu__label')?.textContent === 'RG')!
          .click();
        await stable();
      },
      ['Mô hình lắp ráp', 'RG', 'Gundam'],
    ],
  ])('forgets the choices after %s', async (_name, act, expected) => {
    await openUrl('/products?category=model_kit&series=gundam&grade=hg');
    await clickButton('Bandai');
    await act();

    expect(pressed()).toEqual(expected);
  });

  it('shows the price filter above the products without the filter options', async () => {
    vi.spyOn(TestBed.inject(ProductApi), 'getFilterOptions').mockReturnValue(
      throwError(() => new Error('offline')),
    );
    await openUrl('/products?price=0-500000');

    expect(page.querySelector('.active-filters__chip')?.textContent).toContain('500.000');
    expect(page.querySelector('app-price-slider')).toBeNull();
  });

  it('keeps the other price limit exactly when one handle moves', async () => {
    await openUrl('/products?price=450000-480000');
    const from = page.querySelector<HTMLInputElement>('app-price-slider input')!;
    from.value = '200000';
    from.dispatchEvent(new Event('input'));
    await stable();
    await clickButton('Áp dụng');

    expect(url()).toBe('/products?price=200000-480000');
  });

  it('filters by price with the slider once applied', async () => {
    await openUrl('/products');
    const [from, to] = page.querySelectorAll<HTMLInputElement>('app-price-slider input');
    const drag = async (handle: HTMLInputElement, value: number) => {
      handle.value = String(value);
      handle.dispatchEvent(new Event('input'));
      await stable();
    };

    await drag(to, 2_000_000);
    await drag(from, 3_000_000);
    // The handles cannot pass each other.
    expect(from.value).toBe('1900000');
    await drag(from, 500_000);
    expect(url()).toBe('/products');

    await clickButton('Áp dụng');
    expect(url()).toBe('/products?price=500000-2000000');
    expect(page.querySelector('.active-filters__chip')?.textContent).toContain('2.000.000');
  });

  it('clears the filters but keeps the search and the sort', async () => {
    await openUrl('/products?q=gundam&grade=hg&brand=bandai&sort=price_desc');

    await clickButton('Xóa bộ lọc');

    expect(url()).toBe('/products?q=gundam&sort=price_desc');
  });

  it('shows the active filters above the products and removes one', async () => {
    await openUrl('/products?grade=hg&status=in_stock');
    const chips = () =>
      [...page.querySelectorAll('.active-filters__chip')].map((chip) => chip.textContent?.trim());
    expect(chips()).toEqual(['Còn hàng', 'HG']);

    page.querySelector<HTMLButtonElement>('[aria-label="Bỏ lọc HG"]')!.click();
    await stable();

    expect(url()).toBe('/products?status=in_stock');
    expect(chips()).toEqual(['Còn hàng']);
  });

  it('ignores filter values that do not exist', async () => {
    await openUrl('/products?brand=khongco&grade=xx');

    expect(count()).toBe('30 sản phẩm');
    expect(page.querySelector('app-active-filters')).toBeNull();
    expect(currentLinks()).toEqual(['Tất cả sản phẩm']);
  });

  it('opens the long filter groups on demand, or when they have a selected value', async () => {
    const openFilters = () =>
      [...page.querySelectorAll('.filter-panel__toggle[aria-expanded=true]')].map((toggle) =>
        toggle.firstElementChild?.textContent?.trim(),
      );
    const series = () =>
      [...page.querySelectorAll('.filter-panel__group')].at(-1)!.querySelectorAll('[aria-pressed]');

    await openUrl('/products?series=sh-figuarts');
    expect(openFilters()).toEqual(['Tình trạng', 'Loại sản phẩm', 'Khoảng giá', 'Dòng sản phẩm']);
    // Six options, and the selected one that comes last.
    expect(series()).toHaveLength(7);

    page.querySelectorAll<HTMLButtonElement>('.filter-panel__more')[1].click();
    await stable();
    expect(series()).toHaveLength(11);

    // Removing the last value keeps the group open.
    [...series()].at(-1)!.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await clickButton('Áp dụng');
    expect(url()).toBe('/products');
    expect(openFilters()).toContain('Dòng sản phẩm');
  });

  it('sorts, and leaves the default sort out of the URL', async () => {
    await openUrl('/products?category=model_kit');
    const select = page.querySelector('select')!;

    select.value = 'price_desc';
    select.dispatchEvent(new Event('change'));
    await stable();
    expect(url()).toBe('/products?category=model_kit&sort=price_desc');
    expect(cardNames()[0]).toBe('PG 1/60 Unicorn Gundam');

    select.value = 'newest';
    select.dispatchEvent(new Event('change'));
    await stable();
    expect(url()).toBe('/products?category=model_kit');
  });

  it('offers to show everything when nothing matches', async () => {
    await openUrl('/products?q=khongcogi&grade=hg');
    expect(page.querySelector('app-state-message')?.textContent).toContain('Không tìm thấy');

    page.querySelector<HTMLButtonElement>('app-state-message button')!.click();
    await stable();

    expect(url()).toBe('/products');
    expect(cardNames()).toHaveLength(12);
  });

  it('offers a retry when loading fails', async () => {
    await openUrl('/products?q=mock:500');

    const message = page.querySelector('app-state-message')!;
    expect(message.textContent).toContain('Không tải được dữ liệu');
    expect(message.querySelector('button')?.textContent?.trim()).toBe('Thử lại');
  });

  it('keeps the products on screen while the next ones load', async () => {
    await openUrl('/products');
    const navigation = harness.navigateByUrl('/products?grade=hg');
    await vi.waitFor(() => expect(page.querySelector('[aria-busy=true]')).not.toBeNull());
    expect(page.querySelector('app-loading-indicator')).not.toBeNull();

    expect(cardNames()).toHaveLength(12);

    await navigation;
    await stable();
    expect(cardNames()).toHaveLength(4);
    expect(page.querySelector('app-loading-indicator')).toBeNull();
  });

  it('opens the contact dialog with the product', async () => {
    await openUrl('/products?q=danboard');

    page.querySelector<HTMLButtonElement>('.product-card__button')!.click();
    await stable();

    const dialog = document.querySelector('[role=dialog]')!;
    expect(dialog.textContent).toContain('Revoltech Danboard');
    dialog.querySelector<HTMLButtonElement>('.contact-dialog__close')!.click();
    await stable();
    expect(document.querySelector('[role=dialog]')).toBeNull();
  });
});
