import React from 'react'

type Props = {
  onClick?: () => void
  label?: string
  className?: string
}

export function RocketLaunch({ onClick, label = 'Launch', className = '' }: Props) {
  return (
    <button
      onClick={onClick}
      className={
        'group inline-flex items-center gap-2 rounded-full bg-[#A3FF12] hover:bg-[#8ee600] ' +
        'text-black font-black uppercase tracking-wider px-5 py-2.5 transition-all ' +
        'shadow-[0_0_20px_rgba(163,255,18,0.45)] ' + className
      }
    >
      <svg
        viewBox="0 0 24 24"
        className="w-5 h-5 -rotate-45 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
        fill="currentColor"
      >
        <path d="M12 2c3.2 2.1 5 6 5 11l-3 3h-4l-3-3c0-5 1.8-8.9 5-11zm0 5.2a2 2 0 100 4 2 2 0 000-4zM7.2 16.2L4 21l5.2-2.7M16.8 16.2L20 21l-5.2-2.7" />
      </svg>
      <span>{label}</span>
    </button>
  )
}
