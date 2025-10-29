import { useCallback } from "react";
import type { WidgetVm } from "../domain/widget-vm";
import { randomId } from "../utils/random-id";
import Category from "./category";

export type AddingMethod = "none" | "before" | "after";

export type AddNewProps = {
  hasSelectedWidget: boolean;
  limitExeeded: boolean;
  onAdd: (widget: WidgetVm, method: AddingMethod) => void;
};

const AddNew = (props: AddNewProps) => {
  const { limitExeeded, hasSelectedWidget, onAdd } = props;

  const onAddCallback = useCallback(
    (method: AddingMethod) => {
      const widget = createWidget();
      onAdd(widget, method);
    },
    [onAdd],
  );

  return (
    <Category title="Add new widget">
      <div className="flex gap-2">
        <button
          className="btn btn-neutral"
          disabled={limitExeeded}
          onClick={() => onAddCallback("none")}
        >
          Random
        </button>
        <button
          className="btn btn-neutral"
          disabled={limitExeeded || !hasSelectedWidget}
          onClick={() => onAddCallback("before")}
        >
          Random Before
        </button>
        <button
          className="btn btn-neutral"
          disabled={limitExeeded || !hasSelectedWidget}
          onClick={() => onAddCallback("after")}
        >
          Random After
        </button>
      </div>
    </Category>
  );
};

const images: string[] = [
  "img/001.png",
  "img/002.png",
  "img/003.png",
  "img/004.png",
  "img/005.png",
  "img/006.png",
  "img/007.png",
  "img/008.png",
  "img/009.png",
  "img/010.png",
  "img/011.png",
  "img/012.png",
];

function createWidget(): WidgetVm {
  const randImage = images[Math.floor(Math.random() * images.length)];

  return {
    id: randomId(),
    imageUrl: randImage,
    isBroad: false,
    isTall: false,
  };
}

export default AddNew;
