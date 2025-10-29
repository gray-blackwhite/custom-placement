import { useCallback, useState } from "react";
import Controls from "./components/controls";
import PlacementPanel from "./components/placement-panel";
import Widget from "./components/widget";
import type { IPlacementStrategy } from "./domain/placements/iplacement-strategy.interface";
import Panel from "./components/panel";
import PlacementPanelControls from "./components/placement-panel-controls";
import type { EasingFunctionType } from "./domain/animation";
import { defaultWidgets } from "./data/default-widgets";
import type { WidgetVm } from "./domain/widget-vm";
import EditWidget from "./components/edit-widget";
import AddNew, { type AddingMethod } from "./components/add-new";

const maxWidgets = 20;

function App() {
  const [allWidgets, setAllWidgets] = useState<WidgetVm[]>(defaultWidgets);
  const [selectedWidget, setSelectedWidget] = useState<WidgetVm | undefined>();

  const [strategy, setStrategy] = useState<IPlacementStrategy | undefined>(
    undefined,
  );

  const [duration, setDuration] = useState<number>(500);
  const [easing, setEasing] = useState<EasingFunctionType>("easeOutBack");

  const setStrategyCallback = useCallback((strategy: IPlacementStrategy) => {
    setStrategy(strategy);
  }, []);

  const refresh = useCallback(() => {
    setAllWidgets([...allWidgets]);
  }, [allWidgets]);

  const onTallCallback = useCallback(() => {
    if (!selectedWidget) {
      return;
    }

    console.log("onTallCallback", selectedWidget.isTall);

    selectedWidget.isTall = !selectedWidget.isTall;
    refresh();
  }, [refresh, selectedWidget]);

  const onBroadCallback = useCallback(() => {
    if (!selectedWidget) {
      return;
    }

    selectedWidget.isBroad = !selectedWidget.isBroad;
    refresh();
  }, [refresh, selectedWidget]);

  const selectWidget = useCallback(
    (widget: WidgetVm) => {
      if (selectedWidget === widget) {
        setSelectedWidget(undefined);
      } else {
        setSelectedWidget(widget);
      }
    },
    [selectedWidget],
  );

  const onDeleteCallback = useCallback(() => {
    if (!selectedWidget) {
      return;
    }

    let index = allWidgets.findIndex((w) => w.id === selectedWidget?.id) + 1;
    if (index >= allWidgets.length) {
      index = allWidgets.length - 2;
    }

    setSelectedWidget(allWidgets.length > 0 ? allWidgets[index] : undefined);
    setAllWidgets(allWidgets.filter((w) => w.id !== selectedWidget.id));
  }, [allWidgets, selectedWidget]);

  const onAddCallback = useCallback(
    (widget: WidgetVm, method: AddingMethod) => {
      switch (method) {
        case "none":
          {
            allWidgets.push(widget);
            refresh();
          }
          break;
        case "after":
          {
            const index = allWidgets.findIndex(
              (w) => w.id === selectedWidget?.id,
            );
            allWidgets.splice(index + 1, 0, widget);
            refresh();
          }
          break;
        case "before":
          {
            const index = allWidgets.findIndex(
              (w) => w.id === selectedWidget?.id,
            );
            allWidgets.splice(index, 0, widget);
            refresh();
          }
          break;
      }
    },
    [allWidgets, refresh, selectedWidget?.id],
  );

  return (
    <div className="flex flex-row p-4 gap-4">
      <Panel>
        <PlacementPanel
          easing={easing}
          duration={duration}
          strategy={strategy}
          width={720}
          height={980}
        >
          {allWidgets.map((vm) => {
            return (
              <Widget
                isSelected={vm.id === selectedWidget?.id}
                onClick={() => selectWidget(vm)}
                key={vm.id}
                id={vm.id}
                imgUrl={vm.imageUrl}
                isBroad={vm.isBroad}
                isTall={vm.isTall}
              />
            );
          })}
        </PlacementPanel>
      </Panel>
      <div className="space-y-4">
        <Panel>
          <AddNew
            hasSelectedWidget={!!selectedWidget}
            limitExeeded={allWidgets.length >= maxWidgets}
            onAdd={onAddCallback}
          />
        </Panel>
        <Panel>
          <EditWidget
            onBroad={onBroadCallback}
            onTall={onTallCallback}
            onDelete={onDeleteCallback}
            widget={selectedWidget}
          />
        </Panel>
        <Panel>
          <PlacementPanelControls
            duration={duration}
            easing={easing}
            setDuration={setDuration}
            setEasing={setEasing}
          />
        </Panel>
        <Panel>
          <Controls onStrategySelected={setStrategyCallback} />
        </Panel>
      </div>
    </div>
  );
}

export default App;
