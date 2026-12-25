import { describe, expectTypeOf, it } from "vitest";
import type { HaiBackColor, HaiBackProps } from "./index";

// 型の公開は実行時には検証できない。公開されていなければ、この import が
// `pnpm typecheck` で失敗する
describe("公開エントリの型", () => {
  it("HaiBackProps の color の型（HaiBackColor）を公開している", () => {
    expectTypeOf<HaiBackColor>().toEqualTypeOf<
      NonNullable<HaiBackProps["color"]>
    >();
  });
});
