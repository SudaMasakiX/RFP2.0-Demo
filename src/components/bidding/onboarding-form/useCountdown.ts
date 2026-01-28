import { useState, useEffect } from 'react';

export function useCountdown(initialHours: number) {
  const [timeLeft, setTimeLeft] = useState(() => {
    return initialHours * 60 * 60; // Convert hours to seconds
  });

  useEffect(() => {
    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => Math.max(0, prev - 1));
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const hours = Math.floor(timeLeft / 3600);
  const minutes = Math.floor((timeLeft % 3600) / 60);
  const seconds = timeLeft % 60;

  const formatted = `${hours.toString().padStart(2, '0')}:${minutes
    .toString()
    .padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  return {
    hours,
    minutes,
    seconds,
    formatted,
    isExpired: timeLeft <= 0,
  };
}
