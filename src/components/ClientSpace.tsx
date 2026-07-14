import { useState } from 'react';
import {
  LayoutDashboard, FileText, Truck, CheckCircle2, Clock, AlertCircle,
  Download, Eye, Plus, LogIn,
} from 'lucide-react';

type RequestStatus = 'en_attente' | 'en_cours' | 'termine';

interface ServiceRequest {
  id: string;
  ref: string;
  service: string;
  date: string;
  status: RequestStatus;
  amount: string;
}

const DEMO_REQUESTS: ServiceRequest[] = [
  {
    id: '1',
    ref: 'DEV-2026-0041',
    service: 'Peinture Intérieure — 120 m²',
    date: '08 Jul 2026',
    status: 'en_cours',
    amount: '840 000 XAF',
  },
  {
    id: '2',
    ref: 'DEV-2026-0035',
    service: 'Traitement Hydrofuge Façade',
    date: '21 Jun 2026',
    status: 'termine',
    amount: '1 200 000 XAF',
  },
  {
    id: '3',
    ref: 'DEV-2026-0029',
    service: 'Rénovation Générale — 3 pièces',
    date: '03 Jun 2026',
    status: 'en_attente',
    amount: 'En cours d\'évaluation',
  },
];

const STATUS_CONFIG: Record<RequestStatus, { label: string; color: string; icon: typeof CheckCircle2 }> = {
  en_attente: { label: 'En attente', color: 'bg-amber-100 text-amber-700', icon: Clock },
  en_cours: { label: 'En cours', color: 'bg-blue-100 text-blue-700', icon: Truck },
  termine: { label: 'Terminé', color: 'bg-emerald-100 text-emerald-700', icon: CheckCircle2 },
};

const TABS = [
  { id: 'dashboard', label: 'Tableau de Bord', icon: LayoutDashboard },
  { id: 'requests', label: 'Mes Demandes', icon: FileText },
];

