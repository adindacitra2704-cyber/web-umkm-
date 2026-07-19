import React from 'react';
import { ArrowRight, Sparkles, ShieldCheck, Heart } from 'lucide-react';
import { useApp } from '../context/AppContext';

export const Hero: React.FC = () => {
  const { setActiveTab } = useApp();

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-amber-50/50 via-white to-white py-16 sm:py-24">
      {/* Decorative Blur Orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-amber-200/40 rounded-full blur-3xl" />
      <div className="absolute top-1/3 -right-32 w-96 h-96 bg-rose-100/40 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Text Left */}
          <div className="lg:col-span-6 space-y-8 text-center lg:text-left">
            <div className="inline-flex items-center space-x-2 bg-amber-100/70 border border-amber-200/50 py-1.5 px-3.5 rounded-full shadow-sm text-amber-800 text-xs font-semibold tracking-wide">
              <Sparkles className="w-4 h-4 text-amber-500 animate-spin" />
              <span>Kuliner Tradisional Premium Kini Hadir Untukmu</span>
            </div>

            <div className="space-y-4">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 tracking-tight leading-tight">
                Rasakan Kelezatan <br className="hidden sm:inline" />
                <span className="bg-gradient-to-r from-amber-600 via-amber-500 to-rose-500 bg-clip-text text-transparent">
                  Rumah Cemilan Kini
                </span>
              </h1>
              <p className="text-gray-600 text-base sm:text-lg max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed">
                Menghidangkan aneka kuliner legendaris Indonesia seperti Sate Taichan gurih pedas, Nasi Goreng Kampung kaya rempah, dan Ketan Susu Durian yang creamy nan legit.
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <button
                onClick={() => setActiveTab('menu')}
                className="w-full sm:w-auto bg-amber-500 hover:bg-amber-600 active:bg-amber-700 text-white font-bold py-4 px-8 rounded-2xl shadow-lg hover:shadow-amber-200/50 transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center space-x-2 group cursor-pointer"
              >
                <span>Pesan Sekarang</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1.5 transition-transform duration-300" />
              </button>
              <button
                onClick={() => {
                  const menuSec = document.getElementById('best-seller-section');
                  if (menuSec) menuSec.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full sm:w-auto bg-white hover:bg-gray-50 border border-gray-200 hover:border-gray-300 text-gray-800 font-bold py-4 px-8 rounded-2xl shadow-sm transition-all duration-300 flex items-center justify-center cursor-pointer"
              >
                Lihat Best Seller
              </button>
            </div>

            {/* Badges */}
            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-1">
                <div className="flex items-center space-x-1.5 text-amber-600 font-bold text-sm">
                  <ShieldCheck className="w-4 h-4" />
                  <span>100% Higienis</span>
                </div>
                <p className="text-xs text-gray-400">Bahan segar & bersih</p>
              </div>
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-1">
                <div className="flex items-center space-x-1.5 text-amber-600 font-bold text-sm">
                  <Heart className="w-4 h-4" />
                  <span>Resep Autentik</span>
                </div>
                <p className="text-xs text-gray-400">Rempah warisan nusantara</p>
              </div>
              <div className="flex flex-col items-center lg:items-start text-center lg:text-left space-y-1">
                <div className="text-amber-600 font-bold text-sm">
                  <span>Fast Delivery</span>
                </div>
                <p className="text-xs text-gray-400">Sampai dalam keadaan hangat</p>
              </div>
            </div>
          </div>

          {/* Banner Spread Right */}
          <div className="lg:col-span-6 relative">
            <div className="aspect-square sm:aspect-[4/3] lg:aspect-square w-full rounded-[2.5rem] overflow-hidden shadow-2xl relative group bg-gray-100 border border-gray-100">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAqz6hR2V3kAzGqgnhDkbZpAunLTEvgsJki95p31u4fFh0V18kmT7NRphu5iJbaNIu-EhL2F6W6T6X98-Jlxtv3wiLHsEWwJ4j3iljaDHSA-kl8qI0bbta3N_FBGMBMP3wn8TVmh_nC35af6P5B9ah-nykJzf2DwWqZubHMdsYG_JCDKd4gE5gpQARzMhf4-T_bsq2TFkVm9c0lQ8I9U36OjKf9GcOy__1raya17LKZg8b26S_P8HiY"
                alt="Rumah Cemilan Kini Premium Snack Spread"
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              
              {/* Floating review count badge */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-xl flex items-center justify-between border border-white/50">
                <div className="flex items-center space-x-3">
                  <div className="flex -space-x-2">
                    <img className="w-8 h-8 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWDmVHp8XsJ64cEoCThcxmcv1q4E9HovD0I672l650FBFb1sE9Og4-wyrXSb0o3u-PdCXUYsO56GBFSJ46VZUN0fFYC_o14rjlTdUyvZ8JBuGLlgFDqzz9dehZ4zaB1nY7YrzA2CZKrlM_GxL3yL81bcDoE5kSAPUlg8UM1X4NNK7b5mwgzHJLz9Z1yyhIzLwI4gclLtW0_j-j9noOI2eDCekm1f3JGz0PXo6BF2ECGRcPUzPS-Hm6" alt="User avatar" referrerPolicy="no-referrer" />
                    <img className="w-8 h-8 rounded-full border-2 border-white" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBflZAyXtjX3BYa2a6zji3P34v-0qQ5pYDVH2e5StKj4atAd7aqM7vX8N3iMiVQ2kEAvKVxU-Q52AOR64_DKEqyukKF45fF01X4kLBkI9YBcPgKpKa1NcxGn3-Ca_ZvRXIUjg3JPowp0Vm-Qc9r1S5ypnUA65GgNU_SfoVzAPtHwUS9VrM68JDcQpRDhs5W7ue5md1Sw4Tt9NgY1q6F_-Wir4LhjP_jbZtzmu5U9s7UEd80eE3rfjgX" alt="User avatar" referrerPolicy="no-referrer" />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-gray-900">Lebih dari 1,200+ Pemesanan</p>
                    <p className="text-[10px] font-semibold text-gray-500">Bintang 4.9 dari ulasan pelanggan</p>
                  </div>
                </div>
                <div className="text-amber-500 font-bold text-sm bg-amber-50 py-1 px-2.5 rounded-lg border border-amber-100">
                  ★ 4.9
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
