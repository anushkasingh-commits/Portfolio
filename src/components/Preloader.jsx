import React, { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

export default function Preloader({ onDone }) {
  const [count, setCount] = useState(0)
  const wrapRef = useRef(null)

  useEffect(() => {
    const counter = { value: 0 }
    const tl = gsap.timeline()

    // Count from 0 to 100
    tl.to(counter, {
      value: 100,
      duration: 1.8,
      ease: 'power1.inOut',
      onUpdate: () => setCount(Math.round(counter.value)),
    })

    // Then wipe the screen away upward
    tl.to(wrapRef.current, {
      yPercent: -100,
      duration: 0.9,
      ease: 'power3.inOut',
      onComplete: onDone,
    })

    return () => tl.kill()
  }, [onDone])

  return (
    <div
      ref={wrapRef}
      className="fixed inset-0 z-[100] flex flex-col justify-between bg-ink p-8 font-mono text-bone"
    >
      <p className="text-xs uppercase tracking-widest">Loading portfolio</p>
      <div>
        <p className="font-display text-[20vw] font-extrabold leading-none">{count}%</p>
        <div className="mt-6 h-2 w-full bg-bone/20">
          <div className="h-full bg-red" style={{ width: `${count}%` }} />
        </div>
      </div>
    </div>
  )
}
