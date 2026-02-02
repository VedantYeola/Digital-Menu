import React from 'react';
import { Order, OrderStatus } from '../types';

interface KitchenDashboardProps {
    orders: Order[];
    onUpdateStatus: (orderId: string, status: OrderStatus) => void;
    onBack: () => void;
}

const KitchenDashboard: React.FC<KitchenDashboardProps> = ({ orders, onUpdateStatus, onBack }) => {
    const getStatusColor = (status: OrderStatus) => {
        switch (status) {
            case OrderStatus.PENDING: return 'bg-red-500 text-white';
            case OrderStatus.PREPARING: return 'bg-orange-500 text-white';
            case OrderStatus.READY: return 'bg-green-500 text-white';
            case OrderStatus.COMPLETED: return 'bg-slate-700 text-slate-300';
            default: return 'bg-slate-500';
        }
    };

    const activeOrders = orders.filter(o => o.status !== OrderStatus.COMPLETED);
    const completedOrders = orders.filter(o => o.status === OrderStatus.COMPLETED);

    return (
        <div className="min-h-screen bg-slate-900 text-slate-100 font-sans p-6 overflow-x-hidden">
            {/* Header */}
            <header className="flex items-center justify-between mb-8 pb-4 border-b border-slate-800">
                <div className="flex items-center gap-4">
                    <h1 className="text-3xl font-bold text-slate-100 tracking-tight">Kitchen Display System</h1>
                    <span className="px-3 py-1 bg-slate-800 rounded-full text-xs font-mono text-gold-400 animate-pulse">LIVE FEED</span>
                </div>
                <button
                    onClick={onBack}
                    className="px-4 py-2 bg-slate-800 hover:bg-slate-700 rounded-lg text-sm text-slate-300 transition-colors"
                >
                    Exit Staff View
                </button>
            </header>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {activeOrders.length === 0 ? (
                    <div className="col-span-full py-20 text-center text-slate-600">
                        <p className="text-xl">No active orders</p>
                        <p className="text-sm mt-2">Waiting for new tickets...</p>
                    </div>
                ) : (
                    activeOrders.map((order) => (
                        <div key={order.id} className="bg-slate-800 rounded-xl overflow-hidden border border-slate-700 shadow-xl flex flex-col animate-slide-up">
                            {/* Card Header */}
                            <div className="p-4 bg-slate-850 border-b border-slate-700 flex justify-between items-start">
                                <div>
                                    <div className="flex items-center gap-2">
                                        <h2 className="text-2xl font-bold text-white">Table {order.tableId}</h2>
                                        <span className="text-xs text-slate-400 font-mono">#{order.id.slice(-4)}</span>
                                    </div>
                                    <p className="text-xs text-slate-400 mt-1">
                                        {order.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                    </p>
                                </div>
                                <span className={`px-2 py-1 rounded text-xs font-bold uppercase tracking-wider ${getStatusColor(order.status)}`}>
                                    {order.status}
                                </span>
                            </div>

                            {/* Order Items */}
                            <div className="p-4 flex-1 space-y-3">
                                {order.items.map((item, idx) => (
                                    <div key={idx} className="flex justify-between items-start text-sm">
                                        <div className="flex gap-3">
                                            <span className="font-bold text-gold-400 w-5">{item.quantity}x</span>
                                            <span className="text-slate-200">{item.name}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Actions */}
                            <div className="p-4 bg-slate-850/50 border-t border-slate-700 grid grid-cols-2 gap-2">
                                {order.status === OrderStatus.PENDING && (
                                    <button
                                        onClick={() => onUpdateStatus(order.id, OrderStatus.PREPARING)}
                                        className="col-span-2 py-2 bg-orange-600 hover:bg-orange-500 text-white rounded font-medium transition-colors"
                                    >
                                        Start Preparing
                                    </button>
                                )}
                                {order.status === OrderStatus.PREPARING && (
                                    <button
                                        onClick={() => onUpdateStatus(order.id, OrderStatus.READY)}
                                        className="col-span-2 py-2 bg-green-600 hover:bg-green-500 text-white rounded font-medium transition-colors"
                                    >
                                        Mark Ready
                                    </button>
                                )}
                                {order.status === OrderStatus.READY && (
                                    <button
                                        onClick={() => onUpdateStatus(order.id, OrderStatus.COMPLETED)}
                                        className="col-span-2 py-2 bg-slate-600 hover:bg-slate-500 text-white rounded font-medium transition-colors"
                                    >
                                        Archive
                                    </button>
                                )}
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default KitchenDashboard;
