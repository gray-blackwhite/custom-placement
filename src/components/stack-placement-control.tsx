import { useEffect, useMemo, useState } from "react";
import type { IPlacementStrategy } from "../domain/placements/iplacement-strategy.interface";
import {
  StackPlacementStrategy,
  type HorizontalAlignment,
  type VerticalAlignment,
} from "../domain/placements/stack-placement.strategy";
import OptionButton from "./option-button";
import Category from "./category";

type AlignOption<T> = {
  option: T;
  icon: string;
};

const horAlignOptions: AlignOption<HorizontalAlignment>[] = [
  {
    option: "left",
    icon: "format_align_left",
  },
  {
    option: "center",
    icon: "format_align_center",
  },
  {
    option: "right",
    icon: "format_align_right",
  },
  {
    option: "justify",
    icon: "format_align_justify",
  },
];

const verAlignOptions: AlignOption<VerticalAlignment>[] = [
  {
    option: "top",
    icon: "align_start",
  },
  {
    option: "center",
    icon: "align_center",
  },
  {
    option: "bottom",
    icon: "align_end",
  },
  {
    option: "justify",
    icon: "align_space_even",
  },
];

export type StackPlacementControlProps = {
  onStrategySelected: (strategy: IPlacementStrategy) => void;
};

const StackPlacementControl = (props: StackPlacementControlProps) => {
  const { onStrategySelected } = props;

  const [gap, setGap] = useState<number>(16);
  const [hAlign, setHAlign] = useState<HorizontalAlignment>("left");
  const [vAlign, setVAlign] = useState<VerticalAlignment>("top");

  const gapOptions = useMemo(() => {
    return [8, 16, 24, 32].map((gapTemplate) => {
      return (
        <OptionButton
          key={gapTemplate}
          onClick={() => setGap(gapTemplate)}
          isCurrent={gap === gapTemplate}
        >
          {gapTemplate} px
        </OptionButton>
      );
    });
  }, [gap]);

  const horAlignOptionWidgets = useMemo(() => {
    return horAlignOptions.map((option) => {
      return (
        <OptionButton
          key={option.option}
          onClick={() => setHAlign(option.option)}
          isCurrent={option.option === hAlign}
        >
          <span className="material-symbols-outlined">{option.icon}</span>
        </OptionButton>
      );
    });
  }, [hAlign]);

  useEffect(() => {
    const strategy = new StackPlacementStrategy();
    strategy.gap = gap;
    strategy.horizontalAlignment = hAlign;
    strategy.verticalAlignment = vAlign;
    onStrategySelected(strategy);
  }, [gap, hAlign, onStrategySelected, vAlign]);

  const verAlignOptionWidgets = useMemo(() => {
    return verAlignOptions.map((option) => {
      return (
        <OptionButton
          key={option.option}
          onClick={() => setVAlign(option.option)}
          isCurrent={option.option === vAlign}
        >
          <span className="material-symbols-outlined">{option.icon}</span>
        </OptionButton>
      );
    });
  }, [vAlign]);

  return (
    <div className="space-y-6">
      <Category title="Gap Size">
        <div className="flex justify-between gap-2">{gapOptions}</div>
      </Category>
      <Category title="Horizontal Alignment">
        <div className="flex justify-between gap-2">
          {horAlignOptionWidgets}
        </div>
      </Category>
      <Category title="Vertical Alignment">
        <div className="flex justify-between gap-2">
          {verAlignOptionWidgets}
        </div>
      </Category>
    </div>
  );
};

export default StackPlacementControl;
