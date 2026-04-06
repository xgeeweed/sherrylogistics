'use client'

export function SVGWavePattern({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1200 200"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M0 100 C150 50, 300 150, 450 100 S750 50, 900 100 S1050 150, 1200 100"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.3"
        fill="none"
      />
      <path
        d="M0 120 C200 70, 350 170, 500 120 S800 70, 950 120 S1100 170, 1200 120"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeOpacity="0.15"
        fill="none"
      />
      <path
        d="M0 80 C100 30, 250 130, 400 80 S700 30, 850 80 S1000 130, 1200 80"
        stroke="currentColor"
        strokeWidth="0.5"
        strokeOpacity="0.15"
        fill="none"
      />
    </svg>
  )
}
