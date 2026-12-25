import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    // プロセスを使い回し、ファイルごとに vm のコンテキストを作り直す。既定の forks は
    // ファイルごとにプロセスを起動し、jsdom の読み込みを毎回やり直すので 2 倍ほど遅い。
    //
    // `process` はファイル間で共有される。`process.env` を書き換えるテストを足すときは、
    // ファイルの終わりに元へ戻すこと。
    pool: "vmForks",
    globals: true,
    environment: "jsdom",
    setupFiles: ["./src/test/setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
    coverage: {
      provider: "v8",
      reporter: ["text", "html"],
      exclude: ["**/*.stories.tsx", "**/*.test.tsx"],
    },
  },
  resolve: {
    alias: {
      "react-native": "react-native-web",
    },
  },
});
