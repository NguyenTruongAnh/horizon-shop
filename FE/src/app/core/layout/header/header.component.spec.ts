import { ApplicationInitStatus } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';

import { provideI18n } from '../../i18n/provide-i18n';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  let fixture: ComponentFixture<HeaderComponent>;
  let element: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideI18n()] });
    // TestBed does not wait for app initializers, which load the translations.
    await TestBed.inject(ApplicationInitStatus).donePromise;
    fixture = TestBed.createComponent(HeaderComponent);
    await fixture.whenStable();
    element = fixture.nativeElement;
  });

  function search(text: string) {
    const navigate = vi.spyOn(TestBed.inject(Router), 'navigate').mockResolvedValue(true);
    element.querySelector<HTMLInputElement>('input[name=q]')!.value = text;
    element.querySelector<HTMLButtonElement>('button[type=submit]')!.click();
    return navigate;
  }

  it('opens the product list with the trimmed search text', () => {
    expect(search('  gundam ')).toHaveBeenCalledWith(['/products'], {
      queryParams: { q: 'gundam' },
    });
  });

  it('opens the full product list when the search is empty', () => {
    expect(search('   ')).toHaveBeenCalledWith(['/products'], { queryParams: {} });
  });

  it('shows the search of the URL and empties it when the search is cleared', async () => {
    const input = element.querySelector<HTMLInputElement>('input[name=q]')!;
    const router = TestBed.inject(Router);
    router.resetConfig([{ path: 'products', children: [] }]);

    await router.navigateByUrl('/products?q=zaku');
    await fixture.whenStable();
    expect(input.value).toBe('zaku');

    await router.navigateByUrl('/products');
    await fixture.whenStable();
    expect(input.value).toBe('');
  });

  it('opens the menu and closes it after choosing a link', async () => {
    element.querySelector<HTMLButtonElement>('[aria-haspopup=dialog]')!.click();
    await fixture.whenStable();
    const dialog = document.querySelector<HTMLElement>('[role=dialog]');
    expect(dialog).not.toBeNull();

    dialog!.querySelector<HTMLAnchorElement>('a')!.click();
    await fixture.whenStable();

    expect(document.querySelector('[role=dialog]')).toBeNull();
  });
});
