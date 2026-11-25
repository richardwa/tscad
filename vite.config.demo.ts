import path from "path";
import { defineConfig } from "vite";

// Static build: no express middleware and no server API. Project files are
// bundled by import.meta.glob and the router uses URL hashes.
export default defineConfig({
  root: "src/client",
  base: "./",
  define: {
    __STATIC_DEMO__: "true",
  },
  build: {
    outDir: path.resolve(import.meta.dirname, "docs/demo"),
    emptyOutDir: true,
  },
});
