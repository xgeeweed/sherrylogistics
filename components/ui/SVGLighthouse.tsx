'use client'

export function SVGLighthouse({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 200 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Base */}
      <path
        d="M60 380 L80 180 L120 180 L140 380 Z"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.2"
        fill="none"
      />
      {/* Tower top */}
      <path
        d="M80 180 L90 120 L110 120 L120 180"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.2"
        fill="none"
      />
      {/* Lantern room */}
      <rect
        x="85"
        y="100"
        width="30"
        height="20"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.25"
        fill="none"
      />
      {/* Cap */}
      <path
        d="M85 100 L100 70 L115 100"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.2"
        fill="none"
      />
      {/* Light rays */}
      <line
        x1="100"
        y1="110"
        x2="30"
        y2="90"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeOpacity="0.1"
      />
      <line
        x1="100"
        y1="110"
        x2="170"
        y2="90"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeOpacity="0.1"
      />
      <line
        x1="100"
        y1="110"
        x2="20"
        y2="110"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeOpacity="0.1"
      />
      <line
        x1="100"
        y1="110"
        x2="180"
        y2="110"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeOpacity="0.1"
      />
      {/* Horizontal stripes */}
      <line
        x1="72"
        y1="280"
        x2="128"
        y2="280"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeOpacity="0.15"
      />
      <line
        x1="76"
        y1="240"
        x2="124"
        y2="240"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeOpacity="0.15"
      />
      <line
        x1="80"
        y1="200"
        x2="120"
        y2="200"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeOpacity="0.15"
      />
      {/* Ground line */}
      <line
        x1="20"
        y1="380"
        x2="180"
        y2="380"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.15"
      />
    </svg>
  )
}
