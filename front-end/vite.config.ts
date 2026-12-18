import react from "@vitejs/plugin-react";
import path from "path";
import { defineConfig } from "vite";

console.log(path.resolve(import.meta.dirname, "./src"));
// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true,
    port: 5173,
  },
  resolve: {
    alias: {
      "@": path.resolve(import.meta.dirname, "./src"),
    },
  },
});
