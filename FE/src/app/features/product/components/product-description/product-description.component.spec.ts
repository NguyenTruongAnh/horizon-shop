import { ApplicationInitStatus } from '@angular/core';
import { TestBed } from '@angular/core/testing';

import { provideI18n } from '../../../../core/i18n/provide-i18n';
import { ProductDescriptionComponent } from './product-description.component';

describe('ProductDescriptionComponent', () => {
  async function show(markdown: string) {
    const fixture = TestBed.createComponent(ProductDescriptionComponent);
    fixture.componentRef.setInput('markdown', markdown);
    await fixture.whenStable();
    return { fixture, element: fixture.nativeElement as HTMLElement };
  }

  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideI18n()] });
    // TestBed does not wait for app initializers, which load the translations.
    await TestBed.inject(ApplicationInitStatus).donePromise;
  });

  it('keeps the headings below the section title', async () => {
    const { element } = await show('# One\n\n## Two\n\n### Three');

    expect([...element.querySelectorAll('h3, h4')].map((heading) => heading.tagName)).toEqual([
      'H3',
      'H3',
      'H4',
    ]);
  });

  it('removes scripts and event handlers', async () => {
    const { element } = await show(
      'Hi <img src="x" onerror="alert(1)"> [link](javascript:alert(1))\n\n<script>alert(1)</script>',
    );

    expect(element.querySelector('script, [onerror]')).toBeNull();
    expect(element.querySelector('a')?.getAttribute('href') ?? '').not.toMatch(/^javascript:/);
  });

  it('shows a short text in full', async () => {
    const { element } = await show('One\n\nTwo');

    expect(element.querySelector('button')).toBeNull();
  });

  it('folds a long text, never after a heading, and keeps the rest in the HTML', async () => {
    const { fixture, element } = await show(
      ['One', 'Two', 'Three', 'Four', '## Five', 'Six', 'Seven'].join('\n\n'),
    );
    const [intro, rest] = element.querySelectorAll<HTMLElement>('.product-description__text');
    expect(intro.lastElementChild?.textContent).toBe('Four');
    expect(rest.hidden).toBe(true);
    expect(rest.textContent).toContain('Seven');

    element.querySelector('button')!.click();
    await fixture.whenStable();
    expect(rest.hidden).toBe(false);
  });
});
