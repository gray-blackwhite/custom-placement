import React, { useEffect, useRef } from "react";
import { PlacementController } from "../domain/placement-controller";
import type { IPlacementStrategy } from "../domain/placements/iplacement-strategy.interface";
import type { EasingFunctionType } from "../domain/animation";

export type PlacementPanelProps = {
  width: number;
  height: number;
  strategy?: IPlacementStrategy;
  easing?: EasingFunctionType;
  duration?: number;
} & React.PropsWithChildren;

const PlacementPanel = (props: PlacementPanelProps) => {
  const controllerRef = useRef<PlacementController | null>(null);
  const requestIdRef = useRef(0);

  const {
    width,
    height,
    strategy = null,
    children,
    easing,
    duration = 300,
  } = props;

  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      return;
    }

    if (!controllerRef.current) {
      controllerRef.current = new PlacementController(el);
    }

    controllerRef.current.strategy = strategy;
    controllerRef.current.update();
  }, [children, controllerRef, width, height, strategy]);

  useEffect(() => {
    if (controllerRef.current) {
      controllerRef.current.easing = easing;
    }
  }, [easing]);

  useEffect(() => {
    if (controllerRef.current) {
      controllerRef.current.duration = duration;
    }
  }, [duration]);

  useEffect(function () {
    const callback = () => {
      if (controllerRef.current) {
        controllerRef.current.updateAnimation();
      }
      requestIdRef.current = requestAnimationFrame(callback);
    };
    requestIdRef.current = requestAnimationFrame(callback);

    return () => cancelAnimationFrame(requestIdRef.current);
  }, []);

  return (
    <div
      ref={ref}
      style={{ width: width, height: height }}
      className="relative"
    >
      {children}
    </div>
  );
};

export default PlacementPanel;
