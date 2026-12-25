import { describe, expect, it } from "vitest";
import { renderWithTileImages } from "../../test/render-with-tile-images";
import {
  HaiKind,
  MentsuType,
  FuroType,
  Tacha,
} from "@pai-forge/riichi-mahjong";
import { Furo } from "./Furo";
import { BackImage } from "../../assets/tiles";

/** 描画された牌のうち裏向き（HaiBack）の枚数を数える */
const countBackTiles = (container: HTMLElement): number =>
  Array.from(container.querySelectorAll("img")).filter(
    (img) => img.getAttribute("src") === BackImage,
  ).length;

describe("Furo", () => {
  it("should render a chi from kamicha", () => {
    const { container } = renderWithTileImages(
      <Furo
        mentsu={{
          type: MentsuType.Shuntsu,
          hais: [HaiKind.ManZu1, HaiKind.ManZu2, HaiKind.ManZu3],
        }}
        furo={{
          type: FuroType.Chi,
          from: Tacha.Kamicha,
          nakiHai: HaiKind.ManZu1,
        }}
      />,
    );
    const imgs = container.querySelectorAll("img");
    expect(imgs.length).toBe(3);
  });

  it("should render a pon from toimen", () => {
    const { container } = renderWithTileImages(
      <Furo
        mentsu={{
          type: MentsuType.Koutsu,
          hais: [HaiKind.Chun, HaiKind.Chun, HaiKind.Chun],
        }}
        furo={{ type: FuroType.Pon, from: Tacha.Toimen, nakiHai: HaiKind.Chun }}
      />,
    );
    const imgs = container.querySelectorAll("img");
    expect(imgs.length).toBe(3);
  });

  it("should render a daiminkan from shimocha as an open meld (no back tiles)", () => {
    const { container } = renderWithTileImages(
      <Furo
        mentsu={{
          type: MentsuType.Kantsu,
          hais: [HaiKind.Haku, HaiKind.Haku, HaiKind.Haku, HaiKind.Haku],
        }}
        furo={{
          type: FuroType.Daiminkan,
          from: Tacha.Shimocha,
          nakiHai: HaiKind.Haku,
        }}
      />,
    );
    expect(container.querySelectorAll("img").length).toBe(4);
    expect(countBackTiles(container)).toBe(0);
  });

  it("should render a kakan as an open meld (no back tiles)", () => {
    // 加槓は明槓（16符）。暗槓と誤って裏向きで描画してはならない（回帰テスト）
    const { container } = renderWithTileImages(
      <Furo
        mentsu={{
          type: MentsuType.Kantsu,
          hais: [HaiKind.Hatsu, HaiKind.Hatsu, HaiKind.Hatsu, HaiKind.Hatsu],
        }}
        furo={{
          type: FuroType.Kakan,
          from: Tacha.Toimen,
          nakiHai: HaiKind.Hatsu,
          kakanHai: HaiKind.Hatsu,
        }}
      />,
    );
    expect(container.querySelectorAll("img").length).toBe(4);
    expect(countBackTiles(container)).toBe(0);
  });

  it("should render an ankan with two back tiles", () => {
    const { container } = renderWithTileImages(
      <Furo
        mentsu={{
          type: MentsuType.Kantsu,
          hais: [HaiKind.Hatsu, HaiKind.Hatsu, HaiKind.Hatsu, HaiKind.Hatsu],
        }}
      />,
    );
    expect(container.querySelectorAll("img").length).toBe(4);
    expect(countBackTiles(container)).toBe(2);
  });

  describe("furo prop が無いときは mentsu.furo を使う", () => {
    /**
     * 横向き（90 度回転）で描かれた牌の位置を返す。
     * react-native-web は Image を背景画像の div と img の組で描き、角度は img の親に付く
     */
    const findRotatedIndices = (container: HTMLElement): readonly number[] =>
      Array.from(container.querySelectorAll("img")).flatMap((img, index) =>
        (img.parentElement?.getAttribute("style") ?? "").includes(
          "rotate(90deg)",
        )
          ? [index]
          : [],
      );

    it("副露情報を持つ槓子を暗槓（両端が裏向き）として描かない", () => {
      const { container } = renderWithTileImages(
        <Furo
          mentsu={{
            type: MentsuType.Kantsu,
            hais: [HaiKind.Haku, HaiKind.Haku, HaiKind.Haku, HaiKind.Haku],
            furo: {
              type: FuroType.Daiminkan,
              from: Tacha.Shimocha,
              nakiHai: HaiKind.Haku,
            },
          }}
        />,
      );
      expect(container.querySelectorAll("img").length).toBe(4);
      expect(countBackTiles(container)).toBe(0);
      expect(findRotatedIndices(container)).toEqual([3]);
    });

    it("鳴き元の位置の牌を横向きにする", () => {
      const { container } = renderWithTileImages(
        <Furo
          mentsu={{
            type: MentsuType.Koutsu,
            hais: [HaiKind.Chun, HaiKind.Chun, HaiKind.Chun],
            furo: {
              type: FuroType.Pon,
              from: Tacha.Toimen,
              nakiHai: HaiKind.Chun,
            },
          }}
        />,
      );
      expect(findRotatedIndices(container)).toEqual([1]);
    });

    it("furo prop があればそちらを優先する", () => {
      const { container } = renderWithTileImages(
        <Furo
          mentsu={{
            type: MentsuType.Koutsu,
            hais: [HaiKind.Chun, HaiKind.Chun, HaiKind.Chun],
            furo: {
              type: FuroType.Pon,
              from: Tacha.Toimen,
              nakiHai: HaiKind.Chun,
            },
          }}
          furo={{
            type: FuroType.Pon,
            from: Tacha.Kamicha,
            nakiHai: HaiKind.Chun,
          }}
        />,
      );
      expect(findRotatedIndices(container)).toEqual([0]);
    });
  });
});
