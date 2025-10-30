import React from 'react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer id="contact" className="bg-brand-text text-white">
      <div className="container mx-auto px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">Sopia Official</h3>
            <p className="text-gray-400">Pakaian rajut berkualitas tinggi, dibuat khusus untuk Anda. Menerima pesanan satuan dan dalam jumlah banyak.</p>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Tautan Cepat</h3>
            <ul className="space-y-2">
              <li><div onClick={() => onNavigate('home')} className="cursor-pointer hover:text-brand-accent transition-colors">Beranda</div></li>
              <li><div onClick={() => onNavigate('products')} className="cursor-pointer hover:text-brand-accent transition-colors">Produk</div></li>
              <li><div onClick={() => onNavigate('testimonials')} className="cursor-pointer hover:text-brand-accent transition-colors">Testimoni</div></li>
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Hubungi Kami</h3>
            <ul className="space-y-2 text-gray-400 mb-4">
                <li>
                    Email: <a href="mailto:order@sopia-official.com" className="hover:text-brand-accent transition-colors">order@sopia-official.com</a>
                </li>
                <li>
                    WhatsApp: <a href="https://wa.me/6281321562326" target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent transition-colors">0813-2156-2326</a>
                </li>
            </ul>
            <p className="text-gray-400 mb-2">Siap untuk memesan dalam jumlah banyak?</p>
            <a 
              href="https://wa.me/6281321562326?text=Halo%2C%20saya%20ingin%20bertanya%20tentang%20pesanan%20dalam%20jumlah%20banyak."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-brand-accent text-brand-text font-bold py-2 px-6 rounded-full hover:bg-white transition-colors"
            >
              Chat Untuk Pesanan Besar
            </a>
          </div>
        </div>
        <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Sopia Official. All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;