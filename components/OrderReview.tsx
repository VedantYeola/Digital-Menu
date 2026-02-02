import React from 'react';
import { CartItem } from '../types';

interface OrderReviewProps {
    isOpen: boolean;
    onClose: () => void;
    cart: CartItem[];
    onUpdateQuantity: (item: CartItem, delta: number) => void;
    total: number;
    onPlaceOrder: () => void;
}

const OrderReview: React.FC<OrderReviewProps> = ({ isOpen, onClose, cart, onUpdateQuantity, total, onPlaceOrder }) => {
    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center pointer-events-none">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity duration-300 pointer-events-auto"
                onClick={onClose}
            />

            {/* Modal */}
            <div className="relative w-full max-w-lg bg-white sm:rounded-2xl rounded-t-2xl shadow-2xl overflow-hidden pointer-events-auto animate-slide-up flex flex-col max-h-[90vh]">

                {/* Header */}
                <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-white sticky top-0 z-10">
                    <div>
                        <h2 className="text-xl font-serif font-bold text-slate-900">Your Order</h2>
                        <p className="text-xs text-slate-500">Table 12 • {cart.reduce((acc, i) => acc + i.quantity, 0)} Items</p>
                    </div>
                    <button onClick={onClose} className="p-2 hover:bg-slate-100 rounded-full transition-colors text-slate-400 hover:text-slate-600">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </button>
                </div>

                {/* Cart Items */}
                <div className="overflow-y-auto p-5 space-y-6 flex-1 bg-slate-50 dark-scroll">
                    {cart.length === 0 ? (
                        <div className="text-center py-10 text-slate-400">
                            <p>Your cart is empty.</p>
                        </div>
                    ) : (
                        cart.map((item) => (
                            <div key={item.id} className="flex gap-4">
                                <div className="w-20 h-20 rounded-lg overflow-hidden shrink-0">
                                    <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover" />
                                </div>
                                <div className="flex-1 flex flex-col justify-between py-0.5">
                                    <div>
                                        <h3 className="font-medium text-slate-900 line-clamp-1">{item.name}</h3>
                                        <p className="text-sm text-gold-600 font-medium">${(item.price * item.quantity).toFixed(2)}</p>
                                    </div>

                                    <div className="flex items-center justify-between">
                                        <span className="text-xs text-slate-400">${item.price} each</span>
                                        <div className="flex items-center gap-3 bg-white border border-slate-200 rounded-lg px-2 py-1 shadow-sm">
                                            <button
                                                onClick={() => onUpdateQuantity(item, -1)}
                                                className="w-6 h-6 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors"
                                            >
                                                -
                                            </button>
                                            <span className="text-sm font-semibold w-4 text-center">{item.quantity}</span>
                                            <button
                                                onClick={() => onUpdateQuantity(item, 1)}
                                                className="w-6 h-6 flex items-center justify-center text-slate-400 hover:text-slate-900 transition-colors"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* Footer actions */}
                <div className="p-5 border-t border-slate-100 bg-white space-y-4">
                    <div className="space-y-2">
                        <div className="flex justify-between text-sm text-slate-500">
                            <span>Subtotal</span>
                            <span>${total.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm text-slate-500">
                            <span>Service Charge (5%)</span>
                            <span>${(total * 0.05).toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-lg font-bold text-slate-900 pt-2 border-t border-slate-100">
                            <span>Total</span>
                            <span>${(total * 1.05).toFixed(2)}</span>
                        </div>
                    </div>

                    <button
                        className="w-full bg-slate-900 text-gold-400 py-4 rounded-xl font-bold text-lg shadow-lg shadow-slate-900/20 active:scale-[0.98] transition-transform flex items-center justify-center gap-2"
                        onClick={onPlaceOrder}
                    >
                        <span>Confirm Order</span>
                        <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                    </button>
                </div>

            </div>
        </div>
    );
};

export default OrderReview;
