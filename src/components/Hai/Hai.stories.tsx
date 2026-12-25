import type { FC } from "react";
import type { Meta, StoryObj } from "@storybook/react";
import { HaiKind, type HaiKindId } from "@pai-forge/riichi-mahjong";
import { Hai } from ".";
import type { HaiSize } from "../../types";
import {
  createTileImageResolver,
  TileImageProvider,
} from "../TileImageProvider";

const meta: Meta<typeof Hai> = {
  title: "Components/Hai",
  component: Hai,
  tags: ["autodocs"],
  argTypes: {
    size: {
      control: { type: "select" },
      options: ["xs", "sm", "md", "lg", "xl"],
    },
    hai: {
      control: { type: "number", min: 0, max: 33 },
    },
    rotated: {
      control: { type: "boolean" },
    },
    inverted: {
      control: { type: "boolean" },
    },
    highlighted: {
      control: { type: "boolean" },
    },
    dimmed: {
      control: { type: "boolean" },
    },
    selected: {
      control: { type: "boolean" },
    },
  },
};

export default meta;
type Story = StoryObj<typeof Hai>;

export const Default: Story = {
  args: {
    hai: HaiKind.ManZu1,
    size: "md",
  },
};

/** 数牌の 1〜9 を横一列に並べる。`start` はその色の 1 の牌 */
const SuuhaiRow: FC<{
  readonly start: HaiKindId;
  readonly size: HaiSize;
}> = ({ start, size }) => (
  <div className="flex gap-1">
    {Array.from({ length: 9 }, (_, i) => (
      <Hai key={i} hai={(start + i) as HaiKindId} size={size} />
    ))}
  </div>
);

/** 字牌（東南西北白發中）の並び順 */
const JIHAI_KINDS = [
  HaiKind.Ton,
  HaiKind.Nan,
  HaiKind.Sha,
  HaiKind.Pei,
  HaiKind.Haku,
  HaiKind.Hatsu,
  HaiKind.Chun,
] as const;

/** 字牌 7 種を横一列に並べる */
const JihaiRow: FC<{ readonly size: HaiSize }> = ({ size }) => (
  <div className="flex gap-1">
    {JIHAI_KINDS.map((hai) => (
      <Hai key={hai} hai={hai} size={size} />
    ))}
  </div>
);

export const AllManzu: Story = {
  render: () => <SuuhaiRow start={HaiKind.ManZu1} size="md" />,
};

export const AllPinzu: Story = {
  render: () => <SuuhaiRow start={HaiKind.PinZu1} size="md" />,
};

export const AllSouzu: Story = {
  render: () => <SuuhaiRow start={HaiKind.SouZu1} size="md" />,
};

export const AllJihai: Story = {
  render: () => <JihaiRow size="md" />,
};

export const AllSuits: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <SuuhaiRow start={HaiKind.ManZu1} size="sm" />
      <SuuhaiRow start={HaiKind.PinZu1} size="sm" />
      <SuuhaiRow start={HaiKind.SouZu1} size="sm" />
      <JihaiRow size="sm" />
    </div>
  ),
};

export const Sizes: Story = {
  render: () => (
    <div className="flex items-end gap-2">
      <Hai hai={HaiKind.Chun} size="xs" />
      <Hai hai={HaiKind.Chun} size="sm" />
      <Hai hai={HaiKind.Chun} size="md" />
      <Hai hai={HaiKind.Chun} size="lg" />
      <Hai hai={HaiKind.Chun} size="xl" />
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div className="flex items-end gap-4">
      <div className="flex flex-col items-center gap-1">
        <Hai hai={HaiKind.ManZu1} size="md" />
        <span className="text-sm">Normal</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Hai hai={HaiKind.ManZu1} size="md" highlighted />
        <span className="text-sm">Highlighted</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Hai hai={HaiKind.ManZu1} size="md" selected />
        <span className="text-sm">Selected</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Hai hai={HaiKind.ManZu1} size="md" dimmed />
        <span className="text-sm">Dimmed</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Hai hai={HaiKind.ManZu1} size="md" rotated />
        <span className="text-sm">Rotated</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Hai hai={HaiKind.ManZu1} size="md" inverted />
        <span className="text-sm">Inverted</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Hai hai={HaiKind.ManZu1} size="md" rotated inverted />
        <span className="text-sm">Rotated + Inverted</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <Hai hai={HaiKind.ManZu1} size="md" inverted selected />
        <span className="text-sm">Inverted + Selected</span>
      </div>
    </div>
  ),
};

export const Interactive: Story = {
  render: () => (
    <div className="flex gap-1">
      {Array.from({ length: 5 }, (_, i) => (
        <Hai
          key={i}
          hai={(HaiKind.ManZu1 + i) as typeof HaiKind.ManZu1}
          size="lg"
          onClick={(hai) => {
            alert(`Clicked tile: ${String(hai)}`);
          }}
        />
      ))}
    </div>
  ),
};

/**
 * `TileImageProvider` で画像の参照先を静的ファイルに切り替える例。
 * 既定（Provider なし）は同梱の data URI を描く。
 */
export const WithStaticImages: Story = {
  args: { hai: HaiKind.ManZu1, size: "lg" },
  decorators: [
    (Story) => (
      <TileImageProvider
        resolve={createTileImageResolver({ baseUrl: "/tiles" })}
      >
        <Story />
      </TileImageProvider>
    ),
  ],
};
