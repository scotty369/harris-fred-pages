import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Set VITE_BASE to "/<your-repo-name>/" when deploying to GitHub Pages
// from a project repo (not a <user>.github.io repo). The workflow below
// sets this automatically from the repo name.
export default defineConfig({
  plugins: [react()],
  base: process.env.VITE_BASE ?? "/",
});
