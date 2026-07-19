import React from 'react';
import { Camera, Eye } from 'lucide-react';
import { GALLERY } from '../data';

export const Gallery: React.FC = () => {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-1.5 bg-amber-50 text-amber-600 py-1 px-3 rounded-full text-xs font-bold tracking-wider uppercase border border-amber-100">
            <Camera className="w-3.5 h-3.5" />
            <span>Visual Kelezatan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Galeri Dapur Kami
          </h2>
          <p className="text-gray-500 text-sm font-medium">
            Intip keseruan proses persiapan dan kelezatan hidangan segar kami yang dipersiapkan dengan standar kebersihan tertinggi.
          </p>
        </div>

        {/* Gallery Bento Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-4 auto-rows-[240px]">
          {GALLERY.map((item, index) => {
            // Determine sizes for a beautiful bento layout grid
            let colClass = 'md:col-span-4';
            let rowClass = 'row-span-1';
            
            if (index === 0) {
              colClass = 'md:col-span-8';
              rowClass = 'row-span-2';
            } else if (index === 1) {
              colClass = 'md:col-span-4';
              rowClass = 'row-span-2';
            } else if (index === 2) {
              colClass = 'md:col-span-4';
            } else if (index === 3) {
              colClass = 'md:col-span-4';
            } else if (index === 4) {
              colClass = 'md:col-span-4';
            }

            return (
              <div
                key={item.id}
                className={`${colClass} ${rowClass} relative rounded-3xl overflow-hidden group shadow-md border border-gray-100 bg-gray-50 cursor-pointer`}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  referrerPolicy="no-referrer"
                />
                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-bold text-amber-400 uppercase tracking-widest">Rumah Cemilan Kini</span>
                      <h4 className="text-white text-base font-bold mt-1">{item.title}</h4>
                    </div>
                    <div className="bg-amber-500 text-white p-2 rounded-xl">
                      <Eye className="w-4 h-4" />
                    </div>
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
