import { Component } from '@angular/core';
import { NavbarComponent } from './components/navbar';
import { HeroComponent } from './components/hero';
import { ProductGridComponent } from './components/product-grid';
import { FooterComponent } from './components/footer';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NavbarComponent, HeroComponent, ProductGridComponent, FooterComponent],
  template: `
    <app-navbar />
    <main>
      <app-hero />
      <app-product-grid />
    </main>
    <app-footer />
  `,
})
export class App {}
