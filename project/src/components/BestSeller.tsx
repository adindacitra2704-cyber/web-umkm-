import React, { useState } from 'react';
import { ShoppingCart, Star, Flame, Check } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Product } from '../types';

export const BestSeller: React.FC = () => {
  const { products, addToCart } = useApp();
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});

  const bestSellers = products.filter((p) => p.isBestSeller);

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

  return (
    <section id="best-seller-section" className="py-20 bg-amber-50/20 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-1.5 bg-rose-50 text-rose-600 py-1 px-3 rounded-full text-xs font-bold tracking-wider uppercase border border-rose-100">
            <Flame className="w-4 h-4 fill-current" />
            <span>Paling Dicari</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Menu Best Seller Hari Ini
          </h2>
          <p className="text-gray-500 text-sm font-medium">
            Jajanan favorit pilihan ratusan pelanggan setia yang selalu habis diburu setiap harinya. Jangan sampai kehabisan!
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {bestSellers.map((product) => {
            const isAdded = addedIds[product.id];
            const isOutOfStock = product.stock <= 0;

            return (
              <div
                key={product.id}
                className="bg-white rounded-3xl overflow-hidden border border-gray-100 shadow-lg hover:shadow-xl transition-all duration-300 group flex flex-col h-full relative"
              >
                {/* Image Section */}
                <div className="relative aspect-[4/3] overflow-hidden bg-gray-50">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Floating tags */}
                  <div className="absolute top-4 left-4 flex flex-col gap-2">
                    <span className="bg-amber-500 text-white text-[11px] font-extrabold px-3 py-1 rounded-full shadow-md flex items-center gap-1">
                      ★ 4.9
                    </span>
                  </div>
                  
                  {isOutOfStock && (
                    <div className="absolute inset-0 bg-black/60 backdrop-blur-xs flex items-center justify-center">
                      <span className="bg-rose-600 text-white font-extrabold text-sm py-2 px-6 rounded-full shadow-lg">
                        HABIS DIPESAN
                      </span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-6 flex flex-col flex-1 space-y-4">
                  <div>
                    <span className="text-[11px] font-bold text-amber-600 uppercase tracking-widest">
                      {product.category}
                    </span>
                    <h3 className="text-lg font-bold text-gray-900 mt-1 line-clamp-1 group-hover:text-amber-600 transition-colors duration-200">
                      {product.name}
                    </h3>
                    <p className="text-gray-500 text-xs mt-2 line-clamp-2 leading-relaxed">
                      {product.description || 'Sajian lezat warisan kuliner khas Indonesia.'}
                    </p>
                  </div>

                  {/* Stock & Rating Indicator */}
                  <div className="flex justify-between items-center text-xs text-gray-400 font-semibold border-t border-b border-gray-50 py-3 mt-auto">
                    <span>Sisa Stok: <strong className={product.stock < 10 ? 'text-rose-500 font-bold' : 'text-gray-700'}>{product.stock} porsi</strong></span>
                    <div className="flex items-center space-x-1 text-amber-500">
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                      <Star className="w-3.5 h-3.5 fill-current" />
                    </div>
                  </div>

                  {/* Action */}
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xl font-extrabold text-gray-900">
                      {formatRupiah(product.price)}
                    </span>
                    
                    <button
                      disabled={isOutOfStock}
                      onClick={() => handleAddToCart(product)}
                      className={`py-2.5 px-5 rounded-xl font-bold text-xs flex items-center space-x-2 transition-all duration-300 border cursor-pointer ${
                        isOutOfStock
                          ? 'bg-gray-100 border-gray-200 text-gray-400 cursor-not-allowed'
                          : isAdded
                          ? 'bg-emerald-500 border-emerald-500 text-white shadow-md shadow-emerald-100'
                          : 'bg-amber-50 hover:bg-amber-500 border-amber-200 hover:border-amber-500 text-amber-700 hover:text-white shadow-sm'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Ditambahkan!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-4" />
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
      </div>
    </section>
  );
};
