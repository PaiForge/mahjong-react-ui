## 0.8.0 (2026-12-25)

### Added

- `HaiBackProps` の `color` の型 `HaiBackColor` を公開した

### Changed

- `Hai` の影を `shadow*`（`shadowColor` など）と `elevation` から `boxShadow` に変えた。
  react-native-web が `shadow*` を非推奨にし、牌を描くたびに開発時の警告
  （`"shadow*" style props are deprecated. Use "boxShadow".`）を出していたため。
  Web の見た目は変わらない（出力される `box-shadow` は同じ値）。React Native では
  `boxShadow` を描ける 0.76 以降（New Architecture）が必要で、それより古い環境では影が出ない。
  Android の影は `elevation` ではなく `boxShadow` で描かれる
- 配布する CSS（`@pai-forge/mahjong-react-ui/styles.css`）を Tailwind CSS 4 で生成するようにした。
  利用側に次の影響がある
  - **対応ブラウザの下限が上がる**: Safari 16.4 / Chrome 111 / Firefox 128 以上が必要になる
    （Tailwind CSS 4 が `@property`・`color-mix()`・カスケードレイヤーに依存するため）。
    これより古いブラウザを対象にするアプリは 0.7.x に留まる
  - CSS 全体がカスケードレイヤー（`@layer theme, base, components, utilities`）に入る。
    レイヤーに入っていない利用側の CSS は、詳細度にかかわらずこのライブラリのスタイル
    （同梱しているリセット CSS を含む）より優先されるようになる
  - 余白や色などの値を `:root` の CSS 変数（`--spacing`、`--radius-sm`、`--color-gray-*` など）
    から引くようになる。利用側が同じ名前の変数を別の値で定義していると、`Tehai` / `Furo` の
    牌の間隔などがその値に従う
  - 同梱しているリセット CSS（preflight）が Tailwind CSS 4 のものになる（`button` に
    `cursor: pointer` を付けなくなる、プレースホルダの色が文字色の 50% になる、など）。
    既定のボーダー色は従来の値を保っている
  - 牌サイズのクラス（`w-hai-*` / `h-hai-*`）の寸法、`shadow-hai` / `shadow-hai-back` の影、
    `HaiBack` の色フィルタの値は変わらない。`HaiBack` が内部で使うクラス名は
    `hue-rotate-[200deg]` → `hue-rotate-200`、`hue-rotate-[60deg]` → `hue-rotate-60`、
    `rounded` → `rounded-sm` に変わった（出力する宣言は同じ）
- **破壊的変更**: ESM 専用にし、CommonJS 版（`dist/index.cjs` / `dist/bundled-images.cjs`）の
  同梱をやめた。依存する `@pai-forge/riichi-mahjong` が ESM 専用のため、Node.js で `require()`
  すると必ず `ERR_PACKAGE_PATH_NOT_EXPORTED` で失敗していた。`exports` の条件を `import` /
  `require` から `default` に変え、ES モジュールの `require()` に標準で対応した Node.js
  （20.19 以降の 20 系、または 22.12 以降）では `require()` でも読めるようにした。
  `import` で使っている場合の変更は不要

### Removed

- **破壊的変更**: `HaiProps` から `className` を削除した。受け取っても使っておらず、渡しても
  何も起きなかった。渡している TypeScript のコードは型エラーになるので、指定を外す

### Fixed

- `Hai` に `alt=""` と `onClick` を同時に渡すと、ボタンのラベル（`accessibilityLabel`）まで
  空になり、名前の無いボタンになっていた不具合を修正した。押せる牌のラベルは、`alt` が
  空文字のとき牌の名前（`getHaiName`）にする。画像の `alt` は従来どおり空のまま
- `Furo` が `furo` prop だけを見て `mentsu.furo` を無視していた不具合を修正した。
  副露情報を持つ槓子を `mentsu` だけで渡すと暗槓（両端が裏向き）として描かれ、
  順子・刻子でも横向きの牌が出なかった。`furo` prop が無いときは `mentsu.furo` を使う
  （`furo` prop があればそちらを優先）。`Tehai` の描画は変わらない
- README のコード例が、公開していない `HaiKind` を `@pai-forge/mahjong-react-ui` から
  import していたのを、`@pai-forge/riichi-mahjong` からの import に直した

## 0.7.0 (2026-10-17)

### Added

- `Hai` に `inverted`（上下逆さに描く。既定 false）を追加した。画像の角度は
  `rotated` の 90 度と合わせて 0 / 90 / 180 / 270 度になる。逆さにするのは画像だけで、
  寸法・overflow は従来どおり `rotated` で決まり、選択時の持ち上がり・ハイライトの枠・
  薄表示・利用側の `style` はコンテナに残る

