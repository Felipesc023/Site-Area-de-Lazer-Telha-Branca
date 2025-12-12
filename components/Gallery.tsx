import React, { useState } from 'react';
import { X, ZoomIn } from 'lucide-react';

const PHOTOS = [
  { id: 1, src: 'https://www.nositedafesta.com.br/media/cache/56/11/56118fe19f06196a2422a07da12b86f2.jpg', alt: 'Área de lazer – vista 1' },
  { id: 2, src: 'https://www.nositedafesta.com.br/media/cache/30/18/3018b378892521e00fc564c414e3a0d2.jpg', alt: 'Área de lazer – vista 2' },
  { id: 3, src: 'https://www.nositedafesta.com.br/media/cache/0a/2c/0a2cf93c1444e03b3e640ccd5962e87b.jpg', alt: 'Área de lazer – vista 3' },
  { id: 4, src: 'https://www.nositedafesta.com.br/media/cache/10/b0/10b0da791ff8a158137862489a8ba986.jpg', alt: 'Piscina e área externa' },
  { id: 5, src: 'https://www.nositedafesta.com.br/media/cache/7f/e8/7fe86f51b584d4885e1c5e9033585653.jpg', alt: 'Piscina 10x4m – vista 1' },
  { id: 6, src: 'https://www.nositedafesta.com.br/media/cache/a9/e2/a9e2715a74a5c684d0909caed6c982ec.jpg', alt: 'Piscina 10x4m – vista 2' },
  { id: 7, src: 'https://www.nositedafesta.com.br/media/cache/8d/2f/8d2f9da71eca9da52a4079340d7bc06e.jpg', alt: 'Área coberta com mesas' },
  { id: 8, src: 'https://www.nositedafesta.com.br/media/cache/7f/ce/7fce6f7c354c80b8e26d450d801228af.jpg', alt: 'Churrasqueira e área social' },
  { id: 9, src: 'https://www.nositedafesta.com.br/media/cache/6a/18/6a18a5dd4411ea94ff066f1803878b91.jpg', alt: 'Área de convivência' },
  { id: 10, src: 'https://www.nositedafesta.com.br/media/cache/a2/c0/a2c0789f60ff62ca3561592adc1f6f64.jpg', alt: 'Área interna' },
  { id: 11, src: 'https://www.nositedafesta.com.br/media/cache/c6/bd/c6bd9f7625463e814a2f289f3907e4ad.jpg', alt: 'Vista geral do salão' },
  { id: 12, src: 'https://www.nositedafesta.com.br/media/cache/66/76/667659513197e8285e852689ccc2bba4.jpg', alt: 'Detalhes da área de lazer' },
  { id: 13, src: 'https://www.nositedafesta.com.br/media/cache/bd/61/bd61435cde922c75f983b1a5e90a3fd9.jpg', alt: 'Ambiente para eventos' },
  { id: 14, src: 'https://www.nositedafesta.com.br/media/cache/ab/af/abaff2b4cc9ca213f87a2eb942ae20b1.jpg', alt: 'Área externa iluminada' },
  { id: 15, src: 'https://www.nositedafesta.com.br/media/cache/34/da/34da614eb6aad56e1d79fce006df53a6.jpg', alt: 'Espaço de lazer' },
  { id: 16, src: 'https://www.nositedafesta.com.br/media/cache/eb/a3/eba38bf6a59cb630d4a686c7f5d07443.jpg', alt: 'Área de descanso' },
  { id: 17, src: 'https://www.nositedafesta.com.br/media/cache/b0/0a/b00a485e9d785333da07a9b316945c72.jpg', alt: 'Vista noturna' },
  { id: 18, src: 'https://www.nositedafesta.com.br/media/cache/2d/a6/2da6ced780fb39f74d8f4d23f7dcc6b9.jpg', alt: 'Detalhes da fachada' }
];

const Gallery: React.FC = () => {
  const [selectedPhoto, setSelectedPhoto] = useState<string | null>(null);

  return (
    <section id="galeria" className="py-20 bg-brand-gray scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="font-brand text-3xl md:text-4xl font-bold text-brand-dark mb-4 tracking-wide">Nossa Galeria</h2>
          <div className="w-20 h-1 bg-brand-blue mx-auto rounded-full"></div>
        </div>

        {/* Grid ajustado: 2 colunas mobile, 3 tablet, 4 desktop */}
        <div className="max-w-6xl mx-auto grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
          {PHOTOS.map((photo) => (
            <div 
              key={photo.id}
              className="relative aspect-[4/3] group overflow-hidden rounded-xl cursor-pointer shadow-sm bg-gray-200"
              onClick={() => setSelectedPhoto(photo.src)}
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-dark/20 transition-colors flex items-center justify-center">
                <ZoomIn className="text-white opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300" size={32} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedPhoto && (
        <div 
          className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm animate-fade-in"
          onClick={() => setSelectedPhoto(null)}
        >
          <button 
            className="absolute top-6 right-6 text-white hover:text-brand-orange transition-colors"
            onClick={() => setSelectedPhoto(null)}
          >
            <X size={40} />
          </button>
          
          <img 
            src={selectedPhoto} 
            alt="Ampliada" 
            className="max-w-full max-h-[90vh] rounded-lg shadow-2xl"
            onClick={(e) => e.stopPropagation()} 
          />
        </div>
      )}
    </section>
  );
};

export default Gallery;