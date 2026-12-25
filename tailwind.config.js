import { HAI_DIMENSIONS } from "./src/theme/haiDimensions";

// 牌サイズのTailwindユーティリティを単一の真実源(HAI_DIMENSIONS)から生成する。
// 回転時は幅と高さを入れ替える。
// Tailwind CSS 4 は設定ファイルを自動では読まないので、src/styles.css の @config が
// このファイルを読み込む。寸法を CSS の @theme に数値で書き写すと定義が 2 か所になるため、
// 牌サイズだけは JavaScript の設定として残している（影は src/styles.css の @theme が持つ）
const haiWidth = {};
const haiHeight = {};
for (const [size, { width, height }] of Object.entries(HAI_DIMENSIONS)) {
  haiWidth[`hai-${size}`] = `${width}px`;
  haiHeight[`hai-${size}`] = `${height}px`;
  haiWidth[`hai-${size}-rotated`] = `${height}px`;
  haiHeight[`hai-${size}-rotated`] = `${width}px`;
}

/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      // 牌の色は src/theme/colors.ts の HAI_COLORS だけが持つ（Hai は StyleSheet で描き、
      // Tailwind の色クラスは使わない）。ここに色を足すと定義が 2 か所になり食い違う
      width: haiWidth,
      height: haiHeight,
    },
  },
};
