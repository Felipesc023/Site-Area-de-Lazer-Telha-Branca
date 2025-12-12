import React, { useState } from 'react';
import { APP_CONFIG } from '../constants';
import { Send, MessageCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.message) return;

    const text = `Olá! Meu nome é ${formData.name}. ${formData.message}`;
    const url = `https://wa.me/${APP_CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`;
    
    window.open(url, '_blank');
  };

  return (
    <section id="contato" className="py-20 bg-brand-green text-white relative overflow-hidden">
      {/* Texture overlay */}
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Info Side */}
          <div>
            <h2 className="font-brand text-3xl md:text-5xl font-bold mb-6 tracking-wide">Fale Conosco</h2>
            <p className="text-brand-beige text-lg mb-8 max-w-md font-brand font-medium">
              Tem dúvidas ou quer agendar uma visita? Mande uma mensagem direto no nosso WhatsApp ou preencha o formulário ao lado.
            </p>
            
            <div className="space-y-6">
              <a 
                href={`https://wa.me/${APP_CONFIG.whatsappNumber}`}
                target="_blank" 
                rel="noreferrer"
                className="flex items-center gap-4 bg-white/10 p-4 rounded-xl hover:bg-white/20 transition-colors border border-white/10 group"
              >
                <div className="bg-[#25D366] p-3 rounded-full group-hover:scale-110 transition-transform">
                  <MessageCircle className="text-white" size={24} />
                </div>
                <div>
                  <h4 className="font-bold font-brand">WhatsApp</h4>
                  <p className="text-brand-beige text-sm">Atendimento rápido</p>
                </div>
              </a>
            </div>
          </div>

          {/* Form Side */}
          <div className="bg-white text-brand-dark p-8 rounded-3xl shadow-2xl">
            <h3 className="font-brand font-bold text-2xl mb-6 tracking-wide">Enviar Mensagem</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1 font-brand">Seu Nome</label>
                <input 
                  type="text" 
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 outline-none transition-all"
                  placeholder="Ex: Maria Silva"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-slate-700 mb-1 font-brand">Mensagem</label>
                <textarea 
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:border-[#25D366] focus:ring-2 focus:ring-[#25D366]/20 outline-none transition-all resize-none"
                  placeholder="Gostaria de saber se o dia 15 está livre..."
                  required
                ></textarea>
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-[#25D366] text-white font-bold rounded-xl shadow-lg hover:bg-[#20bd5a] hover:shadow-xl transition-all inline-flex items-center justify-center gap-2"
              >
                <Send size={18} />
                Continuar no WhatsApp
              </button>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;