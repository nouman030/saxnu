"use client";

import { useId } from "react";

export function SaxnuMark({ className = "h-5 w-5" }: { className?: string }) {
  const uid = useId();
  const bgId = `saxnu-mark-bg-${uid}`;
  const rimId = `saxnu-mark-rim-${uid}`;

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id={bgId}
          x1="8"
          y1="2"
          x2="56"
          y2="62"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#1B1C25" />
          <stop offset="60%" stopColor="#09090E" />
          <stop offset="100%" stopColor="#050507" />
        </linearGradient>
        <linearGradient
          id={rimId}
          x1="4"
          y1="4"
          x2="60"
          y2="60"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.32" />
          <stop offset="55%" stopColor="#FFFFFF" stopOpacity="0.1" />
          <stop offset="100%" stopColor="#FF1E27" stopOpacity="0.42" />
        </linearGradient>
      </defs>

      <rect x="2" y="2" width="60" height="60" rx="16" fill={`url(#${bgId})`} />
      <rect
        x="2"
        y="2"
        width="60"
        height="60"
        rx="16"
        stroke={`url(#${rimId})`}
        strokeWidth="2"
      />
      <path
        d="M23 14 H36 V21.5 H25.5 V28.5 H41 L46 33.5 V45 L41 50 H19 V42.5 H38.5 V35.5 H23 L18 30.5 V19 L23 14 Z"
        fill="#F5F5F7"
      />
      <circle cx="42.75" cy="17.75" r="3.75" fill="#FF1E27" />
    </svg>
  );
}
