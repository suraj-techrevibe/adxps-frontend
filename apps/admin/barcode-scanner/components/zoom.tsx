"use client";

import React, { Fragment } from "react";
import { ZoomInIcon, ZoomOutIcon } from "lucide-react";

interface IZoomProps {
  scanning: boolean;
  capabilities: { min: number; max: number; step: number };
  value: number;
  onZoom: (value: number) => void;
}

export function Zoom(props: IZoomProps) {
  const { scanning, capabilities, onZoom, value } = props;

  if (!scanning || !onZoom) {
    return null;
  }

  const stepSize = (capabilities.max - capabilities.min) / 3;

  function handleZoomIn() {
    onZoom(Math.min(value + stepSize, capabilities.max));
  }

  function handleZoomOut() {
    onZoom(Math.max(value - stepSize, capabilities.min));
  }

  return (
    <Fragment>
      <div
        style={{
          bottom: 20,
          left: 20,
          position: "absolute",
          zIndex: 2,
          cursor: "pointer",
        }}
      >
        <button
          disabled={value <= capabilities.min}
          onClick={handleZoomOut}
          className="cursor-pointer disabled:cursor-default disabled:opacity-75"
        >
          <ZoomOutIcon className="text-white size-7" />
        </button>
      </div>

      <div
        style={{
          bottom: 20,
          left: 64,
          position: "absolute",
          zIndex: 2,
          cursor: "pointer",
        }}
      >
        <button
          disabled={value >= capabilities.max}
          onClick={handleZoomIn}
          className="cursor-pointer disabled:cursor-default disabled:opacity-75"
        >
          <ZoomInIcon className="text-white size-7" />
        </button>
      </div>
    </Fragment>
  );
}
