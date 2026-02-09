import React from 'react';
import { PencilRuler, Hammer, Sofa, LayoutDashboard } from 'lucide-react';

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-solfer-dark text-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: `radial-gradient(#C9A24D 1px, transparent 1px)`,
        backgroundSize: '20px 20px'
      }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <span className="text-solfer-gold uppercase tracking-widest text-sm font-semibold">O que fazemos</span>
          <h2 className="text-4xl font-bold mt-2">Soluções Integradas</h2>
          <div className="w-24 h-1 bg-solfer-gold mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Construção Civil */}
          <div className="group p-6 border border-gray-700 hover:border-solfer-gold transition-colors duration-300 bg-white/5 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-solfer-gold/10 flex items-center justify-center rounded-full mb-6 group-hover:bg-solfer-gold transition-colors duration-300">
              <Hammer className="w-8 h-8 text-solfer-gold group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">Construção Civil</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Gerenciamento e execução de obras com rigor técnico, cumprimento de prazos e controle de qualidade superior.
            </p>
          </div>

          {/* Arquitetura */}
          <div className="group p-6 border border-gray-700 hover:border-solfer-gold transition-colors duration-300 bg-white/5 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-solfer-gold/10 flex items-center justify-center rounded-full mb-6 group-hover:bg-solfer-gold transition-colors duration-300">
              <PencilRuler className="w-8 h-8 text-solfer-gold group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">Arquitetura</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Projetos arquitetônicos residenciais e comerciais, focados na funcionalidade, estética e sustentabilidade.
            </p>
          </div>

          {/* Design de Interior */}
          <div className="group p-6 border border-gray-700 hover:border-solfer-gold transition-colors duration-300 bg-white/5 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-solfer-gold/10 flex items-center justify-center rounded-full mb-6 group-hover:bg-solfer-gold transition-colors duration-300">
              <Sofa className="w-8 h-8 text-solfer-gold group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">Design de Interior</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Harmonização de espaços, seleção de materiais e decoração para criar ambientes únicos e sofisticados.
            </p>
          </div>

           {/* Móveis Planejados */}
           <div className="group p-6 border border-gray-700 hover:border-solfer-gold transition-colors duration-300 bg-white/5 flex flex-col items-center text-center">
            <div className="w-16 h-16 bg-solfer-gold/10 flex items-center justify-center rounded-full mb-6 group-hover:bg-solfer-gold transition-colors duration-300">
              <LayoutDashboard className="w-8 h-8 text-solfer-gold group-hover:text-white" />
            </div>
            <h3 className="text-xl font-bold mb-4 text-white">Móveis Planejados</h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Soluções personalizadas em marcenaria de alto padrão para otimizar espaços com elegância e praticidade.
            </p>
          </div>

        </div>
        
        <div className="mt-12 text-center">
            <a href="#contact" className="inline-block border border-solfer-gold text-solfer-gold hover:bg-solfer-gold hover:text-white px-8 py-3 uppercase text-sm font-bold tracking-wider transition-all duration-300">
              Solicitar Orçamento
            </a>
        </div>
      </div>
    </section>
  );
};