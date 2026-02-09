import React from 'react';
import type { Stat } from '../types';

const stats: Stat[] = [
  { id: 1, value: "500+", label: "Projetos", description: "Entregues com excelência em design e execução." },
  { id: 2, value: "15", label: "Anos de Experiência", description: "Atuando no mercado de alta construção." },
  { id: 3, value: "98%", label: "Clientes Satisfeitos", description: "Confiam em nós e recomendam nossos serviços." },
  { id: 4, value: "100+", label: "Colaboradores", description: "Equipe profissional de arquitetos e engenheiros." },
];

export const StatsSection: React.FC = () => {
  return (
    <section id="about" className="py-20 bg-white relative">
      <div className="absolute top-0 left-0 w-full h-full technical-lines pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-stretch">
          
          {/* Left Side - Large Image */}
          <div className="relative rounded-none overflow-hidden h-[500px] lg:h-auto shadow-xl group">
             <img 
               src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop" 
               alt="Luxury Villa Detail"
               className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
             />
             <div className="absolute top-8 left-8 bg-white/90 backdrop-blur-sm p-4 border-l-4 border-solfer-gold max-w-xs">
                <p className="text-solfer-black font-semibold text-lg">Por que escolher a Solfer?</p>
             </div>
          </div>

          {/* Right Side - Grid of Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {stats.map((stat) => (
              <div 
                key={stat.id} 
                className="bg-solfer-beige/20 p-8 flex flex-col justify-center border border-transparent hover:border-solfer-gold/30 transition-all duration-300 hover:bg-white hover:shadow-lg"
              >
                <h3 className="text-4xl font-bold text-solfer-black mb-2">{stat.value}</h3>
                <h4 className="text-xl font-medium text-solfer-gold mb-4 uppercase tracking-wide">{stat.label}</h4>
                <p className="text-gray-600 font-light text-sm leading-relaxed">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};