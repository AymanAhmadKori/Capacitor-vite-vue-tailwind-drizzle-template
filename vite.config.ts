import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    tailwindcss(),
    {
      name: "sql-as-text",
      transform(code, id) {
        if (id.endsWith(".sql")) {
          return {
            code: `export default ${JSON.stringify(code)};`,
            map: null,
          };
        }
      },
    },
  ],
  base: "./",
  resolve: {
    alias: { "@db": fileURLToPath(new URL("./src/db", import.meta.url)) },
  },
});
