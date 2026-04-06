'use client'

import { useState } from 'react'
import { ChatButton } from './ChatButton'
import { ChatPanel } from './ChatPanel'

export function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen && <ChatPanel onClose={() => setIsOpen(false)} />}
      {!isOpen && <ChatButton onClick={() => setIsOpen(true)} />}
    </div>
  )
}
