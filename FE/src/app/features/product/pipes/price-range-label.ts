import { Language } from '../../../core/preferences/language.model';
import { PriceRange } from '../models/price-range';
import { formatPrice } from './price.pipe';

export interface TranslatedLabel {
  key: string;
  params?: Record<string, string>;
}

export function describePriceRange(
  range: PriceRange | undefined,
  language: Language,
): TranslatedLabel {
  if (!range) {
    return { key: 'product.price.any' };
  }
  const from = formatPrice(range.from, language);
  if (range.to === undefined) {
    return { key: 'product.price.from', params: { from } };
  }
  const to = formatPrice(range.to, language);
  return range.from === 0
    ? { key: 'product.price.to', params: { to } }
    : { key: 'product.price.between', params: { from, to } };
}
