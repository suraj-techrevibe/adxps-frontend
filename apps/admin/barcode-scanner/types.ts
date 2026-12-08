import type { CSSProperties } from "react";

export interface IBoundingBox {
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface IPoint {
  x: number;
  y: number;
}

export interface IDetectedBarcode {
  boundingBox: IBoundingBox;
  cornerPoints: IPoint[];
  format: string;
  rawValue: string;
}

export type TrackFunction = (
  detectedCodes: IDetectedBarcode[],
  ctx: CanvasRenderingContext2D
) => void;

export interface IStartCamera {
  constraints: MediaTrackConstraints;
  restart?: boolean;
}

export interface IStartTaskResult {
  type: "start";
  data: {
    videoEl: HTMLVideoElement;
    stream: MediaStream;
    constraints: MediaTrackConstraints;
  };
}

export interface IStopTaskResult {
  type: "stop";
  data: unknown;
}

export interface IUseScannerState {
  lastScan: number;
  lastOnScan: number;
  contentBefore: string[];
  lastScanHadContent: boolean;
}

export interface IScannerClassNames {
  container?: string;
  video?: string;
}

export interface IScannerComponents {
  finder?: boolean;
  torch?: boolean;
  tracker?: TrackFunction;
  onOff?: boolean;
  zoom?: boolean;
}

export interface IScannerStyles {
  container?: CSSProperties;
  video?: CSSProperties;
}
