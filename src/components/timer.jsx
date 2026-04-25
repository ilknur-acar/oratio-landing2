// Geri sayım zamanlayıcısı bileşeni

"use client";

import { useEffect, useState } from "react";

// onFinish: süre dolunca çağrılır
// isRunning: dışarıdan başlat/durdur kontrolü
export default function Timer({ totalSeconds = 60, isRunning, onFinish }) {
  const [remaining, setRemaining] = useState(totalSeconds);

  useEffect(() => {
    // isRunning değiştiğinde sayacı sıfırla
    if (isRunning) setRemaining(totalSeconds);
  }, [isRunning, totalSeconds]);

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          onFinish?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, onFinish]);

  // MM:SS formatı
  const minutes = Math.floor(remaining / 60)
    .toString()
    .padStart(2, "0");
  const seconds = (remaining % 60).toString().padStart(2, "0");

  return (
    <span className="font-mono text-2xl tabular-nums">
      {minutes}:{seconds}
    </span>
  );
}
