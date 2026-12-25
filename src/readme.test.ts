import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import * as mainEntry from "./index";
import * as bundledImagesEntry from "./bundled-images";

/** README のコード例にある import 1 件（公開元と、そこから取っている名前） */
interface ReadmeImport {
  readonly from: string;
  readonly name: string;
}

const IMPORT_PATTERN = /import\s*\{([^}]*)\}\s*from\s*['"]([^'"]+)['"]/g;

/** README のコード例から、名前付き import を公開元ごとに取り出す */
const readReadmeImports = (): readonly ReadmeImport[] => {
  const readme = readFileSync(resolve(process.cwd(), "README.md"), "utf8");
  return Array.from(readme.matchAll(IMPORT_PATTERN)).flatMap((match) =>
    (match[1] ?? "")
      .split(",")
      .map((name) => name.trim())
      .filter((name) => name !== "")
      .map((name) => ({ from: match[2] ?? "", name })),
  );
};

/** このパッケージの公開エントリと、そこが実際に公開している名前 */
const ENTRY_EXPORTS: Readonly<Record<string, readonly string[]>> = {
  "@pai-forge/mahjong-react-ui": Object.keys(mainEntry),
  "@pai-forge/mahjong-react-ui/bundled-images": Object.keys(bundledImagesEntry),
};

describe("README のコード例", () => {
  const imports = readReadmeImports();

  it("このパッケージからの import を含む", () => {
    expect(
      imports.some(({ from }) => from === "@pai-forge/mahjong-react-ui"),
    ).toBe(true);
  });

  it("このパッケージから import している名前は、すべて公開されている", () => {
    const missing = imports.filter(({ from, name }) => {
      const exported = ENTRY_EXPORTS[from];
      return exported !== undefined && !exported.includes(name);
    });
    expect(missing).toEqual([]);
  });
});
