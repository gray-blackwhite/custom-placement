import { useCallback, useEffect, useState } from "react";
import type { IPlacementStrategy } from "../domain/placements/iplacement-strategy.interface";
import StackPlacementControl from "./stack-placement-control";
import CirclePlacementControl from "./circle-placement-control";
import Category from "./category";

type Strategy = "circle" | "stack";

export type ControlsProps = {
  onStrategySelected: (strategy: IPlacementStrategy) => void;
};

const Controls = (props: ControlsProps) => {
  const [stackStrategy, setStackStrategy] = useState<
    IPlacementStrategy | undefined
  >(undefined);

  const [circleStrategy, setCircleStrategy] = useState<
    IPlacementStrategy | undefined
  >(undefined);

  const [strategy, setStrategy] = useState<Strategy>("stack");

  useEffect(() => {
    switch (strategy) {
      case "circle":
        {
          if (circleStrategy) {
            props.onStrategySelected(circleStrategy);
          }
        }
        break;
      case "stack":
        {
          if (stackStrategy) {
            props.onStrategySelected(stackStrategy);
          }
        }
        break;
    }
  }, [circleStrategy, props, stackStrategy, strategy]);

  const selectStrategy = useCallback((strategy: Strategy) => {
    setStrategy(strategy);
  }, []);

  return (
    <div className="space-y-4">
      <Category title="Method">
        <div role="tablist" className="tabs tabs-box">
          <a
            onClick={() => selectStrategy("stack")}
            role="tab"
            className={`tab ${strategy === "stack" && "tab-active"}`}
          >
            Stack
          </a>
          <a
            onClick={() => selectStrategy("circle")}
            role="tab"
            className={`tab ${strategy === "circle" && "tab-active"}`}
          >
            Circle
          </a>
        </div>
      </Category>
      <div className={`${strategy !== "stack" && "hidden"}`}>
        <StackPlacementControl onStrategySelected={setStackStrategy} />
      </div>
      <div className={`${strategy !== "circle" && "hidden"}`}>
        <CirclePlacementControl onStrategySelected={setCircleStrategy} />
      </div>
    </div>
  );
};

export default Controls;
