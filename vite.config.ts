import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";
import { resolve } from "path";

export default defineConfig({
  plugins: [
    react(),
    dts({
      insertTypesEntry: true,
      include: ["src"],
      exclude: ["**/*.test.ts", "**/*.test.tsx", "**/*.stories.tsx", "src/test/**"],
    }),
  ],
  build: {
    lib: {
      // 画像本体（base64 の data URI、2MB 超）は bundled-images にだけ入れる。
      // index から画像のモジュールを参照しないことは scripts/assert-no-inline-images.mjs が
      // ビルドの最後に検査する
      entry: {
        index: resolve(import.meta.dirname, "src/index.ts"),
        "bundled-images": resolve(import.meta.dirname, "src/bundled-images.ts"),
      },
      name: "MahjongReactUI",
      // ESM だけを出す。依存の @pai-forge/riichi-mahjong が ESM 専用で、CJS を出しても
      // require できないため。require() する利用側には package.json の exports の
      // "default" で同じ ESM を渡す（Node の require(esm)）
      formats: ["es"],
      fileName: (_format, entryName) => `${entryName}.js`,
    },
    rolldownOptions: {
      external: ["react", "react-dom", "react/jsx-runtime", "@pai-forge/riichi-mahjong", "react-native"],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
          "react/jsx-runtime": "jsxRuntime",
          "@pai-forge/riichi-mahjong": "RiichiMahjong",
          "react-native": "ReactNative",
        },
      },
    },
    cssCodeSplit: false,
    sourcemap: true,
  },
});
