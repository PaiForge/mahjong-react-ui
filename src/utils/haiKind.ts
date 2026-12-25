import {
  HaiKind,
  HaiType,
  haiKindToNumber,
  kindIdToHaiType,
  type HaiKindId,
} from "@pai-forge/riichi-mahjong";

/**
 * 牌のドメイン知識（牌種の分類・数値化・名称）に関するユーティリティ。
 *
 * リーチ麻雀のドメイン概念を扱い、UI都合（サイズ・スタイル）には依存しない。
 */

/**
 * 牌種タイプ（`kindIdToHaiType`）と数牌の数値（`haiKindToNumber`）の判定は
 * `@pai-forge/riichi-mahjong` の実装をそのまま公開する。このパッケージで再実装しない
 * （ドメインロジックはライブラリに委譲する。`docs/architecture.md` の設計原則 4）。
 */
export { kindIdToHaiType, haiKindToNumber };

/**
 * 字牌の名前を取得する
 */
export function getJihaiName(kind: HaiKindId): string | undefined {
  switch (kind) {
    case HaiKind.Ton:
      return "東";
    case HaiKind.Nan:
      return "南";
    case HaiKind.Sha:
      return "西";
    case HaiKind.Pei:
      return "北";
    case HaiKind.Haku:
      return "白";
    case HaiKind.Hatsu:
      return "發";
    case HaiKind.Chun:
      return "中";
    default:
      return undefined;
  }
}

/** 数牌の数字の漢数字表記（1〜9） */
const KANSUUJI = [
  "一",
  "二",
  "三",
  "四",
  "五",
  "六",
  "七",
  "八",
  "九",
] as const;

/** 数牌の牌種ごとの接尾辞 */
const SUUHAI_SUFFIX: Partial<Record<HaiType, string>> = {
  [HaiType.Manzu]: "萬",
  [HaiType.Pinzu]: "筒",
  [HaiType.Souzu]: "索",
};

/**
 * 牌の名前を取得する（例: 一萬・五筒・九索・東・白）
 *
 * `Hai` の `alt` の既定値。画像だけの牌に、スクリーンリーダーと検索エンジンが
 * 読める名前を与える。
 */
export function getHaiName(kind: HaiKindId): string {
  const jihai = getJihaiName(kind);
  if (jihai !== undefined) return jihai;
  const number = haiKindToNumber(kind);
  const kanji = number === undefined ? undefined : KANSUUJI[number - 1];
  const suffix = SUUHAI_SUFFIX[kindIdToHaiType(kind)];
  if (kanji === undefined || suffix === undefined) return String(kind);
  return `${kanji}${suffix}`;
}
