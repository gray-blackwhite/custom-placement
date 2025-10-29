import { randomId } from "../utils/random-id";
import {
  AppAnimation,
  easingsFunctions,
  type AnimatedPoint,
  type EasingFunctionType,
} from "./animation";
import type { ElementState } from "./element-state";
import type { IPlacementStrategy } from "./placements/iplacement-strategy.interface";
import { StackPlacementStrategy } from "./placements/stack-placement.strategy";
import type { Position } from "./position";

export class PlacementController {
  private readonly el: HTMLDivElement;
  private readonly animation: AppAnimation = new AppAnimation();
  private stateMap: Map<string, ElementState> = new Map();

  public strategy: IPlacementStrategy | null = null;
  public easing: EasingFunctionType | undefined = undefined;
  public duration: number = 300;

  constructor(el: HTMLDivElement) {
    this.el = el;
  }

  public updateAnimation(): void {
    const time = performance.now();
    this.animation.update(time);
  }

  public update() {
    if (!this.strategy) {
      const defaultStrategy = new StackPlacementStrategy();
      defaultStrategy.horizontalAlignment = "left";
      defaultStrategy.verticalAlignment = "top";

      this.strategy = defaultStrategy;
    }

    const children = Array.from(this.el.children).map(
      (el) => el as HTMLElement,
    );
    this.alignElementStates(children);
    const positions = this.strategy.place(
      {
        width: this.el.clientWidth,
        height: this.el.clientHeight,
      },
      children.map((el: HTMLElement) => {
        return {
          width: el.clientWidth,
          height: el.clientHeight,
        };
      }),
    );

    children.forEach((child, i) => {
      this.move(child, positions[i]);
    });
  }

  private alignElementStates(elements: HTMLElement[]) {
    const missed = new Set<string>(this.stateMap.keys());
    const center: Position = {
      x: this.el.clientWidth / 2,
      y: this.el.clientHeight / 2,
    };
    elements.forEach((el, index) => {
      el.style.position = "absolute";
      if (!el.id) {
        el.id = randomId();
        console.log("Assigned element id", el.id);
      }
      const state = this.stateMap.get(el.id);
      if (!state) {
        this.stateMap.set(el.id, {
          position: {
            x: center.x - el.clientWidth,
            y: center.y - el.clientHeight,
          },
          index: index,
        });
      } else {
        state.index = index;
        missed.delete(el.id);
      }
    });

    for (const missedId of missed.keys()) {
      this.stateMap.delete(missedId);
    }
  }

  private move(el: HTMLElement, pos: Position) {
    const state = this.stateMap.get(el.id);
    if (!state) {
      return;
    }

    if (state.position.x === pos.x && state.position.y === pos.y) {
      return;
    }

    this.animation.run(
      {
        name: `move_${el.id}`,
        replace: true,
      },
      {
        to: {
          x: pos.x,
          y: pos.y,
        },
        callback: (value) => {
          const v = value as AnimatedPoint;
          state.position.x = v.x;
          state.position.y = v.y;

          el.style.left = `${v.x}px`;
          el.style.top = `${v.y}px`;
          return true;
        },
        easing: this.easing ? easingsFunctions[this.easing] : undefined,
        duration: this.duration,
        initialValueGetter: () => {
          const point: AnimatedPoint = {
            x: state.position.x,
            y: state.position.y,
          };
          return point;
        },
      },
    );
  }
}
