"use client";

import React, { useState } from "react";
import { CameraIcon, CameraOffIcon } from "lucide-react";

interface IOnOffProps {
  scanning: boolean;
  startScanning: (deviceId?: string | undefined) => void;
  stopScanning: () => void;
}

export function OnOff(props: IOnOffProps) {
  const { scanning, startScanning, stopScanning } = props;

  const [buttonDisabled, setButtonDisabled] = useState(false);

  function toggleScanning() {
    setButtonDisabled(true);

    if (scanning) {
      stopScanning();
    } else {
      startScanning();
    }

    setTimeout(() => setButtonDisabled(false), 1000);
  }

  return (
    <div
      style={{
        bottom: 20,
        right: 20,
        position: "absolute",
        zIndex: 2,
        cursor: buttonDisabled ? "default" : "pointer",
      }}
    >
      <button
        onClick={toggleScanning}
        disabled={buttonDisabled}
        className="cursor-pointer disabled:cursor-default disabled:opacity-75"
      >
        {scanning ? (
          <CameraOffIcon className="text-white size-7" />
        ) : (
          <CameraIcon className="text-white size-7" />
        )}
      </button>
    </div>
  );
}
