import { Phone, Mail, MapPin, Building2, FileText } from 'lucide-react';

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <svg width="38" height="38" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="14" width="24" height="24" rx="1" fill="#F5F7FA" opacity="0.9" />
        <rect x="7" y="18" width="5" height="5" rx="0.5" fill="#B8860B" />
        <rect x="15" y="18" width="5" height="5" rx="0.5" fill="#B8860B" />
        <rect x="7" y="27" width="5" height="5" rx="0.5" fill="#B8860B" />
        <rect x="15" y="27" width="5" height="5" rx="0.5" fill="#B8860B" />
        <rect x="11" y="30" width="6" height="8" rx="0.5" fill="#1A365D" />
        <polygon points="4,14 16,4 28,14" fill="#B8860B" />
        <rect x="28" y="8" width="3" height="18" rx="1.5" fill="#F5F7FA" opacity="0.8" transform="rotate(35 28 8)" />
        <rect x="32" y="22" width="6" height="10" rx="2" fill="#B8860B" transform="rotate(35 32 22)" />
      </svg>
      <div className="flex flex-col leading-tight">
        <span className="font-display text-white font-bold text-sm tracking-wide">ETS FACILITATEUR</span>
        <span className="text-[10px] tracking-[0.15em] text-[#B8860B] font-semibold uppercase">D'AUJOURD'HUI SERVICES</span>
      </div>
    </div>
  );
}

const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À Propos', href: '#apropos' },
  { label: 'Nos Services', href: '#services' },
  { label: 'Espace Client', href: '#espace-client' },
  { label: 'Contact', href: '#contact' },
];

const SERVICES = [
  'Peinture & Décoration',
  'Étanchéité & Traitement',
  'Entretien & Rénovation',
  'Prestations & Petits Travaux',
];

export default function Footer() {
  return (
    <footer className="bg-[#1A365D] text-white">
      {/* Main footer grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Col 1: Brand */}
          <div className="lg:col-span-1">
            <Logo />
            <p className="mt-4 text-white/50 text-sm leading-relaxed">
              Votre partenaire de confiance pour tous vos travaux de bâtiment, peinture, décoration et entretien à Douala, Cameroun.
            </p>
            <div className="mt-5 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-xs text-emerald-300 font-medium">Disponible — Contactez-nous</span>
            </div>
          </div>

          {/* Col 2: Navigation */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 tracking-wide uppercase">Navigation</h4>
            <ul className="space-y-2.5">
              {NAV_LINKS.map(link => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/50 text-sm hover:text-[#B8860B] transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-0 h-px bg-[#B8860B] group-hover:w-3 transition-all duration-200" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Services */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 tracking-wide uppercase">Nos Services</h4>
            <ul className="space-y-2.5">
              {SERVICES.map(s => (
                <li key={s}>
                  <a
                    href="#services"
                    className="text-white/50 text-sm hover:text-[#B8860B] transition-colors flex items-center gap-1.5 group"
                  >
                    <span className="w-0 h-px bg-[#B8860B] group-hover:w-3 transition-all duration-200" />
                    {s}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Legal */}
          <div>
            <h4 className="text-sm font-bold text-white mb-4 tracking-wide uppercase">Coordonnées</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin size={15} className="text-[#B8860B] mt-0.5 flex-shrink-0" />
                <span className="text-white/50 text-sm leading-relaxed">
                  Ange Raphael, à côté de la pharmacie de l'ESSEC, Douala, Cameroun
                  <br />
                  <span className="text-white/30">BP : 12813 — Douala</span>
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={15} className="text-[#B8860B] flex-shrink-0" />
                <div>
                  <a href="tel:+237693338925" className="text-white/50 text-sm hover:text-[#B8860B] transition-colors block">
                    +237 693 33 89 25
                  </a>
                  <a href="tel:+237671461340" className="text-white/50 text-sm hover:text-[#B8860B] transition-colors block">
                    +237 671 46 13 40
                  </a>
                </div>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={15} className="text-[#B8860B] flex-shrink-0" />
                <a href="mailto:facilitateur@yahoo.fr" className="text-white/50 text-sm hover:text-[#B8860B] transition-colors">
                  facilitateur@yahoo.fr/ ngonoarsene0@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Legal bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-3 text-white/30 text-xs flex-wrap justify-center sm:justify-start">
            <span className="flex items-center gap-1.5">
              <Building2 size={12} />
              ETS FACILITATEUR D'AUJOURD'HUI SERVICES
            </span>
            <span className="text-white/15">|</span>
            <span className="flex items-center gap-1.5">
              <FileText size={12} />
              No Contr. : P098617865932B
            </span>
          </div>
          <p className="text-white/25 text-xs text-center sm:text-right">
            © 2026 ETS FACILITATEUR D'AUJOURD'HUI SERVICES. Tous droits réservés.
          </p>
        </div>
      </div>
    </footer>
  );
}
