import { Component } from '@angular/core';

@Component({
  selector: 'app-hero',
  standalone: true,
  template: `
    <section class="relative pt-16 overflow-hidden" style="background: #0f0c29;">
      <!-- Animated gradient blobs -->
      <div class="hero-blob hero-blob-1"></div>
      <div class="hero-blob hero-blob-2"></div>
      <div class="hero-blob hero-blob-3"></div>
      <div class="hero-blob hero-blob-4"></div>

      <!-- Subtle noise overlay for depth -->
      <div class="absolute inset-0 opacity-[0.03]"
           style="background-image: url('data:image/svg+xml,%3Csvg viewBox=%220 0 256 256%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noise%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noise)%22/%3E%3C/svg%3E');"></div>

      <!-- Content -->
      <div class="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-28 sm:py-36 text-center">
        <span class="inline-block mb-5 px-4 py-1.5 text-xs font-semibold tracking-widest uppercase rounded-full"
              style="background: rgba(255,255,255,0.12); color: #c4b5fd; border: 1px solid rgba(196,181,253,0.3); backdrop-filter: blur(8px);">
          Round Rock, Texas
        </span>
        <h1 class="text-4xl sm:text-5xl lg:text-6xl font-bold leading-tight mb-6 text-white">
          Locally Made.<br class="hidden sm:block"> Built to Last.
        </h1>
        <p class="text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed" style="color: rgba(255,255,255,0.65);">
          Custom 3D printed goods serving Round Rock, Texas and surrounding areas.
        </p>
        <a
          href="#products"
          class="inline-flex items-center gap-2 px-8 py-4 font-semibold rounded-xl transition-all duration-200 hover:-translate-y-0.5"
          style="background: linear-gradient(135deg, #818cf8, #a855f7); color: white; box-shadow: 0 8px 32px rgba(129,140,248,0.4);"
          onmouseover="this.style.boxShadow='0 12px 40px rgba(168,85,247,0.5)'"
          onmouseout="this.style.boxShadow='0 8px 32px rgba(129,140,248,0.4)'"
        >
          Browse Products
          <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/>
          </svg>
        </a>
      </div>

      <!-- Bottom fade to page background -->
      <div class="absolute bottom-0 left-0 right-0 h-20 pointer-events-none"
           style="background: linear-gradient(to bottom, transparent, #f9fafb);"></div>
    </section>
  `,
})
export class HeroComponent {}
