import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  User, 
  Globe2, 
  Building2, 
  ShieldCheck, 
  Heart, 
  Compass, 
  MapPin, 
  Sparkles, 
  Check, 
  ArrowRight,
  Anchor,
  Car,
  Calendar,
  Play,
  Trash2,
  Plus,
  Clock,
  Smartphone,
  Share2,
  PlusSquare,
  X
} from 'lucide-react';
import { UserRole } from '../types';

export const ProfileView: React.FC = () => {
  const [showInstallGuide, setShowInstallGuide] = useState(false);
  const { 
    userRole, 
    setUserRole, 
    language, 
    setLanguage, 
    setActiveTab, 
    favorites, 
    pendingCount, 
    t,
    savedTrips,
    currentTrip,
    startTripExecution,
    loadTripForEditing,
    deleteTripFromCollection
  } = useApp();

  const personas: { id: UserRole; title: string; desc: string }[] = [
    { 
      id: 'local', 
      title: language === 'PT' ? 'Morador o Ano Todo' : 'Year-Round Local', 
      desc: language === 'PT' ? 'Mora na ilha os 12 meses. Busca serviços, mecânicos, comércio aberto no inverno.' : 'Lives on the Vineyard 12 months a year. Needs mechanics, year-round dining, contractors, and island services.' 
    },
    { 
      id: 'seasonal_resident', 
      title: language === 'PT' ? 'Residente Sazonal (Verão)' : 'Seasonal Resident ("Summer People")', 
      desc: language === 'PT' ? 'Possui residência na ilha para o verão. Busca manutenção, reformas e restaurantes.' : 'Owns or spends summers on the island. Looks for home services, boating, dining, and seasonal experiences.' 
    },
    { 
      id: 'tourist', 
      title: language === 'PT' ? 'Visitante / Turista' : 'Tourist & Island Visitor', 
      desc: language === 'PT' ? 'Descobrindo a ilha pela primeira vez. Busca praias, passeios de barco e culinária local.' : 'Exploring Martha’s Vineyard. Looking for boat charters, lobster rolls, bike rentals, and town highlights.' 
    },
    { 
      id: 'business_owner', 
      title: language === 'PT' ? 'Proprietário de Negócio' : 'Local Business Owner', 
      desc: language === 'PT' ? 'Empreendedor local. Cadastra e gerencia a presença da sua empresa no MV LOCALS.' : 'Operates a business on MV. Manages listings, hours, and connects directly with clients via WhatsApp and phone.' 
    },
    { 
      id: 'admin', 
      title: language === 'PT' ? 'Administrador da Plataforma' : 'MV LOCALS Platform Admin', 
      desc: language === 'PT' ? 'Aprova listagens, gerencia categorias e supervisiona a qualidade do diretório.' : 'Reviews pending business onboarding, approves public listings, and oversees Martha’s Vineyard data.' 
    }
  ];

  return (
    <div className="pb-24 max-w-3xl mx-auto px-4 sm:px-6 space-y-6" id="profile-page-view">
      {/* Header */}
      <div className="pt-2 space-y-1">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-2xl bg-sky-100 text-[#0284C7] flex items-center justify-center font-bold">
            <User className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 tracking-tight">
              {t.profileTitle}
            </h1>
            <p className="text-xs text-slate-500 font-medium">
              MV LOCALS • Martha’s Vineyard, MA
            </p>
          </div>
        </div>
      </div>

      {/* Language Switcher Section */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <Globe2 className="w-4 h-4 text-[#0284C7]" />
            <span>{t.profileLanguageLabel}</span>
          </div>
          <span className="text-xs font-semibold text-slate-400">
            {language === 'EN' ? 'English (Default)' : 'Português do Brasil'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <button
            type="button"
            onClick={() => setLanguage('EN')}
            className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between ${
              language === 'EN'
                ? 'bg-sky-50 border-[#0284C7] ring-1 ring-[#0284C7] text-slate-900'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <div>
              <div className="font-bold text-xs sm:text-sm">English (EN)</div>
              <div className="text-[11px] text-slate-400">Default Island Language</div>
            </div>
            {language === 'EN' && <Check className="w-4 h-4 text-[#0284C7]" />}
          </button>

          <button
            type="button"
            onClick={() => setLanguage('PT')}
            className={`p-3.5 rounded-2xl border text-left transition-all flex items-center justify-between ${
              language === 'PT'
                ? 'bg-emerald-50 border-emerald-600 ring-1 ring-emerald-600 text-slate-900'
                : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
            }`}
          >
            <div>
              <div className="font-bold text-xs sm:text-sm">Português (PT)</div>
              <div className="text-[11px] text-slate-400">Comunidade Brasileira</div>
            </div>
            {language === 'PT' && <Check className="w-4 h-4 text-emerald-600" />}
          </button>
        </div>
      </div>

      {/* Persona / Audience Picker */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-3">
        <div>
          <h2 className="text-sm font-bold text-slate-900">
            {t.profileAudienceLabel}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            MV LOCALS customizes information to meet the distinct needs of all four island audiences.
          </p>
        </div>

        <div className="space-y-2 pt-1">
          {personas.map((p) => {
            const isSelected = userRole === p.id;
            return (
              <div
                key={p.id}
                onClick={() => setUserRole(p.id)}
                className={`cursor-pointer p-3.5 rounded-2xl border transition-all flex items-start justify-between gap-3 ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-sm'
                    : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <div className="space-y-0.5">
                  <div className={`text-xs sm:text-sm font-bold ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                    {p.title}
                  </div>
                  <p className={`text-xs leading-relaxed ${isSelected ? 'text-slate-300' : 'text-slate-500'}`}>
                    {p.desc}
                  </p>
                </div>
                <div className="shrink-0 pt-0.5">
                  <div className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                    isSelected ? 'border-sky-400 bg-sky-400' : 'border-slate-300'
                  }`}>
                    {isSelected && <Check className="w-3 h-3 text-slate-950 stroke-[3]" />}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ========================================================================= */}
      {/* MY TRIPS Section                                                          */}
      {/* ========================================================================= */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-4" id="profile-my-trips-section">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg">🗺️</span>
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900">
                {t.myTripsProfileTitle}
              </h2>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              {t.myTripsProfileSubtitle}
            </p>
          </div>

          <button
            type="button"
            id="profile-create-new-trip-btn"
            onClick={() => setActiveTab('trip-planner')}
            className="text-xs font-bold text-[#0284C7] hover:text-sky-700 bg-sky-50 hover:bg-sky-100 px-3 py-1.5 rounded-xl border border-sky-100 transition-colors flex items-center gap-1 shrink-0"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>{language === 'PT' ? 'Novo Roteiro' : 'Plan New Trip'}</span>
          </button>
        </div>

        {/* Saved Trips List */}
        {savedTrips.length === 0 ? (
          <div className="text-center py-6 border border-dashed border-slate-200 rounded-2xl p-4 text-xs text-slate-500">
            <p>{language === 'PT' ? 'Você ainda não salvou nenhum roteiro.' : 'You haven’t saved any island itineraries yet.'}</p>
            <button
              type="button"
              onClick={() => setActiveTab('trip-planner')}
              className="mt-2 font-bold text-[#0284C7] hover:underline"
            >
              {t.startPlanning}
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {savedTrips.map((trip) => {
              const completedCount = trip.stops.filter(s => s.isCompleted).length;
              const isCurrent = currentTrip?.id === trip.id;

              return (
                <div 
                  key={trip.id}
                  className={`p-4 rounded-2xl border transition-all ${
                    isCurrent 
                      ? 'bg-sky-50/50 border-sky-300 ring-1 ring-sky-200' 
                      : 'bg-slate-50/70 border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-extrabold text-xs sm:text-sm text-slate-900 truncate">
                          {(() => {
                            const raw = trip.title?.trim() || '';
                            const lower = raw.toLowerCase();
                            if (
                              lower.includes('monday') ||
                              lower.includes('tuesday') ||
                              lower.includes('wednesday') ||
                              lower.includes('thursday') ||
                              lower.includes('friday') ||
                              lower.includes('saturday') ||
                              lower.includes('sunday') ||
                              lower === 'my mv trip' ||
                              lower.includes('martha’s vineyard') ||
                              lower.includes('marthas vineyard')
                            ) {
                              return language === 'PT' ? 'Meu Roteiro' : 'My Route';
                            }
                            return raw || (language === 'PT' ? 'Meu Roteiro' : 'My Route');
                          })()}
                        </span>
                        {trip.status === 'in_progress' && (
                          <span className="text-[10px] font-black uppercase tracking-wider bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded-full">
                            {language === 'PT' ? 'Em Andamento' : 'In Progress'}
                          </span>
                        )}
                      </div>

                      <div className="text-xs text-slate-500 flex items-center gap-2 flex-wrap">
                        <span>{trip.dateSubtitle}</span>
                        <span>•</span>
                        <span>{trip.stops.length} {language === 'PT' ? 'paradas' : 'stops'}</span>
                        <span>•</span>
                        <span className="text-emerald-700 font-bold">
                          {completedCount}/{trip.stops.length} {language === 'PT' ? 'concluídas' : 'completed'}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 self-end sm:self-center">
                      <button
                        type="button"
                        onClick={() => loadTripForEditing(trip)}
                        className="text-xs font-bold text-slate-700 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-xl transition-colors"
                      >
                        {language === 'PT' ? 'Ver / Editar' : 'View / Edit'}
                      </button>

                      <button
                        type="button"
                        onClick={() => startTripExecution(trip)}
                        className="text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 px-3 py-1.5 rounded-xl transition-colors flex items-center gap-1"
                      >
                        <Play className="w-3 h-3 fill-white" />
                        <span>{trip.status === 'in_progress' ? (language === 'PT' ? 'Continuar' : 'Resume') : (language === 'PT' ? 'Iniciar' : 'Start')}</span>
                      </button>

                      <button
                        type="button"
                        onClick={() => deleteTripFromCollection(trip.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 transition-colors"
                        title="Delete Trip"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Owner & Admin Quick Access */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200 shadow-xs space-y-3">
        <h2 className="text-sm font-bold text-slate-900">
          {t.ownerToolsTitle}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <button
            type="button"
            onClick={() => setActiveTab('add-business')}
            className="p-4 rounded-2xl border border-slate-200 hover:border-[#0284C7] bg-white hover:bg-sky-50/50 text-left transition-all flex items-center justify-between group"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-sky-50 text-[#0284C7] group-hover:bg-[#0284C7] group-hover:text-white transition-colors">
                <Building2 className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-xs sm:text-sm text-slate-900">
                  {t.navAddBusiness}
                </div>
                <div className="text-[11px] text-slate-500">
                  Register a local business
                </div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('admin')}
            className="p-4 rounded-2xl border border-slate-200 hover:border-amber-400 bg-white hover:bg-amber-50/50 text-left transition-all flex items-center justify-between group relative"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-50 text-amber-700 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-xs sm:text-sm text-slate-900 flex items-center gap-1.5">
                  <span>{t.navAdmin}</span>
                  {pendingCount > 0 && (
                    <span className="bg-amber-500 text-white text-[10px] font-bold px-1.5 py-0.2 rounded-full">
                      {pendingCount}
                    </span>
                  )}
                </div>
                <div className="text-[11px] text-slate-500">
                  Review & approve listings
                </div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* MV GO Transportation Access */}
          <button
            type="button"
            onClick={() => setActiveTab('mv-go')}
            className="p-4 rounded-2xl border border-slate-200 hover:border-sky-400 bg-white hover:bg-sky-50/50 text-left transition-all flex items-center justify-between group sm:col-span-2"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-sky-100 text-[#0284C7] group-hover:bg-[#0284C7] group-hover:text-white transition-colors">
                <Car className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-xs sm:text-sm text-slate-900 flex items-center gap-2">
                  <span>🚗 MV GO</span>
                  <span className="text-[10px] bg-sky-100 text-sky-800 font-extrabold px-2 py-0.5 rounded-full">
                    {language === 'PT' ? 'Mobilidade Local' : 'Local Ride'}
                  </span>
                </div>
                <div className="text-[11px] text-slate-500">
                  {language === 'PT' 
                    ? 'Pedir corrida ou ver modelo para motoristas parceiros' 
                    : 'Get a ride or explore driver partnership'}
                </div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 group-hover:translate-x-1 transition-transform" />
          </button>

          {/* Install on iPhone & Android Action */}
          <button
            type="button"
            id="btn-install-guide"
            onClick={() => setShowInstallGuide(true)}
            className="p-4 rounded-2xl border border-sky-200 bg-gradient-to-r from-sky-50 to-indigo-50/40 hover:border-sky-400 text-left transition-all flex items-center justify-between group sm:col-span-2 shadow-xs"
          >
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#0284C7] text-white shadow-xs">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <div className="font-bold text-xs sm:text-sm text-slate-900 flex items-center gap-2">
                  <span>📱 {language === 'PT' ? 'Instalar App no iPhone & Celular' : 'Install App on iPhone & Mobile'}</span>
                  <span className="text-[10px] bg-emerald-100 text-emerald-800 font-extrabold px-2 py-0.5 rounded-full">
                    PWA Ready
                  </span>
                </div>
                <div className="text-[11px] text-slate-600 font-medium mt-0.5">
                  {language === 'PT'
                    ? 'Fixe na tela inicial para abrir em tela cheia e ter acesso rápido como app nativo.'
                    : 'Add to home screen to launch in full screen with native app performance.'}
                </div>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-sky-600 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>

      {/* MV LOCALS Vision Card */}
      <div className="p-5 rounded-3xl bg-slate-900 text-white space-y-2.5 shadow-md">
        <div className="flex items-center gap-2">
          <Anchor className="w-4 h-4 text-sky-400" />
          <span className="text-xs font-bold uppercase tracking-wider text-sky-400">
            Digital Local Layer Vision
          </span>
        </div>
        <p className="text-xs leading-relaxed text-slate-300">
          {t.islandLayerVision}
        </p>
        <div className="pt-2 flex items-center justify-between text-[11px] text-slate-400 border-t border-slate-800">
          <span>Martha’s Vineyard First Market</span>
          <span className="text-sky-300 font-semibold">{t.chappyTag}</span>
        </div>
      </div>

      {/* INSTALL GUIDE MODAL */}
      {showInstallGuide && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-5 sm:p-6 border border-slate-200 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-[#0284C7] text-white flex items-center justify-center">
                  <Smartphone className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-slate-900 font-['Plus_Jakarta_Sans']">
                    {language === 'PT' ? 'Como Instalar no iPhone (iOS)' : 'How to Install on iPhone (iOS)'}
                  </h3>
                  <p className="text-[11px] text-slate-500 font-medium">
                    {language === 'PT' ? 'Fácil em 3 passos sem precisar de App Store' : 'Quick 3-step setup via Safari'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowInstallGuide(false)}
                className="w-8 h-8 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-600 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="space-y-3 text-xs text-slate-700">
              {/* Step 1 */}
              <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-6 h-6 rounded-full bg-sky-100 text-[#0284C7] font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                  1
                </div>
                <div>
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <span>{language === 'PT' ? 'Abra no Safari' : 'Open in Safari'}</span>
                    <Share2 className="w-3.5 h-3.5 text-sky-600 inline" />
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {language === 'PT'
                      ? 'Abra este link no navegador Safari do seu iPhone e toque no botão Compartilhar (o ícone de quadrado com uma seta para cima).'
                      : 'Open this link in Safari on your iPhone and tap the Share button (square with an arrow pointing up at the bottom).'}
                  </div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="flex items-start gap-3 p-3 rounded-2xl bg-slate-50 border border-slate-200/80">
                <div className="w-6 h-6 rounded-full bg-sky-100 text-[#0284C7] font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                  2
                </div>
                <div>
                  <div className="font-bold text-slate-900 flex items-center gap-1.5">
                    <span>{language === 'PT' ? 'Adicionar à Tela de Início' : 'Add to Home Screen'}</span>
                    <PlusSquare className="w-3.5 h-3.5 text-emerald-600 inline" />
                  </div>
                  <div className="text-[11px] text-slate-500 mt-0.5">
                    {language === 'PT'
                      ? 'Role um pouco para baixo no menu e selecione a opção "Adicionar à Tela de Início" (Add to Home Screen).'
                      : 'Scroll down the menu list and tap "Add to Home Screen".'}
                  </div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="flex items-start gap-3 p-3 rounded-2xl bg-emerald-50/70 border border-emerald-200/80">
                <div className="w-6 h-6 rounded-full bg-emerald-600 text-white font-black text-xs flex items-center justify-center shrink-0 mt-0.5">
                  3
                </div>
                <div>
                  <div className="font-bold text-emerald-950">
                    {language === 'PT' ? 'Pronto! Abra o ícone do MV LOCALS' : 'Done! Launch MV LOCALS Icon'}
                  </div>
                  <div className="text-[11px] text-emerald-800 mt-0.5">
                    {language === 'PT'
                      ? 'Toque em "Adicionar" no topo direito. O ícone oficial do MV LOCALS aparecerá na tela do seu iPhone e abrirá em tela cheia como um app nativo.'
                      : 'Tap "Add" in the top right. The MV LOCALS icon will appear on your iPhone home screen and launch in full-screen standalone mode.'}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setShowInstallGuide(false)}
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-2.5 px-4 rounded-xl text-xs transition-colors"
            >
              {language === 'PT' ? 'Entendi, fechar' : 'Got it, close'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
