'use client'

interface SectionDividerProps {
  from: string
  to: string
  flip?: boolean
}

export function SectionDivider({ from, to, flip = false }: SectionDividerProps) {
  return (
    <div
      className={`relative h-16 md:h-24 -mt-px -mb-px ${flip ? 'rotate-180' : ''}`}
      style={{ backgroundColor: to }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 96"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
      >
        <path
          d="M0 0H1440V48C1440 48 1320 96 1080 96C840 96 720 48 480 48C240 48 120 96 0 96V0Z"
          fill={from}
        />
      </svg>
    </div>
  )
}

export function SectionDividerWave({
  from,
  to,
}: {
  from: string
  to: string
}) {
  return (
    <div
      className="relative h-12 md:h-20 -mt-px -mb-px overflow-hidden"
      style={{ backgroundColor: to }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="absolute inset-0 w-full h-full"
        preserveAspectRatio="none"
      >
        <path
          d="M0 0H1440V40C1440 40 1200 80 960 60C720 40 480 80 240 60C120 50 0 60 0 60V0Z"
          fill={from}
        />
      </svg>
    </div>
  )
}
