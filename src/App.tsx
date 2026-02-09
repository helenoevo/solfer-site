import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsSection } from './components/StatsSection';
import { Projects } from './components/Projects';
import { Services } from './components/Services';
import { Footer } from './components/Footer';
import { ContactModal } from './components/ContactModal';

function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);

  const openContact = () => setIsContactOpen(true);
  const closeContact = () => setIsContactOpen(false);

  return (
    <div className="min-h-screen bg-white">
      <Navbar onContactClick={openContact} />
      <Hero />
      <StatsSection />
      <Services />
      <Projects />
      
      {/* CTA Section */}
      <section className="py-24 bg-solfer-gold relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Pronto para construir seu sonho?</h2>
          <p className="text-white/90 text-lg mb-10 max-w-2xl mx-auto">
            Entre em contato conosco hoje para uma consulta gratuita e descubra como podemos transformar sua visão em realidade.
          </p>
          <button 
            onClick={openContact}
            className="bg-white text-solfer-black hover:bg-solfer-black hover:text-white px-10 py-4 text-sm font-bold uppercase tracking-widest transition-all duration-300 shadow-xl"
          >
            Solicitar Orçamento
          </button>
        </div>
      </section>

      <Footer />
      
      <ContactModal isOpen={isContactOpen} onClose={closeContact} />
    </div>
  );
}

export default App;