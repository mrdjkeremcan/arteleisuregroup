export type LegalBlock = { h: string; p?: string[]; list?: string[] };
export type LegalDoc = {
  title: string;
  updatedLabel: string;
  intro: string;
  blocks: LegalBlock[];
  footer: string;
  applyLabel: string;
};
