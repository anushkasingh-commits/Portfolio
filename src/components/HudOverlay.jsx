import React from 'react'

const NAV_LABELS = ['INDEX', 'WORKS', 'INFO', 'CONTACT']
const MARQUEE = 'SELECTED WORKS + WEB DEVELOPMENT + AI/ML + OPEN TO OPPORTUNITIES + '

export default function HudOverlay({ activeIndex, onNavigate }) {
  return (
    <div className="pointer-events-none fixed inset-0 z-40 font-mono text-ink">
      {/* Registration marks */}
      <span className="absolute left-3 top-16 text-lg leading-none">+</span>
      <span className="absolute right-3 top-16 text-lg leading-none">+</span>
      <span className="absolute bottom-16 left-3 text-lg leading-none">+</span>
      <span className="absolute bottom-16 right-3 text-lg leading-none">+</span>

      {/* Top bar with navigation */}
      <header className="pointer-events-auto absolute inset-x-0 top-0 flex items-center justify-between border-b-2 border-ink bg-bone px-6 py-4 text-xs uppercase tracking-widest">
        <span className="font-display text-base font-extrabold normal-case tracking-tight">AS</span>
        <nav className="flex gap-5 md:gap-8">
          {NAV_LABELS.map((label, index) => (
            <button
              key={label}
              onClick={() => onNavigate(index)}
              className={index === activeIndex ? 'text-red' : 'hover:text-red'}
            >
              {label}
            </button>
          ))}
        </nav>
      </header>

      {/* Section counter */}
      <div className="absolute bottom-16 left-10 text-xs uppercase">
        {String(activeIndex + 1).padStart(2, '0')} / 04
      </div>

      {/* Scrolling ticker */}
      <div className="absolute inset-x-0 bottom-0 overflow-hidden border-t-2 border-ink bg-ink py-2 text-xs uppercase text-bone">
        <div className="marquee-track flex w-max">
          <span className="whitespace-nowrap">{MARQUEE.repeat(6)}</span>
          <span className="whitespace-nowrap">{MARQUEE.repeat(6)}</span>
        </div>
      </div>
    </div>
  )
}
