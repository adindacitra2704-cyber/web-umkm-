import React, { useState, useEffect } from 'react';
import { ShieldCheck, Timer, AlertCircle, CheckCircle, ArrowLeft, Home, FileText } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const PaymentView: React.FC = () => {
  const {
    activePaymentTransaction,
    markTransactionPaid,
    cancelTransaction,
    setActiveTab,
    transactions,
  } = useApp();

  // Find the latest pending transaction if activePaymentTransaction is null
  const currentTx = activePaymentTransaction || transactions.find((tx) => tx.status === 'pending');

  const [timeLeft, setTimeLeft] = useState(899); // 14:59 in seconds

  useEffect(() => {
    if (!currentTx || currentTx.status !== 'pending') return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          cancelTransaction(currentTx.id);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentTx, cancelTransaction]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  if (!currentTx) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center space-y-6">
        <div className="bg-amber-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-amber-500 border border-amber-100">
          <ShieldCheck className="w-10 h-10" />
        </div>
        <h2 className="text-xl font-extrabold text-gray-900">Tidak Ada Transaksi Aktif</h2>
        <p className="text-gray-500 text-xs font-medium leading-relaxed">
          Silakan tambahkan menu lezat ke keranjang belanja Anda dan lakukan checkout terlebih dahulu.
        </p>
        <button
          onClick={() => setActiveTab('menu')}
          className="bg-amber-500 hover:bg-amber-600 text-white font-bold py-3 px-6 rounded-xl text-xs shadow-sm cursor-pointer"
        >
          Pesan Sekarang
        </button>
      </div>
    );
  }

  const isPending = currentTx.status === 'pending';
  const isSuccess = currentTx.status === 'success';

  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      {isPending && (
        <div className="bg-white rounded-[2rem] border border-gray-100 shadow-xl overflow-hidden space-y-6 p-6 sm:p-8">
          
          {/* Header */}
          <div className="flex justify-between items-center border-b border-gray-50 pb-5">
            <div>
              <span className="text-[10px] font-extrabold text-amber-600 uppercase tracking-widest">Metode QRIS</span>
              <h2 className="text-xl font-black text-gray-950 mt-1">Pembayaran Pesanan</h2>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-extrabold text-gray-400 block uppercase">No. Transaksi</span>
              <span className="text-sm font-extrabold text-gray-900">#{currentTx.invoiceNo}</span>
            </div>
          </div>

          {/* Countdown Clock */}
          <div className="bg-rose-50/70 border border-rose-100/50 p-4 rounded-2xl flex items-center justify-between">
            <div className="flex items-center space-x-3 text-rose-700">
              <Timer className="w-5 h-5 animate-pulse" />
              <div>
                <p className="text-[11px] font-bold">Selesaikan Pembayaran Dalam</p>
                <p className="text-[10px] text-rose-500 font-semibold">Pesanan dibatalkan otomatis jika waktu habis</p>
              </div>
            </div>
            <span className="text-xl font-mono font-black text-rose-700 bg-white border border-rose-100 py-1.5 px-4 rounded-xl shadow-xs">
              {formatTime(timeLeft)}
            </span>
          </div>

          {/* QRIS Embed */}
          <div className="space-y-4 text-center">
            <p className="text-gray-500 text-xs font-semibold">Silakan scan kode QRIS menggunakan Mobile Banking, GoPay, OVO, Dana, LinkAja, ShopeePay, atau Dompet Digital Lainnya:</p>
            
            <div className="bg-amber-50/50 border border-amber-100 rounded-[1.5rem] p-6 max-w-xs mx-auto shadow-inner flex flex-col items-center">
              <div className="bg-white p-3 rounded-2xl shadow-sm border border-amber-100 relative group">
                <img
                  src="/images/qr-RMK.png"
                  alt="QRIS Code Rumah Cemilan Kini"
                  className="w-48 h-48 object-contain"
                />
              </div>
              <div className="mt-4 flex items-center justify-center space-x-2 text-[10px] font-black tracking-widest text-gray-800 uppercase bg-white py-1.5 px-4 rounded-lg shadow-xs border border-gray-100">
                <span>⚡ QRIS GPN - ID1026551567310</span>
              </div>
            </div>
          </div>

          {/* Total */}
          <div className="border-t border-b border-gray-50 py-4 flex justify-between items-center">
            <div>
              <span className="text-[10px] font-bold text-gray-400 block uppercase">Total Nominal Pembayaran</span>
              <span className="text-lg font-black text-amber-600">{formatRupiah(currentTx.total)}</span>
            </div>
            <div className="flex items-center space-x-1 text-emerald-600 font-bold text-xs bg-emerald-50 border border-emerald-100/50 py-1.5 px-3 rounded-xl">
              <ShieldCheck className="w-4 h-4" />
              <span>Verifikasi Instan</span>
            </div>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <button
              onClick={() => markTransactionPaid(currentTx.id)}
              className="w-full bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-extrabold py-4 rounded-2xl shadow-lg hover:shadow-emerald-100 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <CheckCircle className="w-5 h-5" />
              <span>Saya Sudah Membayar</span>
            </button>
            <button
              onClick={() => cancelTransaction(currentTx.id)}
              className="w-full bg-white hover:bg-rose-50 border border-gray-200 hover:border-rose-200 text-gray-500 hover:text-rose-600 font-bold py-3 rounded-2xl transition-all text-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              <AlertCircle className="w-4 h-4" />
              <span>Batalkan Pesanan</span>
            </button>
          </div>
        </div>
      )}

      {/* Success Receipt State */}
      {isSuccess && (
        <div className="bg-white rounded-[2rem] border border-gray-100 shadow-xl overflow-hidden p-6 sm:p-8 space-y-6 text-center">
          
          {/* Check Circle */}
          <div className="bg-emerald-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-emerald-500 border border-emerald-100 animate-bounce">
            <CheckCircle className="w-10 h-10" />
          </div>

          {/* Title */}
          <div>
            <span className="text-[10px] font-extrabold text-emerald-600 uppercase tracking-widest">Transaksi Berhasil</span>
            <h2 className="text-2xl font-black text-gray-900 mt-1">Pembayaran Diterima!</h2>
            <p className="text-gray-400 text-xs mt-1.5 font-medium">Terima kasih, pembayaran pesanan #{currentTx.invoiceNo} telah diverifikasi otomatis oleh sistem.</p>
          </div>

          {/* Receipt detail box */}
          <div className="bg-gray-50/50 rounded-2xl p-6 text-left border border-gray-100 space-y-4">
            <div className="flex justify-between text-xs border-b border-gray-100 pb-3 font-semibold">
              <span className="text-gray-400">Nama Pelanggan</span>
              <span className="text-gray-900">{currentTx.customerName}</span>
            </div>

            <div className="space-y-2">
              <span className="text-[10px] font-extrabold text-gray-400 block uppercase">Detail Item Pesanan:</span>
              {currentTx.items.map((item, idx) => (
                <div key={idx} className="flex justify-between text-xs font-semibold">
                  <span className="text-gray-600">{item.productName} <strong className="text-amber-600">x{item.quantity}</strong></span>
                  <span className="text-gray-900">{formatRupiah(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-100 pt-3 flex justify-between text-xs font-semibold">
              <span className="text-gray-400">Subtotal</span>
              <span className="text-gray-900">{formatRupiah(currentTx.subtotal)}</span>
            </div>
            {currentTx.discount > 0 && (
              <div className="flex justify-between text-xs font-semibold text-rose-500">
                <span>Diskon Kupon</span>
                <span>-{formatRupiah(currentTx.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-xs border-t border-gray-100 pt-3 font-bold">
              <span className="text-gray-900">Total Nominal</span>
              <span className="text-amber-600 text-sm font-extrabold">{formatRupiah(currentTx.total)}</span>
            </div>
          </div>

          <div className="bg-amber-50/40 rounded-2xl p-4 border border-amber-100/50 text-[11px] font-bold text-amber-800 text-left leading-relaxed">
            💡 <strong>Pemberitahuan:</strong> Pesanan Anda sekarang sedang disiapkan di dapur Rumah Cemilan Kini dan akan segera dikirimkan oleh kurir kami ke alamat Anda. Silakan duduk manis dan tunggu hidangan hangat tiba!
          </div>

          {/* Return CTA */}
          <div className="pt-2">
            <button
              onClick={() => setActiveTab('home')}
              className="w-full bg-amber-500 hover:bg-amber-600 text-white font-extrabold py-4 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Home className="w-4 h-4" />
              <span>Kembali ke Beranda</span>
            </button>
          </div>
        </div>
      )}

      {currentTx.status === 'failed' && (
        <div className="bg-white rounded-[2rem] border border-gray-100 shadow-xl overflow-hidden p-6 sm:p-8 space-y-6 text-center">
          <div className="bg-rose-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-rose-500 border border-rose-100">
            <AlertCircle className="w-10 h-10" />
          </div>
          <div>
            <span className="text-[10px] font-extrabold text-rose-600 uppercase tracking-widest">Transaksi Gagal</span>
            <h2 className="text-xl font-black text-gray-900 mt-1">Pembayaran Dibatalkan</h2>
            <p className="text-gray-400 text-xs mt-1.5 font-medium">Transaksi ini telah dibatalkan atau waktu pembayaran telah habis.</p>
          </div>
          <button
            onClick={() => setActiveTab('menu')}
            className="w-full bg-amber-500 hover:bg-amber-600 text-white font-bold py-3.5 rounded-2xl shadow-sm cursor-pointer"
          >
            Ulangi Pemesanan
          </button>
        </div>
      )}
    </div>
  );
};
