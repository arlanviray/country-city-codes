import react from "@vitejs/plugin-react-swc";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  // relative asset paths, so the build works from a sub-folder like /country-city-codes/
  base: "./",
  test: {
    globals: true,
  },
});
