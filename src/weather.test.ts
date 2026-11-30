import { fetchWeather, parseWeather, weatherUrl } from "./weather";

describe("weatherUrl", () => {
  it("asks for metric weather at the location", () => {
    const url = new URL(weatherUrl(51.5, -0.12, "key123"));
    expect(url.searchParams.get("lat")).toBe("51.5");
    expect(url.searchParams.get("lon")).toBe("-0.12");
    expect(url.searchParams.get("units")).toBe("metric");
    expect(url.searchParams.get("appid")).toBe("key123");
  });
});

describe("parseWeather", () => {
  it("reads the temperature, description and icon", () => {
    expect(
      parseWeather({
        main: { temp: 7.5 },
        weather: [{ description: "light rain", icon: "10d" }],
      }),
    ).toEqual({ temp: "7.5°C", desc: "light rain", icon: "10d" });
  });

  it("returns null for an error or incomplete response", () => {
    expect(parseWeather({ cod: 401, message: "Invalid API key" })).toBeNull();
    expect(parseWeather(null)).toBeNull();
  });
});

describe("fetchWeather", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("returns null without asking when there's no location or key", async () => {
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    await expect(
      fetchWeather(undefined, 1, undefined, "key"),
    ).resolves.toBeNull();
    await expect(fetchWeather(1, 1, undefined, "")).resolves.toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("returns null when OpenWeather answers with an error", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    await expect(fetchWeather(1, 1, undefined, "key")).resolves.toBeNull();
  });
});
