'use client'

export function DotGrid({ className = '' }: { className?: string }) {
  const dots = []
  for (let row = 0; row < 12; row++) {
    for (let col = 0; col < 12; col++) {
      dots.push(
        <circle
          key={`${row}-${col}`}
          cx={col * 24 + 12}
          cy={row * 24 + 12}
          r="1.5"
          fill="currentColor"
          fillOpacity="0.08"
        />
      )
    }
  }

  return (
    <svg
      viewBox="0 0 300 300"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {dots}
    </svg>
  )
}
