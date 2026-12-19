"use client";

import { useEffect, useState } from "react";

export default function IntroLoader() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    // Unlock scroll right as the curtain starts lifting at 1250ms
    const unlockTimer = window.setTimeout(() => {
      document.body.style.overflow = previousOverflow;
    }, 1250);

    // Unmount at 2000ms after curtain slide-up (1250ms + 650ms = 1900ms) finishes
    const unmountTimer = window.setTimeout(() => {
      setIsVisible(false);
    }, 2000);

    return () => {
      window.clearTimeout(unlockTimer);
      window.clearTimeout(unmountTimer);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      aria-hidden="true"
      className="intro-curtain fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#09090B]"
    >
      <div className="intro-content flex flex-col items-center">
        {/* Deconstructed n. logo mark */}
        <div className="relative flex h-24 w-24 items-center justify-center sm:h-28 sm:w-28">
          <svg
            viewBox="0 0 96 96"
            className="intro-svg absolute inset-0 h-full w-full"
            fill="none"
          >
            <defs>
              <linearGradient
                id="intro-frame-grad"
                x1="0"
                y1="0"
                x2="96"
                y2="96"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#27272A" />
                <stop offset="65%" stopColor="#3F3F46" />
                <stop offset="100%" stopColor="#10B981" stopOpacity="0.65" />
              </linearGradient>
            </defs>
            <rect
              x="2"
              y="2"
              width="92"
              height="92"
              rx="22"
              fill="#111113"
              className="intro-rect-fill"
            />
            <rect
              x="2"
              y="2"
              width="92"
              height="92"
              rx="22"
              stroke="url(#intro-frame-grad)"
              strokeWidth="1.5"
              pathLength={1}
              className="intro-rect-stroke"
            />
          </svg>

          <div className="relative z-10 flex items-baseline">
            <span className="inline-block overflow-hidden pr-[2px]">
              <span className="intro-letter-n inline-block font-sans text-[52px] font-semibold leading-none tracking-tight text-foreground sm:text-[60px]">
                n
              </span>
            </span>

            <span className="intro-dot relative ml-[3px] inline-block h-2.5 w-2.5 shrink-0 sm:h-3 sm:w-3">
              <span className="absolute -inset-2 rounded-full bg-accent/30 blur-md" />
              <span className="relative block h-full w-full rounded-full bg-accent" />
            </span>
          </div>
        </div>

        {/* Breathing micro-motion caption & synced hairline progress bar */}
        <p className="intro-caption mt-5 font-mono text-xs text-[#71717A]">
          Nizam · Portfolio
        </p>

        <div className="mt-4 h-[1px] w-16 overflow-hidden bg-[#27272A]">
          <div className="intro-progress-bar h-full w-full bg-[#10B981]" />
        </div>
      </div>
    </div>
  );
}
