import EstimateCalculator from './EstimateCalculator';
import ClientSpace from './ClientSpace';
import ContactForm from './ContactForm';
import { Calculator, User, MessageSquare } from 'lucide-react';
import { useState } from 'react';

const TABS = [
  { id: 'calculator', label: 'Simulateur de Devis', icon: Calculator },
  { id: 'client', label: 'Espace Client', icon: User },
  { id: 'contact', label: 'Contact & Devis', icon: MessageSquare },
];

export default function InteractiveSection() {
  const [tab, setTab] = useState('calculator');

  return (
    <section id="espace-client" className="py-24 bg-[#1A365D] relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 rounded-full bg-[#B8860B]/5 -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-white/5 translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-12">
          <span className="inline-block text-[#B8860B] text-xs font-bold tracking-[0.25em] uppercase mb-3">
            Espace Interactif
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Espace Client & Devis
          </h2>
          <div className="flex justify-center mb-5">
            <span className="w-16 h-1 bg-[#B8860B] rounded-full" />
          </div>
          <p className="text-white/50 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            Simulez votre devis en ligne, accédez à votre espace personnel ou envoyez-nous directement votre demande.
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {TABS.map(t => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                  tab === t.id
                    ? 'bg-[#B8860B] text-white shadow-lg shadow-[#B8860B]/30'
                    : 'bg-white/10 text-white/60 hover:bg-white/20 hover:text-white'
                }`}
              >
                <Icon size={16} />
                {t.label}
              </button>
            );
          })}
        </div>

        {/* Panel */}
        <div className="max-w-2xl mx-auto">
          {tab === 'calculator' && <EstimateCalculator />}
          {tab === 'client' && <ClientSpace />}
          {tab === 'contact' && (
            <div id="contact">
              <ContactForm />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
