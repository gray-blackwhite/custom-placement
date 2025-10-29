import type { EasingFunction } from "./easing-fn";

export type AnimatedPoint = {
  readonly x: number;
  readonly y: number;
};
export type AnimatedValue = number | AnimatedPoint;

export type AnimationCallbacks = {
  completed?: (animationName: string) => void;
  started?: (animationName: string) => void;
};

export type AnimationOptions = {
  readonly name: string;
  readonly callbacks?: AnimationCallbacks | undefined;
  readonly replace?: boolean | undefined;
};

export class AppAnimation {
  private sequences: Map<string, AnimationSequence> = new Map();
  private readonly defaultCallbacks: AnimationCallbacks = {
    started: () => {},
    completed: () => {},
  };

  public run(
    options: AnimationOptions,
    ...sequence: AnimationCommand<AnimatedValue>[]
  ): void {
    const {
      name,
      replace = false,
      callbacks = this.defaultCallbacks,
    } = options;

    const anim = new AnimationSequence(
      name,
      sequence,
      () => callbacks.completed!(name),
      () => callbacks.started!(name),
    );
    if (this.sequences.has(name) && !replace) {
      console.warn("Existing Animation: " + name);
      return;
    }
    this.sequences.set(name, anim);
    if (anim.start()) {
      anim.started();
    }
  }

  public update(timeNow: number): void {
    for (const [name, anim] of this.sequences.entries()) {
      const result = anim.update(timeNow);
      if (!result) {
        this.sequences.delete(name);
        anim.completed();
      }
    }
  }
}

class AnimationSequence {
  private currentAnimation: AnimationBlock<AnimatedValue> | null = null;
  private currentCommandIndex: number = -1;

  public readonly name: string;
  public readonly sequence: AnimationCommand<AnimatedValue>[];
  public readonly completed: () => void;
  public readonly started: () => void;

  constructor(
    name: string,
    sequence: AnimationCommand<AnimatedValue>[],
    completed: () => void,
    started: () => void,
  ) {
    this.name = name;
    this.sequence = [...sequence];
    this.completed = completed;
    this.started = started;
  }

  public start(): boolean {
    if (!this.sequence.length) {
      return false;
    }

    this.currentCommandIndex = -1;
    return this.next();
  }

  public update(timeNow: number): boolean {
    if (!this.currentAnimation) {
      return false;
    }

    const delta = Math.min(
      timeNow - this.currentAnimation.timeStart,
      this.currentAnimation.duration,
    );
    const time = this.currentAnimation.easing(
      delta / this.currentAnimation.duration,
    );

    const value =
      typeof this.currentAnimation.valueStart === "number"
        ? this.computeNumberValue(
            this.currentAnimation.valueStart,
            this.currentAnimation.valueEnd as number,
            time,
          )
        : this.computePointValue(
            this.currentAnimation.valueStart,
            this.currentAnimation.valueEnd as AnimatedPoint,
            time,
          );
    if (!this.currentAnimation.callback(value)) {
      return false;
    }

    if (delta === this.currentAnimation.duration) {
      const hasNext = this.next();
      if (!hasNext) {
        return false;
      }
    }

    return true;
  }

  private computePointValue(
    from: AnimatedPoint,
    to: AnimatedPoint,
    time: number,
  ): AnimatedPoint {
    return {
      x: this.computeNumberValue(from.x, to.x, time),
      y: this.computeNumberValue(from.y, to.y, time),
    };
  }

  private computeNumberValue(from: number, to: number, time: number): number {
    return from + (to - from) * time;
  }

  private next(): boolean {
    this.currentCommandIndex += 1;

    if (this.sequence.length <= this.currentCommandIndex) {
      return false;
    }

    const c = this.sequence[this.currentCommandIndex];
    this.currentAnimation = {
      callback: c.callback,
      duration: c.duration,
      timeStart: performance.now(),
      valueStart: c.initialValueGetter(),
      valueEnd: c.to,
      easing: c.easing || ((value) => value),
    };

    return true;
  }
}

export type AnimationCommand<TValue extends AnimatedValue> = {
  readonly to: TValue;
  readonly duration: number;
  readonly easing?: EasingFunction | undefined;
  readonly callback: (value: TValue) => boolean;
  readonly initialValueGetter: () => TValue;
};

type AnimationBlock<TValue extends AnimatedValue> = {
  readonly timeStart: number;
  readonly valueStart: TValue;
  readonly valueEnd: TValue;
  readonly duration: number;

  readonly easing: EasingFunction;
  readonly callback: (value: TValue) => boolean;
};
