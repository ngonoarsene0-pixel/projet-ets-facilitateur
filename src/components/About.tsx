import { Award, Users, ShieldCheck, Zap } from 'lucide-react';

const VALUES = [
  {
    icon: Award,
    title: 'Excellence',
    text: 'Produits premium et techniques éprouvées pour des finitions irréprochables.',
  },
  {
    icon: ShieldCheck,
    title: 'Fiabilité',
    text: 'Respect des délais et des budgets convenus, sans surprise.',
  },
  {
    icon: Users,
    title: 'Proximité',
    text: 'Un interlocuteur dédié tout au long de votre projet.',
  },
  {
    icon: Zap,
    title: 'Réactivité',
    text: 'Intervention rapide et flexible selon vos contraintes.',
  },
];

export default function About() {
  return (
    <section id="apropos" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: text */}
          <div>
            <span className="inline-block text-[#B8860B] text-xs font-bold tracking-[0.25em] uppercase mb-3">
              Qui Sommes-Nous
            </span>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1A365D] mb-4 leading-tight">
              Une Entreprise à Votre Service Depuis Plus de 15 Ans
            </h2>
            <div className="w-16 h-1 bg-[#B8860B] rounded-full mb-6" />
            <p className="text-gray-500 leading-relaxed mb-4">
              <strong className="text-[#1A365D]">ETS FACILITATEUR D'AUJOURD'HUI SERVICES</strong> est une entreprise spécialisée dans les travaux de bâtiment, la peinture professionnelle, la décoration et l'entretien immobilier, basée à Douala, au Cameroun.
            </p>
            <p className="text-gray-500 leading-relaxed mb-8">
              Notre expertise couvre l'ensemble du cycle de vie de votre bâtiment, du traitement préventif des remontées d'eau capillaires à la rénovation complète, en passant par les prestations décoratives haut de gamme. Nous intervenons pour les particuliers, les entreprises et les promoteurs immobiliers.
            </p>

            {/* Values grid */}
            <div className="grid grid-cols-2 gap-4">
              {VALUES.map(v => {
                const Icon = v.icon;
                return (
                  <div key={v.title} className="flex gap-3 p-4 rounded-xl bg-[#F5F7FA] hover:bg-amber-50 transition-colors group">
                    <div className="flex-shrink-0 mt-0.5">
                      <Icon size={20} className="text-[#B8860B]" />
                    </div>
                    <div>
                      <p className="font-semibold text-[#1A365D] text-sm mb-0.5">{v.title}</p>
                      <p className="text-gray-400 text-xs leading-relaxed">{v.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Right: visual stats card */}
          <div className="relative">
            {/* Main card */}
            <div className="bg-[#1A365D] rounded-2xl p-8 text-white relative overflow-hidden">
              {/* Decorative bg */}
              <div className="absolute top-0 right-0 w-48 h-48 rounded-full bg-[#B8860B]/10 -translate-y-1/4 translate-x-1/4" />
              <div className="absolute bottom-0 left-0 w-32 h-32 rounded-full bg-white/5 translate-y-1/4 -translate-x-1/4" />

              <div className="relative z-10">
                <p className="text-[#B8860B] text-xs font-bold tracking-widest uppercase mb-6">
                  Nos Chiffres Clés
                </p>

                <div className="grid grid-cols-2 gap-6">
                  {[
                    { value: '15+', label: "Années d'expérience" },
                    { value: '500+', label: 'Projets réalisés' },
                    { value: '98%', label: 'Clients satisfaits' },
                    { value: '50+', label: 'Références actives' },
                  ].map(stat => (
                    <div key={stat.label} className="border border-white/10 rounded-xl p-4 text-center bg-white/5">
                      <p className="font-display text-3xl font-bold text-[#B8860B]">{stat.value}</p>
                      <p className="text-white/50 text-xs mt-1">{stat.label}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <p className="text-white/60 text-sm italic leading-relaxed">
                    "Notre mission : vous offrir des espaces beaux, durables et bien entretenus, avec le sérieux que vous méritez."
                  </p>
                  <p className="mt-2 text-[#B8860B] text-sm font-semibold">— La Direction</p>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-5 -left-5 bg-[#B8860B] text-white px-5 py-3 rounded-xl shadow-xl">
              <p className="text-xs font-bold uppercase tracking-wide">Certifié</p>
              <p className="text-lg font-display font-bold leading-tight">Professionnel</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
