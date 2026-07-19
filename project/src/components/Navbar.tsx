import React from 'react';
import { ShoppingCart, LayoutDashboard, UtensilsCrossed, ChevronRight } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Navbar: React.FC = () => {
  const { cart, activeTab, setActiveTab } = useApp();

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navItems = [
    { id: 'home', label: 'Beranda' },
    { id: 'menu', label: 'Menu Lengkap' },
  ] as const;

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div 
            onClick={() => setActiveTab('home')}
            className="flex items-center space-x-3 cursor-pointer group"
          >
            <div className="bg-amber-500 text-white p-2.5 rounded-2xl shadow-md group-hover:bg-amber-600 transition-all duration-300 transform group-hover:scale-105">
              <UtensilsCrossed className="w-6 h-6" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-gray-900 bg-gradient-to-r from-gray-900 via-amber-800 to-amber-600 bg-clip-text text-transparent">
                Rumah Cemilan Kini
              </span>
              <p className="text-[10px] font-semibold text-amber-600 tracking-widest uppercase">
                Premium Delicacies
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8 items-center">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`text-sm font-semibold tracking-wide transition-all duration-200 relative py-2 px-1 ${
                  activeTab === item.id 
                    ? 'text-amber-600 font-bold' 
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                {item.label}
                {activeTab === item.id && (
                  <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-amber-500 rounded-full" />
                )}
              </button>
            ))}
          </nav>

          {/* Cart and Admin Controls */}
          <div className="flex items-center space-x-3">
            {/* Cart Button */}
            <button
              onClick={() => setActiveTab('cart')}
              className={`p-3 rounded-2xl relative transition-all duration-300 border ${
                activeTab === 'cart'
                  ? 'bg-amber-50 border-amber-200 text-amber-600 shadow-sm'
                  : 'bg-gray-50 hover:bg-gray-100 border-gray-200 text-gray-700 hover:text-gray-900'
              }`}
              aria-label="Keranjang Belanja"
            >
              <ShoppingCart className="w-5 h-5" />
              {totalCartItems > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-rose-500 text-white text-[11px] font-bold px-2 py-0.5 rounded-full ring-2 ring-white animate-pulse">
                  {totalCartItems}
                </span>
              )}
            </button>

            {/* Admin Switcher */}
            <button
              onClick={() => setActiveTab('admin')}
              className={`flex items-center space-x-2 py-2 px-4 rounded-2xl border font-semibold text-xs transition-all duration-300 shadow-sm ${
                activeTab === 'admin'
                  ? 'bg-amber-600 border-amber-600 text-white shadow-amber-100'
                  : 'bg-white hover:bg-gray-50 border-gray-200 text-gray-700 hover:text-gray-900'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span className="hidden sm:inline">Kelola Toko</span>
              <ChevronRight className="w-3.5 h-3.5 opacity-55 hidden sm:inline" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
