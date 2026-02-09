import React, { useState, useEffect } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

  // Handle animation timing
  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
      document.body.style.overflow = 'hidden'; // Prevent scrolling
    } else {
      const timer = setTimeout(() => setIsVisible(false), 300);
      document.body.style.overflow = 'unset';
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('submitting');
    
    // Simulate API call
    setTimeout(() => {
      setFormState('success');
      // Reset form after delay
      setTimeout(() => {
        onClose();
        setTimeout(() => setFormState('idle'), 300);
      }, 2000);
    }, 1500);
  };

  if (!isVisible && !isOpen) return null;

  return (
    <div className={`fixed inset-0 z-[100] flex items-center justify-center transition-opacity duration-300 ${isOpen ? 'opacity-100' : 'opacity-0'}`}>
      
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-solfer-black/90 backdrop-blur-md"
        onClick={onClose}
      ></div>

      {/* Modal Content */}
      <div className={`relative bg-white w-full max-w-4xl mx-4 md:mx-auto shadow-2xl overflow-hidden transition-all duration-500 transform ${isOpen ? 'translate-y-0 scale-100' : 'translate-y-8 scale-95'}`}>
        
        <div className="flex flex-col md:flex-row h-full md:min-h-[600px]">
          
          {/* Left Side - Info */}
          <div className="bg-solfer-black p-10 md:w-2/5 flex flex-col justify-between relative overflow-hidden text-white">
            <div className="absolute top-0 left-0 w-full h-full opacity-10" 
                 style={{ backgroundImage: 'radial-gradient(#C9A24D 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
            </div>
            
            <div className="relative z-10">
              <span className="text-solfer-gold text-xs font-bold tracking-[0.2em] uppercase">Contato</span>
              <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-6">Vamos Construir Juntos?</h2>
              <p className="text-gray-400 font-light leading-relaxed">
                Preencha o formulário e nossa equipe de especialistas entrará em contato para discutir seu próximo projeto de alto padrão.
              </p>
            </div>

            <div className="relative z-10 mt-10 space-y-6 text-sm">
              <div>
                <p className="text-solfer-gold uppercase text-xs tracking-wider mb-1">Telefone / WhatsApp</p>
                <p>+244 946 567 019</p>
                <p className="text-gray-400 text-xs mt-1">+244 927 755 819</p>
              </div>
              <div>
                <p className="text-solfer-gold uppercase text-xs tracking-wider mb-1">Email</p>
                <p>arqsolfer@gmail.com</p>
              </div>
              <div>
                <p className="text-solfer-gold uppercase text-xs tracking-wider mb-1">Endereço</p>
                <p>Rua do MAT, Talatona</p>
                <p>Luanda, Angola</p>
              </div>
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="bg-white p-10 md:w-3/5 relative">
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 text-gray-400 hover:text-solfer-black transition-colors"
            >
              <X size={24} />
            </button>

            {formState === 'success' ? (
              <div className="h-full flex flex-col items-center justify-center text-center animate-fade-in">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                  <Check className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-2xl font-bold text-solfer-black mb-2">Mensagem Enviada!</h3>
                <p className="text-gray-500">Agradecemos o contato. Retornaremos em breve.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-8 space-y-8">
                <div className="group">
                  <input 
                    type="text" 
                    required 
                    placeholder=" "
                    className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-solfer-gold peer transition-colors"
                  />
                  <label className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-solfer-gold peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                    Seu Nome
                  </label>
                </div>

                <div className="group">
                  <input 
                    type="email" 
                    required 
                    placeholder=" "
                    className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-solfer-gold peer transition-colors"
                  />
                  <label className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-solfer-gold peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                    Seu Email
                  </label>
                </div>

                <div className="group">
                  <select 
                    className="block py-2.5 px-0 w-full text-sm text-gray-500 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-solfer-gold peer transition-colors"
                  >
                    <option value="" disabled selected>Selecione o interesse</option>
                    <option value="construcao">Construção Civil</option>
                    <option value="arquitetura">Arquitetura</option>
                    <option value="interiores">Design de Interior</option>
                    <option value="moveis">Móveis Planejados</option>
                    <option value="outros">Outros</option>
                  </select>
                </div>

                <div className="group">
                  <textarea 
                    rows={3}
                    placeholder=" "
                    className="block py-2.5 px-0 w-full text-sm text-gray-900 bg-transparent border-0 border-b-2 border-gray-300 appearance-none focus:outline-none focus:ring-0 focus:border-solfer-gold peer transition-colors resize-none"
                  ></textarea>
                  <label className="peer-focus:font-medium absolute text-sm text-gray-500 duration-300 transform -translate-y-6 scale-75 top-3 -z-10 origin-[0] peer-focus:left-0 peer-focus:text-solfer-gold peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6">
                    Mensagem (Opcional)
                  </label>
                </div>

                <div className="pt-4">
                  <button 
                    type="submit"
                    disabled={formState === 'submitting'}
                    className="w-full bg-solfer-black text-white py-4 px-6 flex items-center justify-center gap-2 uppercase tracking-widest text-sm font-bold hover:bg-solfer-gold transition-colors duration-300 disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {formState === 'submitting' ? 'Enviando...' : (
                      <>
                        Enviar Solicitação
                        <ArrowRight size={16} />
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};