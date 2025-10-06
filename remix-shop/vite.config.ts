import { vitePlugin as remix } from "@remix-run/dev";
import { defineConfig } from "vite";
import { visualizer } from "rollup-plugin-visualizer";

export default defineConfig({
  plugins: [
    remix({
      future: {
        v3_fetcherPersist: true,
        v3_relativeSplatPath: true,
        v3_throwAbortReason: true,
      },
    }),
    visualizer({
      emitFile: true,
      filename: "stats.html",
    }),
  ],
});
