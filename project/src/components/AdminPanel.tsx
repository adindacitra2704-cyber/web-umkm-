import React, { useState } from 'react';
import {
  LayoutDashboard,
  Package,
  PlusCircle,
  Database,
  History as HistoryIcon,
  TrendingUp,
  Settings,
  LogOut,
  Sparkles,
  DollarSign,
  ShoppingCart,
  Users,
  Check,
  X,
  Search,
  ChevronRight,
  Trash2,
  Edit2
} from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Product, Transaction, Category } from '../types';

export const AdminPanel: React.FC = () => {
  const {
    products,
    transactions,
    adminSubTab,
    setAdminSubTab,
    markTransactionPaid,
    cancelTransaction,
    addProduct,
    updateStock,
    updatePrice,
    deleteProduct,
    setActiveTab,
  } = useApp();

  const [productSearch, setProductSearch] = useState('');
  const [txSearch, setTxSearch] = useState('');

  // Add Product form states
  const [newProdName, setNewProdName] = useState('');
  const [newProdCategory, setNewProdCategory] = useState<Category>('Makanan');
  const [newProdPrice, setNewProdPrice] = useState(20000);
  const [newProdStock, setNewProdStock] = useState(30);
  const [newProdDesc, setNewProdDesc] = useState('');
  const [newProdImage, setNewProdImage] = useState('');
  const [addSuccessMsg, setAddSuccessMsg] = useState('');

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
    }).format(num);
  };

  // CALCULATE LIVE STATS FOR DASHBOARD
  const successTxs = transactions.filter((tx) => tx.status === 'success');
  const totalProductsCount = products.length;
  
  // Total transactions base (add 1236 mock offset to look rich)
  const totalTransactionsCount = transactions.length + 1236;

  // Revenue calculation from live success txs + a mock Rp 4.5M base
  const liveRevenue = successTxs.reduce((sum, tx) => sum + tx.total, 0);
  const totalTodayRevenue = liveRevenue + 4500000; 

  // Profit calculation (approx 35% of revenue) + a mock Rp 82.4M monthly base
  const monthlyProfitEstimate = Math.round((liveRevenue + 4500000) * 0.35) + 82400000;

  // Handle Add Product
  const handleAddProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProdName.trim()) return;

    const defaultImages = {
      Makanan: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3',
      Minuman: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.0.3'
    };

    addProduct({
      name: newProdName,
      category: newProdCategory,
      price: Number(newProdPrice),
      stock: Number(newProdStock),
      description: newProdDesc || 'Jajanan lezat premium pilihan terbaik.',
      image: newProdImage.trim() || defaultImages[newProdCategory],
      isBestSeller: false
    });

    setNewProdName('');
    setNewProdDesc('');
    setNewProdImage('');
    setNewProdPrice(20000);
    setNewProdStock(30);
    
    setAddSuccessMsg('✓ Produk baru berhasil ditambahkan!');
    setTimeout(() => setAddSuccessMsg(''), 3000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Admin Panel Container */}
      <div className="bg-gray-950 text-gray-100 rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-800 grid grid-cols-1 lg:grid-cols-12 min-h-[680px]">
        
        {/* SIDEBAR COL */}
        <div className="lg:col-span-3 bg-gray-900 border-r border-gray-800 p-6 flex flex-col justify-between">
          <div className="space-y-8">
            {/* Branding Header */}
            <div className="flex items-center space-x-3 pb-6 border-b border-gray-800">
              <div className="bg-amber-500 text-white p-2 rounded-xl shadow-md">
                <Database className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-sm font-black tracking-tight text-white uppercase">Sistem Portal</h2>
                <p className="text-[10px] font-bold text-amber-500 tracking-wider uppercase">Rumah Cemilan Admin</p>
              </div>
            </div>

            {/* Menu Links */}
            <nav className="space-y-1.5">
              {[
                { id: 'dashboard', label: 'Ringkasan', icon: LayoutDashboard },
                { id: 'products', label: 'Kelola Produk', icon: Package },
                { id: 'stock', label: 'Kelola Stok', icon: Database },
                { id: 'transactions', label: 'Log Transaksi', icon: HistoryIcon },
                { id: 'reports', label: 'Recap Penjualan', icon: TrendingUp },
              ].map((item) => {
                const IconComp = item.icon;
                const isActive = adminSubTab === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => setAdminSubTab(item.id as any)}
                    className={`w-full flex items-center justify-between py-3 px-4 rounded-xl text-xs font-bold transition-all duration-300 group cursor-pointer ${
                      isActive
                        ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/10'
                        : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                    }`}
                  >
                    <div className="flex items-center space-x-3">
                      <IconComp className="w-4 h-4" />
                      <span>{item.label}</span>
                    </div>
                    <ChevronRight className={`w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ${isActive ? 'opacity-100' : ''}`} />
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Logout button */}
          <div className="pt-6 border-t border-gray-800">
            <button
              onClick={() => setActiveTab('home')}
              className="w-full flex items-center space-x-3 py-3 px-4 rounded-xl text-xs font-bold text-rose-400 hover:text-rose-300 hover:bg-rose-950/20 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" />
              <span>Keluar Mode Admin</span>
            </button>
          </div>
        </div>

        {/* CONTENT COL */}
        <div className="lg:col-span-9 p-6 sm:p-8 space-y-8 overflow-y-auto max-h-[800px] bg-gray-950">
          
          {/* TOP HEADER */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-4 border-b border-gray-900">
            <div>
              <span className="text-[10px] font-extrabold text-amber-500 tracking-wider uppercase block">Portal Admin</span>
              <h1 className="text-xl sm:text-2xl font-black text-white capitalize">
                {adminSubTab === 'dashboard' && 'Dashboard Ringkasan'}
                {adminSubTab === 'products' && 'Kelola Katalog Produk'}
                {adminSubTab === 'stock' && 'Kelola Persediaan Stok'}
                {adminSubTab === 'transactions' && 'Manajemen Log Transaksi'}
                {adminSubTab === 'reports' && 'Laporan Penjualan & Profit'}
              </h1>
            </div>
            <div className="flex items-center space-x-2 text-[11px] font-bold text-gray-400 bg-gray-900 border border-gray-800 py-1.5 px-3 rounded-xl">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Koneksi Sistem Live</span>
            </div>
          </div>

          {/* ==================== 1. DASHBOARD SUBTAB ==================== */}
          {adminSubTab === 'dashboard' && (
            <div className="space-y-8 animate-fade-in">
              {/* Stats Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 flex items-center space-x-4">
                  <div className="bg-amber-500/10 text-amber-400 p-3 rounded-xl border border-amber-500/10">
                    <Package className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Total Produk</span>
                    <span className="text-lg font-black text-white">{totalProductsCount}</span>
                  </div>
                </div>

                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 flex items-center space-x-4">
                  <div className="bg-cyan-500/10 text-cyan-400 p-3 rounded-xl border border-cyan-500/10">
                    <ShoppingCart className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Transaksi</span>
                    <span className="text-lg font-black text-white">{totalTransactionsCount}</span>
                  </div>
                </div>

                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 flex items-center space-x-4">
                  <div className="bg-emerald-500/10 text-emerald-400 p-3 rounded-xl border border-emerald-500/10">
                    <DollarSign className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Omset Hari Ini</span>
                    <span className="text-lg font-black text-white">{formatRupiah(totalTodayRevenue)}</span>
                  </div>
                </div>

                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-5 flex items-center space-x-4">
                  <div className="bg-rose-500/10 text-rose-400 p-3 rounded-xl border border-rose-500/10">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">Bulan Ini (Est)</span>
                    <span className="text-lg font-black text-white">{formatRupiah(monthlyProfitEstimate)}</span>
                  </div>
                </div>
              </div>

              {/* Charts Section */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Sales Chart (Line) */}
                <div className="lg:col-span-7 bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <h3 className="text-sm font-black text-white">Trend Penjualan Harian</h3>
                      <p className="text-[10px] font-semibold text-gray-500">Nominal transaksi sukses 7 hari terakhir</p>
                    </div>
                    <span className="text-[10px] font-bold text-emerald-400 bg-emerald-500/10 py-1 px-2.5 rounded-lg border border-emerald-500/10">+12%</span>
                  </div>
                  
                  {/* Premium Pure SVG Line Chart */}
                  <div className="h-56 w-full relative pt-2">
                    <svg viewBox="0 0 500 200" className="w-full h-full overflow-visible">
                      <defs>
                        <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
                          <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.0" />
                        </linearGradient>
                      </defs>
                      
                      {/* Grid Lines */}
                      <line x1="0" y1="50" x2="500" y2="50" stroke="#1f2937" strokeWidth="1" strokeDasharray="4" />
                      <line x1="0" y1="100" x2="500" y2="100" stroke="#1f2937" strokeWidth="1" strokeDasharray="4" />
                      <line x1="0" y1="150" x2="500" y2="150" stroke="#1f2937" strokeWidth="1" strokeDasharray="4" />
                      <line x1="0" y1="190" x2="500" y2="190" stroke="#374151" strokeWidth="1" />

                      {/* Area Fill */}
                      <path
                        d="M 10,190 Q 80,110 150,130 T 300,70 T 420,100 T 490,50 L 490,190 Z"
                        fill="url(#chartGrad)"
                      />

                      {/* Line Plot */}
                      <path
                        d="M 10,190 Q 80,110 150,130 T 300,70 T 420,100 T 490,50"
                        fill="none"
                        stroke="#f59e0b"
                        strokeWidth="3.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* Interactive Circles */}
                      <circle cx="150" cy="130" r="5" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
                      <circle cx="300" cy="70" r="5" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
                      <circle cx="490" cy="50" r="6" fill="#f59e0b" stroke="#ffffff" strokeWidth="2" />
                    </svg>
                    
                    {/* Labels under the chart */}
                    <div className="flex justify-between text-[9px] font-bold text-gray-500 pt-2 px-1">
                      <span>Sen</span>
                      <span>Sel</span>
                      <span>Rab</span>
                      <span>Kam</span>
                      <span>Jum</span>
                      <span>Sab</span>
                      <span>Ming</span>
                    </div>
                  </div>
                </div>

                {/* Profit List / Margin Breakdown (Bar) */}
                <div className="lg:col-span-5 bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-5 flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-black text-white">Target Keuntungan Bulanan</h3>
                    <p className="text-[10px] font-semibold text-gray-500">Pencapaian target margin laba bersih</p>
                  </div>

                  <div className="space-y-4">
                    {/* Bar 1 */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] font-bold">
                        <span className="text-gray-300">Target Omset Bulanan</span>
                        <span className="text-amber-500">82%</span>
                      </div>
                      <div className="w-full h-2.5 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-amber-500 rounded-full" style={{ width: '82%' }} />
                      </div>
                    </div>

                    {/* Bar 2 */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] font-bold">
                        <span className="text-gray-300">Efisiensi Bahan Baku</span>
                        <span className="text-emerald-500">95%</span>
                      </div>
                      <div className="w-full h-2.5 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-500 rounded-full" style={{ width: '95%' }} />
                      </div>
                    </div>

                    {/* Bar 3 */}
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-[11px] font-bold">
                        <span className="text-gray-300">Target Kepuasan Customer</span>
                        <span className="text-cyan-500">98%</span>
                      </div>
                      <div className="w-full h-2.5 bg-gray-800 rounded-full overflow-hidden">
                        <div className="h-full bg-cyan-500 rounded-full" style={{ width: '98%' }} />
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-950 border border-gray-800 rounded-xl p-3 flex justify-between items-center text-[11px] font-bold">
                    <span className="text-gray-400">Status Operasional</span>
                    <span className="text-emerald-400 bg-emerald-500/10 py-0.5 px-2 rounded border border-emerald-500/10">SANGAT SEHAT</span>
                  </div>
                </div>
              </div>

              {/* Recent Transactions Table */}
              <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
                <div>
                  <h3 className="text-sm font-black text-white">Ringkasan Transaksi Terbaru</h3>
                  <p className="text-[10px] font-semibold text-gray-500">Status log pemesanan dan pembayaran live dari pembeli</p>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-semibold text-gray-400 border-collapse">
                    <thead>
                      <tr className="border-b border-gray-800 text-[10px] font-black tracking-wider uppercase text-gray-500">
                        <th className="py-3 px-2">Invoice</th>
                        <th className="py-3 px-2">Pelanggan</th>
                        <th className="py-3 px-2">Total Harga</th>
                        <th className="py-3 px-2">Kupon</th>
                        <th className="py-3 px-2">Status</th>
                        <th className="py-3 px-2 text-right">Aksi Manual</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-800/50">
                      {transactions.map((tx) => (
                        <tr key={tx.id} className="hover:bg-gray-800/20 transition-all">
                          <td className="py-3.5 px-2 text-white font-bold">#{tx.invoiceNo}</td>
                          <td className="py-3.5 px-2 text-gray-300">{tx.customerName}</td>
                          <td className="py-3.5 px-2 text-white font-bold">{formatRupiah(tx.total)}</td>
                          <td className="py-3.5 px-2">
                            {tx.discount > 0 ? (
                              <span className="text-rose-400 bg-rose-500/10 border border-rose-500/10 py-0.5 px-1.5 rounded text-[10px]">
                                Hemat 10%
                              </span>
                            ) : (
                              <span className="text-gray-600">-</span>
                            )}
                          </td>
                          <td className="py-3.5 px-2">
                            {tx.status === 'success' && (
                              <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/10 py-0.5 px-2 rounded-full text-[10px]">Lunas</span>
                            )}
                            {tx.status === 'pending' && (
                              <span className="bg-amber-500/10 text-amber-400 border border-amber-500/10 py-0.5 px-2 rounded-full text-[10px] animate-pulse">Menunggu</span>
                            )}
                            {tx.status === 'failed' && (
                              <span className="bg-rose-500/10 text-rose-400 border border-rose-500/10 py-0.5 px-2 rounded-full text-[10px]">Gagal</span>
                            )}
                          </td>
                          <td className="py-3.5 px-2 text-right">
                            {tx.status === 'pending' && (
                              <div className="flex justify-end gap-1.5">
                                <button
                                  onClick={() => markTransactionPaid(tx.id)}
                                  className="bg-emerald-600 hover:bg-emerald-700 text-white p-1.5 rounded-lg transition-colors cursor-pointer"
                                  title="Setujui Pembayaran"
                                >
                                  <Check className="w-3.5 h-3.5" />
                                </button>
                                <button
                                  onClick={() => cancelTransaction(tx.id)}
                                  className="bg-rose-600 hover:bg-rose-700 text-white p-1.5 rounded-lg transition-colors cursor-pointer"
                                  title="Batalkan Pesanan"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            )}
                            {tx.status !== 'pending' && (
                              <span className="text-[10px] text-gray-600 font-bold">Terverifikasi</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* ==================== 2. MANAGE PRODUCTS SUBTAB ==================== */}
          {adminSubTab === 'products' && (
            <div className="space-y-8 animate-fade-in">
              {/* Top Control and Form */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Form Add Product Left */}
                <form onSubmit={handleAddProductSubmit} className="lg:col-span-5 bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
                  <div className="flex items-center space-x-2 border-b border-gray-800 pb-3">
                    <PlusCircle className="w-4 h-4 text-amber-500" />
                    <h3 className="text-sm font-black text-white">Tambah Produk Baru</h3>
                  </div>

                  {addSuccessMsg && (
                    <div className="bg-emerald-500/10 border border-emerald-500/10 text-emerald-400 p-2.5 rounded-xl text-xs font-bold text-center">
                      {addSuccessMsg}
                    </div>
                  )}

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase">Nama Menu</label>
                    <input
                      type="text"
                      required
                      placeholder="Masukkan nama menu baru..."
                      value={newProdName}
                      onChange={(e) => setNewProdName(e.target.value)}
                      className="w-full bg-gray-950 border border-gray-800 focus:border-amber-400 py-2.5 px-3 rounded-xl text-xs outline-none text-gray-200"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase">Kategori</label>
                      <select
                        value={newProdCategory}
                        onChange={(e) => setNewProdCategory(e.target.value as Category)}
                        className="w-full bg-gray-950 border border-gray-800 py-2.5 px-3 rounded-xl text-xs outline-none text-gray-200 font-bold"
                      >
                        <option value="Makanan">Makanan</option>
                        <option value="Minuman">Minuman</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase">Harga (Rupiah)</label>
                      <input
                        type="number"
                        required
                        value={newProdPrice}
                        onChange={(e) => setNewProdPrice(Number(e.target.value))}
                        className="w-full bg-gray-950 border border-gray-800 py-2.5 px-3 rounded-xl text-xs outline-none text-gray-200"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase">Stok Awal</label>
                      <input
                        type="number"
                        required
                        value={newProdStock}
                        onChange={(e) => setNewProdStock(Number(e.target.value))}
                        className="w-full bg-gray-950 border border-gray-800 py-2.5 px-3 rounded-xl text-xs outline-none text-gray-200"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-bold text-gray-400 uppercase">URL Gambar (Opsional)</label>
                      <input
                        type="text"
                        placeholder="Hotlink gambar..."
                        value={newProdImage}
                        onChange={(e) => setNewProdImage(e.target.value)}
                        className="w-full bg-gray-950 border border-gray-800 py-2.5 px-3 rounded-xl text-xs outline-none text-gray-200"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[10px] font-bold text-gray-400 uppercase">Deskripsi Produk</label>
                    <textarea
                      placeholder="Masukkan deskripsi produk singkat..."
                      value={newProdDesc}
                      onChange={(e) => setNewProdDesc(e.target.value)}
                      rows={2}
                      className="w-full bg-gray-950 border border-gray-800 py-2 px-3 rounded-xl text-xs outline-none text-gray-200 resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-600 text-white font-extrabold py-3 rounded-xl text-xs transition-colors shadow-lg shadow-amber-500/10 cursor-pointer"
                  >
                    Tambah Menu Baru
                  </button>
                </form>

                {/* Catalog List Right */}
                <div className="lg:col-span-7 bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4">
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-3 border-b border-gray-800">
                    <h3 className="text-sm font-black text-white">Daftar Menu Saat Ini</h3>
                    
                    <div className="relative w-full sm:w-56">
                      <input
                        type="text"
                        placeholder="Cari menu katalog..."
                        value={productSearch}
                        onChange={(e) => setProductSearch(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 bg-gray-950 border border-gray-800 rounded-xl text-[11px] outline-none text-gray-300"
                      />
                      <Search className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                    </div>
                  </div>

                  <div className="divide-y divide-gray-800 overflow-y-auto max-h-[360px] pr-2 space-y-4">
                    {products
                      .filter((p) => p.name.toLowerCase().includes(productSearch.toLowerCase()))
                      .map((p) => (
                        <div key={p.id} className="flex items-center justify-between py-3.5 first:pt-0 last:pb-0 gap-4">
                          <div className="flex items-center space-x-3">
                            <img src={p.image} alt={p.name} className="w-12 h-12 rounded-xl object-cover border border-gray-800 flex-shrink-0" referrerPolicy="no-referrer" />
                            <div>
                              <span className={`text-[9px] font-black uppercase py-0.5 px-1.5 rounded-md text-white ${p.category === 'Makanan' ? 'bg-amber-600/30 text-amber-400' : 'bg-cyan-600/30 text-cyan-400'}`}>
                                {p.category}
                              </span>
                              <h4 className="text-xs font-black text-gray-100 mt-1">{p.name}</h4>
                            </div>
                          </div>

                          <div className="flex items-center space-x-4">
                            <div className="text-right">
                              <span className="text-xs font-black text-white block">{formatRupiah(p.price)}</span>
                              <span className="text-[10px] text-gray-500 font-bold">Stok: {p.stock}</span>
                            </div>
                            <button
                              onClick={() => deleteProduct(p.id)}
                              className="text-gray-500 hover:text-rose-400 p-2 hover:bg-rose-950/20 rounded-lg transition-colors cursor-pointer"
                              title="Hapus Produk"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ==================== 3. MANAGE STOCK SUBTAB ==================== */}
          {adminSubTab === 'stock' && (
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4 animate-fade-in">
              <div className="flex justify-between items-center pb-3 border-b border-gray-800">
                <div>
                  <h3 className="text-sm font-black text-white">Kelola Persediaan Stok Jajanan</h3>
                  <p className="text-[10px] font-semibold text-gray-500">Monitor dan perbarui jumlah porsi menu secara real-time</p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-semibold text-gray-400 border-collapse">
                  <thead>
                    <tr className="border-b border-gray-800 text-[10px] font-black tracking-wider uppercase text-gray-500">
                      <th className="py-3 px-2">Menu Jajanan</th>
                      <th className="py-3 px-2">Kategori</th>
                      <th className="py-3 px-2">Kondisi Stok</th>
                      <th className="py-3 px-2">Jumlah Saat Ini</th>
                      <th className="py-3 px-2 text-right">Sesuaikan Stok</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800/50">
                    {products.map((p) => {
                      const isLow = p.stock < 10;
                      return (
                        <tr key={p.id} className="hover:bg-gray-800/10 transition-all">
                          <td className="py-4 px-2 text-white font-bold flex items-center gap-3">
                            <img src={p.image} alt={p.name} className="w-10 h-10 rounded-lg object-cover flex-shrink-0" referrerPolicy="no-referrer" />
                            <span>{p.name}</span>
                          </td>
                          <td className="py-4 px-2">
                            <span className={`text-[9px] font-bold py-0.5 px-2 rounded-full uppercase ${p.category === 'Makanan' ? 'bg-amber-600/20 text-amber-400' : 'bg-cyan-600/20 text-cyan-400'}`}>
                              {p.category}
                            </span>
                          </td>
                          <td className="py-4 px-2">
                            {p.stock === 0 ? (
                              <span className="text-rose-400 bg-rose-500/10 py-0.5 px-2 rounded border border-rose-500/10 text-[10px]">Kosong</span>
                            ) : isLow ? (
                              <span className="text-amber-400 bg-amber-500/10 py-0.5 px-2 rounded border border-amber-500/10 text-[10px]">Hampir Habis</span>
                            ) : (
                              <span className="text-emerald-400 bg-emerald-500/10 py-0.5 px-2 rounded border border-emerald-500/10 text-[10px]">Melimpah</span>
                            )}
                          </td>
                          <td className="py-4 px-2 text-white font-black">{p.stock} Porsi</td>
                          <td className="py-4 px-2 text-right">
                            <div className="flex justify-end items-center gap-2">
                              <button
                                onClick={() => updateStock(p.id, Math.max(0, p.stock - 5))}
                                className="bg-gray-800 hover:bg-gray-700 text-white py-1 px-2.5 rounded font-bold cursor-pointer"
                                title="Kurangi 5"
                              >
                                -5
                              </button>
                              <button
                                onClick={() => updateStock(p.id, p.stock + 5)}
                                className="bg-gray-800 hover:bg-gray-700 text-white py-1 px-2.5 rounded font-bold cursor-pointer"
                                title="Tambah 5"
                              >
                                +5
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ==================== 4. MANAGE TRANSACTIONS SUBTAB ==================== */}
          {adminSubTab === 'transactions' && (
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-4 animate-fade-in">
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-3 border-b border-gray-800">
                <div>
                  <h3 className="text-sm font-black text-white">Seluruh Log Riwayat Transaksi</h3>
                  <p className="text-[10px] font-semibold text-gray-500">Monitor rincian pemesanan beserta status verifikasi pembayaran</p>
                </div>
                
                <div className="relative w-full sm:w-64">
                  <input
                    type="text"
                    placeholder="Cari invoice atau pelanggan..."
                    value={txSearch}
                    onChange={(e) => setTxSearch(e.target.value)}
                    className="w-full pl-9 pr-3 py-2 bg-gray-950 border border-gray-800 rounded-xl text-xs outline-none text-gray-300"
                  />
                  <Search className="w-3.5 h-3.5 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                </div>
              </div>

              <div className="space-y-4">
                {transactions
                  .filter((t) => t.invoiceNo.includes(txSearch) || t.customerName.toLowerCase().includes(txSearch.toLowerCase()))
                  .map((tx) => (
                    <div key={tx.id} className="bg-gray-950 border border-gray-800/80 rounded-2xl p-5 space-y-4">
                      {/* Top info */}
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-900 pb-3 text-xs">
                        <div className="flex items-center space-x-3 font-bold text-gray-400">
                          <span className="text-white font-black text-sm">#{tx.invoiceNo}</span>
                          <span>•</span>
                          <span>{new Date(tx.timestamp).toLocaleString('id-ID')}</span>
                        </div>

                        <div>
                          {tx.status === 'success' && (
                            <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/10 py-1 px-3 rounded-full text-[10px] font-bold uppercase">LUNAS</span>
                          )}
                          {tx.status === 'pending' && (
                            <span className="bg-amber-500/10 text-amber-400 border border-amber-500/10 py-1 px-3 rounded-full text-[10px] font-bold uppercase animate-pulse">PENDING</span>
                          )}
                          {tx.status === 'failed' && (
                            <span className="bg-rose-500/10 text-rose-400 border border-rose-500/10 py-1 px-3 rounded-full text-[10px] font-bold uppercase">BATAL</span>
                          )}
                        </div>
                      </div>

                      {/* Items loop */}
                      <div className="space-y-2 text-xs font-semibold text-gray-400">
                        {tx.items.map((item, i) => (
                          <div key={i} className="flex justify-between">
                            <span>{item.productName} <strong className="text-amber-500">x{item.quantity}</strong></span>
                            <span className="text-white">{formatRupiah(item.price * item.quantity)}</span>
                          </div>
                        ))}
                      </div>

                      {/* Summary calculations */}
                      <div className="border-t border-gray-900 pt-3 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 text-xs">
                        <div className="flex items-center gap-4 text-gray-500 font-bold">
                          <span>Subtotal: <strong className="text-gray-300">{formatRupiah(tx.subtotal)}</strong></span>
                          <span>Diskon: <strong className="text-rose-400">-{formatRupiah(tx.discount)}</strong></span>
                        </div>

                        <div className="flex justify-between sm:justify-end items-center gap-4">
                          <div className="text-right">
                            <span className="text-[10px] font-extrabold text-gray-500 block uppercase">Total Bayar</span>
                            <span className="text-base font-black text-amber-500">{formatRupiah(tx.total)}</span>
                          </div>

                          {tx.status === 'pending' && (
                            <div className="flex gap-1.5">
                              <button
                                onClick={() => markTransactionPaid(tx.id)}
                                className="bg-emerald-600 hover:bg-emerald-700 text-white py-1.5 px-3 rounded-xl transition-all cursor-pointer font-bold text-[11px]"
                              >
                                Setujui
                              </button>
                              <button
                                onClick={() => cancelTransaction(tx.id)}
                                className="bg-rose-600 hover:bg-rose-700 text-white py-1.5 px-3 rounded-xl transition-all cursor-pointer font-bold text-[11px]"
                              >
                                Tolak
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          )}

          {/* ==================== 5. REPORTS SUBTAB ==================== */}
          {adminSubTab === 'reports' && (
            <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 space-y-6 animate-fade-in">
              <div>
                <h3 className="text-sm font-black text-white">Recap Laba Rugi</h3>
                <p className="text-[10px] font-semibold text-gray-500">Grafik pencapaian bulanan, margin keuntungan, dan ekspor data</p>
              </div>

              {/* Bar Chart Pure SVG */}
              <div className="space-y-4">
                <span className="text-xs font-bold text-gray-400 block">Pencapaian Omset Bulanan (Satu Semester Terakhir)</span>
                
                <div className="h-48 w-full relative pt-2">
                  <svg viewBox="0 0 500 200" className="w-full h-full overflow-visible">
                    {/* Horizontal grid lines */}
                    <line x1="0" y1="50" x2="500" y2="50" stroke="#1f2937" strokeWidth="1" strokeDasharray="4" />
                    <line x1="0" y1="100" x2="500" y2="100" stroke="#1f2937" strokeWidth="1" strokeDasharray="4" />
                    <line x1="0" y1="150" x2="500" y2="150" stroke="#1f2937" strokeWidth="1" strokeDasharray="4" />
                    <line x1="0" y1="180" x2="500" y2="180" stroke="#374151" strokeWidth="1" />

                    {/* Bars */}
                    {/* Jan (120) */}
                    <rect x="30" y="80" width="30" height="100" rx="4" fill="#f59e0b" />
                    {/* Feb (140) */}
                    <rect x="110" y="60" width="30" height="120" rx="4" fill="#d97706" />
                    {/* Mar (90) */}
                    <rect x="190" y="110" width="30" height="70" rx="4" fill="#f59e0b" />
                    {/* Apr (160) */}
                    <rect x="270" y="40" width="30" height="140" rx="4" fill="#f59e0b" />
                    {/* Mei (130) */}
                    <rect x="350" y="70" width="30" height="110" rx="4" fill="#d97706" />
                    {/* Jun (175) */}
                    <rect x="430" y="25" width="30" height="155" rx="4" fill="#f59e0b" />
                  </svg>
                  
                  {/* Labels under bars */}
                  <div className="flex justify-between text-[9px] font-bold text-gray-500 pt-2 px-6">
                    <span>Januari</span>
                    <span>Februari</span>
                    <span>Maret</span>
                    <span>April</span>
                    <span>Mei</span>
                    <span>Juni</span>
                  </div>
                </div>
              </div>

              {/* Data download action simulator */}
              <div className="bg-gray-950 border border-gray-800 p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4">
                <div>
                  <h4 className="text-xs font-bold text-white">Ekspor Laporan PDF/CSV</h4>
                  <p className="text-[10px] text-gray-500 font-semibold mt-1">Unduh seluruh berkas riwayat keuangan Rumah Cemilan Kini secara utuh.</p>
                </div>
                <button
                  onClick={() => alert('Simulator: Seluruh rincian laporan keuangan berhasil diekspor!')}
                  className="bg-amber-500 hover:bg-amber-600 text-white py-2.5 px-6 rounded-xl font-bold text-xs transition-colors cursor-pointer"
                >
                  Ekspor Laporan
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};
