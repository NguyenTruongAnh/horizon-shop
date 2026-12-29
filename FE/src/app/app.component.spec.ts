import { ApplicationInitStatus } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { Title } from '@angular/platform-browser';
import { RouterTestingHarness } from '@angular/router/testing';

import { AppComponent } from './app.component';
import { appConfig } from './app.config';
import { PreferencesService } from './core/preferences/preferences.service';

describe('AppComponent', () => {
  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: appConfig.providers });
    // TestBed does not wait for app initializers, which load the translations.
    await TestBed.inject(ApplicationInitStatus).donePromise;
  });

  async function openPage(url: string): Promise<HTMLElement> {
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl(url);
    return harness.routeNativeElement as HTMLElement;
  }

  it('shows the not-found page for an unknown URL', async () => {
    const page = await openPage('/unknown');

    expect(page.querySelector('h1')?.textContent).toBe('Không tìm thấy trang');
  });

  it('translates the page, title and html lang when the language changes', async () => {
    const page = await openPage('/contact');
    expect(page.querySelector('h1')?.textContent).toBe('Liên hệ');

    TestBed.inject(PreferencesService).setLanguage('en');

    await vi.waitFor(() => expect(page.querySelector('h1')?.textContent).toBe('Contact'));
    expect(TestBed.inject(Title).getTitle()).toBe('Contact | Horizon');
    expect(document.documentElement.lang).toBe('en');
  });

  it('restores the saved language after the first render', async () => {
    localStorage.setItem('horizon.language', 'en');

    TestBed.createComponent(AppComponent);

    await vi.waitFor(() => expect(TestBed.inject(PreferencesService).language()).toBe('en'));
  });
});
