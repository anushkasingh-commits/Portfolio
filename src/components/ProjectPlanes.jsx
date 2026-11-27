import React, { useRef, useState } from 'react'
import { useFrame } from '@react-three/fiber'
import { Float, Html } from '@react-three/drei'
import { projects } from '../projects.js'

// One project card in 3D
function ProjectPlane({ project, position, rotation, onOpen }) {
  const [hovered, setHovered] = useState(false)
  const group = useRef()
  const tilt = useRef()

  useFrame(({ pointer }) => {
    // Grow a little when hovered
    const target = hovered ? 1.08 : 1
    group.current.scale.x += (target - group.current.scale.x) * 0.15
    group.current.scale.y += (target - group.current.scale.y) * 0.15

    // Tilt toward the mouse while hovered
    const tiltX = hovered ? -pointer.y * 0.3 : 0
    const tiltY = hovered ? pointer.x * 0.3 : 0
    tilt.current.rotation.x += (tiltX - tilt.current.rotation.x) * 0.1
    tilt.current.rotation.y += (tiltY - tilt.current.rotation.y) * 0.1
  })

  return (
    <group ref={group} position={position} rotation={rotation}>
      <Float speed={1.5} floatIntensity={0.3} rotationIntensity={0}>
        <group ref={tilt}>
          {/* Border behind the card: ink normally, red on hover */}
          <mesh position={[0, 0, -0.02]}>
            <planeGeometry args={[2.7, 3.3]} />
            <meshBasicMaterial color={hovered ? '#FF2A2A' : '#111111'} />
          </mesh>

          {/* Card face */}
          <mesh
            onPointerOver={(event) => {
              event.stopPropagation()
              setHovered(true)
              document.body.style.cursor = 'pointer'
            }}
            onPointerOut={() => {
              setHovered(false)
              document.body.style.cursor = 'auto'
            }}
            onClick={(event) => {
              event.stopPropagation()
              onOpen(project)
            }}
          >
            <planeGeometry args={[2.5, 3.1]} />
            <meshStandardMaterial color="#F5F5F0" />
          </mesh>

          {/* Title tag that appears on hover */}
          {hovered && (
            <Html position={[0, 1.85, 0.1]} center>
              <div className="whitespace-nowrap bg-ink px-2 py-1 font-mono text-xs text-bone">
                {project.title}
              </div>
            </Html>
          )}
        </group>
      </Float>
    </group>
  )
}

// Arranges the project cards in an arc
export default function ProjectPlanes({ centerX, isMobile, onOpen }) {
  const spacing = isMobile ? 2.2 : 3.2
  const middle = (projects.length - 1) / 2

  return (
    <group>
      {projects.map((project, index) => {
        const offset = index - middle
        const position = [centerX + offset * spacing, 0, -Math.abs(offset) * 1.2]
        const rotation = [0, -offset * 0.25, 0]

        return (
          <ProjectPlane
            key={project.id}
            project={project}
            position={position}
            rotation={rotation}
            onOpen={onOpen}
          />
        )
      })}
    </group>
  )
}
