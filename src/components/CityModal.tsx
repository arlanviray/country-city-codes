import { useEffect, useRef } from "react";
import type { City } from "../types";
import type { Weather } from "../weather";
import Flag from "./Flag";
import "./modal.scss";

type Props = {
  city: City | null;
  localTime: string;
  /** undefined while loading, null when there's no weather to show */
  weather: Weather | null | undefined;
  onClose: () => void;
};

export default function CityModal({
  city,
  localTime,
  weather,
  onClose,
}: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // open and close the native <dialog> to match the selected city
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (city && !dialog.open) dialog.showModal();
    if (!city && dialog.open) dialog.close();
  }, [city]);

  return (
    <dialog
      ref={dialogRef}
      data-modal
      onClose={onClose}
      aria-labelledby="modal-title"
    >
      {city && (
        <div className="modal-container">
          <div className="modal-title" id="modal-title">
            {city.iso2 && <Flag code={city.iso2} country={city.country} />}
            {city.country}
            {city.iso3 && <p>{city.iso3}</p>}
          </div>
          <div className="modal-body">
            <p>
              <strong>City:</strong> {city.city}
              <span>({city.code})</span>
            </p>

            {city.currency_name && (
              <p>
                <strong>Currency:</strong> {city.currency_name}
                <span>({city.currency_code})</span>
              </p>
            )}

            {city.languages && (
              <p>
                <strong>Languages:</strong> {city.languages.join(", ")}.
              </p>
            )}

            {localTime && (
              <p className="timezone">
                <strong>Timezone:</strong> {localTime}
              </p>
            )}

            {weather === undefined ? (
              <p>
                <span>Loading the weather...</span>
              </p>
            ) : weather ? (
              <div className="weather">
                <img
                  src={`https://openweathermap.org/img/w/${weather.icon}.png`}
                  alt={weather.desc}
                />
                <div>
                  <strong>{weather.temp}</strong>
                  <br />
                  <span>{weather.desc}</span>
                </div>
              </div>
            ) : (
              <p>
                <span>Currently no available weather stat for this city!</span>
              </p>
            )}
          </div>
          <button
            type="button"
            data-close-modal
            onClick={onClose}
            aria-label="Close"
          >
            X
          </button>
        </div>
      )}
    </dialog>
  );
}
