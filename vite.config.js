import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: {
    rollupOptions: {
      input: [
        "index.html",
        "contact.html",
        "succes.html",
        "sponsor.html",
        "donator.html",
        "calculator-donator.html",
        "partener.html",
      ],
    },
  },
});
