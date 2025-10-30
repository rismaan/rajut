
export interface HeroSlide {
    id: number;
    imageUrl: string;
    title: string;
    subtitle: string;
    cta: string;
}

export interface Product {
  id: number;
  name: string;
  price: string;
  imageUrl: string;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  quote: string;
  imageUrl: string;
  rating: number;
}
