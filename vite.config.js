import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { copyFileSync, mkdirSync } from "node:fs";
import { resolve } from "node:path";

export default defineConfig({
  base: "./",
  publicDir: "assets",
  plugins: [
    react(),
    {
      name: "copy-custom-domain",
      closeBundle() {
        mkdirSync(resolve("dist"), { recursive: true });
        copyFileSync(resolve("CNAME"), resolve("dist", "CNAME"));
      },
    },
  ],
});
