import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import HomeView from './views/HomeView';
import AboutView from './views/AboutView';
import CareersView from './views/CareersView';
import ContactView from './views/ContactView';
import ServicesView from './views/ServicesView';
import ProductDetailView from './views/ProductDetailView';
import './App.css';

function App() {
  const [activeView, setActiveView] = useState('home');
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Handle internal navigation to specific sections or views
  const handleNavigate = (viewId) => {
    setSelectedProduct(null);
    
    // If it's a separate view (about, careers, services, contact, etc.), set it
    if (['about', 'about-us', 'careers', 'services', 'contact', 'contact-us'].includes(viewId)) {
      const viewMap = {
        'about-us': 'about',
        'contact-us': 'contact'
      };
      setActiveView(viewMap[viewId] || viewId);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setActiveView('home');
      
      // If it's a section on the home page, scroll to it
      setTimeout(() => {
        const element = document.getElementById(viewId);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 100);
    }
  };

  // Handle product selection to move to the detail view
  const handleProductSelect = (product) => {
    setSelectedProduct(product);
    setActiveView('product-detail');
  };

  return (
    <div className="min-h-screen bg-black flex flex-col relative overflow-x-hidden">
      {/* Global HUD Scanline Overlay */}
      <div className="scanline"></div>

      <Header 
        onNavigate={handleNavigate} 
        activeView={selectedProduct ? 'products' : activeView} 
      />

      <main className="flex-grow">
        {activeView === 'home' ? (
          <HomeView 
            onProductSelect={handleProductSelect} 
            onNavigate={handleNavigate}
          />
        ) : activeView === 'about' ? (
          <AboutView onNavigate={handleNavigate} />
        ) : activeView === 'careers' ? (
          <CareersView onNavigate={handleNavigate} />
        ) : activeView === 'services' ? (
          <ServicesView onNavigate={handleNavigate} />
        ) : activeView === 'contact' ? (
          <ContactView onNavigate={handleNavigate} />
        ) : (
          <ProductDetailView 
            product={selectedProduct} 
            onBack={() => handleNavigate('products')} 
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />
      
      {/* Decorative HUD Ticker Element */}
      <div className="fixed bottom-0 left-0 w-full h-1 bg-cyan-950/20 z-[120] overflow-hidden pointer-events-none">
          <div className="h-full bg-cyan-500 w-1/4 animate-marquee"></div>
      </div>
    </div>
  );
}

export default App;
