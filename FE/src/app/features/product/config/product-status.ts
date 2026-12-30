import { ProductStatus } from '../models/product.model';

interface StatusConfig {
  labelKey: string;
  actionKey: string;
  /** Cards label only the exceptions: most products are in stock. */
  hasCardBadge: boolean;
  /** Suffix of the CSS modifier classes. */
  modifier: string;
}

/** The only place where the look and texts depend on the status. */
export const PRODUCT_STATUS_CONFIG: Record<ProductStatus, StatusConfig> = {
  in_stock: {
    labelKey: 'product.status.inStock',
    actionKey: 'product.actions.buyNow',
    hasCardBadge: false,
    modifier: 'in-stock',
  },
  pre_order: {
    labelKey: 'product.status.preOrder',
    actionKey: 'product.actions.preOrder',
    hasCardBadge: true,
    modifier: 'pre-order',
  },
  sold_out: {
    labelKey: 'product.status.soldOut',
    actionKey: 'product.actions.askRestock',
    hasCardBadge: true,
    modifier: 'sold-out',
  },
};
