// ŞİRKET BİLGİLERİ — Gizlilik ve KVKK metninde görünür.
// Köşeli parantezli alanları şirketin resmi bilgileriyle doldurun (ticaret sicili, MERSİS, KEP).
// Bir alan dolmadan e-posta butonu gizli kalır.
export const COMPANY = {
  name: '[ARTE LEISURE GROUP ticari unvanı]',
  address: '[Şirket adresi]',
  mersis: '[MERSİS numarası]',
  email: '[kvkk@alanadiniz.com]',
  kep: '[KEP adresi]',
  updated: '2026-12-01',
};

export const isFilled = (v: string) => !!v && !v.startsWith('[');
