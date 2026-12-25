import { describe, expect, it, vi } from "vitest";
import { screen, fireEvent } from "@testing-library/react";
import { renderWithTileImages } from "../../test/render-with-tile-images";
import {
  HaiKind,
  MentsuType,
  FuroType,
  Tacha,
} from "@pai-forge/riichi-mahjong";
import { Tehai } from "./Tehai";
import { BackImage } from "../../assets/tiles";

describe("Tehai", () => {
  it("should render closed hand tiles", () => {
    const { container } = renderWithTileImages(
      <Tehai
        tehai={{
          closed: [
            HaiKind.ManZu1,
            HaiKind.ManZu2,
            HaiKind.ManZu3,
            HaiKind.PinZu4,
            HaiKind.PinZu5,
            HaiKind.PinZu6,
            HaiKind.SouZu7,
            HaiKind.SouZu8,
            HaiKind.SouZu9,
            HaiKind.Ton,
            HaiKind.Ton,
            HaiKind.Haku,
            HaiKind.Haku,
          ],
          exposed: [],
        }}
      />,
    );
    const imgs = container.querySelectorAll("img");
    expect(imgs.length).toBe(13);
  });

  it("should render tsumo tile separately", () => {
    const { container } = renderWithTileImages(
      <Tehai
        tehai={{
          closed: [HaiKind.ManZu1, HaiKind.ManZu2, HaiKind.ManZu3],
          exposed: [],
        }}
        tsumo={HaiKind.Chun}
      />,
    );
    const imgs = container.querySelectorAll("img");
    expect(imgs.length).toBe(4);
  });

  it("should render exposed melds", () => {
    const { container } = renderWithTileImages(
      <Tehai
        tehai={{
          closed: [
            HaiKind.ManZu1,
            HaiKind.ManZu2,
            HaiKind.ManZu3,
            HaiKind.Haku,
            HaiKind.Haku,
          ],
          exposed: [
            {
              type: MentsuType.Koutsu,
              hais: [HaiKind.Chun, HaiKind.Chun, HaiKind.Chun],
              furo: {
                type: FuroType.Pon,
                from: Tacha.Kamicha,
                nakiHai: HaiKind.Chun,
              },
            },
          ],
        }}
      />,
    );
    const imgs = container.querySelectorAll("img");
    expect(imgs.length).toBe(8); // 5 closed + 3 exposed
  });

  it("should handle tile clicks", () => {
    const handleClick = vi.fn();
    renderWithTileImages(
      <Tehai
        tehai={{
          closed: [HaiKind.ManZu1, HaiKind.ManZu2],
          exposed: [],
        }}
        onHaiClick={handleClick}
      />,
    );

    const buttons = screen.getAllByRole("button");
    const firstButton = buttons[0];
    if (firstButton !== undefined) {
      fireEvent.click(firstButton);
    }

    expect(handleClick).toHaveBeenCalledWith(HaiKind.ManZu1, 0);
  });

  it("should show selected tiles", () => {
    const { container } = renderWithTileImages(
      <Tehai
        tehai={{
          closed: [HaiKind.ManZu1, HaiKind.ManZu2, HaiKind.ManZu3],
          exposed: [],
        }}
        selectedIndices={[0, 2]}
      />,
    );

    // 選択牌は青ボーダー＋持ち上げ(translateY)で表現される（react-native-web 実装）
    const selected = Array.from(
      container.querySelectorAll<HTMLElement>("[style]"),
    ).filter((el) => el.getAttribute("style")?.includes("translateY(-4px)"));
    expect(selected.length).toBe(2);
  });

  it("副露した槓子は明槓、副露情報の無い槓子は暗槓として描く", () => {
    const kantsuHais = [
      HaiKind.Haku,
      HaiKind.Haku,
      HaiKind.Haku,
      HaiKind.Haku,
    ] as const;
    const countBackTiles = (container: HTMLElement): number =>
      Array.from(container.querySelectorAll("img")).filter(
        (img) => img.getAttribute("src") === BackImage,
      ).length;

    const daiminkan = renderWithTileImages(
      <Tehai
        tehai={{
          closed: [HaiKind.ManZu1],
          exposed: [
            {
              type: MentsuType.Kantsu,
              hais: kantsuHais,
              furo: {
                type: FuroType.Daiminkan,
                from: Tacha.Shimocha,
                nakiHai: HaiKind.Haku,
              },
            },
          ],
        }}
      />,
    );
    expect(countBackTiles(daiminkan.container)).toBe(0);
    daiminkan.unmount();

    const ankan = renderWithTileImages(
      <Tehai
        tehai={{
          closed: [HaiKind.ManZu1],
          exposed: [{ type: MentsuType.Kantsu, hais: kantsuHais }],
        }}
      />,
    );
    expect(countBackTiles(ankan.container)).toBe(2);
  });
});
