import { DOCUMENT, Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';

import { environment } from '../../../environments/environment';

const SITE_NAME = 'Horizon';
const JSON_LD_ID = 'page-json-ld';

export interface PageMeta {
  title?: string;
  description?: string;
  /** Path of the canonical URL. Leave out for pages that must not be indexed. */
  path?: string;
  /** PNG or JPG, never SVG. */
  imageUrl?: string;
  /** Structured data (schema.org). */
  jsonLd?: object;
}

/** Title, description, canonical URL, share tags and structured data of the page. */
@Injectable({ providedIn: 'root' })
export class PageMetaService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly document = inject(DOCUMENT);

  /** Replaces everything the previous page set. */
  set({ title, description, path, imageUrl, jsonLd }: PageMeta): void {
    const url = path === undefined ? undefined : toAbsoluteUrl(path);
    this.title.setTitle(title ? `${title} | ${SITE_NAME}` : SITE_NAME);
    this.setTag('name', 'description', description);
    this.setTag('property', 'og:site_name', SITE_NAME);
    this.setTag('property', 'og:type', 'website');
    this.setTag('property', 'og:title', title ?? SITE_NAME);
    this.setTag('property', 'og:description', description);
    this.setTag('property', 'og:url', url);
    this.setTag('property', 'og:image', imageUrl && toAbsoluteUrl(imageUrl));
    this.setCanonical(url);
    this.setJsonLd(jsonLd);
  }

  private setTag(attribute: 'name' | 'property', key: string, content: string | undefined): void {
    if (content) {
      this.meta.updateTag({ [attribute]: key, content });
    } else {
      this.meta.removeTag(`${attribute}="${key}"`);
    }
  }

  private setCanonical(url: string | undefined): void {
    this.document.head.querySelector('link[rel=canonical]')?.remove();
    if (url) {
      const link = this.document.createElement('link');
      link.setAttribute('rel', 'canonical');
      link.setAttribute('href', url);
      this.document.head.appendChild(link);
    }
  }

  private setJsonLd(data: object | undefined): void {
    this.document.getElementById(JSON_LD_ID)?.remove();
    if (data) {
      const script = this.document.createElement('script');
      script.id = JSON_LD_ID;
      script.type = 'application/ld+json';
      // A "</script>" inside the data must not end the element.
      script.textContent = JSON.stringify(data).replaceAll('<', '\\u003c');
      this.document.head.appendChild(script);
    }
  }
}

export function toAbsoluteUrl(pathOrUrl: string): string {
  return new URL(pathOrUrl, environment.siteUrl).href;
}
