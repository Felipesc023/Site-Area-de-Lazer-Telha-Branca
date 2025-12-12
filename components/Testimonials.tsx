import React from 'react';
import { Quote, Star } from 'lucide-react';

const REVIEWS = [
  {
    id: 1,
    text: "Espaço muito bem cuidado, limpo e organizado. Fizemos o aniversário da minha filha e foi perfeito. Área ampla, piscina excelente e churrasqueira muito boa. Com certeza vamos alugar novamente.",
    name: "Juliana Martins",
    initial: "J",
    color: "bg-purple-100 text-purple-700"
  },
  {
    id: 2,
    text: "Lugar ótimo para confraternizações. Atendimento muito atencioso desde o primeiro contato. Estrutura completa e confortável para receber bastante gente.",
    name: "Carlos Henrique",
    initial: "C",
    color: "bg-blue-100 text-blue-700"
  },
  {
    id: 3,
    text: "Área de lazer excelente, tudo funcionando perfeitamente. A piscina estava limpa, o espaço coberto é grande e acomodou todos com conforto. Recomendo muito.",
    name: "Renata Alves",
    initial: "R",
    color: "bg-pink-100 text-pink-700"
  },
  {
    id: 4,
    text: "Já alugamos mais de uma vez e sempre tivemos uma ótima experiência. Ambiente familiar, bem organizado e com ótimo custo-benefício.",
    name: "Fernando Souza",
    initial: "F",
    color: "bg-green-100 text-green-700"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="depoimentos" className="py-20 bg-gradient-to-b from-white to-brand-gray/50 scroll-mt-24">
      <div className="container mx-auto px-4">
        {/* Header da Seção */}
        <div className="text-center mb-16">
          <h2 className="font-brand text-3xl md:text-4xl font-bold text-brand-dark mb-4 tracking-wide">
            O que os clientes falam
          </h2>
          <div className="w-20 h-1 bg-brand-green mx-auto rounded-full mb-6"></div>
          <p className="text-slate-600 font-brand text-lg max-w-2xl mx-auto">
            A satisfação de quem já viveu momentos especiais na Telha Branca.
          </p>
        </div>

        {/* Grid de Avaliações */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 md:gap-8 max-w-6xl mx-auto">
          {REVIEWS.map((review) => (
            <div 
              key={review.id}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-md transition-shadow duration-300 border border-gray-100 flex flex-col h-full relative group"
            >
              {/* Ícone de Aspas */}
              <div className="absolute top-8 right-8 opacity-10 group-hover:opacity-20 transition-opacity">
                <Quote size={48} className="text-brand-dark" fill="currentColor" />
              </div>

              {/* Estrelas */}
              <div className="flex gap-1 mb-6 text-yellow-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star key={star} size={20} fill="currentColor" strokeWidth={0} />
                ))}
              </div>

              {/* Texto */}
              <p className="text-slate-600 leading-relaxed italic mb-8 flex-grow font-brand">
                "{review.text}"
              </p>

              {/* Rodapé do Card: Avatar e Nome */}
              <div className="flex items-center gap-4 mt-auto pt-6 border-t border-gray-50">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl ${review.color}`}>
                  {review.initial}
                </div>
                <div>
                  <h4 className="font-bold text-brand-dark text-lg">{review.name}</h4>
                  <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold">Cliente Verificado</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Google Badge (Visual Trust) */}
        <div className="mt-12 flex justify-center items-center gap-2 text-slate-500 text-sm font-medium opacity-80">
           <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="w-5 h-5" />
           <span>Avaliações baseadas na experiência de nossos clientes</span>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;