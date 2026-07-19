import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BestSeller } from './components/BestSeller';
import { FoodMenu } from './components/FoodMenu';
import { AboutUs } from './components/AboutUs';
import { Gallery } from './components/Gallery';
import { Reviews } from './components/Reviews';
import { Footer } from './components/Footer';
import { CartView } from './components/CartView';
import { PaymentView } from './components/PaymentView';
import { AdminPanel } from './components/AdminPanel';

const AppContent: React.FC = () => {
  const { activeTab } = useApp();

  return (
    <div className="min-h-screen bg-white font-sans flex flex-col justify-between">
      {/* Hide standard Customer Navbar on the Admin tab for an immersive experience */}
      {activeTab !== 'admin' && <Navbar />}

      <main className="flex-grow">
        {activeTab === 'home' && (
          <div className="space-y-0">
            <Hero />
            <BestSeller />
            <AboutUs />
            <Gallery />
            <Reviews />
          </div>
        )}

        {activeTab === 'menu' && <FoodMenu />}
        {activeTab === 'cart' && <CartView />}
        {activeTab === 'payment' && <PaymentView />}
        {activeTab === 'admin' && <AdminPanel />}
      </main>

      {/* Hide customer footer on the Admin tab */}
      {activeTab !== 'admin' && <Footer />}
    </div>
  );
};

export default function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}
