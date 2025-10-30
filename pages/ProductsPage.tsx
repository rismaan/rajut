import React from 'react';
import Products from '../components/Products';

const ProductsPage: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <div className="container mx-auto px-6 py-20">
        <div className="text-center mb-12 pt-10">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-brand-primary">Koleksi Kami</h1>
          <p className="text-lg text-gray-600 mt-2">Jelajahi semua produk rajutan eksklusif dari Sopia Official.</p>
        </div>
        <Products />
      </div>
    </div>
  );
};

export default ProductsPage;
