import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

interface PipelineProps {
  path: THREE.CatmullRomCurve3;
  isPlaying: boolean;
}

const Pipeline: React.FC<PipelineProps> = ({ path, isPlaying }) => {
  const meshRef = useRef<THREE.Mesh>(null);
  const flowRef = useRef<THREE.Mesh>(null);

  useFrame((state, delta) => {
    if (isPlaying && flowRef.current) {
      const material = flowRef.current.material as THREE.MeshStandardMaterial;
      if (material.map) {
        material.map.offset.x -= delta * 0.5;
      }
    }
  });

  // Create a dashed texture for flow visualization
  const flowTexture = useMemo(() => {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.fillStyle = '#1e3a8a';
      ctx.fillRect(0, 0, 128, 128);
      ctx.fillStyle = '#60a5fa';
      ctx.fillRect(0, 20, 64, 88); 
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    tex.repeat.set(40, 1);
    return tex;
  }, []);

  return (
    <group>
      {/* External Pipe */}
      <mesh ref={meshRef} castShadow receiveShadow>
        <tubeGeometry args={[path, 300, 1.2, 12, false]} />
        <meshStandardMaterial 
          color="#334155" 
          metalness={0.8} 
          roughness={0.2} 
          transparent 
          opacity={0.4} 
        />
      </mesh>

      {/* Internal Flow */}
      <mesh ref={flowRef} position={[0, 0, 0]}>
        <tubeGeometry args={[path, 300, 0.9, 8, false]} />
        <meshStandardMaterial 
          map={flowTexture}
          emissive="#1e40af"
          emissiveIntensity={0.5}
          transparent
          opacity={0.8}
        />
      </mesh>
    </group>
  );
};

export default Pipeline;
