import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer id="contact" class="bg-gray-900 text-gray-300 py-12 sm:py-16">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-8">
          <!-- Brand -->
          <div>
            <h2 class="text-2xl font-bold text-white mb-2">Reese Works</h2>
            <p class="text-sm text-gray-400 max-w-xs leading-relaxed">
              Serving Round Rock, Texas and surrounding areas with locally made, custom 3D printed goods.
            </p>
          </div>

          <!-- Contact -->
          <div>
            <h3 class="text-sm font-semibold text-white uppercase tracking-widest mb-4">Contact</h3>
            <ul class="space-y-3 text-sm">
              <li>
                <a
                  href="mailto:Reese@Jreese.com"
                  class="flex items-center gap-2 hover:text-orange-400 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                  </svg>
                  Reese&#64;Jreese.com
                </a>
              </li>
              <li>
                <a
                  href="tel:+12819898715"
                  class="flex items-center gap-2 hover:text-orange-400 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                  281-989-8715
                </a>
              </li>
              <li>
                <a
                  href="https://ReeseWorks.shop"
                  class="flex items-center gap-2 hover:text-orange-400 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" class="w-4 h-4 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9"/>
                  </svg>
                  ReeseWorks.shop
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div class="mt-10 pt-6 border-t border-gray-800 text-xs text-gray-500 text-center">
          &copy; 2026 Reese Works. All rights reserved.
        </div>
      </div>
    </footer>
  `,
})
export class FooterComponent {}
