import { useRef, useMemo } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { useGLTF } from '@react-three/drei'
import * as THREE from 'three'

/* =========================
   ORBITING TROPHY
   ========================= */
function OrbitingTrophy({ radius, angleOffset, speed, height }) {
  const ref = useRef()
  const { scene } = useGLTF('/models/trophy.glb')

  // Gold look
  scene.traverse((child) => {
    if (child.isMesh && !child.userData.styled) {
      child.material = child.material.clone()
      child.material.emissive = new THREE.Color('#facc15')
      child.material.emissiveIntensity = 0.35
      child.userData.styled = true
    }
  })

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const angle = angleOffset + t * speed

    const x = Math.cos(angle) * radius
    const z = Math.sin(angle) * radius
    const y = height + Math.sin(t * 1.2 + angleOffset) * 0.6

    if (ref.current) {
      ref.current.position.set(x, y, z)
      ref.current.lookAt(0, y, 0)
    }
  })

  return <primitive ref={ref} object={scene.clone()} scale={1.2} />
}

/* =========================
   ORBITING CROWN (INNER)
   ========================= */
function OrbitingCrown({ radius, angleOffset, speed }) {
  const ref = useRef()
  const { scene } = useGLTF('/models/crown.glb')

  // Proper gold crown material
  scene.traverse((child) => {
    if (child.isMesh && !child.userData.styled) {
      const mat = child.material.clone()

      // 🔑 Base gold color (IMPORTANT)
      mat.color = new THREE.Color('#facc15') // rich gold
      mat.emissive = new THREE.Color('#f59e0b') // warm glow
      mat.emissiveIntensity = 0.25

      // Optional realism
      mat.metalness = 0.6
      mat.roughness = 0.35

      child.material = mat
      child.userData.styled = true
    }
  })

  useFrame(({ clock }) => {
    const t = clock.elapsedTime
    const angle = angleOffset + t * speed

    const x = Math.cos(angle) * radius
    const z = Math.sin(angle) * radius
    const y = Math.sin(t * 1.5 + angleOffset) * 0.4

    if (ref.current) {
      ref.current.position.set(x, y, z)
      ref.current.rotation.y += 0.01
    }
  })

  return <primitive ref={ref} object={scene.clone()} scale={0.9} />
}

/* =========================
   ORBIT SYSTEM
   ========================= */
function OrbitSystem() {
  const trophies = useMemo(() => {
    return Array.from({ length: 14 }).map((_, i) => ({
      radius: 18,
      angleOffset: (i / 14) * Math.PI * 2,
      speed: 0.18,
      height: (Math.random() - 0.5) * 3,
    }))
  }, [])

  const crowns = useMemo(() => {
    return Array.from({ length: 6 }).map((_, i) => ({
      radius: 11,
      angleOffset: (i / 6) * Math.PI * 2,
      speed: -0.3,
    }))
  }, [])

  return (
    <>
      {crowns.map((c, i) => (
        <OrbitingCrown key={`crown-${i}`} {...c} />
      ))}

      {trophies.map((t, i) => (
        <OrbitingTrophy key={`trophy-${i}`} {...t} />
      ))}
    </>
  )
}

/* =========================
   WIREFRAME PLANET
   ========================= */
function WireframeSphere() {
  const ref = useRef()

  useFrame(({ clock }) => {
    if (ref.current) {
      ref.current.rotation.y = clock.elapsedTime * 0.1
      ref.current.rotation.x = Math.sin(clock.elapsedTime * 0.15) * 0.15
    }
  })

  return (
    <mesh ref={ref}>
      <icosahedronGeometry args={[8, 4]} />
      <meshBasicMaterial
        color="#3b82f6"
        wireframe
        transparent
        opacity={0.18}
      />
    </mesh>
  )
}

/* =========================
   MAIN BACKGROUND
   ========================= */
export default function AnimatedBackground() {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 0,
        background:
          'linear-gradient(135deg, #0b0f1a 0%, #1a1030 50%, #0b0f1a 100%)',
      }}
    >
      <Canvas camera={{ position: [0, 0, 28], fov: 60 }}>
        <ambientLight intensity={0.8} />
        <directionalLight position={[6, 10, 6]} intensity={1.3} />

        <OrbitSystem />
        <WireframeSphere />
      </Canvas>

      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(circle at center, transparent 0%, rgba(11,15,26,0.75) 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  )
}

/* =========================
   PRELOAD
   ========================= */
useGLTF.preload('/models/trophy.glb')
useGLTF.preload('/models/crown.glb')
