import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav
      class="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      [class.bg-white]="scrolled()"
      [class.shadow-md]="scrolled()"
      [class.bg-white/90]="!scrolled()"
      [class.backdrop-blur-sm]="!scrolled()"
    >
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <a href="#" class="flex items-center gap-2 group">
          <span class="text-xl font-bold tracking-tight text-gray-900 group-hover:text-orange-600 transition-colors">
            Reese Works
          </span>
        </a>
        <a
          href="#contact"
          class="text-sm font-medium text-gray-700 hover:text-orange-600 transition-colors px-4 py-2 rounded-lg hover:bg-orange-50"
        >
          Contact
        </a>
      </div>
    </nav>
  `,
})
export class NavbarComponent {
  scrolled = signal(false);

  @HostListener('window:scroll')
  onScroll() {
    this.scrolled.set(window.scrollY > 10);
  }
}
