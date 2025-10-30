import React, { useState, useEffect } from 'react';

interface HeaderProps {
  activePage: string;
  onNavigate: (page: string) => void;
}

const Header: React.FC<HeaderProps> = ({ activePage, onNavigate }) => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const linkClasses = (page: string) => 
    `cursor-pointer transition-colors ${activePage === page ? 'text-brand-primary font-semibold' : 'text-gray-700 hover:text-brand-primary'}`;

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 shadow-md backdrop-blur-sm' : 'bg-transparent'}`}>
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div 
          onClick={() => onNavigate('home')} 
          className="cursor-pointer text-3xl font-serif font-bold text-brand-primary"
        >
          Sopia Official
        </div>
        <div className="hidden md:flex items-center space-x-8">
          <div onClick={() => onNavigate('home')} className={linkClasses('home')}>Beranda</div>
          <div onClick={() => onNavigate('products')} className={linkClasses('products')}>Produk</div>
          <div onClick={() => onNavigate('testimonials')} className={linkClasses('testimonials')}>Testimoni</div>
        </div>
        <a 
          href="https://wa.me/6281321562326?text=Halo%2C%20saya%20ingin%20bertanya%20tentang%20pesanan%20dalam%20jumlah%20banyak."
          target="_blank"
          rel="noopener noreferrer"
          className="bg-brand-primary text-white font-bold py-2 px-6 rounded-full hover:bg-brand-text transition-transform transform hover:scale-105 shadow-lg"
        >
          Pesanan Banyak
        </a>
      </nav>
    </header>
  );
};

export default Header;