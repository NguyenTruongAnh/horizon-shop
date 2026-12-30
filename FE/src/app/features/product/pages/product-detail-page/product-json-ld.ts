import { toAbsoluteUrl } from '../../../../core/seo/page-meta.service';
import { PRODUCT_STATUS_CONFIG } from '../../config/product-status';
import { Product } from '../../models/product.model';

/** The product as search engines read it (schema.org). */
export function toProductJsonLd(product: Product): object {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: product.name,
    image: product.images.map((image) => toAbsoluteUrl(image.url)),
    brand: { '@type': 'Brand', name: product.brand.name },
    offers: {
      '@type': 'Offer',
      url: toAbsoluteUrl(`/products/${product.slug}`),
      price: product.price,
      priceCurrency: 'VND',
      availability: PRODUCT_STATUS_CONFIG[product.status].availability,
    },
  };
}
