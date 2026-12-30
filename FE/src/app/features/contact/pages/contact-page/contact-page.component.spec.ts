import { ApplicationInitStatus } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { CONTACT } from '../../../../core/config/contact.config';
import { provideI18n } from '../../../../core/i18n/provide-i18n';
import { FooterComponent } from '../../../../core/layout/footer/footer.component';
import { ContactPageComponent } from './contact-page.component';

describe('contact channels', () => {
  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideI18n()] });
    // TestBed does not wait for app initializers, which load the translations.
    await TestBed.inject(ApplicationInitStatus).donePromise;
  });

  it.each([
    ['contact page', ContactPageComponent],
    ['footer', FooterComponent],
  ])('are all on the %s, with the phone number in plain text', async (_name, component) => {
    const fixture = TestBed.createComponent<ContactPageComponent | FooterComponent>(component);
    await fixture.whenStable();
    const element: HTMLElement = fixture.nativeElement;
    const hrefs = [...element.querySelectorAll('a')].map((link) => link.getAttribute('href'));

    expect(hrefs).toEqual(
      expect.arrayContaining([CONTACT.zaloUrl, CONTACT.facebookUrl, `tel:${CONTACT.phone}`]),
    );
    expect(element.textContent).toContain(CONTACT.phoneLabel);
  });
});
