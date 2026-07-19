import React from 'react';
import { UtensilsCrossed, Phone, Mail, MapPin, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Footer: React.FC = () => {
  const { setActiveTab } = useApp();

  return (
    <footer className="bg-gray-900 text-gray-400 py-16 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-gray-800">
          
          {/* Brand Col */}
          <div className="md:col-span-4 space-y-6">
            <div 
              onClick={() => setActiveTab('home')}
              className="flex items-center space-x-3 cursor-pointer group"
            >
              <div className="bg-amber-500 text-white p-2 rounded-xl shadow-md">
                <UtensilsCrossed className="w-5 h-5" />
              </div>
              <div>
                <span className="text-lg font-black tracking-tight text-white">
                  Rumah Cemilan Kini
                </span>
                <p className="text-[9px] font-bold text-amber-500 tracking-wider uppercase">
                  Premium Delicacies
                </p>
              </div>
            </div>
            <p className="text-xs text-gray-500 leading-relaxed font-medium">
              Menyajikan kebahagiaan sejati lewat aneka ragam jajanan klasik legendaris Indonesia dengan kemurnian bahan baku premium dan resep autentik nusantara.
            </p>
          </div>

          {/* Nav Col */}
          <div className="md:col-span-2 space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider">Halaman</h4>
            <ul className="space-y-2 text-xs font-semibold">
              <li>
                <button onClick={() => setActiveTab('home')} className="hover:text-amber-500 transition-colors duration-200">
                  Beranda
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('menu')} className="hover:text-amber-500 transition-colors duration-200">
                  Menu Lengkap
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('cart')} className="hover:text-amber-500 transition-colors duration-200">
                  Keranjang Belanja
                </button>
              </li>
            </ul>
          </div>

          {/* Jam Buka Col */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider">Jam Operasional</h4>
            <ul className="space-y-2 text-xs font-semibold text-gray-500">
              <li className="flex justify-between">
                <span>Senin - Jumat:</span>
                <span className="text-gray-300">10:00 - 22:00 WIB</span>
              </li>
              <li className="flex justify-between">
                <span>Sabtu - Minggu:</span>
                <span className="text-gray-300">09:00 - 23:00 WIB</span>
              </li>
              <li className="text-amber-500/80 italic text-[11px] font-medium pt-1">
                *Menerima pesanan katering dan acara khusus.
              </li>
            </ul>
          </div>

          {/* Hubungi Kami Col */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-white text-xs font-bold uppercase tracking-wider">Hubungi Kami</h4>
            <ul className="space-y-3 text-xs font-medium text-gray-500">
              <li className="flex items-start space-x-2.5">
                <MapPin className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <span>Jl. Cemilan Raya No. 45, Kebayoran Baru, Jakarta Selatan, 12150</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>+62 821-4432-8821</span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="w-4 h-4 text-amber-500 flex-shrink-0" />
                <span>halo@rumahcemilankini.id</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between pt-8 text-xs text-gray-600 font-semibold">
          <p>© {new Date().getFullYear()} Rumah Cemilan Kini. Hak Cipta Dilindungi.</p>
          <p className="flex items-center gap-1.5 mt-4 sm:mt-0">
            Dibuat dengan <Heart className="w-3.5 h-3.5 text-rose-500 fill-current" /> untuk Kebahagiaan Kuliner Anda
          </p>
        </div>

      </div>
    </footer>
  );
};
