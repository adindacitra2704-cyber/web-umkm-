import React, { useState } from 'react';
import { Trash2, Plus, Minus, Tag, ArrowRight, ShieldCheck, ShoppingCart, User } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const CartView: React.FC = () => {
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    createCheckoutTransaction,
    setActiveTab,
  } = useApp();

  const [customerNameInput, setCustomerNameInput] = useState('');
  const [promoCodeInput, setPromoCodeInput] = useState('CEMILANHEMAT');
  const [isPromoApplied, setIsPromoApplied] = useState(true); // Pre-applied like in mockup
  const [promoError, setPromoError] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const discountAmount = isPromoApplied ? Math.round(subtotal * 0.1) : 0;
  const grandTotal = Math.max(0, subtotal - discountAmount);

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  const handleApplyPromo = () => {
    if (promoCodeInput.trim().toUpperCase() === 'CEMILANHEMAT') {
      setIsPromoApplied(true);
      setPromoError('');
    } else {
      setPromoError('Kode promo tidak valid');
      setIsPromoApplied(false);
    }
  };

  const handleCheckout = () => {
    const trimmedName = customerNameInput.trim() || 'Pelanggan Setia';
    if (cart.length === 0) return;
    
    // Create the transaction
    createCheckoutTransaction(trimmedName, discountAmount, isPromoApplied ? 'CEMILANHEMAT' : '');
    
    // Redirect to the payment tab (Page 4)
    setActiveTab('payment');
  };

  if (cart.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-24 text-center">
        <div className="bg-amber-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-amber-500 border border-amber-100">
          <ShoppingCart className="w-10 h-10" />
        </div>
        <h2 className="text-2xl font-extrabold text-gray-900">Keranjang Belanja Kosong</h2>
        <p className="text-gray-500 text-sm mt-2 max-w-sm mx-auto font-medium">
          Anda belum menambahkan jajanan ke keranjang. Silakan jelajahi katalog lezat kami!
        </p>
        <button
          onClick={() => setActiveTab('menu')}
          className="mt-6 inline-flex items-center space-x-2 bg-amber-500 hover:bg-amber-600 text-white font-bold py-3.5 px-8 rounded-2xl shadow-lg hover:shadow-amber-100 transition-all cursor-pointer"
        >
          <span>Jelajahi Menu</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center max-w-xl mx-auto space-y-2 mb-12">
        <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Keranjang Belanja</h2>
        <p className="text-gray-500 text-sm font-medium">Satu langkah lagi untuk menikmati hidangan premium pilihan Anda.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Col: Cart Items */}
        <div className="lg:col-span-8 space-y-6">
          <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm space-y-6">
            <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
              <span>Daftar Pesanan ({cart.length} Menu)</span>
            </h3>

            <div className="divide-y divide-gray-100">
              {cart.map((item) => (
                <div key={item.product.id} className="py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 first:pt-0 last:pb-0">
                  {/* Left: Product Info */}
                  <div className="flex items-center space-x-4">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-20 rounded-2xl object-cover border border-gray-100 bg-gray-50 flex-shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <span className="text-[10px] font-bold text-amber-600 uppercase tracking-wider">{item.product.category}</span>
                      <h4 className="text-sm font-bold text-gray-900 mt-0.5 leading-tight">{item.product.name}</h4>
                      <p className="text-xs text-gray-400 font-semibold mt-1">{formatRupiah(item.product.price)} / porsi</p>
                    </div>
                  </div>

                  {/* Right: Actions */}
                  <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto gap-6">
                    {/* Quantity Selector */}
                    <div className="flex items-center bg-gray-50 border border-gray-100 rounded-xl px-2 py-1">
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity - 1)}
                        className="p-1.5 hover:bg-white rounded-lg text-gray-500 hover:text-gray-800 transition-colors cursor-pointer"
                        aria-label="Kurangi Jumlah"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-8 text-center text-xs font-bold text-gray-800">{item.quantity}</span>
                      <button
                        onClick={() => updateCartQuantity(item.product.id, item.quantity + 1)}
                        className="p-1.5 hover:bg-white rounded-lg text-gray-500 hover:text-gray-800 transition-colors cursor-pointer"
                        aria-label="Tambah Jumlah"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Total Price & Delete */}
                    <div className="flex items-center space-x-4">
                      <span className="text-sm font-extrabold text-gray-900 w-24 text-right">
                        {formatRupiah(item.product.price * item.quantity)}
                      </span>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="p-2 text-gray-400 hover:text-rose-500 hover:bg-rose-50 rounded-xl transition-all cursor-pointer"
                        aria-label="Hapus Item"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Name input card */}
          <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-sm space-y-4">
            <h3 className="text-base font-extrabold text-gray-900 flex items-center gap-2">
              <User className="w-4 h-4 text-amber-500" />
              <span>Detail Pemesan</span>
            </h3>
            <p className="text-gray-400 text-xs font-semibold">Tulis nama lengkap Anda untuk keperluan nota pesanan dan verifikasi pembayaran.</p>
            <input
              type="text"
              placeholder="Masukkan nama Anda (cth: Clara Bella)..."
              value={customerNameInput}
              onChange={(e) => setCustomerNameInput(e.target.value)}
              className="w-full pl-4 pr-4 py-3 bg-gray-50 focus:bg-white rounded-xl border border-gray-100 focus:border-amber-400 focus:ring-4 focus:ring-amber-100 outline-none text-xs font-semibold text-gray-700 transition-all duration-200"
            />
          </div>
        </div>

        {/* Right Col: Summary & Payment */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white rounded-3xl border border-gray-100 p-6 sm:p-8 shadow-md space-y-6">
            <h3 className="text-base font-extrabold text-gray-900 border-b border-gray-50 pb-4">Ringkasan Pembayaran</h3>

            {/* Promo application */}
            <div className="space-y-3">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <input
                    type="text"
                    placeholder="Kode promo..."
                    value={promoCodeInput}
                    onChange={(e) => setPromoCodeInput(e.target.value)}
                    className="w-full pl-9 pr-3 py-2.5 bg-gray-50 focus:bg-white rounded-xl border border-gray-100 focus:border-amber-400 outline-none text-xs font-bold text-gray-700 uppercase"
                  />
                  <Tag className="w-3.5 h-3.5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
                <button
                  onClick={handleApplyPromo}
                  className="bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold px-4 py-2.5 rounded-xl cursor-pointer"
                >
                  Pakai
                </button>
              </div>
              
              {isPromoApplied && (
                <p className="text-[11px] font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 p-2 rounded-lg flex items-center gap-1.5">
                  ✓ Kupon Aktif: <strong>CEMILANHEMAT</strong> (Diskon 10%)
                </p>
              )}
              {promoError && (
                <p className="text-[11px] font-bold text-rose-600">{promoError}</p>
              )}
            </div>

            {/* Price lines */}
            <div className="space-y-3 text-xs font-semibold text-gray-500">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="text-gray-900">{formatRupiah(subtotal)}</span>
              </div>
              <div className="flex justify-between">
                <span>Diskon Promo</span>
                <span className="text-rose-500 font-bold">-{formatRupiah(discountAmount)}</span>
              </div>
              <div className="flex justify-between">
                <span>Biaya Pengiriman</span>
                <span className="text-emerald-600 font-bold">GRATIS</span>
              </div>
              <div className="border-t border-gray-100 pt-4 flex justify-between items-end">
                <span className="text-sm font-extrabold text-gray-900">Total Pembayaran</span>
                <span className="text-lg font-black text-amber-600">{formatRupiah(grandTotal)}</span>
              </div>
            </div>

            {/* Checkout Action Button */}
            <button
              onClick={handleCheckout}
              className="w-full bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white font-bold py-4 px-6 rounded-2xl shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 transition-all flex items-center justify-center space-x-2 group cursor-pointer"
            >
              <span>Bayar dengan QRIS</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            {/* Checkout Trust badges */}
            <div className="pt-4 border-t border-gray-50 flex items-center justify-center space-x-2 text-[10px] text-gray-400 font-bold">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>Sistem Pembayaran QRIS Aman & Terverifikasi</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
