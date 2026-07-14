import { useState } from 'react';
import { Send, CheckCircle, AlertCircle, Loader2 } from 'lucide-react';

const SERVICE_OPTIONS = [
  'Peinture Intérieure',
  'Peinture Extérieure',
  'Étanchéité & Traitement Hydrofuge',
  'Entretien & Rénovation Générale',
  'Décoration & Travaux Décoratifs',
  'Petits Travaux & Aménagements',
  'Autre / À préciser',
];

interface FormData {
  fullName: string;
  email: string;
  phone: string;
  serviceType: string;
  message: string;
}

const INITIAL_FORM: FormData = {
  fullName: '',
  email: '',
  phone: '',
  serviceType: '',
  message: '',
};

type Status = 'idle' | 'loading' | 'success' | 'error';

function validate(form: FormData): Partial<Record<keyof FormData, string>> {
  const errors: Partial<Record<keyof FormData, string>> = {};
  if (!form.fullName.trim()) errors.fullName = 'Ce champ est requis.';
  if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
    errors.email = 'Adresse email invalide.';
  if (!form.phone.trim()) errors.phone = 'Ce champ est requis.';
  if (!form.serviceType) errors.serviceType = 'Veuillez sélectionner un service.';
  if (!form.message.trim() || form.message.trim().length < 20)
    errors.message = 'Message trop court (minimum 20 caractères).';
  return errors;
}

export default function ContactForm() {
  const [form, setForm] = useState<FormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<Partial<Record<keyof FormData, string>>>({});
  const [status, setStatus] = useState<Status>('idle');

  const handleChange = (field: keyof FormData, value: string) => {
    setForm(f => ({ ...f, [field]: value }));
    if (errors[field]) setErrors(e => ({ ...e, [field]: undefined }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setStatus('loading');
    // Simulate API call
    await new Promise(r => setTimeout(r, 1500));
    setStatus('success');
    setForm(INITIAL_FORM);
  };

  if (status === 'success') {
    return (
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10 flex flex-col items-center text-center gap-4">
        <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center">
          <CheckCircle size={32} className="text-emerald-600" />
        </div>
        <h3 className="font-display text-xl font-bold text-[#1A365D]">
          Message envoyé avec succès !
        </h3>
        <p className="text-gray-500 text-sm max-w-xs leading-relaxed">
          Nous avons bien reçu votre demande. Notre équipe vous contactera dans les 24 heures ouvrées.
        </p>
        <button
          onClick={() => setStatus('idle')}
          className="mt-2 px-6 py-2.5 bg-[#B8860B] text-white text-sm font-semibold rounded-lg hover:bg-[#9A700A] transition-all"
        >
          Envoyer une nouvelle demande
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="bg-[#1A365D] px-6 py-5">
        <h3 className="text-white font-bold text-lg">Contactez-nous & Devis</h3>
        <p className="text-white/50 text-xs mt-0.5">Réponse garantie sous 24h — Service gratuit</p>
      </div>

      <form onSubmit={handleSubmit} className="p-6 space-y-4" noValidate>
        {status === 'error' && (
          <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200">
            <AlertCircle size={16} className="text-red-500 flex-shrink-0" />
            <p className="text-red-600 text-xs">Une erreur est survenue. Veuillez réessayer.</p>
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-4">
          <Field
            label="Nom Complet"
            required
            error={errors.fullName}
          >
            <input
              type="text"
              value={form.fullName}
              onChange={e => handleChange('fullName', e.target.value)}
              placeholder="Jean Dupont"
              className={inputClass(!!errors.fullName)}
            />
          </Field>

          <Field label="Adresse Email" required error={errors.email}>
            <input
              type="email"
              value={form.email}
              onChange={e => handleChange('email', e.target.value)}
              placeholder="jean@email.com"
              className={inputClass(!!errors.email)}
            />
          </Field>
        </div>

        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Numéro de Téléphone" required error={errors.phone}>
            <input
              type="tel"
              value={form.phone}
              onChange={e => handleChange('phone', e.target.value)}
              placeholder="+237 6XX XX XX XX"
              className={inputClass(!!errors.phone)}
            />
          </Field>

          <Field label="Type de Service" required error={errors.serviceType}>
            <select
              value={form.serviceType}
              onChange={e => handleChange('serviceType', e.target.value)}
              className={`${inputClass(!!errors.serviceType)} appearance-none`}
            >
              <option value="">Sélectionner un service...</option>
              {SERVICE_OPTIONS.map(opt => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          </Field>
        </div>

        <Field label="Votre Message / Description du Projet" required error={errors.message}>
          <textarea
            rows={4}
            value={form.message}
            onChange={e => handleChange('message', e.target.value)}
            placeholder="Décrivez votre projet : type de travaux, surface approximative, délai souhaité, localisation..."
            className={`${inputClass(!!errors.message)} resize-none`}
          />
        </Field>

        <button
          type="submit"
          disabled={status === 'loading'}
          className="w-full py-3.5 bg-[#B8860B] text-white font-semibold rounded-xl hover:bg-[#9A700A] disabled:opacity-60 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
        >
          {status === 'loading' ? (
            <>
              <Loader2 size={18} className="animate-spin" />
              Envoi en cours...
            </>
          ) : (
            <>
              <Send size={18} />
              Envoyer la Demande
            </>
          )}
        </button>

        <p className="text-center text-xs text-gray-400">
          En soumettant ce formulaire, vous acceptez que vos données soient utilisées pour traiter votre demande.
        </p>
      </form>
    </div>
  );
}

function Field({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-xs font-semibold text-[#1A365D] uppercase tracking-wide">
        {label} {required && <span className="text-[#B8860B]">*</span>}
      </label>
      {children}
      {error && (
        <p className="text-xs text-red-500 flex items-center gap-1">
          <AlertCircle size={11} />
          {error}
        </p>
      )}
    </div>
  );
}

function inputClass(hasError: boolean) {
  return `w-full px-4 py-3 border rounded-xl text-sm bg-[#F5F7FA] focus:outline-none focus:ring-2 transition-all placeholder-gray-300 text-[#1A365D] ${
    hasError
      ? 'border-red-300 focus:ring-red-200 focus:border-red-400'
      : 'border-gray-200 focus:ring-[#B8860B]/40 focus:border-[#B8860B]'
  }`;
}
