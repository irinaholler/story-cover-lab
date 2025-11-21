import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  base: "/story-cover-lab/", // <- important for subfolder deployment
  publicDir: "public", // Ensure public folder is copied to dist
  build: {
    // Ensure assets are properly handled
    assetsDir: "assets",
    copyPublicDir: true, // Explicitly copy public directory
  },
});
