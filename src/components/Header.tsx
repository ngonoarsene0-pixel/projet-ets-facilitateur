import { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Accueil', href: '#accueil' },
  { label: 'À Propos', href: '#apropos' },
  { label: 'Nos Services', href: '#services' },
  { label: 'Espace Client', href: '#espace-client' },
  { label: 'Contact', href: '#contact' },
];

function Logo() {
  return (
    <a href="#accueil" className="flex items-center gap-3 group" aria-label="Accueil">
      {/* SVG Icon: building facade + stylized brush */}
      <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
        {/* Building facade */}
        <rect x="4" y="14" width="24" height="24" rx="1" fill="#1A365D" />
        <rect x="7" y="18" width="5" height="5" rx="0.5" fill="#B8860B" />
        <rect x="15" y="18" width="5" height="5" rx="0.5" fill="#B8860B" />
        <rect x="7" y="27" width="5" height="5" rx="0.5" fill="#B8860B" />
        <rect x="15" y="27" width="5" height="5" rx="0.5" fill="#B8860B" />
        {/* Door */}
        <rect x="11" y="30" width="6" height="8" rx="0.5" fill="#F5F7FA" />
        {/* Roof triangle */}
        <polygon points="4,14 16,4 28,14" fill="#B8860B" />
        {/* Brush handle */}
        <rect x="28" y="8" width="3" height="18" rx="1.5" fill="#1A365D" transform="rotate(35 28 8)" />
        {/* Brush head */}
        <rect x="32" y="22" width="6" height="10" rx="2" fill="#B8860B" transform="rotate(35 32 22)" />
      </svg>

      <div className="flex flex-col leading-tight">
        <span className="font-display text-[#1A365D] font-bold text-base tracking-wide leading-none group-hover:text-[#B8860B] transition-colors duration-200">
          ETS FACILITATEUR
        </span>
        <span className="text-[10px] tracking-[0.18em] text-[#B8860B] font-semibold uppercase leading-none mt-0.5">
          D'AUJOURD'HUI SERVICES
        </span>
      </div>
    </a>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeLink, setActiveLink] = useState('#accueil');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (href: string) => {
    setActiveLink(href);
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg border-b border-gray-100'
          : 'bg-white/80 backdrop-blur-sm'
      }`}
    >
      {/* Top bar */}
      <div className="hidden md:block bg-[#1A365D] text-white text-xs py-1.5 px-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <span className="tracking-wide opacity-80">Siège social : Ange Raphael, Douala, Cameroun</span>
          <a href="tel:+237693338925" className="flex items-center gap-1.5 hover:text-[#B8860B] transition-colors">
            <Phone size={12} />
            +237 693 33 89 25 / +237 671 46 13 40
          </a>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Logo />

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_LINKS.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNav(link.href)}
                className={`px-3.5 py-2 text-sm font-medium rounded-md transition-all duration-200 relative group ${
                  activeLink === link.href
                    ? 'text-[#B8860B]'
                    : 'text-[#1A365D] hover:text-[#B8860B]'
                }`}
              >
                {link.label}
                <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-[#B8860B] transition-all duration-200 ${activeLink === link.href ? 'w-4/5' : 'w-0 group-hover:w-4/5'}`} />
              </a>
            ))}
            <a
              href="#contact"
              className="ml-3 px-5 py-2 bg-[#B8860B] text-white text-sm font-semibold rounded-md hover:bg-[#9A700A] transition-all duration-200 shadow-sm hover:shadow-md"
            >
              Devis Gratuit
            </a>
          </nav>

          {/* Mobile menu button */}
          <button
            className="md:hidden p-2 rounded-lg text-[#1A365D] hover:bg-gray-100 transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={`md:hidden transition-all duration-300 overflow-hidden bg-white border-t border-gray-100 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="px-4 py-4 flex flex-col gap-1">
          {NAV_LINKS.map(link => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => handleNav(link.href)}
              className={`px-4 py-3 text-sm font-medium rounded-lg transition-colors ${
                activeLink === link.href
                  ? 'text-[#B8860B] bg-amber-50'
                  : 'text-[#1A365D] hover:text-[#B8860B] hover:bg-amber-50'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 px-4 py-3 bg-[#B8860B] text-white text-sm font-semibold rounded-lg text-center hover:bg-[#9A700A] transition-colors"
          >
            Devis Gratuit
          </a>
        </nav>
      </div>
    </header>
  );
}
