import { defineConfig } from "vitest/config";
import path from "path";

export default defineConfig({
  test: {
    environment: "node",
    include: ["tests/unit/**/*.test.ts"],
  },
  resolve: {
    alias: [
      { find: "@/content", replacement: path.resolve(__dirname, "./content") },
      { find: "@", replacement: path.resolve(__dirname, "./src") },
    ],
  },
});
