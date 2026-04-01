import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
  signal,
  ElementRef,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { Product } from '../data/products';

@Component({
  selector: 'app-product-card',
  standalone: true,
  imports: [CommonModule],
  animations: [
    trigger('fadeInUp', [
      state('hidden', style({ opacity: 0, transform: 'translateY(24px)' })),
      state('visible', style({ opacity: 1, transform: 'translateY(0)' })),
      transition('hidden => visible', animate('400ms ease-out')),
    ]),
  ],
  template: `
    <div
      [@fadeInUp]="animState"
      class="group bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden cursor-pointer
             hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
      (click)="cardClick.emit(product)"
    >
      <!-- Skeleton / Image -->
      <div class="relative w-full aspect-square overflow-hidden"
           [class.bg-gray-100]="product.badge !== 'Coming Soon'"
           [class.bg-gray-50]="product.badge === 'Coming Soon'">
        <div
          *ngIf="imageLoading && product.badge !== 'Coming Soon'"
          class="absolute inset-0 bg-gray-200 animate-pulse"
        ></div>

        <!-- Coming soon overlay -->
        <ng-container *ngIf="product.badge === 'Coming Soon'; else realImage">
          <div class="w-full h-full flex flex-col items-center justify-center gap-3 text-gray-300">
            <svg xmlns="http://www.w3.org/2000/svg" class="w-14 h-14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
            </svg>
            <span class="text-sm font-medium tracking-wide">Coming Soon</span>
          </div>
        </ng-container>
        <ng-template #realImage>
          <img
            [src]="product.images[0]"
            [alt]="product.name"
            class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            [class.opacity-0]="imageLoading"
            (load)="imageLoading = false"
            (error)="imageLoading = false"
          />
        </ng-template>

        <!-- Badge -->
        <span
          class="absolute top-3 left-3 px-2.5 py-1 text-xs font-semibold rounded-full"
          [ngClass]="product.badge === 'Available'
            ? 'bg-green-100 text-green-700'
            : product.badge === 'Coming Soon'
            ? 'bg-gray-100 text-gray-500'
            : 'bg-amber-100 text-amber-700'"
        >
          {{ product.badge }}
        </span>
      </div>

      <!-- Info -->
      <div class="p-4">
        <h3 class="font-semibold text-sm mb-1 truncate"
            [class.text-gray-900]="product.badge !== 'Coming Soon'"
            [class.text-gray-400]="product.badge === 'Coming Soon'">
          {{ product.name }}
        </h3>
        <p class="text-gray-400 text-xs leading-relaxed line-clamp-2 mb-3"
           *ngIf="product.badge === 'Coming Soon'">
          {{ product.shortDescription }}
        </p>
        <p class="text-gray-500 text-xs leading-relaxed line-clamp-2 mb-3"
           *ngIf="product.badge !== 'Coming Soon'">
          {{ product.shortDescription }}
        </p>
        <div class="flex items-center justify-between">
          <span class="text-base font-bold text-gray-900" *ngIf="product.price != null">
            {{ product.price | currency:'USD':'symbol':'1.2-2' }}
          </span>
          <span class="text-base font-medium text-gray-300" *ngIf="product.price == null">
            Price TBD
          </span>
          <span class="text-xs font-medium"
                [class.text-orange-600]="product.badge !== 'Coming Soon'"
                [class.text-gray-300]="product.badge === 'Coming Soon'"
                [class.group-hover:underline]="product.badge !== 'Coming Soon'">
            {{ product.badge === 'Coming Soon' ? 'Stay tuned' : 'View details →' }}
          </span>
        </div>
      </div>
    </div>
  `,
})
export class ProductCardComponent implements OnInit {
  @Input() product!: Product;
  @Input() delay = 0;
  @Output() cardClick = new EventEmitter<Product>();

  animState: 'hidden' | 'visible' = 'hidden';
  imageLoading = true;

  ngOnInit() {
    setTimeout(() => {
      this.animState = 'visible';
    }, this.delay);
  }
}
