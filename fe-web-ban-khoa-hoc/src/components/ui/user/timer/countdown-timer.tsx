"use client";
import Countdown from "react-countdown";

interface CountdownTimerProps {
  expiryTime: string; // "2025-06-30 16:17:38"
}

export default function CountdownTimer({ expiryTime }: CountdownTimerProps) {
  if (!expiryTime) {
    console.log("expiryTime", expiryTime);

    return <span className="text-gray-400 text-sm">Đang tải...</span>;
  }

  const expiryDate = new Date(expiryTime.replace(" ", "T"));

  return (
    <Countdown
      date={expiryDate}
      renderer={({ minutes, seconds, completed }) => {
        if (completed) {
          return <span className="text-red-500 text-sm">Đã hết hạn</span>;
        } else {
          return (
            <span className="text-yellow-600 text-sm">
              Còn lại: {String(minutes).padStart(2, "0")}:
              {String(seconds).padStart(2, "0")}
            </span>
          );
        }
      }}
    />
  );
}