## 0.6.0 (2026-10-09)

### Changed

- **破壊的変更**: `Hai` / `HaiBack`（`useTileImage`）は `TileImageProvider` の配下でだけ
  描けるようにした。Provider が無いと例外を投げる（0.5.0 までは同梱画像へ黙って
  フォールバックしていた）。同梱画像を使いたいアプリは、新しいエントリ
  `@pai-forge/mahjong-react-ui/bundled-images` の `resolveBundledTileImage` を
  `TileImageProvider` に渡す
- 画像本体（base64 の data URI、35 枚で 2MB 超）をメインのエントリから
  `./bundled-images` へ分離した。`TileImageProvider` や `createTileImageResolver` を
  import しただけでは画像がバンドルに入らない。静的ファイルに切り替えた web
  アプリでは、牌を描かないページまで 2MB 超の JS を読んでいたのがこれで消える
  （tree shaking では落ちない。`Hai` → `useTileImage` → 画像の参照が静的に繋がっていた）
- `getBundledTileImage` の公開元をメインのエントリから `./bundled-images` へ移した
- `TILE_IMAGE_FILE_NAMES` / `TileImageKind` を画像本体とは別のモジュール
  （`src/assets/tiles/file-names.ts`）に置いた。公開 API は変わらない

### Removed

- 非推奨だった `getTileImage`（`getBundledTileImage` の旧名）を削除した

## 0.5.0 (2026-10-07)

### Fixed

- React Native で `Hai` の牌画像が描かれず白い枠だけになっていた不具合を修正した。
  `Hai` は `useTileImage` の戻り値（既定は data URI の文字列）をそのまま `Image` の
  `source` に渡していたが、React Native の `Image` は文字列の `source` を同梱画像の
  ID とみなして何も描かない（react-native-web と web の shim は文字列も受けるため
  web では出ていなかった）。`Image` に渡す直前に `{ uri }` へ揃えるようにした
- 押せない `Hai`（`onClick` 無し）は `Pressable` ではなく `View` で包むようにした。
  React Native では最も内側の `Pressable` がタッチを受け取るため、ボタンの中に
  置いた牌が親のタップを奪っていた

### Added

- `toTileImageSource`: `TileImageSource` を React Native の `Image` の `source` に
  渡せる `{ uri }` にする（web の `<img src>` 向けの `toTileImageUri` の対）。
  `resolve` の契約（文字列か `{ uri }`）は変わらない
- README に対応プラットフォームの表を追加。`HaiBack` / `Furo` / `Tehai` は
  `<img>` / `<div>` と Tailwind のクラスで描く web 専用であることを README と
  TSDoc に明記した

### Changed

- `@pai-forge/riichi-mahjong` を `^1.0.0` に更新した。`FuroProps.furo` 等が参照する
  `Furo` 型は 1.0.0 のもの（鳴いた牌 `nakiHai` が必須）になる。利用側も
  riichi-mahjong 1.0.0 系で使うこと
- 使われていなかった `Hai.native.tsx` を削除した（公開物には型定義しか入っておらず、
  実装は `Hai.tsx` に一本化されている）
- ロックファイルを `pnpm-lock.yaml` に一本化し、`package-lock.json` を削除した

## 0.4.0 (2026-09-21)

### Added

- `TileImageProvider` / `useTileImage` / `createTileImageResolver`: 牌画像の参照先を
  静的ファイルや CDN に差し替えられるようにした。既定（Provider なし）は従来どおり
  同梱の data URI を描く
- npm パッケージに牌画像の PNG（`assets/tiles/*.png`）を同梱し、
  `TILE_IMAGE_FILE_NAMES` で牌の種類とファイル名を対応付けた
- `Hai` に `alt` を追加。省略時は牌の名前（`getHaiName`、例: 一萬・東）
- `getHaiName`: 牌の名前を返すユーティリティ

### Changed

- 押せない `Hai`（`onClick` 無し）は `role="button"` を名乗らなくなった
- `getTileImage` を `getBundledTileImage` に改名（旧名は deprecated として残す）

## 0.2.0 (2026-01-14)

### Changed

- パッケージマネージャーを pnpm から npm に移行
- vitest を 4.x にアップグレード
- @pai-forge/riichi-mahjong を 0.3.1 にアップデート

## 0.1.0 (2026-01-11)

### Added

- 初回リリース
- Hai, Tehai, Furo コンポーネント
