import react from "@vitejs/plugin-react";

import { defineConfig } from "vite";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],

  server: {
    open: true,
    host: true,
  },
  build: {
    outDir: "ant99-client",
    // outDir: "build",
    sourcemap: true,
  },
});
