import React, { useEffect, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Float } from '@react-three/drei'
import gsap from 'gsap'
import ProjectPlanes from './ProjectPlanes.jsx'

// The x position where the camera stops for each section: Hero, Works, About, Contact
export const STATIONS = [0, 14, 28, 42]

// Moves the camera between stations and adds a gentle mouse parallax
function CameraRig({ activeIndex, isMobile }) {
  const base = useRef({ x: 0 })
  const smooth = useRef({ x: 0, y: 0 })

  // Glide the camera to the new station
  useEffect(() => {
    gsap.to(base.current, {
      x: STATIONS[activeIndex],
      duration: 1.6,
      ease: 'power3.inOut',
    })
  }, [activeIndex])

  // Runs every frame
  useFrame(({ camera, pointer }) => {
    smooth.current.x += (pointer.x - smooth.current.x) * 0.05
    smooth.current.y += (pointer.y - smooth.current.y) * 0.05

    camera.position.x = base.current.x + smooth.current.x * 0.8
    camera.position.y = smooth.current.y * 0.5
    camera.position.z = isMobile ? 14 : 8
    camera.lookAt(base.current.x, 0, 0)
  })

  return null
}

// Hero: a red knot that tilts toward the mouse
function HeroKnot() {
  const mesh = useRef()

  useFrame(({ pointer }) => {
    mesh.current.rotation.x += (pointer.y * 0.6 - mesh.current.rotation.x) * 0.05
    mesh.current.rotation.y += (pointer.x * 0.6 - mesh.current.rotation.y) * 0.05
  })

  return (
    <Float speed={2} rotationIntensity={0.4} floatIntensity={1.2}>
      <mesh ref={mesh}>
        <torusKnotGeometry args={[1, 0.35, 160, 24]} />
        <meshStandardMaterial color="#FF2A2A" roughness={0.35} />
      </mesh>
    </Float>
  )
}

// About: an ink cube and a red octahedron
function AboutStage() {
  return (
    <group position={[STATIONS[2], 0, 0]}>
      <Float speed={1.5} floatIntensity={1}>
        <mesh position={[-1.4, 0.4, 0]} rotation={[0.4, 0.6, 0]}>
          <boxGeometry args={[1.5, 1.5, 1.5]} />
          <meshStandardMaterial color="#111111" />
        </mesh>
      </Float>
      <Float speed={2} floatIntensity={1.2}>
        <mesh position={[1.5, -0.6, 0.6]}>
          <octahedronGeometry args={[0.9]} />
          <meshStandardMaterial color="#FF2A2A" />
        </mesh>
      </Float>
    </group>
  )
}

// Contact: an ink sphere
function ContactStage() {
  return (
    <group position={[STATIONS[3], 0, 0]}>
      <Float speed={1.2} floatIntensity={0.8}>
        <mesh>
          <sphereGeometry args={[1.3, 48, 48]} />
          <meshStandardMaterial color="#111111" roughness={0.3} />
        </mesh>
      </Float>
    </group>
  )
}

export default function Scene({ activeIndex, isMobile, onOpenProject }) {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas camera={{ position: [0, 0, 8], fov: 40 }} dpr={[1, 1.5]}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[4, 6, 5]} intensity={1.5} />

        <CameraRig activeIndex={activeIndex} isMobile={isMobile} />
        <HeroKnot />
        <ProjectPlanes centerX={STATIONS[1]} isMobile={isMobile} onOpen={onOpenProject} />
        <AboutStage />
        <ContactStage />
      </Canvas>
    </div>
  )
}
