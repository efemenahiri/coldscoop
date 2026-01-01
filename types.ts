
export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'gelato' | 'dessert' | 'drink' | 'lounge';
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  comment: string;
  avatar: string;
}
