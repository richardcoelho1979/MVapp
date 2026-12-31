import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { TOWNS } from '../data/towns';
import { CATEGORIES } from '../data/categories';
import { TownId } from '../types';
import { 
  Building2, 
  CheckCircle2, 
  Sparkles, 
  ArrowRight, 
  Image as ImageIcon,
  ShieldCheck
} from 'lucide-react';

export const AddBusinessView: React.FC = () => {
  const { submitNewBusiness, setActiveTab, t, language } = useApp();

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  // Form State
  const [businessName, setBusinessName] = useState('');
  const [ownerName, setOwnerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [town, setTown] = useState<TownId>('vineyard-haven');
  const [address, setAddress] = useState('');
  const [category, setCategory] = useState('Restaurants');
  const [description, setDescription] = useState('');
  const [website, setWebsite] = useState('');
  const [instagram, setInstagram] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [languages, setLanguages] = useState('English, Português');
  const [hours, setHours] = useState('Mon-Sat 8:00 AM – 6:00 PM, Sun Closed');
  const [isSeasonal, setIsSeasonal] = useState(false);
  const [seasonStart, setSeasonStart] = useState('May');
  const [seasonEnd, setSeasonEnd] = useState('October');
  const [isInsured, setIsInsured] = useState(true);
  const [insuranceDetails, setInsuranceDetails] = useState('');
  const [coverPhoto, setCoverPhoto] = useState('https://images.unsplash.com/photo-1544644181-1484b3fdfc62?auto=format&fit=crop&w=1200&q=80');

  const presetPhotos = [
    { label: 'Restaurant / Dining', url: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Coffee / Bakery', url: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Services / Trades', url: 'https://images.unsplash.com/photo-1581783342308-f792dbdd27c5?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Beauty & Wellness', url: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=1200&q=80' },
    { label: 'Water / Boat / Tour', url: 'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=1200&q=80' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!businessName.trim() || !phone.trim()) return;

    const langs = languages.split(',').map(l => l.trim()).filter(Boolean);

    const newId = submitNewBusiness({
      name: businessName,
      ownerName: ownerName || 'Owner',
      email: email || 'contact@business.demo',
      phone: phone,
      town: town,
      address: address || `${town.replace('-', ' ')}, Martha’s Vineyard`,
      categories: [category],
      description: description || 'Locally owned Martha’s Vineyard business.',
      website: website,
      instagram: instagram,
      whatsapp: whatsapp,
      languagesSpoken: langs.length > 0 ? langs : ['English'],
      coverImage: coverPhoto,
      hours: {
        monday: hours,
        tuesday: hours,
        wednesday: hours,
        thursday: hours,
        friday: hours,
        saturday: hours,
        sunday: isSeasonal ? hours : 'Closed',
      },
      seasonalSchedule: {
        isSeasonal: isSeasonal,
        seasonStartMonth: isSeasonal ? seasonStart : undefined,
        seasonEndMonth: isSeasonal ? seasonEnd : undefined,
      },
      isInsured: isInsured,
      insuranceDetails: insuranceDetails.trim() || undefined,
      photos: [coverPhoto]
    });

    setSubmittedId(newId);
    setIsSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isSubmitted) {
    return (
      <div className="pb-24 max-w-2xl mx-auto px-4 sm:px-6 pt-6" id="add-business-success-view">
        <div className="bg-white rounded-3xl p-8 border border-slate-200 shadow-lg text-center space-y-5">
          <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 mx-auto flex items-center justify-center">
            <CheckCircle2 className="w-8 h-8" />
          </div>

          <div className="space-y-2">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-600 bg-amber-50 px-3 py-1 rounded-full border border-amber-200">
              {t.statusPendingBadge}
            </span>
            <h1 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              {t.submissionSuccessTitle}
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed max-w-md mx-auto">
              {t.submissionSuccessDesc}
            </p>
          </div>

          <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 text-left text-xs space-y-1.5">
            <div className="font-bold text-slate-900">{businessName}</div>
            <div className="text-slate-500">{phone} • {email}</div>
            <div className="text-slate-500 capitalize">{town.replace('-', ' ')} • {category}</div>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <button
              type="button"
              id="goto-admin-approval-btn"
              onClick={() => setActiveTab('admin')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-slate-900 text-white hover:bg-slate-800 text-xs font-bold transition-all shadow-xs"
            >
              <ShieldCheck className="w-4 h-4 text-amber-400" />
              <span>{t.viewInAdmin}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              id="submit-another-btn"
              onClick={() => {
                setIsSubmitted(false);
                setBusinessName('');
                setDescription('');
                setPhone('');
              }}
              className="w-full sm:w-auto px-5 py-3 rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-50 text-xs font-bold transition-all"
            >
              {t.submitAnother}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24 max-w-3xl mx-auto px-4 sm:px-6 space-y-6" id="add-business-page">
      {/* Header */}
      <div className="pt-2 space-y-2">
        <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[#0284C7] bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
          <Building2 className="w-3.5 h-3.5" />
          <span>Local Business Onboarding</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
          {t.addBusinessTitle}
        </h1>
        <div className="text-xs sm:text-sm text-slate-600 space-y-0.5">
          <p className="font-semibold text-slate-800">{t.addBusinessPitch1}</p>
          <p>{t.addBusinessPitch2}</p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-6" id="business-submission-form">
        {/* Basic Info */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-2">
            1. Business Information
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800">
                {t.formBusinessName} *
              </label>
              <input
                type="text"
                required
                value={businessName}
                onChange={(e) => setBusinessName(e.target.value)}
                placeholder="e.g. Martha’s Vineyard Sea Breeze Cafe"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-900 focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800">
                {t.formOwnerName}
              </label>
              <input
                type="text"
                value={ownerName}
                onChange={(e) => setOwnerName(e.target.value)}
                placeholder="e.g. Maria Silva or John Smith"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-900 focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800">
                {t.formPhone} *
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="(508) 693-0000"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-900 focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800">
                {t.formEmail}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="owner@mvbusiness.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-900 focus:outline-none focus:border-[#0284C7] focus:ring-2 focus:ring-sky-100"
              />
            </div>
          </div>
        </div>

        {/* Location & Category */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-2">
            2. Location & Classification
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800">
                {t.formTown} *
              </label>
              <select
                value={town}
                onChange={(e) => setTown(e.target.value as TownId)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-900 focus:outline-none focus:border-[#0284C7]"
              >
                {TOWNS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name} {t.isSubRegion ? '(Island / Ferry)' : ''}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800">
                {t.formCategories} *
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-900 focus:outline-none focus:border-[#0284C7]"
              >
                {Array.from(new Set(CATEGORIES.flatMap(c => c.subcategories))).sort().map((subcat) => (
                  <option key={subcat} value={subcat}>
                    {subcat}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-xs font-bold text-slate-800">
                {t.formAddress}
              </label>
              <input
                type="text"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Street address (e.g. 24 Circuit Ave)"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-900 focus:outline-none focus:border-[#0284C7]"
              />
            </div>
          </div>
        </div>

        {/* Description & Languages */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-2">
            3. Description & Reach
          </h2>

          <div className="space-y-1.5">
            <label className="text-xs font-bold text-slate-800">
              {t.formDescription} *
            </label>
            <textarea
              rows={3}
              required
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Tell locals and visitors about your offerings, specialties, and island roots..."
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-900 focus:outline-none focus:border-[#0284C7]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800">
                {t.formLanguages}
              </label>
              <input
                type="text"
                value={languages}
                onChange={(e) => setLanguages(e.target.value)}
                placeholder="English, Português, Español"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-900 focus:outline-none focus:border-[#0284C7]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800">
                {t.formHours}
              </label>
              <input
                type="text"
                value={hours}
                onChange={(e) => setHours(e.target.value)}
                placeholder="Mon-Sat 8:00 AM – 6:00 PM"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-900 focus:outline-none focus:border-[#0284C7]"
              />
            </div>
          </div>
        </div>

        {/* Online & Social */}
        <div className="space-y-4">
          <h2 className="text-sm font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 pb-2">
            4. Digital & Social Links
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800">
                {t.formWebsite}
              </label>
              <input
                type="url"
                value={website}
                onChange={(e) => setWebsite(e.target.value)}
                placeholder="https://..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-900 focus:outline-none focus:border-[#0284C7]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800">
                {t.formInstagram}
              </label>
              <input
                type="text"
                value={instagram}
                onChange={(e) => setInstagram(e.target.value)}
                placeholder="@mybusinessmv"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-900 focus:outline-none focus:border-[#0284C7]"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-slate-800">
                {t.formWhatsApp}
              </label>
              <input
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+1 508..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-900 focus:outline-none focus:border-[#0284C7]"
              />
            </div>
          </div>
        </div>

        {/* Seasonal Business Toggle */}
        <div className="p-4 bg-amber-50/70 rounded-2xl border border-amber-200/80 space-y-3">
          <label className="flex items-center gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={isSeasonal}
              onChange={(e) => setIsSeasonal(e.target.checked)}
              className="w-4 h-4 rounded text-amber-600 focus:ring-amber-500"
            />
            <span className="text-xs font-bold text-amber-900">
              {t.formSeasonal}
            </span>
          </label>

          {isSeasonal && (
            <div className="grid grid-cols-2 gap-3 pt-2">
              <div>
                <label className="text-[11px] font-bold text-amber-900 block mb-1">
                  {t.formSeasonStart}
                </label>
                <select
                  value={seasonStart}
                  onChange={(e) => setSeasonStart(e.target.value)}
                  className="w-full p-2 bg-white rounded-lg border border-amber-300 text-xs font-semibold text-slate-800"
                >
                  {['April', 'May', 'June'].map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-[11px] font-bold text-amber-900 block mb-1">
                  {t.formSeasonEnd}
                </label>
                <select
                  value={seasonEnd}
                  onChange={(e) => setSeasonEnd(e.target.value)}
                  className="w-full p-2 bg-white rounded-lg border border-amber-300 text-xs font-semibold text-slate-800"
                >
                  {['September', 'October', 'November'].map(m => (
                    <option key={m} value={m}>{m}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* 5. Island Quality Standard: Fully Insured Verification */}
        <div className="p-4 sm:p-5 bg-emerald-50/80 rounded-2xl border border-emerald-200/80 space-y-3">
          <div className="flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                {language === 'PT' ? 'Padrão MV LOCALS: Seguro Comercial & Licença Comprovada' : 'MV Standard: Fully Insured & Licensed'}
              </h3>
              <p className="text-xs text-emerald-800 leading-relaxed">
                {language === 'PT'
                  ? 'Cadastramos e priorizamos prestadores de serviço com seguro de responsabilidade civil e licença ativa em Massachusetts para segurança e proteção dos moradores da ilha.'
                  : 'We prioritize and highlight trade and service providers with active commercial liability insurance and state licenses to protect island homeowners.'}
              </p>
            </div>
          </div>

          <div className="pt-2 border-t border-emerald-200/60 space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={isInsured}
                onChange={(e) => setIsInsured(e.target.checked)}
                className="w-4 h-4 rounded text-emerald-600 focus:ring-emerald-500"
              />
              <span className="text-xs font-bold text-emerald-950">
                {language === 'PT' ? 'Esta empresa / profissional é Fully Insured (Possui Seguro de Responsabilidade)' : 'This business is Fully Insured (Active General Liability / Workers Comp)'}
              </span>
            </label>

            {isInsured && (
              <div className="space-y-1 pl-7">
                <label className="text-[11px] font-bold text-emerald-900">
                  {language === 'PT' ? 'Número da Licença & Seguro Comercial' : 'License & Insurance Coverage Details'}
                </label>
                <input
                  type="text"
                  value={insuranceDetails}
                  onChange={(e) => setInsuranceDetails(e.target.value)}
                  placeholder={language === 'PT' ? 'Ex: MA Master Lic #12345 • $1M-$2M General Liability' : 'e.g., MA Master Lic #12345 • $2M Commercial Liability Policy'}
                  className="w-full px-3 py-2 rounded-xl border border-emerald-300 bg-white text-xs font-medium text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-200"
                />
              </div>
            )}
          </div>
        </div>

        {/* Photo Selection */}
        <div className="space-y-3">
          <label className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
            <ImageIcon className="w-4 h-4 text-slate-400" />
            <span>Select Cover Photo Preset or enter URL</span>
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
            {presetPhotos.map((preset) => (
              <button
                type="button"
                key={preset.label}
                onClick={() => setCoverPhoto(preset.url)}
                className={`group relative h-20 rounded-xl overflow-hidden border-2 text-left transition-all ${
                  coverPhoto === preset.url ? 'border-[#0284C7] ring-2 ring-sky-200' : 'border-slate-200 opacity-70 hover:opacity-100'
                }`}
              >
                <img
                  src={preset.url}
                  alt={preset.label}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute inset-x-0 bottom-0 bg-black/60 text-white text-[9px] font-bold px-1.5 py-0.5 truncate">
                  {preset.label}
                </span>
              </button>
            ))}
          </div>
          <input
            type="url"
            value={coverPhoto}
            onChange={(e) => setCoverPhoto(e.target.value)}
            placeholder="Custom Image URL"
            className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-xs font-medium text-slate-700 focus:outline-none focus:border-[#0284C7]"
          />
        </div>

        {/* Submit CTA */}
        <div className="pt-4 border-t border-slate-100">
          <button
            type="submit"
            id="submit-business-final-btn"
            className="w-full py-4 rounded-2xl bg-[#0284C7] hover:bg-[#0369A1] text-white text-sm font-bold transition-all shadow-md active:scale-99 flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>{t.submitBusinessBtn}</span>
          </button>
        </div>
      </form>
    </div>
  );
};
