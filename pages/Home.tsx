import React from 'react';
import HeroCarousel from '../components/HeroCarousel';
import Products from '../components/Products';
import Testimonials from '../components/Testimonials';

interface HomeProps {
    onNavigate: (page: string) => void;
}

const HomePage: React.FC<HomeProps> = ({ onNavigate }) => {
  return (
    <>
      <HeroCarousel />

      <section id="products-preview" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-primary">Produk Unggulan Kami</h2>
            <p className="text-lg text-gray-600 mt-2">Dibuat dengan cinta dan benang terbaik.</p>
          </div>
          <Products limit={4} />
          <div className="text-center mt-12">
            <button
              onClick={() => onNavigate('products')}
              className="bg-brand-primary text-white font-bold py-3 px-8 rounded-full hover:bg-brand-text transition-transform transform hover:scale-105 shadow-lg"
            >
              Lihat Semua Produk
            </button>
          </div>
        </div>
      </section>

      <section id="testimonials-preview" className="py-20 bg-brand-secondary">
        <div className="container mx-auto px-6">
            <div className="text-center mb-12">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-brand-primary">Apa Kata Mereka</h2>
              <p className="text-lg text-gray-600 mt-2 max-w-2xl mx-auto">Kisah sukses dan kebahagiaan dari para pelanggan setia kami.</p>
            </div>
            <Testimonials limit={3}/>
             <div className="text-center mt-12">
                <button
                onClick={() => onNavigate('testimonials')}
                className="bg-white text-brand-primary border border-brand-primary font-bold py-3 px-8 rounded-full hover:bg-brand-primary hover:text-white transition-all transform hover:scale-105 shadow-lg"
                >
                Baca Lebih Banyak Testimoni
                </button>
            </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
