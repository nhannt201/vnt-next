/**
 * Helper functions for country-related operations
 */

import { CONTINENTS } from '@/constants/continents';

/**
 * Get continent label from continent value
 * @param continentValue - The continent value (e.g., 'asia', 'europe')
 * @returns Continent label in Vietnamese
 */
export function getContinentLabel(continentValue: string): string {
  const continent = CONTINENTS.find((c) => c.value === continentValue);
  return continent?.label || continentValue;
}
