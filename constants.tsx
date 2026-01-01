
import { MenuItem, Testimonial } from './types';

export const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Madagascar Vanilla Bean',
    description: 'Creamy, rich gelato infused with authentic Madagascar vanilla pods.',
    price: '₦2,500',
    category: 'gelato',
    image: 'https://images.unsplash.com/photo-1570197788417-0e82375c9371?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '2',
    name: 'Belgian Dark Chocolate',
    description: '70% cocoa luxury dark chocolate gelato with a velvety finish.',
    price: '₦3,000',
    category: 'gelato',
    image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'GMaestro Signature Cocktail',
    description: 'A secret blend of premium spirits, tropical fruits, and a touch of gold.',
    price: '₦5,500',
    category: 'drink',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '4',
    name: 'Truffle Honey Pancake',
    description: 'Fluffy pancakes drizzled with rare truffle-infused honey and berries.',
    price: '₦4,500',
    category: 'dessert',
    image: 'https://images.unsplash.com/photo-1528207776546-365bb710ee93?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '5',
    name: 'Smoked Platters',
    description: 'Assorted premium meats and cheeses for the perfect lounge evening.',
    price: '₦8,000',
    category: 'lounge',
    image: 'https://copilot.microsoft.com/th/id/BCO.bce59185-c3d6-42c7-8d0a-5939b223ceea.png'
  },
  {
    id: '6',
    name: 'Sicilian Pistachio',
    description: 'Nutty, vibrant green gelato made from the finest Sicilian pistachios.',
    price: '₦3,500',
    category: 'gelato',
    image: 'https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?q=80&w=800&auto=format&fit=crop'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Chidi O.',
    rating: 5,
    comment: 'The best gelato in Abraka! The vibe at GMaestro Lounge is unmatched.',
    avatar: 'https://picsum.photos/seed/user1/100/100'
  },
  {
    id: '2',
    name: 'Efe A.',
    rating: 4,
    comment: 'Perfect for a date night. Sophisticated yet cozy.',
    avatar: 'https://picsum.photos/seed/user2/100/100'
  },
  {
    id: '3',
    name: 'Zainab B.',
    rating: 5,
    comment: 'I love the dark chocolate. Truly a premium experience!',
    avatar: 'https://picsum.photos/seed/user3/100/100'
  }
];

export const CONTACT_INFO = {
  address: "Agbor – Eku Road, Abraka, Delta State",
  phone: "0816 937 6038",
  whatsapp: "https://wa.me/2348169376038",
  hours: "Opens 9:00 AM Daily",
  locationCode: "Q4M2+MH Abraka"
};
