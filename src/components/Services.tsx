import { Paintbrush, Droplets, Wrench, Truck, CheckCircle, ArrowRight } from 'lucide-react';

const SERVICES = [
  {
    icon: Paintbrush,
    title: 'Peinture & Décoration',
    description:
      'Travaux de peinture extérieure et intérieure, rénovations, et finitions haut de gamme. Nous utilisons exclusivement des produits premium pour garantir durabilité et esthétisme.',
    features: [
      'Peinture extérieure & intérieure',
      'Finitions haut de gamme',
      'Revêtements décoratifs',
      'Enduits & textures',
    ],
    color: 'from-blue-50 to-blue-100',
    iconBg: 'bg-blue-100',
    iconColor: 'text-[#1A365D]',
  },
  {
    icon: Droplets,
    title: 'Étanchéité & Traitement',
    description:
      'Traitement technique spécialisé des remontées d\'eau capillaires, isolation et protection des structures contre l\'humidité. Solutions durables pour la pérennité de vos bâtiments.',
    features: [
      'Traitement des remontées capillaires',
      'Isolation hydrofuge',
      'Protection des structures',
      'Ciments hydro & produits spéciaux',
    ],
    color: 'from-amber-50 to-amber-100',
    iconBg: 'bg-amber-100',
    iconColor: 'text-[#B8860B]',
  },
  {
    icon: Wrench,
    title: 'Entretien & Rénovation',
    description:
      'Maintenance complète de bâtiments, travaux de maçonnerie, ciments hydro et rénovations générales. Un partenaire fiable pour l\'entretien régulier de votre patrimoine immobilier.',
    features: [
      'Maintenance préventive',
      'Travaux de maçonnerie',
      'Rénovation générale',
      'Gestion du patrimoine',
    ],
    color: 'from-slate-50 to-slate-100',
    iconBg: 'bg-slate-100',
    iconColor: 'text-[#1A365D]',
  },
  {
    icon: Truck,
    title: 'Prestations & Petits Travaux',
    description:
      'Solutions sur-mesure pour aménagements intérieurs et extérieurs. Montage d\'échafaudages, logistique et transport de matériel de chantier. Flexibilité et réactivité garanties.',
    features: [
      'Aménagements sur-mesure',
      'Montage d\'échafaudages',
      'Transport de matériel',
      'Petits travaux express',
    ],
    color: 'from-emerald-50 to-emerald-100',
    iconBg: 'bg-emerald-100',
    iconColor: 'text-emerald-700',
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-[#F5F7FA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <span className="inline-block text-[#B8860B] text-xs font-bold tracking-[0.25em] uppercase mb-3">
            Notre Expertise
          </span>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-[#1A365D] mb-4">
            Nos Services Professionnels
          </h2>
          <div className="flex justify-center mb-5">
            <span className="w-16 h-1 bg-[#B8860B] rounded-full" />
          </div>
          <p className="text-gray-500 max-w-2xl mx-auto text-base sm:text-lg leading-relaxed">
            Chaque projet est abordé avec rigueur, savoir-faire et les meilleurs matériaux
            pour vous offrir un résultat à la hauteur de vos attentes.
          </p>
        </div>

        {/* Service cards grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {SERVICES.map((service, idx) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                className={`group relative bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-gray-100 overflow-hidden`}
                style={{ animationDelay: `${idx * 100}ms` }}
              >
                {/* Top accent line */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#1A365D] to-[#B8860B] transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />

                {/* Icon */}
                <div className={`inline-flex p-3.5 rounded-xl ${service.iconBg} mb-5`}>
                  <Icon size={26} className={service.iconColor} />
                </div>

                <h3 className="font-display text-xl font-bold text-[#1A365D] mb-3">
                  {service.title}
                </h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-5">
                  {service.description}
                </p>

                {/* Features list */}
                <ul className="space-y-2 mb-6">
                  {service.features.map(feature => (
                    <li key={feature} className="flex items-center gap-2.5 text-sm text-gray-600">
                      <CheckCircle size={15} className="text-[#B8860B] flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B8860B] hover:text-[#9A700A] transition-colors group/link"
                >
                  Demander ce service
                  <ArrowRight size={15} className="group-hover/link:translate-x-1 transition-transform" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA band */}
        <div className="mt-16 rounded-2xl bg-[#1A365D] p-8 sm:p-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-display text-2xl font-bold text-white mb-1">
              Vous avez un projet en tête ?
            </h3>
            <p className="text-white/60 text-sm">
              Contactez-nous pour une consultation gratuite et un devis personnalisé.
            </p>
          </div>
          <a
            href="#espace-client"
            className="flex-shrink-0 inline-flex items-center gap-2 px-7 py-3.5 bg-[#B8860B] text-white font-semibold rounded-lg hover:bg-[#9A700A] transition-all duration-200 shadow-lg hover:shadow-xl whitespace-nowrap"
          >
            Simuler un devis
            <ArrowRight size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
