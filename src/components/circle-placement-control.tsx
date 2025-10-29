import { useEffect, useMemo, useState } from "react";
import type { IPlacementStrategy } from "../domain/placements/iplacement-strategy.interface";
import { CirclePlacementStrategy } from "../domain/placements/circle-placement.strategy";
import OptionButton from "./option-button";
import Category from "./category";

export type CirclePlacementControlProps = {
  onStrategySelected: (strategy: IPlacementStrategy) => void;
};

type StartFromOptions = {
  title: string;
  value: number;
};

const options: StartFromOptions[] = [
  {
    title: "Left",
    value: 180,
  },
  {
    title: "Top",
    value: 270,
  },
  {
    title: "Right",
    value: 0,
  },
  {
    title: "Bottom",
    value: 90,
  },
];

const CirclePlacementControl = (props: CirclePlacementControlProps) => {
  const { onStrategySelected } = props;
  const [startFrom, setStartFrom] = useState<number>(options[0].value);

  useEffect(() => {
    onStrategySelected(new CirclePlacementStrategy());
  }, [onStrategySelected]);

  useEffect(() => {
    const strategy = new CirclePlacementStrategy();
    strategy.startFrom = startFrom;
    onStrategySelected(strategy);
  }, [onStrategySelected, startFrom]);

  const optionWidgets = useMemo(() => {
    return options.map((option) => {
      return (
        <OptionButton
          key={option.value}
          onClick={() => setStartFrom(option.value)}
          isCurrent={option.value === startFrom}
        >
          {option.title}
        </OptionButton>
      );
    });
  }, [startFrom]);

  return (
    <div>
      <Category title="Start from">
        <div className="flex justify-between gap-2">{optionWidgets}</div>
      </Category>
    </div>
  );
};

export default CirclePlacementControl;
