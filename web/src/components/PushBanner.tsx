import React from 'react'

export function PushBanner() {
  return (
    <div className="w-full bg-black border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-center">
        <img
          src="/logo.png"
          alt="PUSH IT — Launch. Trade. Push."
          className="w-full max-w-4xl h-auto object-contain"
        />
      </div>
    </div>
  )
}
