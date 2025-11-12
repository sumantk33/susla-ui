import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import path, { resolve } from "path";
import dts from "vite-plugin-dts";

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    dts({
      insertTypesEntry: true,
      rollupTypes: true,
      tsconfigPath: resolve(__dirname, "tsconfig.app.json"),
      include: [resolve(__dirname, "src")],
      exclude: [
        "**/*.test.ts",
        "**/*.test.tsx",
        "**/vite.config.ts",
        "node_modules",
      ],
    }),
  ],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },

  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "CoreUI",
      formats: ["es"],
    },
    cssCodeSplit: false,
    minify: false, // Preserve code structure for better tree shaking
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "react-router-dom",
        /^@radix-ui\/.*/,
        "class-variance-authority",
        "clsx",
        "tailwind-merge",
        "lucide-react",
        "motion",
      ],
      output: {
        preserveModules: true, // Preserve module structure for tree shaking
        preserveModulesRoot: "src",
        exports: "named", // Use named exports for better tree shaking
        entryFileNames: "[name].mjs",
        assetFileNames: (assetInfo) => {
          if (assetInfo.name && assetInfo.name.endsWith(".css")) {
            return "index.css";
          }
          return assetInfo.name || "asset";
        },
      },
    },
  },
});
