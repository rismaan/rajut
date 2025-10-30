import React from 'react';
import Testimonials from '../components/Testimonials';

const TestimonialsPage: React.FC = () => {
  return (
    <div className="bg-brand-secondary min-h-screen">
      <div className="container mx-auto px-6 py-20">
        <div className="text-center mb-12 pt-10">
           <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-primary">Apa Kata Pelanggan Kami</h1>
           <p className="text-lg text-gray-600 max-w-2xl mx-auto mt-2">Kami bangga memiliki pelanggan yang puas di seluruh negeri.</p>
        </div>
        <Testimonials />
      </div>
    </div>
  );
};

export default TestimonialsPage;
