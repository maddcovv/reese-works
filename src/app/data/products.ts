export type Badge = 'Available' | 'Made to Order' | 'Coming Soon';

export interface Product {
  id: number;
  name: string;
  shortDescription: string;
  fullDescription: string;
  price?: number;
  badge: Badge;
  images: string[];
}

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Grace',
    shortDescription: 'Almost as if an alien made it!',
    fullDescription: 'Silk Silver PLA, small astronaut man',
    price: 6.0,
    badge: 'Available',
    images: [
      'assets/images/IMG_6730.JPG',
    ],
  },
  {
    id: 2,
    name: 'Green Fidget Hexagon',
    shortDescription: 'Green fidget hexagon',
    fullDescription: 'Green fidget hexagon',
    price: 10.0,
    badge: 'Available',
    images: [
      'assets/images/IMG_6731.JPG',
      'assets/images/IMG_6732.JPG',
    ],
  },
  {
    id: 3,
    name: 'Dragon Easter Egg',
    shortDescription: 'Dragon Easter Egg — various colors available.',
    fullDescription: 'Dragon Easter Egg — priced at $10.00 each. Various colors available.',
    price: 10.0,
    badge: 'Available',
    images: [
      'assets/images/IMG_6744.JPG',
      'assets/images/IMG_6743.JPG',
      'assets/images/IMG_6742.JPG',
      'assets/images/IMG_6741.JPG',
    ],
  },
  {
    id: 4,
    name: 'Spinning Egg',
    shortDescription: 'Spins on a rod',
    fullDescription: '2 pieces, rod and egg spinner',
    price: 12.0,
    badge: 'Available',
    images: [
      'assets/images/IMG_6738.JPG',
      'assets/images/IMG_6739.JPG',
      'assets/images/IMG_6740.JPG',
    ],
  },
  {
    id: 5,
    name: 'Teal and Green Collapsing Fidget Toy',
    shortDescription: 'Teal and Green Collapsing fidget toy',
    fullDescription: 'Teal and Green Collapsing fidget toy, spin it or raise it',
    price: 12.0,
    badge: 'Available',
    images: [
      'assets/images/IMG_6736.JPG',
      'assets/images/IMG_6737.JPG',
    ],
  },
  {
    id: 6,
    name: '9 Sided Star',
    shortDescription: '9 sided star, quite tall',
    fullDescription: '9 sided star',
    price: 12.0,
    badge: 'Available',
    images: [
      'assets/images/IMG_6734.JPG',
      'assets/images/IMG_6735.JPG',
    ],
  },
  {
    id: 7,
    name: 'Coming Soon',
    shortDescription: 'Something new is on the way!',
    fullDescription: 'This product is coming soon. Check back later or contact us for details.',
    badge: 'Coming Soon',
    images: [
      'assets/images/placeholder.svg',
    ],
  },
  {
    id: 8,
    name: 'Coming Soon',
    shortDescription: 'Something new is on the way!',
    fullDescription: 'This product is coming soon. Check back later or contact us for details.',
    badge: 'Coming Soon',
    images: [
      'assets/images/placeholder.svg',
    ],
  },
  {
    id: 9,
    name: 'Coming Soon',
    shortDescription: 'Something new is on the way!',
    fullDescription: 'This product is coming soon. Check back later or contact us for details.',
    badge: 'Coming Soon',
    images: [
      'assets/images/placeholder.svg',
    ],
  },
];
