import { ApplicationInitStatus } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { MOCK_PROVIDERS } from '../../../../core/api/mock.providers.mock';
import { provideI18n } from '../../../../core/i18n/provide-i18n';
import { BrandsPageComponent } from './brands-page.component';

describe('BrandsPageComponent', () => {
  let fixture: ComponentFixture<BrandsPageComponent>;
  let page: HTMLElement;

  async function createPage({ isDesktop }: { isDesktop: boolean }): Promise<void> {
    // Not in jsdom.
    vi.stubGlobal('matchMedia', (query: string) =>
      Object.assign(new EventTarget(), { matches: isDesktop && query.includes('min-width') }),
    );
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideI18n(), MOCK_PROVIDERS],
    });
    // TestBed does not wait for app initializers, which load the translations.
    await TestBed.inject(ApplicationInitStatus).donePromise;
    fixture = TestBed.createComponent(BrandsPageComponent);
    await fixture.whenStable();
    page = fixture.nativeElement;
  }

  const brandButton = (name: string) =>
    [...page.querySelectorAll<HTMLButtonElement>('app-brand-list h2 button')].find((button) =>
      button.textContent.trim().startsWith(name),
    )!;
  const openBrands = () =>
    [...page.querySelectorAll('app-brand-list button[aria-expanded="true"] .brand-list__name')].map(
      (name) => name.textContent,
    );

  beforeEach(async () => {
    localStorage.clear();
    await createPage({ isDesktop: true });
  });

  afterEach(() => vi.unstubAllGlobals());

  it('leads to the products of every brand', () => {
    const links = [...page.querySelectorAll('.brand-profile__products')];

    expect(links.map((link) => link.getAttribute('href'))).toEqual([
      '/products?brand=bandai',
      '/products?brand=kotobukiya',
      '/products?brand=good-smile',
      '/products?brand=alter',
      '/products?brand=megahouse',
      '/products?brand=max-factory',
      '/products?brand=medicom-toy',
      '/products?brand=kaiyodo',
    ]);
  });

  it('always shows one brand on a desktop', async () => {
    expect(openBrands()).toEqual(['Bandai']);

    brandButton('Kaiyodo').click();
    await fixture.whenStable();
    expect(openBrands()).toEqual(['Kaiyodo']);

    brandButton('Kaiyodo').click();
    await fixture.whenStable();
    expect(openBrands()).toEqual(['Kaiyodo']);
  });

  it('opens one brand below its name on a phone, and closes it again', async () => {
    TestBed.resetTestingModule();
    await createPage({ isDesktop: false });
    vi.stubGlobal('scrollBy', vi.fn());
    const scrollIntoView = vi.fn();
    Element.prototype.scrollIntoView = scrollIntoView;
    expect(openBrands()).toEqual([]);

    brandButton('Bandai').click();
    await fixture.whenStable();
    brandButton('Alter').click();
    await fixture.whenStable();
    expect(openBrands()).toEqual(['Alter']);
    expect(scrollIntoView).toHaveBeenCalledTimes(2);

    brandButton('Alter').click();
    await fixture.whenStable();
    expect(openBrands()).toEqual([]);
  });

  it('names every line of a brand once', () => {
    for (const facts of page.querySelectorAll('app-brand-profile dl')) {
      const [lines, alsoMakes] = [...facts.querySelectorAll('dd')].map((fact) => fact.textContent);
      for (const line of lines.split(', ')) {
        expect(alsoMakes).not.toContain(line);
      }
    }
  });

  it('leads back to the guide', () => {
    expect(page.querySelector('app-guide-switch a[href="/guide"]')).not.toBeNull();
  });

  it('has a text for every key', () => {
    expect(page.textContent).not.toContain('brands.');
  });
});
