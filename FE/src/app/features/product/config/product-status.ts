import { ProductStatus } from '../models/product.model';

interface StatusConfig {
  labelKey: string;
  actionKey: string;
  /** Heading of the contact dialog: what the visitor is about to ask for. */
  contactHeadingKey: string;
  /** Cards label only the exceptions: most products are in stock. */
  hasCardBadge: boolean;
  /** schema.org value for search engines. */
  availability: string;
  /** Suffix of the CSS modifier classes. */
  modifier: string;
}

/** The only place where the look and texts depend on the status. */
export const PRODUCT_STATUS_CONFIG: Record<ProductStatus, StatusConfig> = {
  in_stock: {
    labelKey: 'product.status.inStock',
    actionKey: 'product.actions.buyNow',
    contactHeadingKey: 'product.contactHeading.inStock',
    hasCardBadge: false,
    availability: 'https://schema.org/InStock',
    modifier: 'in-stock',
  },
  pre_order: {
    labelKey: 'product.status.preOrder',
    actionKey: 'product.actions.preOrder',
    contactHeadingKey: 'product.contactHeading.preOrder',
    hasCardBadge: true,
    availability: 'https://schema.org/PreOrder',
    modifier: 'pre-order',
  },
  sold_out: {
    labelKey: 'product.status.soldOut',
    actionKey: 'product.actions.askRestock',
    contactHeadingKey: 'product.contactHeading.soldOut',
    hasCardBadge: true,
    availability: 'https://schema.org/OutOfStock',
    modifier: 'sold-out',
  },
};
