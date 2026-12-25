import type { FC, ReactNode } from "react";
import type { HaiProps, HaiSize } from "../../types";
import {
  getHaiName,
  getHaiSizePixels,
  getOrientedHaiSizePixels,
} from "../../utils";
import { HAI_COLORS, HAI_SELECTED_LIFT } from "../../theme/colors";
import { toTileImageSource, useTileImage } from "../TileImageProvider";
import {
  Image,
  Pressable,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from "react-native";

/** 状態(回転・ハイライト・選択・薄表示)に応じたコンテナスタイルを組み立てる */
const buildContainerStyle = (
  size: HaiSize,
  state: Pick<
    HaiProps,
    "rotated" | "highlighted" | "selected" | "dimmed" | "style"
  >,
): StyleProp<ViewStyle> => {
  const {
    rotated = false,
    highlighted = false,
    selected = false,
    dimmed = false,
    style,
  } = state;
  const { width, height } = getOrientedHaiSizePixels(size, rotated);

  return [
    styles.container,
    {
      width,
      height,
      opacity: dimmed ? 0.5 : 1,
      // 回転時はレイアウトボックスのはみ出しを許容
      // （視覚的な絵柄はコンテナ内に収まるが、レイアウトボックスは縦長のままのため）
      overflow: rotated ? "visible" : "hidden",
    },
    // Highlighted (Yellow ring)
    highlighted && {
      borderColor: HAI_COLORS.highlight,
      borderWidth: 2,
    },
    // Selected (Blue ring + lift)
    selected && {
      borderColor: HAI_COLORS.selected,
      borderWidth: 2,
      transform: [{ translateY: HAI_SELECTED_LIFT }],
    },
    style,
  ];
};

/**
 * 画像の角度（度）。横向き（`rotated`）の 90 度と上下逆さ（`inverted`）の 180 度を足し、
 * 0 / 90 / 180 / 270 度のどれかになる
 */
const resolveImageRotation = (rotated: boolean, inverted: boolean): number =>
  (rotated ? 90 : 0) + (inverted ? 180 : 0);

/**
 * 回転時は元の縦長サイズのまま90度回転させる（overflow: visible で表示）。
 * 上下逆さは画像だけを回す — コンテナを回すと選択時の持ち上がり（translateY）や
 * 利用側の style の transform まで逆向きになるため
 */
const buildImageStyle = (
  size: HaiSize,
  rotated: boolean,
  inverted: boolean,
) => {
  const pixels = getHaiSizePixels(size);
  const rotation = resolveImageRotation(rotated, inverted);
  return [
    styles.image,
    rotated && {
      width: pixels.width - 6,
      height: pixels.height - 6,
    },
    rotation !== 0 && { transform: [{ rotate: `${String(rotation)}deg` }] },
  ];
};

/**
 * 牌コンポーネント
 *
 * FluffyStuff/riichi-mahjong-tiles のPNG画像を使用して
 * 高品質な麻雀牌を描画します。
 *
 * 画像の参照先は `TileImageProvider` で差し替えられる（既定は同梱の data URI）。
 * `alt` は省略時に牌の名前になる。押せる牌のラベルも `alt` に従うが、
 * `alt` が空文字のときは牌の名前にする（名前の無いボタンを作らない）。
 *
 * 押せる牌（`onClick` あり）だけを `Pressable` で包む。押せない牌まで `Pressable` に
 * すると、React Native ではタッチを最も内側の `Pressable` が受け取るため、
 * ボタンの中に置いた牌が親のタップを奪う。
 */
export const Hai: FC<HaiProps> = ({
  hai,
  size = "md",
  alt,
  rotated = false,
  inverted = false,
  highlighted = false,
  dimmed = false,
  selected = false,
  onClick,
  style,
}) => {
  // React Native の Image は文字列の source を描かないので { uri } に揃える
  const tileImageSource = toTileImageSource(useTileImage(hai));

  const containerStyle = buildContainerStyle(size, {
    rotated,
    highlighted,
    selected,
    dimmed,
    style,
  });

  const imageStyle = buildImageStyle(size, rotated, inverted);

  const haiName = getHaiName(hai);

  const image: ReactNode = (
    <Image
      source={tileImageSource}
      alt={alt ?? haiName}
      style={imageStyle}
      resizeMode="contain"
    />
  );

  if (onClick === undefined) {
    return <View style={containerStyle}>{image}</View>;
  }

  return (
    <Pressable
      onPress={() => {
        onClick(hai);
      }}
      style={containerStyle}
      accessibilityRole="button"
      // 画像を装飾扱い（alt=""）にしても、ボタンには名前が要る
      accessibilityLabel={alt === undefined || alt === "" ? haiName : alt}
    >
      {image}
    </Pressable>
  );
};

const styles = StyleSheet.create({
  container: {
    display: "flex", // Web環境で flexbox を有効にする
    backgroundColor: HAI_COLORS.background, // hai-bg
    borderColor: HAI_COLORS.border, // hai-border
    borderWidth: 1,
    borderRadius: 4, // rounded
    overflow: "hidden",
    padding: 2, // p-0.5
    justifyContent: "center",
    alignItems: "center",
    // Shadow (shadow-hai)。react-native-web が shadow* を非推奨にしたので boxShadow で描く。
    // React Native では 0.76 以降（New Architecture）で描かれる。Android の elevation は
    // boxShadow と二重になるので併用しない
    boxShadow: "0px 1px 2px rgba(0,0,0,0.15)",
  },
  image: {
    width: "100%",
    height: "100%",
  },
});
