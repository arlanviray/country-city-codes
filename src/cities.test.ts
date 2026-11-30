import { allCities, buildCities, searchCities } from "./cities";

const find = (city: string, country: string) =>
  allCities.find((c) => c.city === city && c.country === country)!;

describe("allCities", () => {
  it("includes every city, each once", () => {
    expect(allCities).toHaveLength(1496);
    const keys = allCities.map((c) => `${c.city}|${c.country}|${c.code}`);
    expect(new Set(keys).size).toBe(keys.length);
  });

  it("finds coordinates for at least as many cities as before", () => {
    // 133 cities had none with the old city-name-only lookup
    const missing = allCities.filter((c) => c.lat === undefined);
    expect(missing.length).toBeLessThanOrEqual(132);
  });

  it("uses each country's own coordinates for city names shared by two countries", () => {
    // these used to get the other country's coordinates, and so its weather
    for (const [city, a, b] of [
      ["Hamilton", "Bermuda", "New Zealand"],
      ["Santiago", "Chile", "Dominican Republic"],
      ["La Paz", "Mexico", "Bolivia"],
      ["Leon", "Mexico", "Spain"],
    ]) {
      expect(find(city, a).lat).not.toBe(find(city, b).lat);
    }
    expect(find("Hamilton", "New Zealand").lat).toBeLessThan(0);
    expect(find("Hamilton", "Bermuda").lat).toBeGreaterThan(0);
  });

  it("joins the country's details", () => {
    expect(find("Aalborg", "Denmark")).toMatchObject({
      iso2: "DK",
      iso3: "DNK",
      currency_code: "DKK",
    });
  });
});

describe("buildCities", () => {
  it("leaves details empty when a country has no data", () => {
    const [city] = buildCities(
      [{ city: "X", country: "Nowhere", code: "XXX" }],
      {
        cityLatLng: [],
        countryCodes: [],
        countryTimezones: [],
        countryCurrencies: [],
        countryLanguages: [],
      },
    );
    expect(city).toMatchObject({ city: "X", lat: undefined, iso2: undefined });
  });
});

describe("searchCities", () => {
  it("returns everything for an empty search", () => {
    expect(searchCities(allCities, "  ")).toBe(allCities);
  });

  it("matches city, country, city code and country code, ignoring case", () => {
    expect(searchCities(allCities, "aalborg").map((c) => c.code)).toContain(
      "AAL",
    );
    expect(searchCities(allCities, "DENMARK").length).toBeGreaterThan(1);
    expect(
      searchCities(allCities, "gbr").every(
        (c) =>
          c.iso3 === "GBR" || /gbr/i.test(`${c.city}${c.country}${c.code}`),
      ),
    ).toBe(true);
  });

  it("doesn't match the word 'undefined' on cities without a Kouni code", () => {
    expect(searchCities(allCities, "undefined")).toEqual([]);
  });
});
