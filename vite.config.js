import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import tailwindcss from "@tailwindcss/vite";

// Basic Vite + React + Tailwind v4 config
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173
  }
});

