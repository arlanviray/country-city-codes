import type { City } from "../types";
import Flag from "./Flag";

type Props = { city: City; onView: (city: City) => void };

/** Google Maps search link for a city */
export const mapUrl = (city: string, country: string) =>
  `https://www.google.com/maps/search/?${new URLSearchParams({
    api: "1",
    query: `${city} ${country}`.replace(/[,.]/g, ""),
  })}`;

export default function CityRow({ city, onView }: Props) {
  return (
    <tr>
      <td>
        <div>
          {city.iso2 && <Flag code={city.iso2} country={city.country} />}
          {city.country}
        </div>
      </td>
      <td>{city.city}</td>
      <td>
        {city.code}
        {city.kouni_tumlare_code && (
          <strong style={{ color: "red" }}>
            <br />
            {city.kouni_tumlare_code} (Kouni)
          </strong>
        )}
      </td>
      <td>
        <button type="button" onClick={() => onView(city)}>
          View
        </button>
      </td>
      <td>
        <a
          href={mapUrl(city.city, city.country)}
          target="_blank"
          rel="noopener noreferrer"
        >
          Map
        </a>
      </td>
    </tr>
  );
}
