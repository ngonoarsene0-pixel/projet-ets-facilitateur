import { ArrowRight, ChevronDown } from 'lucide-react';

export default function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex items-center overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #1A365D 0%, #1e4080 40%, #2a5298 100%)',
      }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Decorative circles */}
      <div className="absolute top-20 right-10 w-80 h-80 rounded-full border border-white/10 hidden lg:block" />
      <div className="absolute top-40 right-32 w-48 h-48 rounded-full border border-[#B8860B]/20 hidden lg:block" />
      <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full bg-[#B8860B]/5 hidden lg:block" />

      {/* Right visual: stylized building */}
      <div className="absolute right-0 bottom-0 top-0 w-1/2 hidden xl:flex items-end justify-center overflow-hidden opacity-10">
        <svg viewBox="0 0 500 600" className="h-full" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect x="100" y="150" width="300" height="450" fill="white" />
          <rect x="120" y="180" width="40" height="55" fill="#1A365D" />
          <rect x="180" y="180" width="40" height="55" fill="#1A365D" />
          <rect x="240" y="180" width="40" height="55" fill="#1A365D" />
          <rect x="300" y="180" width="40" height="55" fill="#1A365D" />
          <rect x="120" y="260" width="40" height="55" fill="#1A365D" />
          <rect x="180" y="260" width="40" height="55" fill="#1A365D" />
          <rect x="240" y="260" width="40" height="55" fill="#1A365D" />
          <rect x="300" y="260" width="40" height="55" fill="#1A365D" />
          <rect x="120" y="340" width="40" height="55" fill="#1A365D" />
          <rect x="180" y="340" width="40" height="55" fill="#1A365D" />
          <rect x="240" y="340" width="40" height="55" fill="#1A365D" />
          <rect x="300" y="340" width="40" height="55" fill="#1A365D" />
          <rect x="180" y="440" width="80" height="160" fill="#1A365D" />
          <polygon points="100,150 250,50 400,150" fill="white" />
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20">
        <div className="max-w-3xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[#B8860B]/50 bg-[#B8860B]/10 mb-8">
            <span className="w-2 h-2 rounded-full bg-[#B8860B] animate-pulse" />
            <span className="text-[#B8860B] text-xs font-semibold tracking-widest uppercase">
              Entreprise Professionnelle · Douala, Cameroun
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
            Votre Partenaire de{' '}
            <span className="text-[#B8860B] relative">
              Confiance
              <svg className="absolute -bottom-1 left-0 w-full" height="6" viewBox="0 0 200 6" fill="none">
                <path d="M0 5 Q50 1 100 5 Q150 9 200 5" stroke="#B8860B" strokeWidth="2" fill="none" />
              </svg>
            </span>
            {' '}pour le Bâtiment
          </h1>

          <p className="text-white/80 text-lg sm:text-xl leading-relaxed mb-8 max-w-2xl">
            Experts en <strong className="text-white">Peinture professionnelle</strong>,{' '}
            <strong className="text-white">Décoration</strong>,{' '}
            <strong className="text-white">Entretien</strong>,{' '}
            <strong className="text-white">Traitement des remontées d'eau capillaires</strong>{' '}
            (Étanchéité), et <strong className="text-white">Travaux Décoratifs</strong> de haute qualité.
          </p>

          {/* Stats row */}
          <div className="flex flex-wrap gap-6 mb-10">
            {[
              { value: '15+', label: "Années d'expérience" },
              { value: '500+', label: 'Projets réalisés' },
              { value: '100%', label: 'Satisfaction client' },
            ].map(stat => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-3xl font-bold text-[#B8860B] font-display">{stat.value}</span>
                <span className="text-white/60 text-xs mt-0.5">{stat.label}</span>
              </div>
            ))}
          </div>

          {/* CTA buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#B8860B] text-white font-semibold rounded-lg hover:bg-[#9A700A] transition-all duration-200 shadow-lg hover:shadow-xl hover:-translate-y-0.5 group"
            >
              Demander un Devis
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center gap-2 px-7 py-3.5 border border-white/40 text-white font-semibold rounded-lg hover:border-white/80 hover:bg-white/10 transition-all duration-200"
            >
              Explorer nos Services
            </a>
          </div>
        </div>
      </div>

      {/* Scroll cue */}
      <a
        href="#apropos"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40 hover:text-white/70 transition-colors group"
        aria-label="Défiler vers le bas"
      >
        <span className="text-xs tracking-widest uppercase">Défiler</span>
        <ChevronDown size={20} className="animate-bounce" />
      </a>
    </section>
  );
}
