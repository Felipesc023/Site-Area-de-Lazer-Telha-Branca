import React from 'react';
import { Waves, Users, Utensils, Wifi, BedDouble, Trees, ShowerHead, Grid2X2 } from 'lucide-react';

const AMENITY_GROUPS = [
  {
    icon: <Waves className="w-8 h-8 text-brand-blue" />,
    title: "Área Aquática",
    items: ["Piscina 10x4m", "Cascata e Hidro", "Iluminação LED", "Grade de proteção"]
  },
  {
    icon: <Users className="w-8 h-8 text-brand-orange" />,
    title: "Capacidade",
    items: ["Espaço coberto p/ 140 pessoas", "Mesas e cadeiras incluídas", "Ambiente arejado", "Ventiladores de parede"]
  },
  {
    icon: <Utensils className="w-8 h-8 text-brand-green" />,
    title: "Gastronomia",
    items: ["Churrasqueira ampla", "Cozinha completa", "Freezer e Geladeira", "Fogão industrial"]
  },
  {
    icon: <BedDouble className="w-8 h-8 text-indigo-500" />,
    title: "Hospedagem",
    items: ["1 Cama de casal", "8 Camas de solteiro", "Colchões avulsos", "2 Banheiros internos"]
  },
  {
    icon: <ShowerHead className="w-8 h-8 text-cyan-600" />,
    title: "Estrutura",
    items: ["2 Banheiros externos", "Pia e balcão em granito", "Grelha disponível", "Ducha externa"]
  },
  {
    icon: <Wifi className="w-8 h-8 text-emerald-500" />,
    title: "Facilidades",
    items: ["Wi-Fi de alta velocidade", "Fácil localização", "Estacionamento fácil", "Área verde preservada"]
  }
];

const Amenities: React.FC = () => {
  return (
    <section id="estrutura" className="py-20 bg-white scroll-mt-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="font-brand text-3xl md:text-4xl font-bold text-brand-dark mb-4 tracking-wide">O que temos</h2>
          <div className="w-20 h-1 bg-brand-orange mx-auto rounded-full"></div>
          <p className="mt-4 text-slate-500 font-brand text-lg">Tudo que você precisa para um evento inesquecível</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {AMENITY_GROUPS.map((group, index) => (
            <div 
              key={index} 
              className="bg-brand-gray rounded-2xl p-6 md:p-8 hover:shadow-lg transition-shadow border border-gray-100 group"
            >
              <div className="mb-6 bg-white w-16 h-16 rounded-full flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-300">
                {group.icon}
              </div>
              <h3 className="font-brand font-bold text-xl text-brand-dark mb-4 tracking-wide">{group.title}</h3>
              <ul className="space-y-2">
                {group.items.map((item, i) => (
                  <li key={i} className="flex items-center text-slate-600">
                    <div className="w-1.5 h-1.5 bg-brand-green rounded-full mr-3"></div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Amenities;