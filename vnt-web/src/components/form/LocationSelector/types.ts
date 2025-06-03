export interface GeoCodeLocation {
  code: string;
  cityName: string;
  countryName: string;
  countryCode: string;
  fontWeight?: boolean;
}

export interface SubRegion {
  title: string;
  dataGeoCode: GeoCodeLocation[];
}

export interface Region {
  title: string;
  subData: SubRegion[];
  dataGeoCode: GeoCodeLocation[];
}

export type GeoCodeData = Region[];

export interface LocationSelectorProps {
  isOpen: boolean;
  onClose: () => void;
  onSelect: (locationCode: string) => void;
  currentLocationCode: string;
  label: string;
}
