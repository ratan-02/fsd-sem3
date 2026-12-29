import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // In dev, forward API calls to the Express server (npm start in exp12-sms)
  server: {
    proxy: { "/api": "http://localhost:5004" },
  },
});
