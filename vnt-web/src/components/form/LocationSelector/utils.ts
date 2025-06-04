import { GeoCodeData, GeoCodeLocation } from './types';
import geocodeData from './geocode.json';

export const findLocationByCode = (
  code: string
): GeoCodeLocation | undefined => {
  const data = geocodeData as GeoCodeData;

  for (const region of data) {
    // Search in main dataGeoCode
    const mainLocation = region.dataGeoCode.find(
      (location) => location.code === code
    );
    if (mainLocation) return mainLocation;

    // Search in subData
    for (const subRegion of region.subData) {
      const subLocation = subRegion.dataGeoCode.find(
        (location) => location.code === code
      );
      if (subLocation) return subLocation;
    }
  }

  return undefined;
};

export const getAllLocations = (): GeoCodeLocation[] => {
  const data = geocodeData as GeoCodeData;
  const allLocations: GeoCodeLocation[] = [];

  data.forEach((region) => {
    // Add locations from main dataGeoCode
    region.dataGeoCode.forEach((location) => {
      allLocations.push(location);
    });

    // Add locations from subData
    region.subData.forEach((subRegion) => {
      subRegion.dataGeoCode.forEach((location) => {
        allLocations.push(location);
      });
    });
  });

  return allLocations;
};

// Common default locations for easy use
export const DEFAULT_LOCATIONS = {
  SGN: 'SGN', // Tp.Hồ Chí Minh
  HAN: 'HAN', // Hà Nội
  DAD: 'DAD', // Đà Nẵng
  BKK: 'BKK', // Bangkok
  ICN: 'ICN', // Seoul
  NRT: 'NRT', // Tokyo
} as const;
