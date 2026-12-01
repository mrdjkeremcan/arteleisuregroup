// Dil yardımcıları. Tarih ve gün adları telefonun Intl desteğine bağlı kalmasın diye
// burada elle tanımlı — her telefonda, her dilde aynı ve hatasız görünür.
import { getLocales } from 'expo-localization';
import type { LText } from '../data/types';
import { LANGS, Lang, STRINGS, StringKey } from './strings';

export { LANGS };
export type { Lang, StringKey };

export function deviceLang(): Lang {
  try {
    const code = (getLocales()[0]?.languageCode ?? '').toLowerCase();
    const match = LANGS.find((l) => l.code === code);
    return match ? match.code : 'en';
  } catch {
    return 'en';
  }
}

export function translate(lang: Lang, key: StringKey, vars?: Record<string, string | number>): string {
  let s = (STRINGS[lang] ?? STRINGS.en)[key] ?? STRINGS.en[key] ?? '';
  if (vars) {
    for (const k of Object.keys(vars)) s = s.split(`{${k}}`).join(String(vars[k]));
  }
  return s;
}

/** Çok dilli içerikten seçili dili döndürür: dil → İngilizce → Türkçe → ilk bulunan. */
export function tx(value: LText | null | undefined, lang: Lang): string {
  if (value == null) return '';
  if (typeof value === 'string') return value;
  return value[lang] ?? value.en ?? value.tr ?? Object.values(value).find((v) => !!v) ?? '';
}

const WD_SHORT: Record<Lang, string[]> = {
  tr: ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'],
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  bg: ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
  ru: ['Вс', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'],
  pl: ['Nd', 'Pn', 'Wt', 'Śr', 'Cz', 'Pt', 'Sb'],
  de: ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'],
  sv: ['Sön', 'Mån', 'Tis', 'Ons', 'Tor', 'Fre', 'Lör'],
};

const WD_LONG: Record<Lang, string[]> = {
  tr: ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'],
  en: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
  bg: ['неделя', 'понеделник', 'вторник', 'сряда', 'четвъртък', 'петък', 'събота'],
  ru: ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'],
  pl: ['niedziela', 'poniedziałek', 'wtorek', 'środa', 'czwartek', 'piątek', 'sobota'],
  de: ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'],
  sv: ['söndag', 'måndag', 'tisdag', 'onsdag', 'torsdag', 'fredag', 'lördag'],
};

// Rusça ve Lehçede tarih içinde ay adı -in hâliyle yazılır (1 декабря, 1 grudnia).
const MONTHS: Record<Lang, string[]> = {
  tr: ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'],
  en: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
  bg: ['януари', 'февруари', 'март', 'април', 'май', 'юни', 'юли', 'август', 'септември', 'октомври', 'ноември', 'декември'],
  ru: ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'],
  pl: ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'],
  de: ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'],
  sv: ['januari', 'februari', 'mars', 'april', 'maj', 'juni', 'juli', 'augusti', 'september', 'oktober', 'november', 'december'],
};

const MONTHS_SHORT: Record<Lang, string[]> = {
  tr: ['Oca', 'Şub', 'Mar', 'Nis', 'May', 'Haz', 'Tem', 'Ağu', 'Eyl', 'Eki', 'Kas', 'Ara'],
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  bg: ['яну', 'фев', 'мар', 'апр', 'май', 'юни', 'юли', 'авг', 'сеп', 'окт', 'ное', 'дек'],
  ru: ['янв', 'фев', 'мар', 'апр', 'мая', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'],
  pl: ['sty', 'lut', 'mar', 'kwi', 'maj', 'cze', 'lip', 'sie', 'wrz', 'paź', 'lis', 'gru'],
  de: ['Jan', 'Feb', 'Mär', 'Apr', 'Mai', 'Jun', 'Jul', 'Aug', 'Sep', 'Okt', 'Nov', 'Dez'],
  sv: ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec'],
};

/** "Pzt", "Mon", "Пн"… */
export function weekdayShort(lang: Lang, d: Date): string {
  return WD_SHORT[lang][d.getDay()];
}

/** "1 Aralık Salı", "Tuesday 1 December", "вторник, 1 декабря"… */
export function longDate(lang: Lang, d: Date): string {
  const day = d.getDate();
  const w = WD_LONG[lang][d.getDay()];
  const m = MONTHS[lang][d.getMonth()];
  switch (lang) {
    case 'tr': return `${day} ${m} ${w}`;
    case 'en': return `${w} ${day} ${m}`;
    case 'de': return `${w}, ${day}. ${m}`;
    case 'sv': return `${w} ${day} ${m}`;
    default: return `${w}, ${day} ${m}`; // bg, ru, pl
  }
}

/** "1 Ara", "1 Dec", "1. Dez"… */
export function shortDate(lang: Lang, d: Date): string {
  const m = MONTHS_SHORT[lang][d.getMonth()];
  return lang === 'de' ? `${d.getDate()}. ${m}` : `${d.getDate()} ${m}`;
}

/** "5 dk önce", "2 h ago", "Вчера"… */
export function timeAgo(ms: number, lang: Lang): string {
  const min = Math.max(0, Math.floor((Date.now() - ms) / 60000));
  if (min < 1) return translate(lang, 'justNow');
  if (min < 60) return translate(lang, 'minutesAgo', { n: min });
  const h = Math.round(min / 60);
  if (h < 24) return translate(lang, 'hoursAgo', { n: h });
  const days = Math.round(h / 24);
  return days <= 1 ? translate(lang, 'yesterday') : translate(lang, 'daysAgo', { n: days });
}
