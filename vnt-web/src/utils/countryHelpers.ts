/**
 * Helper functions for country-related operations
 */

// Flag emoji mapping for common countries
const FLAG_EMOJI_MAP: Record<string, string> = {
  // Châu Á
  VN: '🇻🇳', // Vietnam
  CN: '🇨🇳', // China
  JP: '🇯🇵', // Japan
  KR: '🇰🇷', // South Korea
  TH: '🇹🇭', // Thailand
  SG: '🇸🇬', // Singapore
  MY: '🇲🇾', // Malaysia
  ID: '🇮🇩', // Indonesia
  PH: '🇵🇭', // Philippines
  IN: '🇮🇳', // India
  KH: '🇰🇭', // Cambodia
  LA: '🇱🇦', // Laos
  MM: '🇲🇲', // Myanmar
  BD: '🇧🇩', // Bangladesh
  LK: '🇱🇰', // Sri Lanka
  NP: '🇳🇵', // Nepal
  BT: '🇧🇹', // Bhutan
  MV: '🇲🇻', // Maldives
  AF: '🇦🇫', // Afghanistan
  PK: '🇵🇰', // Pakistan
  IR: '🇮🇷', // Iran
  IQ: '🇮🇶', // Iraq
  SA: '🇸🇦', // Saudi Arabia
  AE: '🇦🇪', // UAE
  QA: '🇶🇦', // Qatar
  KW: '🇰🇼', // Kuwait
  BH: '🇧🇭', // Bahrain
  OM: '🇴🇲', // Oman
  YE: '🇾🇪', // Yemen
  JO: '🇯🇴', // Jordan
  LB: '🇱🇧', // Lebanon
  SY: '🇸🇾', // Syria
  IL: '🇮🇱', // Israel
  PS: '🇵🇸', // Palestine
  TR: '🇹🇷', // Turkey
  GE: '🇬🇪', // Georgia
  AM: '🇦🇲', // Armenia
  AZ: '🇦🇿', // Azerbaijan
  KZ: '🇰🇿', // Kazakhstan
  UZ: '🇺🇿', // Uzbekistan
  TM: '🇹🇲', // Turkmenistan
  TJ: '🇹🇯', // Tajikistan
  KG: '🇰🇬', // Kyrgyzstan
  MN: '🇲🇳', // Mongolia
  TW: '🇹🇼', // Taiwan
  HK: '🇭🇰', // Hong Kong
  MO: '🇲🇴', // Macau

  // Châu Âu
  GB: '🇬🇧', // United Kingdom
  FR: '🇫🇷', // France
  DE: '🇩🇪', // Germany
  IT: '🇮🇹', // Italy
  ES: '🇪🇸', // Spain
  PT: '🇵🇹', // Portugal
  NL: '🇳🇱', // Netherlands
  BE: '🇧🇪', // Belgium
  LU: '🇱🇺', // Luxembourg
  CH: '🇨🇭', // Switzerland
  AT: '🇦🇹', // Austria
  DK: '🇩🇰', // Denmark
  NO: '🇳🇴', // Norway
  SE: '🇸🇪', // Sweden
  FI: '🇫🇮', // Finland
  IS: '🇮🇸', // Iceland
  IE: '🇮🇪', // Ireland
  PL: '🇵🇱', // Poland
  CZ: '🇨🇿', // Czech Republic
  SK: '🇸🇰', // Slovakia
  HU: '🇭🇺', // Hungary
  SI: '🇸🇮', // Slovenia
  HR: '🇭🇷', // Croatia
  BA: '🇧🇦', // Bosnia and Herzegovina
  RS: '🇷🇸', // Serbia
  ME: '🇲🇪', // Montenegro
  MK: '🇲🇰', // North Macedonia
  AL: '🇦🇱', // Albania
  BG: '🇧🇬', // Bulgaria
  RO: '🇷🇴', // Romania
  MD: '🇲🇩', // Moldova
  UA: '🇺🇦', // Ukraine
  BY: '🇧🇾', // Belarus
  LT: '🇱🇹', // Lithuania
  LV: '🇱🇻', // Latvia
  EE: '🇪🇪', // Estonia
  RU: '🇷🇺', // Russia
  GR: '🇬🇷', // Greece
  CY: '🇨🇾', // Cyprus
  MT: '🇲🇹', // Malta
  VA: '🇻🇦', // Vatican City
  SM: '🇸🇲', // San Marino
  AD: '🇦🇩', // Andorra
  MC: '🇲🇨', // Monaco
  LI: '🇱🇮', // Liechtenstein

  // Bắc Mỹ
  US: '🇺🇸', // United States
  CA: '🇨🇦', // Canada
  MX: '🇲🇽', // Mexico
  GT: '🇬🇹', // Guatemala
  BZ: '🇧🇿', // Belize
  SV: '🇸🇻', // El Salvador
  HN: '🇭🇳', // Honduras
  NI: '🇳🇮', // Nicaragua
  CR: '🇨🇷', // Costa Rica
  PA: '🇵🇦', // Panama

  // Nam Mỹ
  BR: '🇧🇷', // Brazil
  AR: '🇦🇷', // Argentina
  CL: '🇨🇱', // Chile
  PE: '🇵🇪', // Peru
  BO: '🇧🇴', // Bolivia
  PY: '🇵🇾', // Paraguay
  UY: '🇺🇾', // Uruguay
  CO: '🇨🇴', // Colombia
  VE: '🇻🇪', // Venezuela
  GY: '🇬🇾', // Guyana
  SR: '🇸🇷', // Suriname
  EC: '🇪🇨', // Ecuador

  // Châu Phi
  EG: '🇪🇬', // Egypt
  LY: '🇱🇾', // Libya
  TN: '🇹🇳', // Tunisia
  DZ: '🇩🇿', // Algeria
  MA: '🇲🇦', // Morocco
  SD: '🇸🇩', // Sudan
  SS: '🇸🇸', // South Sudan
  ET: '🇪🇹', // Ethiopia
  ER: '🇪🇷', // Eritrea
  DJ: '🇩🇯', // Djibouti
  SO: '🇸🇴', // Somalia
  KE: '🇰🇪', // Kenya
  UG: '🇺🇬', // Uganda
  TZ: '🇹🇿', // Tanzania
  RW: '🇷🇼', // Rwanda
  BI: '🇧🇮', // Burundi
  MZ: '🇲🇿', // Mozambique
  MW: '🇲🇼', // Malawi
  ZM: '🇿🇲', // Zambia
  ZW: '🇿🇼', // Zimbabwe
  BW: '🇧🇼', // Botswana
  NA: '🇳🇦', // Namibia
  ZA: '🇿🇦', // South Africa
  LS: '🇱🇸', // Lesotho
  SZ: '🇸🇿', // Eswatini
  MG: '🇲🇬', // Madagascar
  MU: '🇲🇺', // Mauritius
  SC: '🇸🇨', // Seychelles
  KM: '🇰🇲', // Comoros
  AO: '🇦🇴', // Angola
  CD: '🇨🇩', // Democratic Republic of Congo
  CG: '🇨🇬', // Republic of Congo
  CF: '🇨🇫', // Central African Republic
  CM: '🇨🇲', // Cameroon
  TD: '🇹🇩', // Chad
  NE: '🇳🇪', // Niger
  NG: '🇳🇬', // Nigeria
  BJ: '🇧🇯', // Benin
  TG: '🇹🇬', // Togo
  GH: '🇬🇭', // Ghana
  CI: '🇨🇮', // Ivory Coast
  LR: '🇱🇷', // Liberia
  SL: '🇸🇱', // Sierra Leone
  GN: '🇬🇳', // Guinea
  GW: '🇬🇼', // Guinea-Bissau
  GM: '🇬🇲', // Gambia
  SN: '🇸🇳', // Senegal
  MR: '🇲🇷', // Mauritania
  ML: '🇲🇱', // Mali
  BF: '🇧🇫', // Burkina Faso
  CV: '🇨🇻', // Cape Verde
  ST: '🇸🇹', // São Tomé and Príncipe
  GQ: '🇬🇶', // Equatorial Guinea
  GA: '🇬🇦', // Gabon

  // Châu Đại Dương
  AU: '🇦🇺', // Australia
  NZ: '🇳🇿', // New Zealand
  FJ: '🇫🇯', // Fiji
  PG: '🇵🇬', // Papua New Guinea
  SB: '🇸🇧', // Solomon Islands
  NC: '🇳🇨', // New Caledonia
  VU: '🇻🇺', // Vanuatu
  WS: '🇼🇸', // Samoa
  KI: '🇰🇮', // Kiribati
  TO: '🇹🇴', // Tonga
  TV: '🇹🇻', // Tuvalu
  NR: '🇳🇷', // Nauru
  PW: '🇵🇼', // Palau
  FM: '🇫🇲', // Micronesia
  MH: '🇲🇭', // Marshall Islands
  CK: '🇨🇰', // Cook Islands
  NU: '🇳🇺', // Niue
  TK: '🇹🇰', // Tokelau
  WF: '🇼🇫', // Wallis and Futuna
  AS: '🇦🇸', // American Samoa
  GU: '🇬🇺', // Guam
  MP: '🇲🇵', // Northern Mariana Islands
  PF: '🇵🇫', // French Polynesia
};

/**
 * Get flag emoji for a country code
 * @param countryCode - ISO 3166-1 alpha-2 country code
 * @returns Flag emoji or default globe emoji
 */
export function getFlagEmoji(countryCode: string): string {
  const upperCode = countryCode.toUpperCase();
  return FLAG_EMOJI_MAP[upperCode] || '🌍';
}

/**
 * Convert country code to flag emoji using Unicode regional indicator symbols
 * This is a fallback method for countries not in the map
 * @param countryCode - ISO 3166-1 alpha-2 country code
 * @returns Flag emoji
 */
export function codeToFlagEmoji(countryCode: string): string {
  if (countryCode.length !== 2) return '🌍';

  const codePoints = countryCode
    .toUpperCase()
    .split('')
    .map((char) => 127397 + char.charCodeAt(0));

  return String.fromCodePoint(...codePoints);
}

/**
 * Get country flag with fallback
 * @param countryCode - ISO 3166-1 alpha-2 country code
 * @returns Flag emoji
 */
export function getCountryFlag(countryCode: string): string {
  // Try the static map first, then fallback to Unicode conversion
  return getFlagEmoji(countryCode) !== '🌍'
    ? getFlagEmoji(countryCode)
    : codeToFlagEmoji(countryCode);
}
