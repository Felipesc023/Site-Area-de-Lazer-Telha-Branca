import React from 'react';
import { APP_CONFIG } from '../constants';
import { Facebook, Instagram, Heart } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-brand-dark text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        
        {/* Main Content: Engagement + Socials */}
        <div className="flex flex-col md:flex-row justify-center items-center mb-12 border-b border-white/10 pb-12 gap-8 md:gap-12">
          
          {/* Engagement Message */}
          <div className="text-center md:text-right">
            <p className="text-brand-beige font-medium font-brand text-xl flex items-center justify-center md:justify-end gap-2">
              <Heart size={20} className="text-brand-orange fill-brand-orange" />
              Fez sua festa conosco?
            </p>
            <p className="text-base text-slate-400 mt-1">Poste nas redes sociais e marque a gente!</p>
          </div>

          {/* Socials Icons */}
          <div className="flex gap-4">
            <a 
              href={APP_CONFIG.instagramUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-[#E1306C] text-white shadow-lg hover:bg-[#c1275d] hover:scale-110 hover:shadow-xl transition-all duration-300 flex items-center justify-center"
              aria-label="Siga-nos no Instagram"
            >
              <Instagram size={24} />
            </a>
            <a 
              href={APP_CONFIG.facebookUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-12 h-12 rounded-full bg-[#1877F2] text-white shadow-lg hover:bg-[#166fe5] hover:scale-110 hover:shadow-xl transition-all duration-300 flex items-center justify-center"
              aria-label="Curta nossa página no Facebook"
            >
              <Facebook size={24} />
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-xs text-slate-500 font-brand">
          <p>&copy; {new Date().getFullYear()} Área de Lazer Telha Branca. Todos os direitos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;