import { useState, useMemo } from 'react';
import { Calculator, ChevronDown, Info } from 'lucide-react';

const SERVICES = [
  {
    id: 'peinture_int',
    label: 'Peinture Intérieure',
    baseRate: 3500,
    unit: 'm²',
    description: 'Peinture murale intérieure avec sous-couche, 2 couches finition',
  },
  {
    id: 'peinture_ext',
    label: 'Peinture Extérieure',
    baseRate: 4500,
    unit: 'm²',
    description: 'Peinture façade extérieure, préparation et protection UV incluses',
  },
  {
    id: 'etancheite',
    label: 'Étanchéité & Traitement Hydrofuge',
    baseRate: 6500,
    unit: 'm²',
    description: 'Traitement remontées capillaires, produits spéciaux imperméabilisants',
  },
  {
    id: 'renovation',
    label: 'Entretien & Rénovation Générale',
    baseRate: 5000,
    unit: 'm²',
    description: 'Maçonnerie, enduits, réparations et rénovations bâtiment',
  },
  {
    id: 'decoration',
    label: 'Décoration & Travaux Décoratifs',
    baseRate: 7500,
    unit: 'm²',
    description: 'Revêtements décoratifs, textures, stucco et finitions premium',
  },
  {
    id: 'petits_travaux',
    label: 'Petits Travaux & Aménagements',
    baseRate: 4000,
    unit: 'forfait',
    description: 'Montage échafaudages, logistique, aménagements sur-mesure',
  },
];

const FINISH_OPTIONS = [
  { id: 'standard', label: 'Standard', multiplier: 1.0 },
  { id: 'premium', label: 'Premium', multiplier: 1.3 },
  { id: 'luxe', label: 'Luxe', multiplier: 1.6 },
];

function formatXAF(amount: number) {
  return new Intl.NumberFormat('fr-FR', {
    style: 'currency',
    currency: 'XAF',
    maximumFractionDigits: 0,
  }).format(amount);
}

