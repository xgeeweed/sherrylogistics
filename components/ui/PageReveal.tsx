'use client'

import { useEffect, useState } from 'react'

export function PageReveal() {
  const [revealed, setRevealed] = useState(false)

  useEffect(() => {
    // Small delay to let fonts load
    const timer = setTimeout(() => setRevealed(true), 100)
    return () => clearTimeout(timer)
  }, [])

  if (revealed) return null

  return (
    <div
      className="fixed inset-0 z-[100] bg-warm-white pointer-events-none transition-opacity duration-700 ease-out opacity-100"
      style={{ opacity: revealed ? 0 : 1 }}
      aria-hidden="true"
    />
  )
}
