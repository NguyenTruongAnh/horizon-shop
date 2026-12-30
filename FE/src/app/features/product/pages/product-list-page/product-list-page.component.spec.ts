import { ApplicationInitStatus } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter, withComponentInputBinding } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';

import { provideI18n } from '../../../../core/i18n/provide-i18n';
import { ProductListPageComponent } from './product-list-page.component';

describe('ProductListPageComponent catalog menu', () => {
  let harness: RouterTestingHarness;
  let sidebar: HTMLElement;

  async function openUrl(url: string): Promise<void> {
    await harness.navigateByUrl(url);
    await harness.fixture.whenStable();
    sidebar = harness.routeNativeElement!.querySelector<HTMLElement>('.product-list__sidebar')!;
  }

  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [
        provideRouter(
          [{ path: 'products', component: ProductListPageComponent }],
          withComponentInputBinding(),
        ),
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
});
