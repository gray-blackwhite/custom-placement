import type { Bounds } from "../bounds";
import type { Position } from "../position";

export interface IPlacementStrategy {
  place(panel: Bounds, items: Bounds[]): Position[];
}
