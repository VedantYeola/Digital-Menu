import { Category, MenuItem } from './types';

export const APP_NAME = "Lumière";

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 's1',
    name: 'Truffle Arancini',
    description: 'Crispy risotto balls infused with black truffle, served with garlic aioli.',
    price: 14,
    category: Category.STARTERS,
    imageUrl: 'https://images.unsplash.com/photo-1541529086526-db283c563270?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    calories: 450
  },
  {
    id: 's2',
    name: 'Wagyu Beef Carpaccio',
    description: 'Thinly sliced raw wagyu, parmesan shavings, capers, and truffle oil.',
    price: 22,
    category: Category.STARTERS,
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=600',
    isGlutenFree: true,
    calories: 320
  },
  {
    id: 's3',
    name: 'Burrata & Heirloom Tomato',
    description: 'Fresh burrata cheese, basil pesto, balsamic glaze, and toasted pine nuts.',
    price: 18,
    category: Category.STARTERS,
    imageUrl: 'https://images.unsplash.com/photo-1608039829572-78524f79c4c7?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    isGlutenFree: true,
    calories: 380
  },

  // Mains
  {
    id: 'm1',
    name: 'Pan-Seared Scallops',
    description: 'Jumbo scallops with cauliflower purée, crispy pancetta, and lemon butter sauce.',
    price: 34,
    category: Category.MAINS,
    imageUrl: 'https://images.unsplash.com/photo-1548570027-fbb4ed4a72fa?auto=format&fit=crop&q=80&w=600', // Reliable Scallops
    isGlutenFree: true,
    calories: 550
  },
  {
    id: 'm2',
    name: 'Herb-Crusted Lamb Rack',
    description: 'Served pink with fondant potatoes, seasonal greens, and red wine jus.',
    price: 42,
    category: Category.MAINS,
    imageUrl: 'https://images.unsplash.com/photo-1600891964092-4316c288032e?auto=format&fit=crop&q=80&w=600', // Reliable Steak/Lamb
    calories: 780
  },
  {
    id: 'm3',
    name: 'Wild Mushroom Risotto',
    description: 'Arborio rice, porcini mushrooms, parmesan crisp, and truffle oil.',
    price: 26,
    category: Category.MAINS,
    imageUrl: 'https://images.unsplash.com/photo-1595908129746-2591e10e132e?auto=format&fit=crop&q=80&w=600', // Reliable Risotto
    isVegetarian: true,
    isGlutenFree: true,
    calories: 620
  },
  {
    id: 'm4',
    name: 'Spicy Prawn Linguine',
    description: 'Fresh pasta with tiger prawns, chili, garlic, and cherry tomatoes.',
    price: 30,
    category: Category.MAINS,
    imageUrl: 'https://images.unsplash.com/photo-1563379926898-05f4575a45d8?auto=format&fit=crop&q=80&w=600', // Reliable Pasta
    isSpicy: true,
    calories: 680
  },

  // Desserts
  {
    id: 'd1',
    name: 'Dark Chocolate Fondant',
    description: 'Molten center chocolate cake served with Madagascar vanilla bean ice cream.',
    price: 14,
    category: Category.DESSERTS,
    imageUrl: 'https://images.unsplash.com/photo-1624353365286-3f8d62daad51?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    calories: 500
  },
  {
    id: 'd2',
    name: 'Lemon Basil Tart',
    description: 'Zesty lemon curd, sweet pastry, and a hint of fresh basil.',
    price: 12,
    category: Category.DESSERTS,
    imageUrl: 'https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    calories: 350
  },

  // Drinks
  {
    id: 'dr1',
    name: 'Signature Old Fashioned',
    description: 'Bourbon, smoked maple syrup, angostura bitters, orange peel.',
    price: 16,
    category: Category.DRINKS,
    imageUrl: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    calories: 150
  },
  {
    id: 'dr2',
    name: 'Yuzu & Mint Mocktail',
    description: 'Fresh yuzu juice, muddled mint, sparkling water, and agave.',
    price: 10,
    category: Category.DRINKS,
    imageUrl: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    isGlutenFree: true,
    calories: 80
  }
];
