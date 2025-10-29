import { useCallback, useMemo } from "react";
import {
  EASING_FUNCTION_TYPES,
  type EasingFunctionType,
} from "../domain/animation";
import OptionButton from "./option-button";
import Category from "./category";

export type PlacementPanelControlsProps = {
  easing: EasingFunctionType;
  setEasing: (easing: EasingFunctionType) => void;
  duration: number;
  setDuration: (duration: number) => void;
};

const PlacementPanelControls = (props: PlacementPanelControlsProps) => {
  const { duration, setDuration, easing, setEasing } = props;

  const durationOptions = useMemo(() => {
    return [150, 300, 500, 1000].map((item) => {
      return (
        <OptionButton
          key={item}
          onClick={() => setDuration(item)}
          isCurrent={duration === item}
        >
          {item}
        </OptionButton>
      );
    });
  }, [duration, setDuration]);

  const easingOptions = useMemo(() => {
    return EASING_FUNCTION_TYPES.map((item) => {
      return (
        <option key={item} value={item}>
          {item}
        </option>
      );
    });
  }, []);

  const easingCallback = useCallback(
    (easing: EasingFunctionType) => {
      setEasing(easing);
    },
    [setEasing],
  );

  return (
    <div className="space-y-6">
      <Category title="Animation Duration, ms">
        <div className="flex justify-between gap-2">{durationOptions}</div>
      </Category>
      <Category title="Easing Function">
        <select
          defaultValue={easing}
          onChange={(ev) =>
            easingCallback(ev.target.value as EasingFunctionType)
          }
          className="select w-full"
        >
          {easingOptions}
        </select>
      </Category>
    </div>
  );
};

export default PlacementPanelControls;
