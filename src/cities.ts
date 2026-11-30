import cityCodes from "./data/city-codes";
import cityLatLng from "./data/city-lat-lng";
import countryCodes from "./data/country-codes";
import countryCurrencies from "./data/country-currency";
import countryLanguages from "./data/country-languages";
import countryTimezones from "./data/country-timezone";
import type { City, CityCode } from "./types";

type Sources = {
  cityLatLng: typeof cityLatLng;
  countryCodes: typeof countryCodes;
  countryTimezones: typeof countryTimezones;
  countryCurrencies: typeof countryCurrencies;
  countryLanguages: typeof countryLanguages;
};

const byCountry = <T extends { country: string }>(rows: T[]) =>
  new Map(rows.map((row) => [row.country, row]));

/**
 * Joins each city with its coordinates and its country's codes, timezone,
 * currency and languages. Coordinates match on city and country, because
 * some city names (Hamilton, Santiago...) exist in more than one country.
 */
export const buildCities = (cities: CityCode[], sources: Sources): City[] => {
  const latLng = new Map(
    sources.cityLatLng.map((row) => [`${row.city}|${row.country}`, row]),
  );
  const codes = byCountry(sources.countryCodes);
  const currencies = byCountry(sources.countryCurrencies);
  const languages = byCountry(sources.countryLanguages);

  return cities.map((city) => {
    const coords = latLng.get(`${city.city}|${city.country}`);
    const code = codes.get(city.country);
    const currency = currencies.get(city.country);
    const timezone = sources.countryTimezones.find(
      (row) =>
        row.country === city.country && row.major_cities.includes(city.city),
    );

    return {
      ...city,
      lat: coords?.lat,
      lng: coords?.lng,
      iso2: code?.iso2,
      iso3: code?.iso3,
      utc: timezone?.utc,
      timezone: timezone?.timezone,
      currency_name: currency?.currency_name,
      currency_code: currency?.currency_code,
      languages: languages.get(city.country)?.languages,
    };
  });
};

/** Cities whose country, country code, city, city code or Kouni code contain the search term */
export const searchCities = (cities: City[], term: string): City[] => {
  const query = term.trim().toLowerCase();
  if (!query) return cities;

  return cities.filter((city) =>
    [city.country, city.iso3, city.city, city.code, city.kouni_tumlare_code]
      .filter(Boolean)
      .some((value) => String(value).toLowerCase().includes(query)),
  );
};

export const allCities = buildCities(cityCodes, {
  cityLatLng,
  countryCodes,
  countryTimezones,
  countryCurrencies,
  countryLanguages,
});
