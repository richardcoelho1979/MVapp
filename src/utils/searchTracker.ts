import { Language } from '../types';

const SEARCH_STATS_PREFIX = 'mv_locals_search_frequencies_v4_';

// Canonical search items with localized names
const CANONICAL_POPULAR_SEARCHES: Record<string, Record<Language, string>> = {
  brazilian_food: {
    EN: 'Brazilian Food',
    PT: 'Comida brasileira',
    ES: 'Comida Brasileña',
    FR: 'Nourriture Brésilienne',
    DE: 'Brasilianisches Essen',
    IT: 'Cibo Brasiliano'
  },
  plumber: {
    EN: 'Plumber',
    PT: 'Encanador',
    ES: 'Plomero',
    FR: 'Plombier',
    DE: 'Klempner',
    IT: 'Idraulico'
  },
  electrician: {
    EN: 'Electrician',
    PT: 'Eletricista',
    ES: 'Electricista',
    FR: 'Électricien',
    DE: 'Elektriker',
    IT: 'Elettricista'
  },
  handyman: {
    EN: 'Handyman Repairs',
    PT: 'Marido de Aluguel',
    ES: 'Marido de Alquiler / Handyman',
    FR: 'Réparations & Bricolage',
    DE: 'Handwerker / Reparaturen',
    IT: 'Tuttofare / Riparazioni'
  },
  auto_repair: {
    EN: 'Auto Repair & Tires',
    PT: 'Mecânico & Pneu',
    ES: 'Mecánico y Llantas',
    FR: 'Mécanicien & Pneus',
    DE: 'Autowerkstatt & Reifen',
    IT: 'Meccanico & Gomme'
  }
};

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
    const storageKey = `${SEARCH_STATS_PREFIX}${lang}`;
    const raw = localStorage.getItem(storageKey);
    const defaults = DEFAULT_POPULAR_SEARCHES_BY_LANG[lang] || DEFAULT_POPULAR_SEARCHES_BY_LANG.EN;

    if (!raw) {
      return defaults;
    }
    const parsed: Record<string, number> = JSON.parse(raw);
    const sorted = Object.entries(parsed)
      .filter(([term, count]) => term.trim().length > 1 && count > 0)
      .sort((a, b) => b[1] - a[1])
      .map(([term]) => term);

    if (sorted.length < 5) {
      const combined = Array.from(new Set([...sorted, ...defaults]));
      return combined.slice(0, 5);
    }

    return sorted.slice(0, 5);
  } catch {
    return DEFAULT_POPULAR_SEARCHES_BY_LANG[lang] || DEFAULT_POPULAR_SEARCHES_BY_LANG.EN;
  }
}

export function recordSearch(term: string, currentLang: Language = 'EN') {
  if (!term || term.trim().length < 2) return;
  const normalized = term.trim();
  const formatted = normalized.charAt(0).toUpperCase() + normalized.slice(1);

  try {
    const storageKey = `${SEARCH_STATS_PREFIX}${currentLang}`;
    const raw = localStorage.getItem(storageKey);
    const stats: Record<string, number> = raw ? JSON.parse(raw) : {};

    // Seed defaults for this language if empty
    if (Object.keys(stats).length === 0) {
      const defaults = DEFAULT_POPULAR_SEARCHES_BY_LANG[currentLang] || DEFAULT_POPULAR_SEARCHES_BY_LANG.EN;
      defaults.forEach((defTerm, idx) => {
        stats[defTerm] = 30 - idx * 3;
      });
    }

    // Find existing with case-insensitive match
    const existingKey = Object.keys(stats).find(k => k.toLowerCase() === formatted.toLowerCase());
    if (existingKey) {
      stats[existingKey] = (stats[existingKey] || 0) + 1;
    } else {
      stats[formatted] = 1;
    }

    localStorage.setItem(storageKey, JSON.stringify(stats));
  } catch (e) {
    console.error('Failed to record search', e);
  }
}

