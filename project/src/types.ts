export type Category = 'Makanan' | 'Minuman';

export interface Product {
  id: string;
  name: string;
  category: Category;
  price: number;
  image: string;
  isBestSeller?: boolean;
  stock: number;
  description?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export type TransactionStatus = 'pending' | 'success' | 'failed';

export interface Transaction {
  id: string;
  invoiceNo: string;
  customerName: string;
  items: {
    productName: string;
    quantity: number;
    price: number;
  }[];
  subtotal: number;
  discount: number;
  total: number;
  timestamp: string; // ISO string
  status: TransactionStatus;
  paymentMethod: string;
}

export interface Review {
  id: string;
  name: string;
  role: string;
  avatar: string;
  comment: string;
  rating: number;
}

export interface GalleryItem {
  id: string;
  title: string;
  image: string;
}
