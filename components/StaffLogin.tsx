import React, { useState } from 'react';

interface StaffLoginProps {
    isOpen: boolean;
    onClose: () => void;
    onLogin: () => void;
}

const StaffLogin: React.FC<StaffLoginProps> = ({ isOpen, onClose, onLogin }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState(false);

    if (!isOpen) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === '1234') { // Simple PIN for demo
            onLogin();
            setPassword('');
            setError(false);
            onClose();
        } else {
            setError(true);
            setPassword('');
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/80 backdrop-blur-sm">
            <div className="bg-white p-8 rounded-2xl shadow-2xl w-full max-w-sm animate-slide-up relative overflow-hidden">

                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-slate-400 hover:text-slate-600"
                >
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                <div className="text-center mb-6">
                    <div className="w-12 h-12 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-900">
                        <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <h2 className="text-xl font-bold text-slate-900">Staff Access</h2>
                    <p className="text-sm text-slate-500">Enter PIN to continue</p>
                </div>

                <form onSubmit={handleSubmit}>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => {
                            setPassword(e.target.value);
                            if (error) setError(false);
                        }}
                        maxLength={4}
                        className={`w-full text-center text-3xl tracking-[1em] font-mono py-3 border-b-2 bg-transparent focus:outline-none focus:border-slate-900 transition-colors ${error ? 'border-red-500 text-red-500' : 'border-slate-200 text-slate-900'}`}
                        placeholder="••••"
                        autoFocus
                    />

                    {error && (
                        <p className="text-red-500 text-xs text-center mt-3 animate-pulse">Incorrect PIN. Try again.</p>
                    )}

                    <button
                        type="submit"
                        className="w-full mt-8 bg-slate-900 text-white font-bold py-3 rounded-xl shadow-lg hover:bg-slate-800 active:scale-[0.98] transition-all"
                    >
                        Unlock
                    </button>
                </form>
            </div>
        </div>
    );
};

export default StaffLogin;
