// Shapes of the data files in src/data

export type CityCode = {
  city: string;
  country: string;
  code: string;
  /** a different code used by Kouni Tumlare, where there is one */
  kouni_tumlare_code?: string;
};

export type CityLatLng = {
  city: string;
  country: string;
  /** missing for a few cities */
  lat?: number;
  lng?: number;
  kouni_tumlare_code?: string;
};

export type CountryCode = {
  country: string;
  iso2: string;
  iso3: string;
  numeric: string;
};

export type CountryTimezone = {
  utc: string;
  timezone: string;
  country: string;
  major_cities: string[];
};

export type CountryCurrency = {
  country: string;
  /** null where the data has no currency */
  currency_name: string | null;
  currency_code: string | null;
};

export type CountryLanguages = { country: string; languages: string[] };

/** A city with its country's details joined in */
export type City = CityCode & {
  lat?: number;
  lng?: number;
  iso2?: string;
  iso3?: string;
  utc?: string;
  timezone?: string;
  currency_name?: string | null;
  currency_code?: string | null;
  languages?: string[];
};
