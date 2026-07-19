import React from 'react';
import { MessageSquareQuote, Star, ThumbsUp } from 'lucide-react';
import { REVIEWS } from '../data';

export const Reviews: React.FC = () => {
  return (
    <section className="py-20 bg-amber-50/20 relative">
      <div className="absolute top-1/2 -left-32 w-80 h-80 bg-rose-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        
        {/* Header */}
        <div className="text-center max-w-xl mx-auto space-y-3 mb-16">
          <div className="inline-flex items-center space-x-1.5 bg-rose-50 text-rose-600 py-1 px-3 rounded-full text-xs font-bold tracking-wider uppercase border border-rose-100">
            <ThumbsUp className="w-3.5 h-3.5" />
            <span>Testimoni Pelanggan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">
            Apa Kata Mereka?
          </h2>
          <p className="text-gray-500 text-sm font-medium">
            Kisah kepuasan nyata dari para pecinta kuliner yang telah mencicipi langsung resep turun-temurun istimewa kami.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-3xl p-8 border border-gray-100 shadow-md hover:shadow-lg transition-shadow duration-300 relative flex flex-col justify-between"
            >
              <div className="absolute -top-4 -right-2 text-amber-500/10">
                <MessageSquareQuote className="w-24 h-24 stroke-[1.5]" />
              </div>

              <div className="space-y-6 relative z-10">
                {/* Rating stars */}
                <div className="flex space-x-1 text-amber-400">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="text-gray-600 text-xs font-medium leading-relaxed italic">
                  "{review.comment}"
                </p>
              </div>

              {/* User profile */}
              <div className="flex items-center space-x-4 pt-6 border-t border-gray-50 mt-8 relative z-10">
                <img
                  src={review.avatar}
                  alt={review.name}
                  className="w-12 h-12 rounded-full border-2 border-amber-400/50 object-cover"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-xs font-bold text-gray-900">{review.name}</h4>
                  <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider">{review.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
