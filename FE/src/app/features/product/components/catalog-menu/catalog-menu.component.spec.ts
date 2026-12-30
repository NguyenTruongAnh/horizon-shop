import { ApplicationInitStatus } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { provideI18n } from '../../../../core/i18n/provide-i18n';
import { NO_FILTERS, ProductFilters } from '../../models/product-filters.model';
import { CatalogMenuComponent } from './catalog-menu.component';

describe('CatalogMenuComponent', () => {
  let fixture: ComponentFixture<CatalogMenuComponent>;
  let element: HTMLElement;

  async function show(filters: Partial<ProductFilters>): Promise<void> {
    fixture.componentRef.setInput('filters', { ...NO_FILTERS, ...filters });
    await fixture.whenStable();
  }

  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideI18n()] });
    // TestBed does not wait for app initializers, which load the translations.
    await TestBed.inject(ApplicationInitStatus).donePromise;
    fixture = TestBed.createComponent(CatalogMenuComponent);
    element = fixture.nativeElement;
  });

  const labels = (selector: string) =>
    [...element.querySelectorAll(selector)].map((el) =>
      (el.querySelector('.catalog-menu__label') ?? el).textContent?.trim(),
    );
  const openGroups = () => labels('[aria-expanded=true]');
  const currentLinks = () => labels('[aria-current=page]');

  it('links an entry to the filtered product list', async () => {
    await show({});
    const links = [...element.querySelectorAll('a')].map((link) => link.getAttribute('href'));

    expect(links).toContain('/products?category=model_kit&series=gundam&grade=hg');
  });

  it('opens the group and marks the entry of the current filters', async () => {
    await show({ category: ['model_kit'], brand: ['kotobukiya'], series: ['megami-device'] });

    expect(openGroups()).toEqual(['Kotobukiya']);
    expect(currentLinks()).toEqual(['Megami Device']);
  });

  it('marks "all products" without filters', async () => {
    await show({});

    expect(currentLinks()).toEqual(['Tất cả sản phẩm']);
  });

  it('opens one group at a time', async () => {
    await show({});
    const figure = [...element.querySelectorAll('button')].find((button) =>
      button.textContent?.includes('Figure'),
    );

    figure?.click();
    await fixture.whenStable();

    expect(openGroups()).toEqual(['Figure']);
  });
});
