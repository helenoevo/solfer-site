import React from 'react';
import { MapPin, BedDouble, Ruler } from 'lucide-react';
import type { Project } from '../types';

const projects: Project[] = [
  {
    id: 1,
    title: "Residência Contemporânea",
    category: "Construção",
    location: "São Paulo, SP",
    area: "450 m²",
    bedrooms: 4,
    imageUrl: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?q=80&w=2070&auto=format&fit=crop"
  },
  {
    id: 2,
    title: "Casa de Veraneio",
    category: "Arquitetura",
    location: "Búzios, RJ",
    area: "320 m²",
    bedrooms: 5,
    imageUrl: "https://images.unsplash.com/photo-1600210492493-0946911123ea?q=80&w=1974&auto=format&fit=crop"
  },
  {
    id: 3,
    title: "Loft Industrial",
    category: "Interior",
    location: "Curitiba, PR",
    area: "180 m²",
    bedrooms: 2,
    imageUrl: "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2000&auto=format&fit=crop"
  }
];

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-4xl font-bold text-solfer-black mb-4">Nossos Projetos</h2>
            <div className="h-1 w-20 bg-solfer-gold"></div>
          </div>
          <p className="hidden md:block text-gray-500 max-w-sm text-right text-sm">
            Do design conceitual à entrega das chaves, garantindo qualidade em cada etapa.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <div key={project.id} className="group bg-white hover:shadow-2xl transition-all duration-300 border-b-2 border-transparent hover:border-solfer-gold">
              {/* Image Container */}
              <div className="relative overflow-hidden h-64 sm:h-80">
                <img 
                  src={project.imageUrl} 
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 left-4 bg-solfer-black text-white text-xs px-3 py-1 uppercase tracking-wider">
                  {project.category}
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-solfer-black mb-2 group-hover:text-solfer-gold transition-colors">
                  {project.title}
                </h3>
                
                <div className="flex items-center text-gray-500 text-sm mb-6">
                  <MapPin className="w-4 h-4 mr-2 text-solfer-gold" />
                  {project.location}
                </div>

                {/* Specs */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                     <BedDouble className="w-4 h-4" />
                     <span>{project.bedrooms} Quartos</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                     <Ruler className="w-4 h-4" />
                     <span>{project.area}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center">
             <button className="bg-transparent border-2 border-solfer-black text-solfer-black hover:bg-solfer-black hover:text-white px-10 py-3 uppercase tracking-widest font-semibold transition-all duration-300">
                Ver Todos os Projetos
             </button>
        </div>
      </div>
    </section>
  );
};