import { ApplicationInitStatus } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { MOCK_PROVIDERS } from '../../../../core/api/mock.providers.mock';
import { provideI18n } from '../../../../core/i18n/provide-i18n';
import { BrandsPageComponent } from './brands-page.component';

describe('BrandsPageComponent', () => {
  let fixture: ComponentFixture<BrandsPageComponent>;
  let page: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideRouter([]), provideI18n(), MOCK_PROVIDERS],
    });
    // TestBed does not wait for app initializers, which load the translations.
    await TestBed.inject(ApplicationInitStatus).donePromise;
    fixture = TestBed.createComponent(BrandsPageComponent);
    await fixture.whenStable();
    page = fixture.nativeElement;
  });

  it('leads to the products of every brand', () => {
    const links = [...page.querySelectorAll('app-brand-profile article a')];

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

  it('introduces one brand at a time', async () => {
    const brands = [...page.querySelectorAll<HTMLButtonElement>('app-brand-picker button')];
    const brandButton = (name: string) =>
      brands.find((button) => button.textContent.trim() === name)!;
    const visibleNames = () =>
      [...page.querySelectorAll('app-brand-profile article:not([hidden]) h2')].map(
        (heading) => heading.textContent,
      );
    expect(visibleNames()).toEqual(['Bandai']);

    brandButton('Kaiyodo').click();
    await fixture.whenStable();

    expect(visibleNames()).toEqual(['Kaiyodo']);
    expect(brandButton('Kaiyodo').getAttribute('aria-pressed')).toBe('true');
    expect(brandButton('Bandai').getAttribute('aria-pressed')).toBe('false');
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
