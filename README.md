# Country & City Codes

[![CI](https://github.com/arlanviray/country-city-codes/actions/workflows/ci.yml/badge.svg)](https://github.com/arlanviray/country-city-codes/actions/workflows/ci.yml)

A searchable list of nearly 1,500 cities with their airport and city codes. Each city opens a pop-up with its country's currency, languages, local time and current weather.

Demo: [reactjs.creativewiz.uk/country-city-codes](https://reactjs.creativewiz.uk/country-city-codes)

## Features

- Search by country, country code, city, city code or Kouni Tumlare code
- Flags, currency, languages and the local date and time for each city
- Current weather from the [OpenWeather](https://openweathermap.org/api) API
- A Google Maps link for each city

The data lives in `src/data` as TypeScript files. `src/cities.ts` joins it into one list when the app loads.

## Run it

```bash
npm install
npm run dev
```

The weather needs an OpenWeather API key in `.env.local`, which Git ignores. Without it, the app works but shows no weather.

```bash
VITE_OPENWEATHER_API_KEY=your-key
```

Vite builds the key into the JavaScript, so anyone using the site can see it. Use a free key with no billing attached.

## Scripts

| Command             | What it does                 |
| ------------------- | ---------------------------- |
| `npm run dev`       | Starts the dev server        |
| `npm run build`     | Builds the site into `dist/` |
| `npm test`          | Runs the Vitest tests        |
| `npm run lint`      | Lints with ESLint            |
| `npm run typecheck` | Type-checks with TypeScript  |
| `npm run format`    | Formats with Prettier        |

The build uses relative paths, so `dist/` can be uploaded to any folder on a web server.

Built with React 19, TypeScript, Vite and Sass.
