export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  color: string;
  description: string;
  details: {
    material?: string;
    lining?: string;
    care?: string;
    origin: string;
    [key: string]: string | undefined;
  };
  mainImage: string;
  gallery: string[];
  sizes: string[];
}

export interface CartItem extends Product {
  selectedSize: string;
  quantity: number;
}

export interface User {
  name: string;
  email: string;
  isLoggedIn: boolean;
}
