import { Language } from '../types';

const SEARCH_STATS_STORAGE_KEY = 'mv_locals_search_frequencies_v2';

// Starter frequency counts to ensure the top 5 are immediately relevant to locals and island life
const DEFAULT_POPULAR_SEARCHES_BY_LANG: Record<Language, string[]> = {
  PT: [
    'Comida brasileira',
    'Encanador',
    'Eletricista',
    'Marido de Aluguel',
    'Mecânico & Pneu'
  ],
  EN: [
    'Brazilian Food',
    'Plumber',
    'Electrician',
    'Handyman Repairs',
    'Auto Repair & Tires'
  ],
  ES: [
    'Comida Brasileña',
    'Plomero',
    'Electricista',
    'Marido de Alquiler / Handyman',
    'Mecánico y Llantas'
  ],
  FR: [
    'Nourriture Brésilienne',
    'Plombier',
    'Électricien',
    'Réparations & Bricolage',
    'Mécanicien & Pneus'
  ],
  DE: [
    'Brasilianisches Essen',
    'Klempner',
    'Elektriker',
    'Handwerker / Reparaturen',
    'Autowerkstatt & Reifen'
  ],
  IT: [
    'Cibo Brasiliano',
    'Idraulico',
    'Elettricista',
    'Tuttofare / Riparazioni',
    'Meccanico & Gomme'
  ]
};

export function getPopularSearches(lang: Language): string[] {
  try {
    const raw = localStorage.getItem(SEARCH_STATS_STORAGE_KEY);
    if (!raw) {
      return DEFAULT_POPULAR_SEARCHES_BY_LANG[lang] || DEFAULT_POPULAR_SEARCHES_BY_LANG.EN;
    }
    const parsed: Record<string, number> = JSON.parse(raw);
    const sorted = Object.entries(parsed)
      .filter(([term, count]) => term.trim().length > 1 && count > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([term]) => term);

    if (sorted.length < 5) {
      const defaults = DEFAULT_POPULAR_SEARCHES_BY_LANG[lang] || DEFAULT_POPULAR_SEARCHES_BY_LANG.EN;
      const combined = Array.from(new Set([...sorted, ...defaults]));
      return combined.slice(0, 5);
    }

    return sorted.slice(0, 5);
  } catch {
    return DEFAULT_POPULAR_SEARCHES_BY_LANG[lang] || DEFAULT_POPULAR_SEARCHES_BY_LANG.EN;
  }
}

export function recordSearch(term: string) {
  if (!term || term.trim().length < 2) return;
  const normalized = term.trim();
  const formatted = normalized.charAt(0).toUpperCase() + normalized.slice(1);

  try {
    const raw = localStorage.getItem(SEARCH_STATS_STORAGE_KEY);
    const stats: Record<string, number> = raw ? JSON.parse(raw) : {};

    // Seed defaults if empty
    if (Object.keys(stats).length === 0) {
      stats['Comida brasileira'] = 28;
      stats['Encanador'] = 24;
      stats['Eletricista'] = 22;
      stats['Marido de Aluguel'] = 19;
      stats['Mecânico & Pneu'] = 17;
      stats['Posto de Gasolina'] = 15;
      stats['Aeroporto'] = 13;
    }

    // Find existing with case-insensitive match
    const existingKey = Object.keys(stats).find(k => k.toLowerCase() === formatted.toLowerCase());
    if (existingKey) {
      stats[existingKey] = (stats[existingKey] || 0) + 1;
    } else {
      stats[formatted] = 1;
    }

    localStorage.setItem(SEARCH_STATS_STORAGE_KEY, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to record search', e);
  }
}
