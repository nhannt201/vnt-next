export const CONTINENTS = [
  { value: 'asia', label: 'Châu Á' },
  { value: 'europe', label: 'Châu Âu' },
  { value: 'north_america', label: 'Bắc Mỹ' },
  { value: 'south_america', label: 'Nam Mỹ' },
  { value: 'africa', label: 'Châu Phi' },
  { value: 'oceania', label: 'Châu Đại Dương' },
  { value: 'antarctica', label: 'Châu Nam Cực' },
] as const;

export type ContinentValue = (typeof CONTINENTS)[number]['value'];
