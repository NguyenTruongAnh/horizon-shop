import { provideHttpClient } from '@angular/common/http';
import { ApplicationInitStatus } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Router, provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { MOCK_PROVIDERS } from '../../../../core/api/mock.providers.mock';
import { provideI18n } from '../../../../core/i18n/provide-i18n';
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

  it('keeps a group opened by hand when only the search changes', async () => {
    await openUrl('/products?q=zaku');
    await toggleGroup('Figure');
    await openUrl('/products?q=gundam');

    expect(openGroups()).toEqual(['Figure']);
  });

  it('opens the new group when the filters move to another one', async () => {
    await openUrl('/products?category=figure');
    await toggleGroup('Gundam');
    await openUrl('/products?category=action_figure');

    expect(openGroups()).toEqual(['Action figure']);
  });

  it.each([
    ['/products?category=model_kit&series=gundam&grade=hg', '/products'],
    ['/products', '/products?category=model_kit&series=gundam&grade=hg'],
  ])('opens Gundam again when going from %s to %s', async (from, to) => {
    await openUrl(from);
    await toggleGroup('Figure');
    await openUrl(to);

    expect(openGroups()).toEqual(['Gundam']);
  });

  it.each([
    ['/products', 'Figure'],
    ['/products?category=figure', 'Gundam'],
  ])('keeps a group opened by hand when searching from %s', async (from, group) => {
    await openUrl(from);
    await toggleGroup(group);
    await openUrl('/products?q=zaku');

    expect(openGroups()).toEqual([group]);
  });

  it('keeps the first group open when it was reopened by hand', async () => {
    await openUrl('/products');
    await toggleGroup('Gundam');
    await toggleGroup('Gundam');
    await openUrl('/products?q=zaku');

    expect(openGroups()).toEqual(['Gundam']);
  });

  it('closes a group it opened itself when searching', async () => {
    await openUrl('/products');
    await openUrl('/products?q=zaku');

    expect(openGroups()).toEqual([]);
  });

  it('opens the current group again when moving to another entry in it', async () => {
    await openUrl('/products?category=figure');
    await toggleGroup('Gundam');
    await openUrl('/products?category=figure&brand=alter');

    expect(openGroups()).toEqual(['Figure']);
  });

  it('keeps a group opened by hand when only the status or sort changes', async () => {
    await openUrl('/products?category=figure&brand=alter&brand=megahouse');
    await toggleGroup('Gundam');
    await openUrl(
      '/products?category=figure&brand=alter&brand=megahouse&status=in_stock&sort=price',
    );

    expect(openGroups()).toEqual(['Gundam']);
  });

  it('keeps a group opened by hand when the status is added and cleared', async () => {
    await openUrl('/products');
    await toggleGroup('Figure');
    await openUrl('/products?status=in_stock');
    await openUrl('/products');

    expect(openGroups()).toEqual(['Figure']);
  });

  it('opens the first group again when a search is cleared', async () => {
    await openUrl('/products?q=zaku');
    await toggleGroup('Figure');
    await openUrl('/products');

    expect(openGroups()).toEqual(['Gundam']);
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

  it('adds and removes filter values in the URL and goes back to page 1', async () => {
    await openUrl('/products?sort=price_asc&page=2');

    await clickButton('RG');
    await clickButton('HG');
    expect(url()).toBe('/products?sort=price_asc&grade=rg&grade=hg');
    expect(count()).toBe('7 sản phẩm');

    await clickButton('RG');
    expect(url()).toBe('/products?sort=price_asc&grade=hg');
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
    expect(openFilters()).toEqual(['Tình trạng', 'Loại sản phẩm', 'Dòng sản phẩm']);
    // Six options, and the selected one that comes last.
    expect(series()).toHaveLength(7);

    page.querySelectorAll<HTMLButtonElement>('.filter-panel__more')[1].click();
    await stable();
    expect(series()).toHaveLength(11);

    // Removing the last value keeps the group open.
    [...series()].at(-1)!.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    await stable();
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
