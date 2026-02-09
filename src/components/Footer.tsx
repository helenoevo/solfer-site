import React from 'react';
import { Instagram, Facebook, Phone, Mail, MapPin } from 'lucide-react';

// Componente SVG Simples para o TikTok já que o Lucide pode não ter em todas as versões
const TikTokIcon = ({ className }: { className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

export const Footer: React.FC = () => {
  return (
    <footer className="bg-black text-white border-t border-solfer-gold/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2">
                <img src="/logo.svg" alt="Solfer" className="h-8 w-auto filter invert brightness-0 invert-100 sepia-0 saturate-0" />
                <h2 className="text-2xl font-bold tracking-widest text-white">SOLFER</h2>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Confiança e robustez estrutural. Profissionalismo e rigor técnico. A sua parceira ideal para projetos de alto padrão em Angola.
            </p>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/arqsolfer/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-solfer-gold transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-solfer-gold transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="https://www.tiktok.com/@arqsolfer" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-solfer-gold transition-colors">
                <TikTokIcon className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-solfer-gold uppercase tracking-wider">Menu</h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li><a href="#home" className="hover:text-solfer-gold transition-colors">Início</a></li>
              <li><a href="#about" className="hover:text-solfer-gold transition-colors">A Empresa</a></li>
              <li><a href="#projects" className="hover:text-solfer-gold transition-colors">Projetos Realizados</a></li>
              <li><a href="#services" className="hover:text-solfer-gold transition-colors">Serviços</a></li>
            </ul>
          </div>

          {/* Services List */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-solfer-gold uppercase tracking-wider">Serviços</h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li>Construção Civil</li>
              <li>Arquitetura</li>
              <li>Design de Interiores</li>
              <li>Móveis Planejados</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-6 text-solfer-gold uppercase tracking-wider">Contato</h3>
            <ul className="space-y-4 text-sm text-gray-300">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-solfer-gold shrink-0" />
                <span>Rua do MAT, Talatona<br />Luanda, Angola</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-solfer-gold shrink-0" />
                <div className="flex flex-col">
                    <a href="tel:+244946567019" className="hover:text-white">+244 946 567 019</a>
                    <a href="https://wa.me/244927755819" className="text-xs text-green-500 hover:text-green-400 mt-1">WhatsApp: +244 927 755 819</a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-solfer-gold shrink-0" />
                <a href="mailto:arqsolfer@gmail.com" className="hover:text-white">arqsolfer@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>
      </div>
      
      {/* Copyright */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} SOLFER Arquitetura. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};