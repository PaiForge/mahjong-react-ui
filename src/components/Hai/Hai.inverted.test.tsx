import { describe, expect, it } from "vitest";
import { renderHaiStyles as renderStyles } from "../../test/render-hai-styles";

describe("Hai の上下逆さ（inverted）", () => {
  it.each([
    { rotated: false, inverted: false, rotation: undefined },
    { rotated: false, inverted: true, rotation: "rotate(180deg)" },
    { rotated: true, inverted: false, rotation: "rotate(90deg)" },
    { rotated: true, inverted: true, rotation: "rotate(270deg)" },
  ])(
    "rotated=$rotated・inverted=$inverted の画像の角度は $rotation",
    ({ rotated, inverted, rotation }) => {
      const styles = renderStyles({ rotated, inverted });
      if (rotation === undefined) {
        expect(styles.image).not.toContain("rotate(");
      } else {
        expect(styles.image).toContain(rotation);
      }
      // コンテナは回さない
      expect(styles.wrapper).not.toContain("rotate(");
    },
  );

  it("逆さにしてもコンテナの寸法と overflow は rotated だけで決まる", () => {
    expect(renderStyles({ inverted: true }).wrapper).toBe(
      renderStyles({}).wrapper,
    );
    expect(renderStyles({ rotated: true, inverted: true }).wrapper).toBe(
      renderStyles({ rotated: true }).wrapper,
    );
  });

  it("選択時の持ち上がり・ハイライトの枠・薄表示はコンテナ側に残る", () => {
    const selected = renderStyles({ inverted: true, selected: true });
    expect(selected.wrapper).toContain("translateY(-4px)");
    expect(selected.wrapper).toContain("rgb(59, 130, 246)");
    expect(selected.image).not.toContain("translateY");

    expect(
      renderStyles({ inverted: true, highlighted: true }).wrapper,
    ).toContain("rgb(250, 204, 21)");
    expect(renderStyles({ inverted: true, dimmed: true }).wrapper).toContain(
      "opacity: 0.5",
    );
  });

  it("利用者の style はコンテナに当たり、画像の角度と混ざらない", () => {
    const styles = renderStyles({
      inverted: true,
      style: { transform: [{ translateX: 3 }] },
    });
    expect(styles.wrapper).toContain("translateX(3px)");
    expect(styles.wrapper).not.toContain("rotate(");
    expect(styles.image).toContain("rotate(180deg)");
  });
});
