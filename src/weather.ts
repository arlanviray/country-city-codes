export type Weather = { temp: string; desc: string; icon: string };

/** OpenWeather current-weather URL for a location, in °C */
export const weatherUrl = (lat: number, lng: number, apiKey: string) =>
  `https://api.openweathermap.org/data/2.5/weather?${new URLSearchParams({
    lat: String(lat),
    lon: String(lng),
    units: "metric",
    appid: apiKey,
  })}`;

/** Turns an OpenWeather response into what the pop-up shows, or null if it's unusable */
export const parseWeather = (data: unknown): Weather | null => {
  const body = data as {
    main?: { temp?: number };
    weather?: { description?: string; icon?: string }[];
  };
  const temp = body?.main?.temp;
  const current = body?.weather?.[0];
  if (typeof temp !== "number" || !current?.icon) return null;
  return {
    temp: `${temp}°C`,
    desc: current.description ?? "",
    icon: current.icon,
  };
};

/** Current weather, or null when there's no key, location or answer */
export const fetchWeather = async (
  lat: number | undefined,
  lng: number | undefined,
  signal?: AbortSignal,
  apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY,
): Promise<Weather | null> => {
  if (lat === undefined || lng === undefined || !apiKey) return null;
  const response = await fetch(weatherUrl(lat, lng, apiKey), { signal });
  if (!response.ok) return null;
  return parseWeather(await response.json());
};
