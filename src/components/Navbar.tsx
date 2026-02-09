import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onContactClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onContactClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Dynamic classes based on scroll state
  const navClasses = isScrolled 
    ? "bg-white/95 backdrop-blur-sm shadow-md py-2" 
    : "bg-transparent py-6";
  
  const textClasses = isScrolled 
    ? "text-solfer-black" 
    : "text-white";

  const buttonClasses = isScrolled
    ? "bg-solfer-black text-white hover:bg-solfer-gold"
    : "bg-white text-solfer-black hover:bg-solfer-gold hover:text-white";

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${navClasses}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo Section */}
          <div className="flex-shrink-0 flex flex-col justify-center">
            <div className="flex items-center gap-3">
                {}
                <img 
                  src="/logo.png" 
                  alt="SOLFER Logo" 
                  className="h-10 w-auto object-contain"
                  onError={(e) => {
                    // Fallback visual caso a imagem não carregue
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.nextElementSibling?.classList.remove('hidden');
                  }}
                />
                {/* Fallback apenas se a imagem falhar */}
                <div className="hidden flex items-center justify-center w-10 h-10 border-2 border-solfer-gold relative overflow-hidden">
                   <div className="absolute w-full h-[1px] bg-solfer-gold rotate-45"></div>
                   <span className="text-solfer-gold font-bold text-lg">S</span>
                </div>

                <h1 className={`text-2xl font-bold tracking-widest transition-colors duration-300 ${textClasses}`}>
                  ARQ SOLFER
                </h1>
            </div>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              <a href="#home" className={`hover:text-solfer-gold px-3 py-2 text-sm font-medium transition-colors ${textClasses}`}>Início</a>
              <a href="#about" className={`hover:text-solfer-gold px-3 py-2 text-sm font-medium transition-colors ${textClasses}`}>A Empresa</a>
              <a href="#projects" className={`hover:text-solfer-gold px-3 py-2 text-sm font-medium transition-colors ${textClasses}`}>Projetos</a>
              <a href="#services" className={`hover:text-solfer-gold px-3 py-2 text-sm font-medium transition-colors ${textClasses}`}>Serviços</a>
              <button 
                onClick={onContactClick}
                className={`${buttonClasses} px-6 py-2 rounded-none transition-colors duration-300 text-sm tracking-wider uppercase font-semibold`}
              >
                Fale Conosco
              </button>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className={`inline-flex items-center justify-center p-2 rounded-md hover:text-solfer-gold focus:outline-none transition-colors ${textClasses}`}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-solfer-beige absolute w-full top-full left-0 shadow-xl">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#home" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-solfer-black hover:text-solfer-gold">Início</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-solfer-black hover:text-solfer-gold">A Empresa</a>
            <a href="#projects" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-solfer-black hover:text-solfer-gold">Projetos</a>
            <a href="#services" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-base font-medium text-solfer-black hover:text-solfer-gold">Serviços</a>
            <button 
              onClick={() => {
                setIsOpen(false);
                onContactClick();
              }}
              className="w-full text-left bg-solfer-gold text-white px-3 py-3 mt-4 text-base font-medium uppercase"
            >
              Fale Conosco
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};