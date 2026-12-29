import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // In dev, forward API calls to the Express server (npm start in the project root)
  server: {
    proxy: { "/api": "http://localhost:5005" },
  },
});
