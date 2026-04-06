'use client'

export function TypingIndicator() {
  return (
    <div className="flex justify-start">
      <div className="bg-pale-sand px-4 py-3 rounded-2xl rounded-bl-md flex items-center gap-1">
        <span className="w-1.5 h-1.5 rounded-full bg-driftwood animate-[bounce_1.2s_ease-in-out_infinite]" />
        <span className="w-1.5 h-1.5 rounded-full bg-driftwood animate-[bounce_1.2s_ease-in-out_0.2s_infinite]" />
        <span className="w-1.5 h-1.5 rounded-full bg-driftwood animate-[bounce_1.2s_ease-in-out_0.4s_infinite]" />
      </div>
    </div>
  )
}
