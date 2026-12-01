import type { Lang } from '../i18n/strings';
import { COMPANY } from './company';
import { bg, ru } from './privacy.bg-ru';
import { de, pl, sv } from './privacy.pl-de-sv';
import { en, tr } from './privacy.tr-en';
import type { LegalDoc } from './types';

export { COMPANY, isFilled } from './company';
export type { LegalDoc } from './types';

const DOCS: Record<Lang, LegalDoc> = { tr, en, bg, ru, pl, de, sv };

const fill = (s: string) =>
  s.split('{company}').join(COMPANY.name)
    .split('{address}').join(COMPANY.address)
    .split('{mersis}').join(COMPANY.mersis)
    .split('{email}').join(COMPANY.email)
    .split('{kep}').join(COMPANY.kep);

/** Seçili dilde, şirket bilgileri doldurulmuş gizlilik metni. */
export function privacyDoc(lang: Lang): LegalDoc {
  const d = DOCS[lang] ?? DOCS.tr;
  return {
    ...d,
    intro: fill(d.intro),
    blocks: d.blocks.map((b) => ({ h: fill(b.h), p: b.p?.map(fill), list: b.list?.map(fill) })),
  };
}
