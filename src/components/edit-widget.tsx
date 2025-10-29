import type { WidgetVm } from "../domain/widget-vm";
import Category from "./category";

export type EditWidgetProps = {
  widget?: WidgetVm;
  onTall: () => void;
  onBroad: () => void;
  onDelete: () => void;
};

const EditWidget = ({ widget, onTall, onBroad, onDelete }: EditWidgetProps) => {
  return (
    <div>
      <Category title="Widget Settings">
        <div className="relative">
          <div
            className={`flex gap-4 justify-between items-center ${
              !widget && "invisible"
            }`}
          >
            <div className="space-x-4">
              <label className="label">
                <input
                  readOnly={true}
                  onClick={onBroad}
                  type="checkbox"
                  checked={widget?.isBroad || false}
                  className="toggle"
                />
                <span>Broad</span>
              </label>
              <label className="label">
                <input
                  readOnly={true}
                  onClick={onTall}
                  type="checkbox"
                  checked={widget?.isTall || false}
                  className="toggle"
                />
                <span>Tall</span>
              </label>
            </div>
            <div>
              <button
                className="btn btn-warning btn-sm w-24 uppercase"
                onClick={onDelete}
              >
                Delete
              </button>
            </div>
          </div>
          <div
            className={`absolute top-0 bottom-0 w-full flex items-center ${
              widget && "invisible"
            }`}
          >
            <div>Select one widget</div>
          </div>
        </div>
      </Category>
    </div>
  );
};

export default EditWidget;
