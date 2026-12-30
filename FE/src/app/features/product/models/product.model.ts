/** API values. Add a new category or status here. */
export const PRODUCT_CATEGORIES = ['model_kit', 'figure', 'action_figure', 'other'] as const;
export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number];

export const PRODUCT_STATUSES = ['in_stock', 'pre_order', 'sold_out'] as const;
export type ProductStatus = (typeof PRODUCT_STATUSES)[number];
