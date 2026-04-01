import {
  Component,
  Input,
  Output,
  EventEmitter,
  OnInit,
  OnDestroy,
  HostListener,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { Product } from '../data/products';

@Component({
  selector: 'app-lightbox',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div
      class="fixed inset-0 z-[100] flex items-end sm:items-center justify-center p-0 sm:p-4"
      (click)="onBackdropClick($event)"
    >
      <!-- Backdrop -->
      <div class="absolute inset-0 bg-black/60 backdrop-blur-sm"></div>

      <!-- Modal -->
      <div
        #modal
        class="relative bg-white w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl shadow-2xl overflow-hidden max-h-[92dvh] flex flex-col"
        (click)="$event.stopPropagation()"
        (touchstart)="onTouchStart($event)"
        (touchend)="onTouchEnd($event)"
      >
        <!-- Close -->
        <button
          (click)="close.emit()"
          class="absolute top-4 right-4 z-10 w-9 h-9 flex items-center justify-center rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
          aria-label="Close"
        >
          <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/>
          </svg>
        </button>

        <!-- Image gallery -->
        <div class="relative aspect-square flex-shrink-0 overflow-hidden select-none"
             [class.bg-gray-100]="product.badge !== 'Coming Soon'"
             [class.bg-gray-50]="product.badge === 'Coming Soon'">

          <ng-container *ngIf="product.badge === 'Coming Soon'; else gallery">
            <div class="w-full h-full flex flex-col items-center justify-center gap-4 text-gray-300">
              <svg xmlns="http://www.w3.org/2000/svg" class="w-20 h-20" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1">
                <path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"/>
              </svg>
              <span class="text-lg font-medium tracking-wide">Coming Soon</span>
            </div>
          </ng-container>

          <ng-template #gallery>
            <img
              [src]="product.images[currentImage()]"
              [alt]="product.name"
              class="w-full h-full object-cover"
              draggable="false"
            />

            <!-- Prev/Next arrows -->
            <ng-container *ngIf="product.images.length > 1">
              <button
                (click)="prevImage()"
                class="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-black/25 hover:bg-black/45 text-white transition-colors"
                aria-label="Previous image"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7"/>
                </svg>
              </button>
              <button
                (click)="nextImage()"
                class="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 flex items-center justify-center rounded-full bg-black/25 hover:bg-black/45 text-white transition-colors"
                aria-label="Next image"
              >
                <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/>
                </svg>
              </button>
            </ng-container>

            <!-- Dots -->
            <div *ngIf="product.images.length > 1" class="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
              <button
                *ngFor="let img of product.images; let i = index"
                (click)="currentImage.set(i)"
                class="w-2 h-2 rounded-full transition-all duration-200"
                [class.bg-white]="i === currentImage()"
                [class.bg-white/50]="i !== currentImage()"
                [class.scale-125]="i === currentImage()"
                [attr.aria-label]="'Image ' + (i + 1)"
              ></button>
            </div>
          </ng-template>
        </div>

        <!-- Content -->
        <div class="overflow-y-auto p-5 flex flex-col gap-3">
          <div class="flex items-start justify-between gap-3">
            <h2 class="text-xl font-bold text-gray-900 leading-snug">{{ product.name }}</h2>
            <span
              class="flex-shrink-0 mt-0.5 px-2.5 py-1 text-xs font-semibold rounded-full"
              [ngClass]="product.badge === 'Available'
                ? 'bg-green-100 text-green-700'
                : product.badge === 'Coming Soon'
                ? 'bg-gray-100 text-gray-500'
                : 'bg-amber-100 text-amber-700'"
            >
              {{ product.badge }}
            </span>
          </div>

          <p class="text-2xl font-bold text-gray-900" *ngIf="product.price != null">
            {{ product.price | currency:'USD':'symbol':'1.2-2' }}
          </p>
          <p class="text-lg font-medium text-gray-400" *ngIf="product.price == null">
            Pricing coming soon
          </p>

          <p class="text-gray-600 text-sm leading-relaxed">{{ product.fullDescription }}</p>

          <a
            *ngIf="product.badge !== 'Coming Soon'"
            [href]="mailtoLink"
            class="mt-2 w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-orange-500 hover:bg-orange-600 text-white font-semibold rounded-xl shadow-md shadow-orange-200 transition-all duration-200"
          >
            <svg xmlns="http://www.w3.org/2000/svg" class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
              <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
            </svg>
            Contact to Order
          </a>

          <div
            *ngIf="product.badge === 'Coming Soon'"
            class="mt-2 w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-gray-100 text-gray-400 font-semibold rounded-xl"
          >
            Check back soon!
          </div>
        </div>
      </div>
    </div>
  `,
})
export class LightboxComponent implements OnInit, OnDestroy {
  @Input() product!: Product;
  @Output() close = new EventEmitter<void>();

  currentImage = signal(0);

  private touchStartX = 0;
  private touchStartY = 0;

  get mailtoLink(): string {
    const subject = encodeURIComponent(`Order Inquiry: ${this.product.name}`);
    const priceStr = this.product.price != null ? `$${this.product.price.toFixed(2)}` : 'TBD';
    const body = encodeURIComponent(
      `Hi,\n\nI'm interested in ordering the ${this.product.name} (${priceStr}).\n\nPlease let me know availability and how to proceed.\n\nThank you!`
    );
    return `mailto:Reese@Jreese.com?subject=${subject}&body=${body}`;
  }

  ngOnInit() {
    document.body.style.overflow = 'hidden';
  }

  ngOnDestroy() {
    document.body.style.overflow = '';
  }

  @HostListener('document:keydown.escape')
  onEscape() {
    this.close.emit();
  }

  onBackdropClick(event: MouseEvent) {
    this.close.emit();
  }

  prevImage() {
    const len = this.product.images.length;
    this.currentImage.set((this.currentImage() - 1 + len) % len);
  }

  nextImage() {
    const len = this.product.images.length;
    this.currentImage.set((this.currentImage() + 1) % len);
  }

  onTouchStart(event: TouchEvent) {
    this.touchStartX = event.touches[0].clientX;
    this.touchStartY = event.touches[0].clientY;
  }

  onTouchEnd(event: TouchEvent) {
    const dx = event.changedTouches[0].clientX - this.touchStartX;
    const dy = event.changedTouches[0].clientY - this.touchStartY;

    if (dy > 80 && Math.abs(dy) > Math.abs(dx)) {
      this.close.emit();
      return;
    }

    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) this.nextImage();
      else this.prevImage();
    }
  }
}
