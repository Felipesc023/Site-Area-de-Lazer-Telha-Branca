import React from 'react';
import { APP_CONFIG } from '../constants';
import { MapPin } from 'lucide-react';

const Location: React.FC = () => {
  return (
    <section id="localizacao" className="py-20 bg-brand-beige/30 scroll-mt-24">
      <div className="container mx-auto px-4 flex flex-col items-center">
        <div className="text-center mb-10">
          <h2 className="font-brand text-3xl md:text-4xl font-bold text-brand-dark mb-4 tracking-wide">Localização</h2>
          <div className="w-20 h-1 bg-brand-orange mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-600 flex items-center justify-center gap-2 font-brand">
            <MapPin size={18} className="text-brand-orange" />
            {APP_CONFIG.address}
          </p>
        </div>

        <div className="w-full max-w-5xl h-[400px] bg-gray-200 rounded-2xl overflow-hidden shadow-lg border-4 border-white relative">
          <iframe
            title="Mapa Telha Branca"
            width="100%"
            height="100%"
            frameBorder="0"
            scrolling="no"
            marginHeight={0}
            marginWidth={0}
            src={APP_CONFIG.googleMapsEmbedUrl}
            className="w-full h-full"
            loading="lazy"
            onError={(e) => {
              const target = e.currentTarget as HTMLElement;
              target.style.display = 'none';
              target.parentElement!.innerHTML = `<div class="w-full h-full flex items-center justify-center text-slate-500">Mapa indisponível no momento</div>`;
            }}
          ></iframe>
        </div>

        <a 
          href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(APP_CONFIG.address)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 px-6 py-3 bg-white text-brand-dark font-semibold rounded-full shadow hover:shadow-md transition-all border border-gray-200 hover:text-brand-orange flex items-center gap-2"
        >
          <MapPin size={18} />
          Abrir no Google Maps
        </a>
      </div>
    </section>
  );
};

export default Location;