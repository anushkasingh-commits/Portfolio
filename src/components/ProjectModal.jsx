import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'

export default function ProjectModal({ project, onClose }) {
  const panelRef = useRef(null)

  // Slide the panel in when it opens
  useEffect(() => {
    gsap.fromTo(panelRef.current, { x: '100%' }, { x: '0%', duration: 0.5, ease: 'power3.out' })

    // Close with the Escape key
    function handleKey(event) {
      if (event.key === 'Escape') close()
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [])

  // Slide the panel out, then tell the parent to close it
  function close() {
    gsap.to(panelRef.current, {
      x: '100%',
      duration: 0.35,
      ease: 'power3.in',
      onComplete: onClose,
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Dark backdrop: clicking it closes the panel */}
      <div className="absolute inset-0 bg-ink/60" onClick={close} />

      <aside
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        className="relative h-full w-full overflow-y-auto border-l-4 border-ink bg-bone p-8 md:w-[520px] md:p-10"
      >
        <button
          onClick={close}
          className="absolute right-6 top-6 border-2 border-ink px-3 py-1 font-mono text-xs uppercase hover:bg-red hover:text-bone"
        >
          Close [esc]
        </button>

        <p className="mt-10 font-mono text-xs uppercase tracking-widest text-red">Case study</p>
        <h2 className="font-display mt-2 text-4xl font-extrabold uppercase leading-none">
          {project.title}
        </h2>
        <p className="mt-4 font-mono text-sm">{project.summary}</p>

        {project.image && (
          <img src={project.image} alt={project.title} className="mt-6 w-full border-2 border-ink" />
        )}

        <p className="mt-6 leading-relaxed">{project.description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.tech.map((item) => (
            <span key={item} className="border-2 border-ink px-3 py-1 font-mono text-xs">
              {item}
            </span>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap gap-4 font-mono text-sm">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="bg-red px-5 py-3 font-bold uppercase text-bone hover:bg-ink"
            >
              Live demo
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="border-2 border-ink px-5 py-3 uppercase hover:bg-ink hover:text-bone"
            >
              GitHub
            </a>
          )}
        </div>
      </aside>
    </div>
  )
}
