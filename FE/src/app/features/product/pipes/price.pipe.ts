import { Pipe, PipeTransform } from '@angular/core';

import { Language } from '../../../core/preferences/language.model';

const FORMATS: Record<Language, Intl.NumberFormat> = {
  vi: new Intl.NumberFormat('vi-VN', { style: 'currency', currency: 'VND' }),
  en: new Intl.NumberFormat('en-US', { style: 'currency', currency: 'VND' }),
};

/** VND in the given language: {{ product.price | price: language() }}. */
@Pipe({ name: 'price' })
export class PricePipe implements PipeTransform {
  transform(price: number, language: Language): string {
    return FORMATS[language].format(price);
  }
}
