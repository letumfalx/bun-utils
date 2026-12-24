import { defineConfig } from "tsdown";

export default defineConfig({
  clean: true,
  deps: {
    neverBundle: true,
  },
  dts: true,
  entry: "./index.ts",
  exports: {
    packageJson: false,
  },
  format: ["esm", "commonjs"],
  outDir: "dist",
  platform: "node",
});
