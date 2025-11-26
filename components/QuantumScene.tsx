
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere, Torus, Cylinder, Environment, Stars, Ring } from '@react-three/drei';
import * as THREE from 'three';

const FloatingGear = ({ position, color, size = 1, rotationSpeed = 1 }: { position: [number, number, number]; color: string; size?: number; rotationSpeed?: number }) => {
  const ref = useRef<THREE.Mesh>(null);
  
  useFrame((state) => {
    if (ref.current) {
      const t = state.clock.getElapsedTime();
      ref.current.rotation.z = t * 0.5 * rotationSpeed;
      ref.current.position.y = position[1] + Math.sin(t + position[0]) * 0.1;
    }
  });

  return (
    <group position={position}>
        <Torus ref={ref} args={[size, size * 0.15, 16, 32]} rotation={[Math.PI / 3, 0, 0]}>
            <meshStandardMaterial
                color={color}
                metalness={0.9}
                roughness={0.2}
                envMapIntensity={1.5}
            />
        </Torus>
    </group>
  );
};

const AbstractCrystal = () => {
    return (
        <Sphere args={[1.5, 32, 32]} position={[0,0,0]}>
            <meshPhysicalMaterial 
                color="#ffffff" 
                transmission={0.9} 
                opacity={0.3} 
                transparent 
                roughness={0} 
                ior={1.5} 
                thickness={2}
            />
        </Sphere>
    )
}

export const HeroScene: React.FC = () => {
  return (
    <div className="absolute inset-0 z-0 opacity-80 pointer-events-none">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color="#C5A059" />
        <pointLight position={[-10, -5, -10]} intensity={0.5} color="white" />
        
        <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
          <FloatingGear position={[0, 0, 0]} color="#C5A059" size={1.8} />
          <FloatingGear position={[-2, 1, -2]} color="#64748b" size={1.2} rotationSpeed={-1} />
          <FloatingGear position={[2, -1, -1]} color="#C5A059" size={0.8} rotationSpeed={1.5} />
        </Float>
        
        <Float speed={1} rotationIntensity={0.5}>
            <AbstractCrystal />
        </Float>

        <Environment preset="city" />
        {/* Soft elegant particles instead of stars */}
        <Stars radius={100} depth={50} count={500} factor={2} saturation={0} fade speed={0.5} />
      </Canvas>
    </div>
  );
};

export const WatchAssemblyScene: React.FC = () => {
  return (
    <div className="w-full h-full absolute inset-0">
      <Canvas camera={{ position: [0, 1, 4.5], fov: 40 }}>
        <ambientLight intensity={1} />
        <spotLight position={[5, 5, 5]} angle={0.3} penumbra={1} intensity={2} color="#ffffff" />
        <pointLight position={[-5, 0, 0]} intensity={1} color="#C5A059"/>
        <Environment preset="studio" />
        
        <Float rotationIntensity={0.5} floatIntensity={0.2} speed={2}>
          <group rotation={[0.2, 0, 0]} position={[0, 0, 0]}>
            {/* Exploded View Layers */}
            
            {/* 1. Crystal (Top) */}
            <Cylinder args={[1.3, 1.3, 0.05, 64]} position={[0, 1.2, 0]}>
               <meshPhysicalMaterial 
                color="#eef2ff" 
                transmission={0.95} 
                transparent 
                roughness={0} 
                metalness={0.1}
               />
            </Cylinder>

            {/* 2. Bezel (Gold) */}
            <Cylinder args={[1.35, 1.35, 0.1, 64]} position={[0, 0.8, 0]}>
              <meshStandardMaterial color="#C5A059" metalness={1} roughness={0.1} />
            </Cylinder>
            
            {/* 3. Dial (Black) */}
             <Cylinder args={[1.25, 1.25, 0.02, 64]} position={[0, 0.5, 0]}>
              <meshStandardMaterial color="#111" metalness={0.5} roughness={0.8} />
            </Cylinder>
            
            {/* 4. Movement Ring (Silver) */}
            <Cylinder args={[1.2, 1.2, 0.4, 64]} position={[0, 0, 0]}>
              <meshStandardMaterial color="#94a3b8" metalness={0.8} roughness={0.3} />
            </Cylinder>

            {/* 5. Case Back (Steel) */}
             <Cylinder args={[1.3, 1.3, 0.2, 64]} position={[0, -0.6, 0]}>
               <meshStandardMaterial color="#cbd5e1" metalness={0.9} roughness={0.2} />
            </Cylinder>

            {/* Connecting visual lines */}
            <Cylinder args={[0.01, 0.01, 2, 8]} position={[1.5, 0.3, 0]}>
                 <meshBasicMaterial color="#C5A059" opacity={0.3} transparent />
            </Cylinder>
          </group>
        </Float>
      </Canvas>
    </div>
  );
}
