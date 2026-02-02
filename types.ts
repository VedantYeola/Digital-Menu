export enum Category {
  STARTERS = 'Starters',
  MAINS = 'Mains',
  DESSERTS = 'Desserts',
  DRINKS = 'Drinks',
}

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  imageUrl: string;
  isVegetarian?: boolean;
  isGlutenFree?: boolean;
  isSpicy?: boolean;
  calories?: number;
}

export interface CartItem extends MenuItem {
  quantity: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isLoading?: boolean;
}

export enum OrderStatus {
  PENDING = 'Pending',
  PREPARING = 'Preparing',
  READY = 'Ready',
  COMPLETED = 'Completed',
}

export interface Order {
  id: string;
  tableId: string;
  items: CartItem[];
  status: OrderStatus;
  timestamp: Date;
  total: number;
}
