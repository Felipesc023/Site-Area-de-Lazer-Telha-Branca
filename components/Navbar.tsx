import React, { useState, useEffect } from 'react';
import { Menu, X, Palmtree, Home, Waves } from 'lucide-react';
import { MENU_ITEMS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white shadow-lg py-2' : 'bg-white/95 backdrop-blur-sm shadow-sm py-3'
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 relative flex items-center justify-between">
        
        {/* Logo Section (Left) */}
        <a href="#" className="flex items-center gap-2 md:gap-3 z-20 flex-shrink-0 group">
            <div className="relative h-10 w-12 md:h-12 md:w-14">
                <Palmtree 
                  className="absolute top-0 right-0 text-brand-green group-hover:scale-110 transition-transform duration-300" 
                  size={24} 
                  strokeWidth={2.5} 
                />
                <Home 
                  className="absolute bottom-1 md:bottom-2 left-0 text-brand-orange group-hover:scale-105 transition-transform duration-300 delay-75" 
                  size={24} 
                  strokeWidth={2.5} 
                />
                <Waves 
                  className="absolute -bottom-1 right-1 md:right-2 text-brand-blue group-hover:scale-110 transition-transform duration-300 delay-100" 
                  size={16} 
                  strokeWidth={2.5} 
                />
            </div>
            <div className="flex flex-col">
                <span className="font-brand font-semibold text-brand-green text-base md:text-xl leading-tight tracking-tight">
                  Área de Lazer<br/>Telha Branca
                </span>
            </div>
        </a>

        {/* Desktop Menu - Estilo Limpo e Alinhado */}
        <div className="hidden md:flex flex-1 items-center justify-center gap-6 lg:gap-8 ml-8">
            {MENU_ITEMS.map((item) => (
                <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium text-brand-dark/80 hover:text-brand-orange transition-colors whitespace-nowrap py-1 border-b-2 border-transparent hover:border-brand-orange"
                >
                {item.label}
                </a>
            ))}
        </div>

        {/* Mobile Menu Toggle (Right) */}
        <div className="flex items-center gap-4 z-20 md:hidden">
            <button 
            className="text-brand-orange focus:outline-none ml-2"
            onClick={() => setIsOpen(!isOpen)}
            >
            {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
        </div>
        
        {/* Right side spacer for desktop balance (mantém o menu centralizado visualmente) */}
        <div className="hidden md:block w-14"></div> 
      </div>

      {/* Mobile Menu Container */}
      <div 
        className={`md:hidden absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl transition-all duration-300 overflow-hidden ${
            isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="flex flex-col py-2">
            {MENU_ITEMS.map((item) => (
                <a
                    key={item.label}
                    href={item.href}
                    onClick={handleLinkClick}
                    className="px-6 py-3 text-brand-dark font-medium border-l-4 border-transparent hover:border-brand-orange hover:bg-brand-beige/30 transition-all whitespace-nowrap"
                >
                    {item.label}
                </a>
            ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;