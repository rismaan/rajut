import React from 'react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => (
  <div className="group relative overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300">
    <img src={product.imageUrl} alt={product.name} className="w-full h-80 object-cover transform group-hover:scale-110 transition-transform duration-500" />
    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>
    <div className="absolute bottom-0 left-0 p-6 text-white w-full">
      <h3 className="text-xl font-bold font-serif">{product.name}</h3>
      <p className="text-lg font-semibold text-brand-accent">{product.price}</p>
       <a 
          href={`https://wa.me/6281321562326?text=Halo%2C%20saya%20tertarik%20dengan%20produk%20${encodeURIComponent(product.name)}.`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-block bg-brand-primary text-white text-sm font-bold py-2 px-4 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300"
        >
          Pesan Sekarang
        </a>
    </div>
  </div>
);


interface ProductsProps {
  limit?: number;
}

const Products: React.FC<ProductsProps> = ({ limit }) => {
  const productsToShow = limit ? PRODUCTS.slice(0, limit) : PRODUCTS;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
      {productsToShow.map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

export default Products;
