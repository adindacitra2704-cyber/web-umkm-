import React, { useState } from 'react';
import { ShoppingCart, Search, Check, Sparkles } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Product, Category } from '../types';

export const FoodMenu: React.FC = () => {
  const { products, addToCart } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<Category | 'Semua'>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1500);
  };

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  // Filter products
  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'Semua' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          (p.description && p.description.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center space-x-1.5 bg-amber-50 text-amber-600 py-1 px-3 rounded-full text-xs font-bold tracking-wider uppercase border border-amber-100">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Katalog Lengkap</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Menu Istimewa Kami
          </h2>
          <p className="text-gray-500 text-sm font-medium">
            Sajian lengkap Makanan Legendaris dan Minuman Segar Pelepas Dahaga untuk melengkapi momen santapmu.
          </p>
        </div>

        {/* Controls: Search + Tabs */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12 pb-6 border-b border-gray-100">
          
          {/* Categories Tab Selector */}
          <div className="flex bg-gray-100 p-1 rounded-2xl w-full md:w-auto">
            {(['Semua', 'Makanan', 'Minuman'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`flex-1 md:flex-none py-2.5 px-6 rounded-xl font-bold text-xs transition-all duration-300 cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-white text-amber-600 shadow-sm'
                    : 'text-gray-500 hover:text-gray-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-80">
            <input
              type="text"
              placeholder="Cari camilan favoritmu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-3 bg-gray-50 hover:bg-gray-100/75 focus:bg-white rounded-2xl border border-gray-100 focus:border-amber-400 focus:ring-4 focus:ring-amber-100 outline-none text-xs font-semibold text-gray-700 transition-all duration-200"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
          </div>
        </div>

        {/* Catalog Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredProducts.map((product) => {
              const isAdded = addedIds[product.id];
              const isOutOfStock = product.stock <= 0;

              return (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full group"
                >
                  {/* Image wrapper */}
                  <div className="relative aspect-video sm:aspect-square overflow-hidden bg-gray-50">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                      referrerPolicy="no-referrer"
                    />
                    
                    {/* Category Label Overlay */}
                    <span className={`absolute top-3 left-3 text-[10px] font-bold py-1 px-2.5 rounded-full shadow-md text-white ${
                      product.category === 'Makanan' ? 'bg-amber-500' : 'bg-cyan-500'
                    }`}>
                      {product.category}
                    </span>

                    {product.isBestSeller && (
                      <span className="absolute top-3 right-3 bg-rose-500 text-white text-[10px] font-bold py-1 px-2.5 rounded-full shadow-md">
                        ★ BEST SELLER
                      </span>
                    )}

                    {isOutOfStock && (
                      <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center">
                        <span className="bg-rose-600 text-white font-extrabold text-[11px] py-1.5 px-4 rounded-full shadow-md">
                          HABIS DIPESAN
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Body Content */}
                  <div className="p-5 flex flex-col flex-1 space-y-3">
                    <div>
                      <h3 className="text-sm font-extrabold text-gray-900 group-hover:text-amber-600 transition-colors duration-200">
                        {product.name}
                      </h3>
                      <p className="text-gray-400 text-[11px] font-medium leading-relaxed mt-1 line-clamp-2">
                        {product.description || 'Pilihan terbaik dari Rumah Cemilan Kini.'}
                      </p>
                    </div>

                    <div className="flex justify-between items-center text-[10px] text-gray-400 font-semibold pt-1 border-t border-gray-50 mt-auto">
                      <span>Stok: <strong className={product.stock < 5 ? 'text-rose-500' : 'text-gray-700'}>{product.stock} porsi</strong></span>
                    </div>

                    {/* Footer price and button */}
                    <div className="flex items-center justify-between pt-1">
                      <span className="text-sm font-extrabold text-gray-900">
                        {formatRupiah(product.price)}
                      </span>

                      <button
                        disabled={isOutOfStock}
                        onClick={() => handleAddToCart(product)}
                        className={`py-2 px-4 rounded-xl font-bold text-[10px] flex items-center space-x-1.5 transition-all duration-300 border cursor-pointer ${
                          isOutOfStock
                            ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed'
                            : isAdded
                            ? 'bg-emerald-500 border-emerald-500 text-white shadow-sm'
                            : 'bg-white hover:bg-amber-500 border-gray-200 hover:border-amber-500 text-gray-700 hover:text-white shadow-xs'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Ditambahkan</span>
                          </>
                        ) : (
                          <>
                            <ShoppingCart className="w-3.5 h-3.5" />
                            <span>Pesan</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-gray-50 rounded-3xl border border-dashed border-gray-200">
            <p className="text-gray-400 text-xs font-semibold">Tidak ada menu yang sesuai dengan pencarian Anda.</p>
            <button
              onClick={() => { setSelectedCategory('Semua'); setSearchQuery(''); }}
              className="mt-4 text-xs font-bold text-amber-500 hover:text-amber-600 underline cursor-pointer"
            >
              Reset Filter Pencarian
            </button>
          </div>
        )}
      </div>
    </section>
  );
};
