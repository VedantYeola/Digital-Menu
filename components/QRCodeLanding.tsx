import React from 'react';
import { APP_NAME } from '../constants';

interface QRCodeLandingProps {
  onScan: () => void;
}

const QRCodeLanding: React.FC<QRCodeLandingProps> = ({ onScan }) => {
  return (
    <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-slate-900 text-white overflow-hidden">
       {/* Decorative Background */}
       <div className="absolute inset-0 bg-[url('https://picsum.photos/1920/1080?grayscale&blur=2')] opacity-20 bg-cover bg-center" />
       
       <div className="relative z-10 flex flex-col items-center p-8 max-w-md w-full animate-fade-in">
          {/* Logo */}
          <div className="mb-10 text-center">
            <svg className="w-16 h-16 text-gold-400 mb-4 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            <h1 className="text-3xl font-serif text-gold-400 tracking-[0.2em] uppercase">{APP_NAME}</h1>
            <p className="text-xs text-slate-400 mt-2 uppercase tracking-widest">Touchless Dining Experience</p>
          </div>

          {/* QR Code Container */}
          <div className="relative group cursor-pointer transition-transform duration-300 active:scale-95" onClick={onScan}>
             {/* Glow Effect */}
             <div className="absolute -inset-1 bg-gradient-to-r from-gold-600 to-gold-400 rounded-2xl blur opacity-25 group-hover:opacity-60 transition duration-1000 group-hover:duration-200"></div>
             
             <div className="relative bg-white p-4 rounded-xl shadow-2xl overflow-hidden">
                <img 
                  src={`https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https://lumiere.hotel/menu&color=0F172A&bgcolor=FFFFFF&margin=10`} 
                  alt="Scan Menu QR" 
                  className="w-48 h-48 sm:w-64 sm:h-64 object-contain"
                />
                
                {/* Scan Line Animation */}
                <div className="absolute inset-0 w-full h-full pointer-events-none overflow-hidden rounded-xl">
                   <div className="w-full h-1 bg-gold-500 shadow-[0_0_15px_3px_rgba(212,175,55,0.6)] animate-scan-line absolute top-0"></div>
                </div>

                {/* Overlay Text on Hover */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-white font-medium tracking-wider border border-white/50 px-5 py-2 rounded-full backdrop-blur-sm shadow-lg">Tap to Scan</span>
                </div>
             </div>
          </div>

          <p className="mt-8 text-slate-400 text-sm animate-pulse tracking-wide">Scan code to view menu</p>
       </div>
    </div>
  );
};

export default QRCodeLanding;