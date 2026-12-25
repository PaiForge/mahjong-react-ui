import type { StyleProp, ViewStyle } from "react-native";
import type {
  HaiKindId,
  Tehai as TehaiType,
  CompletedMentsu,
  Furo as FuroType,
} from "@pai-forge/riichi-mahjong";
import type { HAI_SIZES } from "../theme/haiDimensions";

/**
 * 牌のサイズバリアント（`"xs"` 〜 `"xl"`）。一覧は `HAI_SIZES` が持つ
 */
export type HaiSize = (typeof HAI_SIZES)[number];

/**
 * 牌コンポーネントのProps
 */
export interface HaiProps {
  readonly hai: HaiKindId;
  readonly size?: HaiSize;
  /**
   * 画像の代替テキスト。省略時は牌の名前（`getHaiName`、例: 一萬・東）。
   * 装飾として並べるだけで読み上げ不要なら `""` を渡す。
   * 押せる牌（`onClick` あり）のボタンのラベルにも使うが、`""` のときは
   * ボタンのラベルだけ牌の名前になる（名前の無いボタンを作らない）
   */
  readonly alt?: string;
  readonly rotated?: boolean;
  /**
   * 上下逆さ（180 度）に描く。既定は false。
   *
   * 実卓で手牌に逆さの牌が混ざる見え方を出すためのもの。`rotated` と組み合わせると
   * 画像の角度は 270 度になる。寸法・枠・選択時の持ち上がりは `rotated` だけで決まり、
   * 逆さにしても変わらない（逆さにするのは画像だけで、コンテナは回さない）
   */
  readonly inverted?: boolean;
  readonly highlighted?: boolean;
  readonly dimmed?: boolean;
  readonly selected?: boolean;
  readonly onClick?: (hai: HaiKindId) => void;
  readonly style?: StyleProp<ViewStyle>;
}

/**
 * 牌の裏面の色
 */
export type HaiBackColor = "red" | "blue" | "yellow";

/**
 * 牌の裏面コンポーネントのProps（`HaiBack` は web 専用）
 */
export interface HaiBackProps {
  readonly size?: HaiSize;
  readonly rotated?: boolean;
  readonly color?: HaiBackColor;
  readonly className?: string;
}

/**
 * 手牌コンポーネントのProps（`Tehai` は web 専用）
 */
export interface TehaiProps {
  readonly tehai: TehaiType;
  readonly tsumo?: HaiKindId;
  readonly size?: HaiSize;
  readonly onHaiClick?: (hai: HaiKindId, index: number) => void;
  readonly selectedIndices?: readonly number[];
  readonly className?: string;
}

/**
 * 副露コンポーネントのProps（`Furo` は web 専用）
 */
export interface FuroProps {
  readonly mentsu: CompletedMentsu;
  /**
   * 副露情報（鳴き元・鳴きの種類）。省略時は `mentsu.furo` を使う。
   * どちらにも無い槓子は暗槓（両端が裏向き）として描く
   */
  readonly furo?: FuroType;
  readonly size?: HaiSize;
  readonly className?: string;
}