export default function EstimateCalculator() {
  const [serviceId, setServiceId] = useState('peinture_int');
  const [area, setArea] = useState<string>('');
  const [finish, setFinish] = useState('standard');
  const [calculated, setCalculated] = useState(false);

  const selectedService = SERVICES.find(s => s.id === serviceId)!;
  const selectedFinish = FINISH_OPTIONS.find(f => f.id === finish)!;

  const estimate = useMemo(() => {
    const numArea = parseFloat(area) || 0;
    if (numArea <= 0) return null;

    const mainAmount = selectedService.baseRate * numArea * selectedFinish.multiplier;
    const materials = mainAmount * 0.35;
    const labor = mainAmount * 0.55;
    const overhead = mainAmount * 0.10;
    const tva = mainAmount * 0.1925;
    const total = mainAmount + tva;

    return { mainAmount, materials, labor, overhead, tva, total, numArea };
  }, [serviceId, area, finish, selectedService, selectedFinish]);

  const handleCalculate = () => {
    if (estimate) setCalculated(true);
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="bg-[#1A365D] px-6 py-5 flex items-center gap-3">
        <div className="p-2 bg-[#B8860B]/20 rounded-lg">
          <Calculator size={20} className="text-[#B8860B]" />
        </div>
        <div>
          <h3 className="text-white font-bold text-lg">Simulateur de Devis en Ligne</h3>
          <p className="text-white/50 text-xs">Estimation instantanée — non contractuelle</p>
        </div>
      </div>

      <div className="p-6 space-y-5">
        {/* Service selector */}
        <div>
          <label className="block text-xs font-semibold text-[#1A365D] mb-1.5 tracking-wide uppercase">
            Type de Prestation
          </label>
          <div className="relative">
            <select
              value={serviceId}
              onChange={e => { setServiceId(e.target.value); setCalculated(false); }}
              className="w-full appearance-none pl-4 pr-10 py-3 border border-gray-200 rounded-xl text-sm text-[#1A365D] bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#B8860B]/40 focus:border-[#B8860B] transition-all"
            >
              {SERVICES.map(s => (
                <option key={s.id} value={s.id}>{s.label}</option>
              ))}
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
          </div>
          <p className="mt-1.5 text-xs text-gray-400 flex items-start gap-1">
            <Info size={12} className="mt-0.5 flex-shrink-0" />
            {selectedService.description}
          </p>
        </div>

        {/* Area input */}
        <div>
          <label className="block text-xs font-semibold text-[#1A365D] mb-1.5 tracking-wide uppercase">
            Surface estimée ({selectedService.unit === 'm²' ? 'm²' : 'quantité'})
          </label>
          <div className="relative">
            <input
              type="number"
              min="1"
              max="10000"
              value={area}
              onChange={e => { setArea(e.target.value); setCalculated(false); }}
              placeholder={selectedService.unit === 'm²' ? 'Ex : 80' : 'Ex : 1'}
              className="w-full pl-4 pr-16 py-3 border border-gray-200 rounded-xl text-sm text-[#1A365D] bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#B8860B]/40 focus:border-[#B8860B] transition-all placeholder-gray-300"
            />
            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400 font-medium">
              {selectedService.unit}
            </span>
          </div>
        </div>

        {/* Finish level */}
        <div>
          <label className="block text-xs font-semibold text-[#1A365D] mb-1.5 tracking-wide uppercase">
            Niveau de Finition
          </label>
          <div className="grid grid-cols-3 gap-2">
            {FINISH_OPTIONS.map(opt => (
              <button
                key={opt.id}
                onClick={() => { setFinish(opt.id); setCalculated(false); }}
                className={`py-2.5 px-3 rounded-xl text-sm font-medium border transition-all duration-150 ${
                  finish === opt.id
                    ? 'bg-[#1A365D] text-white border-[#1A365D]'
                    : 'bg-[#F5F7FA] text-gray-500 border-gray-200 hover:border-[#1A365D]/30'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Calculate button */}
        <button
          onClick={handleCalculate}
          disabled={!estimate}
          className="w-full py-3.5 bg-[#B8860B] text-white font-semibold rounded-xl hover:bg-[#9A700A] disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
        >
          <Calculator size={18} />
          Calculer l'Estimation
        </button>

        {/* Results */}
        {calculated && estimate && (
          <div className="rounded-xl border border-[#B8860B]/30 bg-amber-50 overflow-hidden">
            <div className="px-5 py-3 bg-[#B8860B]/10 border-b border-[#B8860B]/20">
              <p className="text-xs font-bold text-[#B8860B] uppercase tracking-wide">
                Détail de l'Estimation — {estimate.numArea} {selectedService.unit}
              </p>
            </div>
            <div className="px-5 py-4 space-y-2">
              {[
                { label: 'Fournitures & Matériaux', value: estimate.materials },
                { label: 'Main d\'œuvre', value: estimate.labor },
                { label: 'Frais généraux', value: estimate.overhead },
                { label: 'TVA (19,25%)', value: estimate.tva },
              ].map(item => (
                <div key={item.label} className="flex justify-between text-sm">
                  <span className="text-gray-500">{item.label}</span>
                  <span className="font-medium text-[#1A365D]">{formatXAF(item.value)}</span>
                </div>
              ))}
              <div className="pt-2 mt-2 border-t border-[#B8860B]/30 flex justify-between items-baseline">
                <span className="font-bold text-[#1A365D]">TOTAL TTC</span>
                <span className="font-display font-bold text-xl text-[#B8860B]">
                  {formatXAF(estimate.total)}
                </span>
              </div>
            </div>
            <div className="px-5 pb-4">
              <p className="text-[10px] text-gray-400 italic">
                * Cette estimation est indicative. Le devis définitif sera établi après visite technique gratuite.
              </p>
              <a
                href="#contact"
                className="mt-3 w-full py-2.5 bg-[#1A365D] text-white text-sm font-semibold rounded-lg hover:bg-[#162d52] transition-colors flex items-center justify-center gap-2"
              >
                Confirmer et demander un devis officiel
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
