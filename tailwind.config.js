import { HAI_DIMENSIONS } from "./src/theme/haiDimensions";

// 牌サイズのTailwindユーティリティを単一の真実源(HAI_DIMENSIONS)から生成する。
// 回転時は幅と高さを入れ替える。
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
  content: ["./src/**/*.{js,ts,jsx,tsx}", "./stories/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      // 牌の色は src/theme/colors.ts の HAI_COLORS だけが持つ（Hai は StyleSheet で描き、
      // Tailwind の色クラスは使わない）。ここに色を足すと定義が 2 か所になり食い違う
      width: haiWidth,
      height: haiHeight,
      spacing: {
        "hai-gap": "2px",
        "furo-gap": "8px",
      },
      boxShadow: {
        hai: "0 1px 2px rgba(0, 0, 0, 0.15), inset 0 1px 0 rgba(255, 255, 255, 0.5)",
        "hai-back": "0 1px 2px rgba(0, 0, 0, 0.15)",
      },
    },
  },
  plugins: [],
};
