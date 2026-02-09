import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div id="home" className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop"
          alt="Modern Architecture"
          className="w-full h-full object-cover"
        />
        {/* Overlay - Dark gradient for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <div className="inline-block border-l-4 border-solfer-gold pl-4 mb-6">
             <span className="text-solfer-gold uppercase tracking-[0.2em] text-sm font-semibold">
               Desde o Esboço até ao Executado
             </span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight mb-6">
            Solidez, Precisão Técnica e <span className="text-solfer-gold">Sofisticação</span>.
          </h1>
          
          <p className="text-gray-300 text-lg md:text-xl mb-10 max-w-2xl font-light">
            Transformamos visões em realidade. A SOLFER oferece soluções integradas de arquitetura, construção e interiores com padrões elevados de qualidade.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-solfer-gold hover:bg-white hover:text-solfer-black text-white px-8 py-4 text-sm uppercase tracking-widest transition-all duration-300 font-semibold flex items-center justify-center gap-2 group">
              Iniciar Projeto
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="border border-white text-white hover:bg-white hover:text-black px-8 py-4 text-sm uppercase tracking-widest transition-all duration-300 font-semibold">
              Ver Portfolio
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};