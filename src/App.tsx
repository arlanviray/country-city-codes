import { useEffect, useMemo, useState } from "react";
import { allCities, searchCities } from "./cities";
import CityModal from "./components/CityModal";
import CityRow from "./components/CityRow";
import Header from "./components/Header";
import type { City } from "./types";
import { fetchWeather, type Weather } from "./weather";

/** Date and time in a city's timezone, in the visitor's locale by default */
export const localTime = (
  timezone?: string,
  now = new Date(),
  locale: string | string[] = [],
) =>
  timezone
    ? new Intl.DateTimeFormat(locale, {
        dateStyle: "long",
        timeStyle: "short",
        timeZone: timezone,
      }).format(now)
    : "";

export default function App() {
  const [term, setTerm] = useState("");
  const [selected, setSelected] = useState<City | null>(null);
  const [weather, setWeather] = useState<Weather | null | undefined>();

  const results = useMemo(() => searchCities(allCities, term), [term]);

  const openCity = (city: City) => {
    setWeather(undefined);
    setSelected(city);
  };

  // load the selected city's weather; a slow reply for an earlier city is dropped
  useEffect(() => {
    if (!selected) return;
    const controller = new AbortController();
    fetchWeather(selected.lat, selected.lng, controller.signal)
      .then(setWeather)
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        console.warn("Weather request failed:", error);
        setWeather(null);
      });
    return () => controller.abort();
  }, [selected]);

  return (
    <>
      <Header onSearch={setTerm} />
      <main>
        <div className="table-container">
          {results.length ? (
            <table>
              <thead>
                <tr>
                  <th>Country</th>
                  <th>City</th>
                  <th>Code</th>
                  <th>Stats</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {results.map((city) => (
                  <CityRow
                    key={`${city.city}|${city.country}|${city.code}`}
                    city={city}
                    onView={openCity}
                  />
                ))}
              </tbody>
            </table>
          ) : (
            <p className="no-results">Ooops! No matching results...</p>
          )}
        </div>
      </main>

      <CityModal
        city={selected}
        localTime={localTime(selected?.timezone)}
        weather={weather}
        onClose={() => setSelected(null)}
      />
    </>
  );
}
