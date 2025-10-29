import type { Bounds } from "../bounds.ts";
import type { Position } from "../position.ts";
import type { IPlacementStrategy } from "./iplacement-strategy.interface.ts";

type PositionAndBounds = Position & Bounds;

type Line = {
  items: PositionAndBounds[];
} & Bounds;

export type VerticalAlignment = "top" | "center" | "bottom" | "justify";
export type HorizontalAlignment = "left" | "center" | "right" | "justify";

export class StackPlacementStrategy implements IPlacementStrategy {
  public gap: number = 16;

  public verticalAlignment: VerticalAlignment = "top";
  public horizontalAlignment: HorizontalAlignment = "left";

  public place(panel: Bounds, items: Bounds[]): Position[] {
    let lastX = 0;
    let lastY = 0;
    let lineHeight = 0;

    const lines: Line[] = [];

    const finalizeLine: (line: Line) => void = (line) => {
      line.height = lineHeight;
      line.width = lastX;
    };

    const newLine: () => Line = () => {
      lastX = this.gap;
      lastY = lastY + lineHeight + this.gap;
      lineHeight = 0;

      const line: Line = {
        items: [],
        height: 0,
        width: 0,
      };

      lines.push(line);
      return line;
    };

    let currentLine: Line = newLine();

    for (const item of items) {
      const r = lastX + item.width + this.gap;
      if (r > panel.width) {
        finalizeLine(currentLine);
        currentLine = newLine();
      }

      const x = lastX;
      const y = lastY;

      lastY = y;
      lastX = x + item.width + this.gap;

      lineHeight = Math.max(lineHeight, item.height);
      currentLine.items.push({
        x,
        y,
        width: item.width,
        height: item.height,
      });
    }

    finalizeLine(currentLine);

    lines.forEach((line) => {
      if (this.horizontalAlignment === "justify") {
        const items = distribute(
          panel.width,
          line.items.map((item) => item.width),
        );
        line.items.forEach((item, i) => {
          item.x = items[i];
        });
      } else {
        let deltaX = 0;
        switch (this.horizontalAlignment) {
          case "center":
            {
              deltaX = (panel.width - line.width) / 2;
            }
            break;
          case "right":
            {
              deltaX = panel.width - line.width;
            }
            break;
        }

        if (deltaX !== 0) {
          line.items.forEach((pos) => {
            pos.x = pos.x + deltaX;
          });
        }
      }
    });

    let deltaY = 0;
    const fullHeight =
      lines.map((l) => l.height).reduce((a, b) => a + b, 0) +
      this.gap * (lines.length + 1);

    if (this.verticalAlignment === "justify") {
      const items = distribute(
        panel.height,
        lines.map((line) => line.height),
      );
      lines.forEach((line, i) => {
        line.items.forEach((item) => {
          item.y = items[i];
        });
      });
    } else {
      switch (this.verticalAlignment) {
        case "center":
          {
            deltaY = (panel.height - fullHeight) / 2;
          }
          break;
        case "bottom":
          {
            deltaY = panel.height - fullHeight;
          }
          break;
      }

      lines.forEach((line) => {
        line.items.forEach((item) => {
          item.y = item.y + deltaY;
        });
      });
    }

    return lines
      .map((l) => l.items)
      .flat()
      .map((item) => {
        return {
          x: item.x,
          y: item.y,
        };
      });
  }
}

function distribute(containerLen: number, items: number[]): number[] {
  const itemsTotal = items.reduce((p, c) => p + c, 0);
  const gapsNumber = items.length + 1;
  const gap = (containerLen - itemsTotal) / gapsNumber;

  const result: number[] = [];
  let last = gap;
  for (const item of items) {
    result.push(last);
    last = last + item + gap;
  }

  return result;
}
