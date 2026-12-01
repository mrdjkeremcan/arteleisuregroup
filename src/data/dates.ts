export function pad(n: number) {
  return n < 10 ? `0${n}` : `${n}`;
}

/** Yerel saate göre YYYY-MM-DD */
export function dateKey(d: Date): string {
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function todayKey(): string {
  return dateKey(new Date());
}

export function addDays(d: Date, n: number): Date {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
}

export function fromKey(key: string): Date {
  const [y, m, d] = key.split('-').map(Number);
  return new Date(y, m - 1, d);
}

/** dateKey + "10:30" → Date */
export function atTime(key: string, time: string): Date {
  const d = fromKey(key);
  const [h, m] = time.split(':').map(Number);
  d.setHours(h || 0, m || 0, 0, 0);
  return d;
}

/** Çıkış günü dahil geçerli; ertesi gün profil silinir. */
export function isAfterCheckout(checkout: string, now = new Date()): boolean {
  return dateKey(now) > checkout;
}
