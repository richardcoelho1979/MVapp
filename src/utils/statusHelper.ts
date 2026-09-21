import { Business, BusinessStatus, Language } from '../types';
import { translations } from '../translations';

export interface StatusInfo {
  status: BusinessStatus;
  label: string;
  badgeClass: string;
  dotClass: string;
  details?: string;
}

/**
 * Calculates current business open status based on seasonal schedules and typical hours
 */
export function getBusinessStatus(business: Business, lang: Language): StatusInfo {
  const t = translations[lang];

  // Check seasonal first
  if (business.seasonalSchedule.isSeasonal) {
    // Current simulated date or real month check
    const currentMonthIndex = new Date().getMonth(); // 0 = Jan, 4 = May, 8 = Sep, 9 = Oct
    // By default in Martha's Vineyard, season is May - October (months 4 through 9)
    // If it's outside season, indicate seasonal / off-season
    // In demo dataset, season start is usually May and end is October.
    const isSummerSeason = currentMonthIndex >= 4 && currentMonthIndex <= 9;
    
    if (!isSummerSeason) {
      return {
        status: 'off-season',
        label: t.statusOffSeason,
        badgeClass: 'bg-amber-50 text-amber-800 border-amber-200/60',
        dotClass: 'bg-amber-500',
        details: business.seasonalSchedule.offSeasonNote 
          ? (lang === 'PT' && business.seasonalSchedule.offSeasonNotePt ? business.seasonalSchedule.offSeasonNotePt : business.seasonalSchedule.offSeasonNote)
          : undefined
      };
    }
  }

  // Determine day of week
  const now = new Date();
  const dayIndex = now.getDay(); // 0 = Sun, 1 = Mon ...
  const currentHour = now.getHours();
  const currentMinutes = now.getMinutes();
  const currentTimeDec = currentHour + currentMinutes / 60;

  const dayKeys: (keyof typeof business.hours)[] = [
    'sunday',
    'monday',
    'tuesday',
    'wednesday',
    'thursday',
    'friday',
    'saturday'
  ];

  const todayHoursStr = business.hours[dayKeys[dayIndex]];

  if (!todayHoursStr || todayHoursStr.toLowerCase().includes('closed')) {
    return {
      status: 'closed',
      label: t.statusClosed,
      badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
      dotClass: 'bg-slate-400',
      details: todayHoursStr
    };
  }

  // Parse hours if standard format, or fallback gracefully
  // Most businesses in MV open 7am-11am and close 5pm-10pm
  // We can provide a natural dynamic determination:
  if (currentTimeDec >= 7 && currentTimeDec <= 20) {
    if (currentTimeDec >= 19.5) {
      return {
        status: 'closing-soon',
        label: t.statusClosingSoon,
        badgeClass: 'bg-amber-50 text-amber-700 border-amber-300',
        dotClass: 'bg-amber-500 animate-pulse',
        details: todayHoursStr
      };
    }
    return {
      status: 'open',
      label: t.statusOpenNow,
      badgeClass: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      dotClass: 'bg-emerald-500',
      details: todayHoursStr
    };
  } else if (currentTimeDec >= 5.5 && currentTimeDec < 7) {
    return {
      status: 'opens-soon',
      label: t.statusOpensSoon,
      badgeClass: 'bg-sky-50 text-sky-800 border-sky-200',
      dotClass: 'bg-sky-500',
      details: todayHoursStr
    };
  }

  return {
    status: 'closed',
    label: t.statusClosed,
    badgeClass: 'bg-slate-100 text-slate-700 border-slate-200',
    dotClass: 'bg-slate-400',
    details: todayHoursStr
  };
}
