import { Plus } from "lucide-react";
import preview from "../.storybook/preview";
import { ButtonSound } from "../src/sound";
import { Button } from "../src/ui";

const meta = preview.meta({ title: "Button", component: Button });

const VARIANTS = [
  "default",
  "outline",
  "secondary",
  "ghost",
  "link",
  "destructive",
  "ink",
] as const;

export const Variants = meta.story({
  render: () => (
    <div className="grid max-w-112 grid-cols-2 gap-3">
      {VARIANTS.flatMap((variant) => [
        <Button key={variant} variant={variant}>
          {variant}
        </Button>,
        <Button key={`${variant}-disabled`} variant={variant} disabled>
          disabled
        </Button>,
      ])}
    </div>
  ),
});

export const Sizes = meta.story({
  render: () => (
    <div className="flex max-w-112 flex-col gap-3">
      <div className="flex items-center gap-3">
        <Button size="sm">sm</Button>
        <Button>default</Button>
        <Button size="lg">lg</Button>
        <Button size="icon" aria-label="Add">
          <Plus aria-hidden />
        </Button>
      </div>
      <div className="flex gap-3">
        <Button size="share" variant="outline">
          share
        </Button>
        <Button size="share">share</Button>
      </div>
    </div>
  ),
});

export const Sound = meta.story({
  render: () => (
    <>
      <ButtonSound sound="hi75-soft" />
      <Button>Press me</Button>
    </>
  ),
});
