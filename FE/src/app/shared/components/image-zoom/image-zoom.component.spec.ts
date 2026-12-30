import { provideHttpClient } from '@angular/common/http';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { provideI18n } from '../../../core/i18n/provide-i18n';
import { ImageZoomComponent } from './image-zoom.component';

const IMAGE = {
  url: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=',
  alt: '',
  width: 80,
  height: 100,
};

describe('ImageZoomComponent', () => {
  let fixture: ComponentFixture<ImageZoomComponent>;
  const viewer = () => document.querySelector('.pswp');

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideI18n()] });
    fixture = TestBed.createComponent(ImageZoomComponent);
    fixture.componentRef.setInput('images', [IMAGE]);
  });

  it('does not open when the page is left before the library has loaded', async () => {
    const opening = fixture.componentInstance.open(0);
    fixture.destroy();
    await opening;

    expect(viewer()).toBeNull();
  });

  it('closes when the page is left during the opening animation', async () => {
    await fixture.componentInstance.open(0);
    expect(viewer()).not.toBeNull();
    fixture.destroy();

    await vi.waitFor(() => expect(viewer()).toBeNull(), 3000);
  });
});
