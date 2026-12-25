import { HaiKind } from "@pai-forge/riichi-mahjong";
import { Hai } from "../components/Hai/Hai";
import type { HaiProps } from "../types";
import { renderWithTileImages } from "./render-with-tile-images";

/**
 * 牌（一萬）を描き、コンテナと画像の style 属性を返す
 *
 * react-native(-web) 実装の `Hai` は状態（色・opacity・transform）をインラインスタイルで
 * 表すので、状態のテストはこの文字列を見る。
 */
export function renderHaiStyles(props: Omit<HaiProps, "hai">): {
  readonly wrapper: string;
  readonly image: string;
} {
  const { container } = renderWithTileImages(
    <Hai hai={HaiKind.ManZu1} {...props} />,
  );
  const wrapper = container.firstElementChild;
  // react-native-web は Image を背景画像の div と img の組で描く。角度は img の親に付く
  const imageBox = container.querySelector("img")?.parentElement;
  return {
    wrapper: wrapper?.getAttribute("style") ?? "",
    image: imageBox?.getAttribute("style") ?? "",
  };
}
