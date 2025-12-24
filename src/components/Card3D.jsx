import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { RoundedBox, Text } from '@react-three/drei';
import * as THREE from 'three';

// 3D Card mesh component
function Card3DMesh({ cardName, isAnimating }) {
  const ref = useRef();
  const glowRef = useRef();

  useFrame((state) => {
    if (ref.current) {
      if (isAnimating) {
        // Dramatic entrance animation
        ref.current.rotation.y = state.clock.elapsedTime * 2;
        ref.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 3) * 0.1);
      } else {
        // Gentle floating animation
        ref.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.3;
        ref.current.position.y = Math.sin(state.clock.elapsedTime * 0.8) * 0.3;
      }
    }
    
    if (glowRef.current) {
      glowRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.1);
    }
  });

  return (
    <group>
      {/* Glow effect */}
      <mesh ref={glowRef} position={[0, 0, -0.5]}>
        <planeGeometry args={[6, 8]} />
        <meshBasicMaterial
          color="#a855f7"
          transparent
          opacity={0.3}
          blending={THREE.AdditiveBlending}
        />
      </mesh>

      {/* Main card */}
      <RoundedBox ref={ref} args={[4, 5.5, 0.3]} radius={0.3} smoothness={4}>
        <meshStandardMaterial
          color="#1a2332"
          metalness={0.8}
          roughness={0.2}
          emissive="#a855f7"
          emissiveIntensity={0.2}
        />
      </RoundedBox>

      {/* Card border */}
      <RoundedBox args={[4.2, 5.7, 0.2]} radius={0.35} smoothness={4} position={[0, 0, -0.05]}>
        <meshStandardMaterial
          color="#ffd700"
          metalness={1}
          roughness={0.1}
          emissive="#ffd700"
          emissiveIntensity={0.5}
        />
      </RoundedBox>

      {/* Card name text */}
      <Text
        position={[0, -2, 0.2]}
        fontSize={0.5}
        color="#ffd700"
        anchorX="center"
        anchorY="middle"
        fontWeight="bold"
        outlineWidth={0.05}
        outlineColor="#000000"
      >
        {cardName}
      </Text>
    </group>
  );
}

// Main Card3D component
export default function Card3D({ cardName, isAnimating = false }) {
  return (
    <div style={{
      width: '100%',
      height: '400px',
      position: 'relative'
    }}>
      <Canvas
        camera={{ position: [0, 0, 10], fov: 50 }}
        style={{ background: 'transparent' }}
      >
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#a855f7" />
        <pointLight position={[-10, -10, 10]} intensity={0.5} color="#ffd700" />
        <spotLight
          position={[0, 5, 10]}
          angle={0.5}
          penumbra={1}
          intensity={2}
          color="#ffffff"
        />
        <Card3DMesh cardName={cardName} isAnimating={isAnimating} />
      </Canvas>
    </div>
  );
}