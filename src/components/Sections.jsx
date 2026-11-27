import React, { useState } from 'react'
import { site } from '../projects.js'

// Must match the order of the HUD buttons
export const SECTION_IDS = ['hero', 'works', 'about', 'contact']

export default function Sections() {
  const [copied, setCopied] = useState(false)

  function copyEmail() {
    navigator.clipboard.writeText(site.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <main className="pointer-events-none relative z-10">
      {/* 01 Hero */}
      <section id="hero" className="flex h-screen flex-col justify-end px-6 pb-28 md:px-16">
        <p className="font-mono text-xs uppercase tracking-widest">01 / 04: Index</p>
        <h1 className="font-display text-[15vw] font-extrabold uppercase leading-[0.85]">
          Anushka
          <br />
          Singh
        </h1>
        <p className="mt-6 font-mono text-sm md:text-base">
          Software Developer | C++ | Web Development | AI/ML
        </p>
      </section>

      {/* 02 Works */}
      <section id="works" className="flex h-screen flex-col px-6 pt-28 md:px-16">
        <p className="font-mono text-xs uppercase tracking-widest">02 / 04: Selected works</p>
        <h2 className="font-display text-[10vw] font-extrabold uppercase leading-none">
          Selected
          <br />
          Works
        </h2>
        <p className="mt-4 font-mono text-xs uppercase">Click a card to open the case study</p>
      </section>

      {/* 03 About */}
      <section id="about" className="flex h-screen items-center px-6 md:px-16">
        <div className="grid w-full gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-mono text-xs uppercase tracking-widest">03 / 04: Info</p>
            <h2 className="font-display mt-2 text-5xl font-extrabold uppercase leading-none md:text-7xl">
              About
            </h2>
            <p className="mt-6 max-w-md leading-relaxed">{site.bio}</p>
          </div>

          <div className="grid grid-cols-1 gap-8 font-mono text-sm md:col-span-6 md:col-start-7">
            {Object.entries(site.skills).map(([group, items]) => (
              <div key={group}>
                <p className="text-xs uppercase text-red">{group}</p>
                <p className="mt-2">{items.join(' / ')}</p>
              </div>
            ))}
            <div>
              <p className="text-xs uppercase text-red">Leadership</p>
              {site.experience.map((item) => (
                <p key={item} className="mt-2">{item}</p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 04 Contact */}
      <section id="contact" className="flex h-screen flex-col justify-end px-6 pb-28 md:px-16">
        <p className="font-mono text-xs uppercase tracking-widest">04 / 04: Contact</p>
        <h2 className="font-display text-[12vw] font-extrabold uppercase leading-[0.85]">
          Let's
          <br />
          talk
        </h2>
        <div className="pointer-events-auto mt-8 flex flex-wrap gap-3 font-mono text-sm">
          <button
            onClick={copyEmail}
            className="border-2 border-ink bg-red px-5 py-3 font-bold uppercase text-bone hover:bg-ink"
          >
            {copied ? 'Copied!' : site.email}
          </button>
          {site.socials.map((link) => (
            <a
              key={link.label}
              href={link.url}
              target="_blank"
              rel="noreferrer"
              className="border-2 border-ink px-5 py-3 uppercase hover:bg-ink hover:text-bone"
            >
              {link.label}
            </a>
          ))}
        </div>
      </section>
    </main>
  )
}
