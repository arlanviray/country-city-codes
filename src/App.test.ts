import { localTime } from "./App";
import { mapUrl } from "./components/CityRow";

describe("localTime", () => {
  it("formats the time in the city's timezone", () => {
    const now = new Date("2026-11-30T12:00:00Z");
    expect(localTime("Asia/Tokyo", now, "en-GB")).toBe(
      "30 November 2026 at 21:00",
    );
    expect(localTime("Europe/London", now, "en-GB")).toBe(
      "30 November 2026 at 12:00",
    );
  });

  it("is empty when the timezone is unknown", () => {
    expect(localTime(undefined)).toBe("");
  });
});

describe("mapUrl", () => {
  it("searches Google Maps for the city and country", () => {
    const url = new URL(mapUrl("St. John's", "Antigua, Barbuda"));
    expect(url.searchParams.get("query")).toBe("St John's Antigua Barbuda");
  });
});
