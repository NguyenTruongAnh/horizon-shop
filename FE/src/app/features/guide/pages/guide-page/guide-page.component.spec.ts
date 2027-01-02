import { ApplicationInitStatus } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { provideI18n } from '../../../../core/i18n/provide-i18n';
import { GuidePageComponent } from './guide-page.component';

describe('GuidePageComponent', () => {
  let fixture: ComponentFixture<GuidePageComponent>;
  let page: HTMLElement;

  beforeEach(async () => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [provideRouter([]), provideI18n()] });
    // TestBed does not wait for app initializers, which load the translations.
    await TestBed.inject(ApplicationInitStatus).donePromise;
    fixture = TestBed.createComponent(GuidePageComponent);
    await fixture.whenStable();
    page = fixture.nativeElement;
  });

  const hrefs = (selector: string) =>
    [...page.querySelectorAll(selector)].map((link) => link.getAttribute('href'));

  it('links to every section of the page', () => {
    const jumps = hrefs('.guide-page__contents a');

    expect(jumps).toEqual(['/guide#types', '/guide#grades', '/guide#more', '/guide#terms']);
    for (const jump of jumps) {
      expect(page.querySelector(`[id="${jump!.split('#')[1]}"]`)).not.toBeNull();
    }
  });

  it('leads to the products of a type and of a grade', () => {
    expect(hrefs('app-type-comparison a')).toEqual([
      '/products?category=model_kit',
      '/products?category=figure',
      '/products?category=action_figure',
    ]);
    expect(hrefs('app-grade-stage a')).toContain(
      '/products?category=model_kit&series=gundam&grade=hg',
    );
  });

  const press = async (selector: string, label: string) => {
    const buttons = [...page.querySelectorAll<HTMLButtonElement>(`${selector} button`)];
    buttons.find((button) => button.textContent.trim() === label)!.click();
    await fixture.whenStable();
  };

  it('shows the height of the chosen grade', async () => {
    const mat = page.querySelector('.grade-stage__mat')!;
    expect(mat.textContent).toContain('12,5 cm');

    await press('app-grade-stage', 'PG');
    expect(mat.textContent).toContain('30 cm');

    await press('app-grade-stage', 'SD');
    expect(mat.textContent).toContain('cỡ tùy mẫu');
  });

  it('builds the kit part by part, then takes it apart', async () => {
    const demo = page.querySelector('app-kit-demo')!;

    await press('app-kit-demo', 'Bắt đầu lắp');
    expect(demo.textContent).toContain('Còn 8 mảnh');

    for (let click = 0; click < 3; click++) {
      await press('app-kit-demo', 'Lắp tiếp');
    }
    expect(demo.textContent).toContain('Xong!');

    await press('app-kit-demo', 'Tháo ra lắp lại');
    expect(demo.textContent).toContain('Bắt đầu lắp');
  });

  it('poses the action figure, but not the figure', async () => {
    await press('app-pose-demo', 'Đổi dáng');
    await press('app-figure-demo', 'Thử đổi dáng');

    expect(page.querySelector('app-pose-demo')?.textContent).toContain('Vung kiếm!');
    expect(page.querySelector('app-figure-demo')?.textContent).toContain('Không nhúc nhích.');
  });

  it('brings out another kind with every turn of the machine', async () => {
    const machine = page.querySelector('app-capsule-machine')!;
    const visibleKinds = () =>
      [...machine.querySelectorAll('article:not([hidden]) h3')].map(
        (heading) => heading.textContent,
      );
    expect(visibleKinds()).toEqual(['Mô hình tỉ lệ (scale model)']);

    await press('app-capsule-machine', 'Vặn một vòng');
    expect(visibleKinds()).toEqual(['Garage kit']);
    expect(machine.textContent).toContain('Đã mở 2/6 loại');

    await press('app-capsule-machine', 'Gashapon');
    expect(visibleKinds()).toEqual(['Gashapon']);

    for (let turn = 0; turn < 3; turn++) {
      await press('app-capsule-machine', 'Vặn một vòng');
    }
    expect(visibleKinds()).toEqual(['Art toy']);
    expect(machine.textContent).toContain('Đủ bộ rồi!');
  });

  it('leads to the products that suit a newcomer', () => {
    expect(hrefs('app-first-picks a')).toEqual([
      '/products?category=model_kit&series=gundam&grade=hg',
      '/products?category=figure',
      '/products?category=action_figure',
    ]);
  });

  it('leads to the manufacturers', () => {
    expect(hrefs('a')).toContain('/brands');
  });

  it('has a text for every key', () => {
    expect(page.textContent).not.toContain('guide.');
  });
});
