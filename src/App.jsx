import React, { useCallback, useEffect, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Scene from './components/Scene.jsx'
import HudOverlay from './components/HudOverlay.jsx'
import ProjectModal from './components/ProjectModal.jsx'
import Preloader from './components/Preloader.jsx'
import Sections, { SECTION_IDS } from './components/Sections.jsx'

gsap.registerPlugin(ScrollTrigger)

export default function App() {
  const [loaded, setLoaded] = useState(false)
  const [activeIndex, setActiveIndex] = useState(0)
  const [selectedProject, setSelectedProject] = useState(null)
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768)

  const handleLoaded = useCallback(() => setLoaded(true), [])

  // Lock scrolling while the preloader is showing
  useEffect(() => {
    document.body.style.overflow = loaded ? '' : 'hidden'
  }, [loaded])

  // Check screen size so mobile gets a simpler camera
  useEffect(() => {
    function handleResize() {
      setIsMobile(window.innerWidth < 768)
    }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // When a section reaches the middle of the screen, move the 3D camera to it
  useEffect(() => {
    const triggers = SECTION_IDS.map((id, index) =>
      ScrollTrigger.create({
        trigger: `#${id}`,
        start: 'top center',
        end: 'bottom center',
        onToggle: (self) => {
          if (self.isActive) setActiveIndex(index)
        },
      })
    )
    return () => triggers.forEach((trigger) => trigger.kill())
  }, [])

  // Clicking a HUD button scrolls to that section
  function goTo(index) {
    document.getElementById(SECTION_IDS[index]).scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="relative min-h-screen bg-bone">
      <Scene
        activeIndex={activeIndex}
        isMobile={isMobile}
        onOpenProject={setSelectedProject}
      />
      <Sections />
      <HudOverlay activeIndex={activeIndex} onNavigate={goTo} />
      {selectedProject && (
        <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      )}
      {!loaded && <Preloader onDone={handleLoaded} />}
    </div>
  )
}
