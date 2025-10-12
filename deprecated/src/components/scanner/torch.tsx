"use client";

import React from "react";
import { FlashlightIcon, FlashlightOffIcon } from "lucide-react";

interface ITorchProps {
  scanning: boolean;
  status: boolean;
  torchToggle: (value: boolean) => void;
}

export function Torch(props: ITorchProps) {
  const { status, scanning, torchToggle } = props;

  function toggleTorch(value: boolean) {
    torchToggle(value);
  }

  if (!scanning || !torchToggle) {
    return null;
  }

  return (
    <div
      style={{
        bottom: 20,
        right: 64,
        position: "absolute",
        zIndex: 2,
        cursor: "pointer",
      }}
    >
      {status ? (
        <FlashlightOffIcon
          className="size-7 text-white"
          onClick={() => toggleTorch(false)}
        />
      ) : (
        <FlashlightIcon
          className="size-7 text-white"
          onClick={() => toggleTorch(true)}
        />
      )}
    </div>
  );
}
