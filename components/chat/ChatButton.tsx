'use client'

import { useState, useEffect } from 'react'

interface ChatButtonProps {
  onClick: () => void
}

export function ChatButton({ onClick }: ChatButtonProps) {
  const [shouldPulse, setShouldPulse] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setShouldPulse(false), 4000)
    return () => clearTimeout(timer)
  }, [])

  return (
    <button
      onClick={onClick}
      aria-label="Open chat"
      className={`
        w-14 h-14 rounded-full bg-weathered-gold text-warm-white
        flex items-center justify-center
        shadow-lg hover:shadow-xl
        transition-all duration-300 hover:scale-105
        cursor-pointer
        ${shouldPulse ? 'animate-[pulse_2s_ease-in-out_infinite]' : ''}
      `}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    </button>
  )
}
