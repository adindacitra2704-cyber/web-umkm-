import React from 'react';
import { History, Award, HeartHandshake } from 'lucide-react';

export const AboutUs: React.FC = () => {
  return (
    <section className="py-24 bg-amber-50/10 border-t border-b border-gray-50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Images Grid Left */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-4 relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-amber-400/20 rounded-full blur-3xl pointer-events-none" />
            
            <div className="col-span-7 space-y-4">
              <div className="rounded-3xl overflow-hidden shadow-lg aspect-[3/4] bg-gray-50 border border-gray-100">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBRKS4f2ia-YyqGHJxIFxVVv5O4qXV0SokfHdeieCCtISBqe99_7K03JFs0KHs8zjypkBHv9dBixXh29kvfaE2D6nzm4aY18y8rHOLPVvmd56lr_x1ZS3pf-8zb7TC_qhJfk8_PxMWR8b-jxJKty5gwNlhLFmP3vmrqYyoix_v4SweCYq8UKwW7bNO54xMgX01F1b6o4BhmLlGCKIxUkar6RwEdaXeuJ_OJHDcl2Me8UoXpni1aLrbW"
                  alt="Menyiapkan Bahan Segar"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>

            <div className="col-span-5 space-y-4 pt-12">
              <div className="rounded-3xl overflow-hidden shadow-lg aspect-[3/4] bg-gray-50 border border-gray-100">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBU57KqknlKK33Fjwg5KAnajS_SKRuQu9eUjbdeW5SVbBXQ7mOckCINerF1gWr9pBvO-kt0Sv3a2auvQG_0DFnSexFmMKQ6MlkIRbTdny9X6_N7GDXsCHOcW3Al9VulM3MnIuRku0Luv2mzkdiLcW_xpAXFWWudEcIdaE8r_TlqXdIxW7PbFpLhctCc_OQvoedTB2wKfb8f_fwMIMtvsH3dU1pYXt4X8yERGykwsXSudVsHvL-ogO5o"
                  alt="Proses Pemanggangan Sate"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="bg-amber-500 p-6 rounded-3xl text-white shadow-xl flex flex-col justify-center items-center text-center space-y-1">
                <span className="text-3xl font-extrabold">5+</span>
                <span className="text-[10px] font-bold uppercase tracking-wider">Tahun Pengalaman</span>
              </div>
            </div>
          </div>

          {/* Content Right */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center space-x-1.5 bg-amber-50 text-amber-600 py-1 px-3 rounded-full text-xs font-bold tracking-wider uppercase border border-amber-100">
                <History className="w-3.5 h-3.5" />
                <span>Kisah Kami</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight leading-tight">
                Kisah Dibalik <br />Setiap Gigitan Lezat
              </h2>
              <p className="text-gray-500 text-sm font-medium leading-relaxed">
                Berawal dari kecintaan keluarga kami terhadap cita rasa kuliner tradisional pinggir jalan yang otentik. Kami menyadari bahwa kelezatan sejati terletak pada kesederhanaan bahan baku berkualitas tinggi dan racikan rempah murni tanpa bahan pengawet buatan.
              </p>
              <p className="text-gray-500 text-sm font-medium leading-relaxed">
                Kini, Rumah Cemilan Kini hadir membawa jajanan legendaris tersebut ke level berikutnya—disajikan secara modern, higienis, dan dikemas dengan penuh cinta agar siap menyemarakkan setiap santap santai Anda bersama keluarga di rumah.
              </p>
            </div>

            {/* Core Values */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6 border-t border-gray-100">
              <div className="flex space-x-4 items-start">
                <div className="bg-amber-100 text-amber-600 p-2.5 rounded-xl">
                  <Award className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Kualitas Tanpa Kompromi</h4>
                  <p className="text-gray-400 text-xs mt-1">Kami hanya menggunakan daging ayam segar premium, buah durian asli, dan bumbu rempah pilihan terbaik.</p>
                </div>
              </div>
              
              <div className="flex space-x-4 items-start">
                <div className="bg-rose-100 text-rose-600 p-2.5 rounded-xl">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-gray-900">Pelayanan dari Hati</h4>
                  <p className="text-gray-400 text-xs mt-1">Kepuasan pelanggan adalah prioritas utama kami. Kami menjamin kebersihan dan kecepatan pengiriman.</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