export default function ClientSpace() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [loggedIn, setLoggedIn] = useState(false);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [loginError, setLoginError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginForm.email && loginForm.password) {
      setLoggedIn(true);
      setLoginError('');
    } else {
      setLoginError('Veuillez remplir tous les champs.');
    }
  };

  if (!loggedIn) {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-[#1A365D] px-6 py-5 flex items-center gap-3">
          <div className="p-2 bg-[#B8860B]/20 rounded-lg">
            <LogIn size={20} className="text-[#B8860B]" />
          </div>
          <div>
            <h3 className="text-white font-bold text-lg">Espace Client</h3>
            <p className="text-white/50 text-xs">Connectez-vous pour accéder à votre espace</p>
          </div>
        </div>

        <div className="p-6">
          {/* Demo banner */}
          <div className="mb-5 p-3 rounded-xl bg-amber-50 border border-amber-200 flex items-start gap-2">
            <AlertCircle size={15} className="text-[#B8860B] mt-0.5 flex-shrink-0" />
            <p className="text-xs text-amber-700">
              <strong>Mode démonstration :</strong> entrez n'importe quel email et mot de passe pour explorer l'espace client.
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-[#1A365D] mb-1.5 uppercase tracking-wide">
                Adresse Email
              </label>
              <input
                type="email"
                value={loginForm.email}
                onChange={e => setLoginForm(f => ({ ...f, email: e.target.value }))}
                placeholder="votre@email.com"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#B8860B]/40 focus:border-[#B8860B] placeholder-gray-300 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#1A365D] mb-1.5 uppercase tracking-wide">
                Mot de Passe
              </label>
              <input
                type="password"
                value={loginForm.password}
                onChange={e => setLoginForm(f => ({ ...f, password: e.target.value }))}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm bg-[#F5F7FA] focus:outline-none focus:ring-2 focus:ring-[#B8860B]/40 focus:border-[#B8860B] placeholder-gray-300 transition-all"
              />
            </div>
            {loginError && (
              <p className="text-red-500 text-xs">{loginError}</p>
            )}
            <button
              type="submit"
              className="w-full py-3.5 bg-[#B8860B] text-white font-semibold rounded-xl hover:bg-[#9A700A] transition-all shadow-md flex items-center justify-center gap-2"
            >
              <LogIn size={16} />
              Se Connecter
            </button>
          </form>

          <p className="mt-4 text-center text-xs text-gray-400">
            Pas encore client ?{' '}
            <a href="#contact" className="text-[#B8860B] hover:underline font-medium">
              Contactez-nous pour créer votre espace
            </a>
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      {/* Header */}
      <div className="bg-[#1A365D] px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#B8860B] flex items-center justify-center text-white font-bold text-lg">
            C
          </div>
          <div>
            <p className="text-white font-semibold text-sm">Client Démo</p>
            <p className="text-white/50 text-xs">{loginForm.email || 'demo@client.com'}</p>
          </div>
        </div>
        <button
          onClick={() => setLoggedIn(false)}
          className="text-white/40 hover:text-white/80 text-xs transition-colors"
        >
          Déconnexion
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-100">
        {TABS.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 py-3.5 text-xs font-semibold transition-all ${
                activeTab === tab.id
                  ? 'text-[#B8860B] border-b-2 border-[#B8860B] bg-amber-50/50'
                  : 'text-gray-400 hover:text-[#1A365D] hover:bg-gray-50'
              }`}
            >
              <Icon size={15} />
              {tab.label}
            </button>
          );
        })}
      </div>

      <div className="p-5">
        {activeTab === 'dashboard' && (
          <div className="space-y-4">
            {/* Summary cards */}
            <div className="grid grid-cols-3 gap-3">
              {[
                { label: 'Demandes totales', value: '3', color: 'text-[#1A365D]', bg: 'bg-blue-50' },
                { label: 'En cours', value: '1', color: 'text-blue-600', bg: 'bg-blue-50' },
                { label: 'Terminés', value: '1', color: 'text-emerald-600', bg: 'bg-emerald-50' },
              ].map(c => (
                <div key={c.label} className={`${c.bg} rounded-xl p-3 text-center`}>
                  <p className={`font-display text-2xl font-bold ${c.color}`}>{c.value}</p>
                  <p className="text-[10px] text-gray-500 mt-0.5 leading-tight">{c.label}</p>
                </div>
              ))}
            </div>

            {/* Latest request */}
            <div className="rounded-xl border border-gray-100 overflow-hidden">
              <div className="px-4 py-2.5 bg-gray-50 flex justify-between items-center">
                <span className="text-xs font-semibold text-[#1A365D]">Dernière Demande</span>
                <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${STATUS_CONFIG.en_cours.color}`}>
                  <Truck size={10} />
                  En cours
                </span>
              </div>
              <div className="px-4 py-3">
                <p className="font-semibold text-sm text-[#1A365D]">DEV-2026-0041</p>
                <p className="text-xs text-gray-500 mt-0.5">Peinture Intérieure — 120 m²</p>
                <p className="text-xs text-[#B8860B] font-semibold mt-1">840 000 XAF</p>
              </div>
            </div>

            {/* Progress tracker */}
            <div className="rounded-xl border border-gray-100 p-4">
              <p className="text-xs font-semibold text-[#1A365D] mb-3">Avancement du Chantier</p>
              <div className="space-y-2">
                {[
                  { step: 'Devis approuvé', done: true },
                  { step: 'Matériaux commandés', done: true },
                  { step: 'Travaux démarrés', done: true },
                  { step: 'Contrôle qualité', done: false },
                  { step: 'Livraison finale', done: false },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-2.5">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 ${item.done ? 'bg-[#B8860B]' : 'bg-gray-100 border border-gray-200'}`}>
                      {item.done && <CheckCircle2 size={12} className="text-white" />}
                    </div>
                    <span className={`text-xs ${item.done ? 'text-[#1A365D] font-medium' : 'text-gray-400'}`}>{item.step}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="space-y-3">
            <div className="flex justify-between items-center mb-1">
              <p className="text-xs text-gray-400">{DEMO_REQUESTS.length} demandes trouvées</p>
              <a href="#contact" className="inline-flex items-center gap-1 text-xs font-semibold text-[#B8860B] hover:underline">
                <Plus size={12} />
                Nouvelle demande
              </a>
            </div>
            {DEMO_REQUESTS.map(req => {
              const cfg = STATUS_CONFIG[req.status];
              const StatusIcon = cfg.icon;
              return (
                <div key={req.id} className="rounded-xl border border-gray-100 p-4 hover:border-[#B8860B]/30 transition-colors">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <p className="text-xs font-bold text-[#1A365D]">{req.ref}</p>
                      <p className="text-xs text-gray-500 mt-0.5">{req.service}</p>
                    </div>
                    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${cfg.color} whitespace-nowrap`}>
                      <StatusIcon size={10} />
                      {cfg.label}
                    </span>
                  </div>
                  <div className="flex items-center justify-between mt-2 pt-2 border-t border-gray-50">
                    <div>
                      <p className="text-[10px] text-gray-400">{req.date}</p>
                      <p className="text-xs font-semibold text-[#B8860B]">{req.amount}</p>
                    </div>
                    <div className="flex gap-2">
                      <button className="p-1.5 rounded-lg bg-gray-50 hover:bg-gray-100 transition-colors" title="Voir">
                        <Eye size={13} className="text-gray-400" />
                      </button>
                      {req.status === 'termine' && (
                        <button className="p-1.5 rounded-lg bg-[#B8860B]/10 hover:bg-[#B8860B]/20 transition-colors" title="Télécharger la facture">
                          <Download size={13} className="text-[#B8860B]" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
