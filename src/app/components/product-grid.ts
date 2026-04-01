import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PRODUCTS, Product } from '../data/products';
import { ProductCardComponent } from './product-card';
import { LightboxComponent } from './lightbox';

@Component({
  selector: 'app-product-grid',
  standalone: true,
  imports: [CommonModule, ProductCardComponent, LightboxComponent],
  template: `
    <section id="products" class="bg-gray-50 py-16 sm:py-20">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="text-center mb-12">
          <h2 class="text-3xl sm:text-4xl font-bold text-gray-900 mb-3">Our Products</h2>
          <p class="text-gray-500 max-w-xl mx-auto">
            All items are 3D printed locally in Round Rock, TX. Contact us to purchase or request a custom color/size.
          </p>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          <app-product-card
            *ngFor="let product of products; let i = index"
            [product]="product"
            [delay]="i * 80"
            (cardClick)="openLightbox($event)"
          />
        </div>
      </div>
    </section>

    <app-lightbox
      *ngIf="selectedProduct()"
      [product]="selectedProduct()!"
      (close)="closeLightbox()"
    />
  `,
})
export class ProductGridComponent {
  products = PRODUCTS;
  selectedProduct = signal<Product | null>(null);

  openLightbox(product: Product) {
    this.selectedProduct.set(product);
  }

  closeLightbox() {
    this.selectedProduct.set(null);
  }
}
