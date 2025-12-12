import React from 'react';
import { APP_CONFIG } from '../constants';
import { CalendarCheck, MessageCircle, Instagram, Facebook } from 'lucide-react';

const Hero: React.FC = () => {
  const whatsappLink = `https://wa.me/${APP_CONFIG.whatsappNumber}?text=Olá! Gostaria de reservar na Área de Lazer Telha Branca.`;

  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden bg-gradient-to-br from-brand-beige via-[#e6f4f5] to-brand-blue/30">
      
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-brand-blue/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-orange/10 rounded-full blur-3xl translate-y-1/3 -translate-x-1/4"></div>

      <div className="container mx-auto px-4 text-center relative z-10">
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full bg-white/60 backdrop-blur border border-brand-green/20 text-brand-green text-sm font-semibold tracking-wide uppercase animate-fade-in-up">
          Ribeirão Preto • SP
        </div>

        <h1 className="font-brand text-4xl md:text-6xl font-bold text-brand-dark mb-6 leading-tight max-w-4xl mx-auto drop-shadow-sm tracking-wide">
          O lugar ideal para seu evento com <span className="text-brand-green italic">conforto</span> e <span className="text-brand-orange italic">lazer</span>
        </h1>

        <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
          Piscina, churrasqueira, hospedagem e um amplo espaço coberto para até 140 pessoas. 
          Perfeito para festas familiares, aniversários e confraternizações.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:flex xl:flex-row items-center justify-center gap-4 w-full max-w-6xl mx-auto">
          {/* Ver Disponibilidade */}
          <a 
            href="#calendario"
            className="px-6 py-4 bg-white text-brand-green font-bold rounded-full shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 inline-flex items-center justify-center gap-2 border border-brand-green/10 text-base"
          >
            <CalendarCheck size={20} className="shrink-0" />
            <span>Ver Disponibilidade</span>
          </a>
          
          {/* WhatsApp */}
          <a 
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-4 bg-[#25D366] text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:bg-[#20bd5a] hover:-translate-y-1 transition-all duration-300 inline-flex items-center justify-center gap-2 text-base"
          >
            <MessageCircle className="w-5 h-5 mr-2 shrink-0" />
            <span>Reservar no WhatsApp</span>
          </a>

          {/* Instagram */}
          <a 
            href={APP_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-4 bg-[#E1306C] text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:bg-[#c1275d] hover:-translate-y-1 transition-all duration-300 inline-flex items-center justify-center gap-2 text-base"
          >
            <Instagram size={20} className="shrink-0" />
            <span>Siga-nos no Instagram</span>
          </a>

          {/* Facebook */}
          <a 
            href={APP_CONFIG.facebookUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-4 bg-[#1877F2] text-white font-bold rounded-full shadow-lg hover:shadow-xl hover:bg-[#166fe5] hover:-translate-y-1 transition-all duration-300 inline-flex items-center justify-center gap-2 text-base"
          >
            <Facebook size={20} className="shrink-0" />
            <span>Curta nossa página</span>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;