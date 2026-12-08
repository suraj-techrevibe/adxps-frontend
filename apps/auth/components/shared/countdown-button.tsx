import React, { useCallback, useEffect, useRef, useState } from "react";

import { Button } from "@workspace/ui/components/button";

type CountdownButtonProps = {
  action: (cb: () => void) => Promise<void>;
  disabled: boolean;
  children: React.ReactNode;
  initialCountdown?: number;
};

export function CountdownButton({
  action,
  disabled,
  children,
  initialCountdown = 60,
}: CountdownButtonProps) {
  const counterRef = useRef<NodeJS.Timeout | null>(null);
  const [isDisabled, setIsDisabled] = useState<boolean>(true);
  const [totalSeconds, setTotalSeconds] = useState<number>(initialCountdown);

  const startCountdown = useCallback(() => {
    setIsDisabled(true);
    setTotalSeconds(initialCountdown);

    if (counterRef.current) clearInterval(counterRef.current);

    counterRef.current = setInterval(() => {
      setTotalSeconds((prev) => {
        if (prev <= 1) {
          clearInterval(counterRef.current as NodeJS.Timeout);
          setIsDisabled(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  }, [initialCountdown]);

  function formatTime(seconds: number) {
    const mins = String(Math.floor(seconds / 60)).padStart(2, "0");
    const secs = String(seconds % 60).padStart(2, "0");
    return `(${mins}:${secs})`;
  }

  async function handleButtonClick() {
    action(startCountdown);
  }

  useEffect(() => {
    startCountdown();

    return () => {
      if (counterRef.current) clearInterval(counterRef.current);
    };
  }, [startCountdown]);

  return (
    <div className="flex items-center gap-1">
      <Button
        type="button"
        variant="link"
        className="text-primary hover:text-primary hover:underline underline-offset-4 px-0 cursor-pointer"
        onClick={handleButtonClick}
        disabled={disabled || isDisabled}
      >
        {children}
      </Button>
      <p className="text-sm text-muted-foreground">
        {formatTime(totalSeconds)}
      </p>
    </div>
  );
}
