import { useState, useEffect, useRef, useCallback } from "react";

// A countdown timer hook. Give it a starting number of seconds; it counts
// down once per second and reports when it hits zero. Also exposes
// pause/resume/reset so a page can build full timer controls on top of it.
export default function useTimer(initialSeconds) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [isRunning, setIsRunning] = useState(true);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!isRunning) return;

    intervalRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current);
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Cleanup: React runs this before the effect re-runs or the component
    // unmounts, so we never end up with two intervals ticking at once.
    return () => clearInterval(intervalRef.current);
  }, [isRunning]);

  const addSeconds = useCallback((secondsToAdd) => {
    setSecondsLeft((prev) => prev + secondsToAdd);
    setIsRunning(true);
  }, []);

  const pause = useCallback(() => setIsRunning(false), []);
  const resume = useCallback(() => setIsRunning(true), []);

  const reset = useCallback(() => {
    setSecondsLeft(initialSeconds);
    setIsRunning(true);
  }, [initialSeconds]);

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const display = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

  return {
    secondsLeft, isRunning, isFinished: secondsLeft === 0, display,
    addSeconds, pause, resume, reset,
  };
}
