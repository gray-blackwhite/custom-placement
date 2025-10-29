import type { Bounds } from "../bounds";
import type { Position } from "../position";
import type { IPlacementStrategy } from "./iplacement-strategy.interface";

export class CirclePlacementStrategy implements IPlacementStrategy {
  public startFrom: number = 180;

  place(panel: Bounds, items: Bounds[]): Position[] {
    const startFromRad = toRadians(this.startFrom);

    const center: Position = {
      x: panel.width / 2,
      y: panel.height / 2,
    };

    const maxItemHeight = Math.max(...items.map((item) => item.height));
    const maxItemWidth = Math.max(...items.map((item) => item.width));

    const radius =
      Math.min(panel.height, panel.width) / 2 -
      Math.max(maxItemHeight, maxItemWidth) / 2;

    const oneAngle = toRadians(360 / items.length);

    return items.map((item, index) => {
      const angle = oneAngle * index + startFromRad;
      const x = center.x + radius * Math.cos(angle);
      const y = center.y + radius * Math.sin(angle);
      return {
        x: x - item.width / 2,
        y: y - item.height / 2,
      };
    });
  }
}

function toRadians(degrees: number): number {
  return degrees * (Math.PI / 180);
}
