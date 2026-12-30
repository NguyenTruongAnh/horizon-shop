import { Injectable, inject } from '@angular/core';

import { PreferencesService } from '../../../core/preferences/preferences.service';
import { ContactDialogService } from '../../contact/public-api';
import { PRODUCT_STATUS_CONFIG } from '../config/product-status';
import { Product } from '../models/product.model';
import { formatPrice } from '../pipes/price.pipe';

/** Opens the contact dialog for a product: what every buy button does. */
@Injectable({ providedIn: 'root' })
export class ProductContactService {
  private readonly dialog = inject(ContactDialogService);
  private readonly language = inject(PreferencesService).language;

  open(product: Product): void {
    const status = PRODUCT_STATUS_CONFIG[product.status];
    this.dialog.open({
      headingKey: status.contactHeadingKey,
      statusKey: status.labelKey,
      statusModifier: status.modifier,
      productName: product.name,
      productPath: `/products/${product.slug}`,
      imageUrl: product.images[0]?.url ?? '',
      price: formatPrice(product.price, this.language()),
    });
  }
}
