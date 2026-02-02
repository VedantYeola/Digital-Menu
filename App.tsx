import React, { useState } from 'react';
import { Category, MenuItem, CartItem, Order, OrderStatus } from './types';
import { MENU_ITEMS, APP_NAME } from './constants';
import WelcomeScreen from './components/WelcomeScreen';
import ChefAssistant from './components/ChefAssistant';
import OrderReview from './components/OrderReview';
import KitchenDashboard from './components/KitchenDashboard';
import StaffLogin from './components/StaffLogin';

type AppState = 'welcome' | 'menu' | 'staff';

function App() {
    const [appState, setAppState] = useState<AppState>('welcome');
    const [orders, setOrders] = useState<Order[]>([]); const [activeCategory, setActiveCategory] = useState<Category>(Category.STARTERS);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [isChefOpen, setIsChefOpen] = useState(false);
    const [isReviewOpen, setIsReviewOpen] = useState(false);
    const [isStaffLoginOpen, setIsStaffLoginOpen] = useState(false);
    const [showNotification, setShowNotification] = useState<string | null>(null);

    const categories = Object.values(Category);

    const filteredItems = MENU_ITEMS.filter(item => item.category === activeCategory);

    const addToCart = (item: MenuItem) => {
        setCart(prev => {
            const existing = prev.find(i => i.id === item.id);
            if (existing) {
                return prev.map(i => i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i);
            }
            return [...prev, { ...item, quantity: 1 }];
        });

        // Show quick notification
        setShowNotification(`Added ${item.name}`);
        setTimeout(() => setShowNotification(null), 2000);
    };

    const removeFromCart = (itemId: string) => {
        setCart(prev => prev.reduce((acc, item) => {
            if (item.id === itemId) {
                if (item.quantity > 1) {
                    acc.push({ ...item, quantity: item.quantity - 1 });
                }
            } else {
                acc.push(item);
            }
            return acc;
        }, [] as CartItem[]));
    };

    const updateCartQuantity = (item: CartItem, delta: number) => {
        if (delta < 0 && item.quantity === 1) {
            removeFromCart(item.id);
            return;
        }
        setCart(prev => prev.map(i => {
            if (i.id === item.id) {
                return { ...i, quantity: i.quantity + delta };
            }
            return i;
        }));
    };

    const placeOrder = () => {
        const newOrder: Order = {
            id: Date.now().toString(),
            tableId: '12', // Hardcoded for demo
            items: [...cart],
            status: OrderStatus.PENDING,
            timestamp: new Date(),
            total: cartTotal
        };

        setOrders(prev => [newOrder, ...prev]);
        setCart([]);
        setIsReviewOpen(false);
        setShowNotification("Order Sent to Kitchen 👨‍🍳");
        setTimeout(() => setShowNotification(null), 3000);
    };

    const updateOrderStatus = (orderId: string, status: OrderStatus) => {
        setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status } : o));
    };

    const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

    // Flow State Management
    if (appState === 'welcome') {
        return <WelcomeScreen onEnter={() => setAppState('menu')} />;
    }

    if (appState === 'staff') {
        return <KitchenDashboard orders={orders} onUpdateStatus={updateOrderStatus} onBack={() => setAppState('welcome')} />;
    }

    return (
        <div className="min-h-screen bg-slate-50 pb-32 font-sans animate-fade-in">
            {/* Top Navigation Bar */}
            <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-slate-100 shadow-sm transition-all duration-300">
                <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <svg className="w-6 h-6 text-gold-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                        </svg>
                        <span className="font-serif text-xl font-bold text-slate-900 tracking-wide">{APP_NAME}</span>
                    </div>

                    <button
                        onClick={() => setIsChefOpen(true)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 text-gold-400 rounded-full text-xs font-semibold shadow-md hover:bg-slate-800 transition-colors"
                    >
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                        </svg>
                        <span>Ask Chef</span>
                    </button>
                </div>

                {/* Category Scroller */}
                <div className="max-w-4xl mx-auto overflow-x-auto no-scrollbar py-2">
                    <div className="flex px-4 gap-4 min-w-max">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setActiveCategory(cat)}
                                className={`
                            px-4 py-2 rounded-full text-sm font-medium transition-all duration-300
                            ${activeCategory === cat
                                        ? 'bg-gold-500 text-white shadow-md shadow-gold-500/30 scale-105'
                                        : 'bg-white text-slate-500 border border-slate-200 hover:border-gold-300'
                                    }
                        `}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </header>

            {/* Main Content Grid */}
            <main className="max-w-4xl mx-auto p-4">
                <div className="mb-6">
                    <h2 className="text-2xl font-serif text-slate-900 mb-1">{activeCategory}</h2>
                    <div className="w-10 h-1 bg-gold-500 rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {filteredItems.map((item) => {
                        const cartQty = cart.find(c => c.id === item.id)?.quantity || 0;

                        return (
                            <div key={item.id} className="group bg-white rounded-2xl p-3 shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 flex gap-4 overflow-hidden">
                                {/* Image */}
                                <div className="w-28 h-28 shrink-0 rounded-xl overflow-hidden relative">
                                    <img
                                        src={item.imageUrl}
                                        alt={item.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                    />
                                    {item.category === Category.STARTERS && (
                                        <div className="absolute top-0 left-0 bg-gold-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-br-lg">
                                            CHEF'S PICK
                                        </div>
                                    )}
                                </div>

                                {/* Content */}
                                <div className="flex-1 flex flex-col justify-between">
                                    <div>
                                        <div className="flex justify-between items-start">
                                            <h3 className="font-serif font-bold text-slate-900 leading-tight">{item.name}</h3>
                                            <span className="font-semibold text-slate-900">${item.price}</span>
                                        </div>
                                        <p className="text-xs text-slate-500 mt-1 line-clamp-2">{item.description}</p>
                                        <div className="flex gap-2 mt-2">
                                            {item.isVegetarian && <span className="text-[10px] px-1.5 py-0.5 bg-green-50 text-green-700 border border-green-200 rounded">V</span>}
                                            {item.isGlutenFree && <span className="text-[10px] px-1.5 py-0.5 bg-amber-50 text-amber-700 border border-amber-200 rounded">GF</span>}
                                            {item.isSpicy && <span className="text-[10px] px-1.5 py-0.5 bg-red-50 text-red-700 border border-red-200 rounded">HOT</span>}
                                        </div>
                                    </div>

                                    {/* Actions */}
                                    <div className="flex justify-end mt-2">
                                        {cartQty > 0 ? (
                                            <div className="flex items-center bg-slate-900 rounded-lg p-1">
                                                <button onClick={() => removeFromCart(item.id)} className="w-7 h-7 flex items-center justify-center text-white hover:text-gold-400">-</button>
                                                <span className="w-6 text-center text-sm font-medium text-white">{cartQty}</span>
                                                <button onClick={() => addToCart(item)} className="w-7 h-7 flex items-center justify-center text-white hover:text-gold-400">+</button>
                                            </div>
                                        ) : (
                                            <button
                                                onClick={() => addToCart(item)}
                                                className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-gold-500 hover:text-white transition-colors"
                                            >
                                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </main>

            {/* Floating Notification */}
            {showNotification && (
                <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 animate-slide-up">
                    <div className="bg-slate-900/90 backdrop-blur text-white text-xs px-4 py-2 rounded-full shadow-lg flex items-center gap-2">
                        <svg className="w-4 h-4 text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        {showNotification}
                    </div>
                </div>
            )}

            {/* Sticky Cart Footer */}
            {cartCount > 0 && (
                <div className="fixed bottom-0 left-0 right-0 p-4 z-40 bg-gradient-to-t from-white via-white to-transparent pt-8">
                    <div className="max-w-xl mx-auto">
                        <button
                            onClick={() => setIsReviewOpen(true)}
                            className="w-full bg-slate-900 text-white rounded-2xl p-4 shadow-2xl shadow-slate-900/20 flex items-center justify-between group active:scale-[0.99] transition-transform"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gold-500 text-slate-900 font-bold flex items-center justify-center">
                                    {cartCount}
                                </div>
                                <div className="text-left">
                                    <p className="text-xs text-slate-400 uppercase tracking-wider">Total</p>
                                    <p className="font-bold text-lg">${cartTotal.toFixed(2)}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2 text-gold-400 font-medium group-hover:text-white transition-colors">
                                Review Order
                                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                            </div>
                        </button>
                    </div>
                </div>
            )}

            {/* AI Chef Modal */}
            <ChefAssistant isOpen={isChefOpen} onClose={() => setIsChefOpen(false)} />

            {/* Order Review Modal */}
            <OrderReview
                isOpen={isReviewOpen}
                onClose={() => setIsReviewOpen(false)}
                cart={cart}
                total={cartTotal}
                onUpdateQuantity={updateCartQuantity}
                onPlaceOrder={placeOrder}
            />

            {/* Footer */}
            <footer className="py-8 text-center border-t border-slate-100 bg-white mt-12 pb-24">
                <p className="text-slate-400 text-xs mb-2">© 2024 {APP_NAME}. All rights reserved.</p>
                <button
                    onClick={() => setIsStaffLoginOpen(true)}
                    className="text-[10px] text-slate-300 hover:text-slate-500 transition-colors uppercase tracking-widest"
                >
                    Staff Login
                </button>
            </footer>

            <StaffLogin
                isOpen={isStaffLoginOpen}
                onClose={() => setIsStaffLoginOpen(false)}
                onLogin={() => setAppState('staff')}
            />
        </div>
    );
}

export default App;