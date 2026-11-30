/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** OpenWeather API key, from .env.local (not committed) */
  readonly VITE_OPENWEATHER_API_KEY?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
