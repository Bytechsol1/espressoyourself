import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Menu from './components/Menu';
import Reviews from './components/Reviews';
import Info from './components/Info';
import Footer from './components/Footer';
import AiBarista from './components/AiBarista';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-grow pt-20"> {/* Add padding top to account for fixed header */}
        <Hero />
        <Menu />
        <Reviews />
        <Info />
      </main>
      <Footer />
      <AiBarista />
    </div>
  );
};

export default App;
