import React from 'react';
import { Html } from '@react-three/drei';

const ElevationRuler: React.FC<{ position: [number, number, number]; height: number }> = ({ position, height }) => {
  const intervals = [0, 25, 50, 75, 100]; // Meters

  return (
    <group position={position}>
      {/* Main vertical pole */}
      <mesh castShadow>
        <cylinderGeometry args={[0.3, 0.3, height + 5]} />
        <meshStandardMaterial color="#64748b" />
      </mesh>

      {/* Interval marks */}
      {intervals.map((m) => {
        const y = (m / 100) * height;
        return (
          <group key={m} position={[0, y, 0]}>
            <mesh rotation={[0, 0, Math.PI / 2]}>
              <boxGeometry args={[0.1, 4, 0.1]} />
              <meshStandardMaterial color={m === 100 ? "#22c55e" : "#3b82f6"} />
            </mesh>
            <Html position={[3, 0, 0]} center>
              <div className="bg-slate-900/80 backdrop-blur-md px-2 py-0.5 border border-slate-700 rounded text-[9px] font-mono text-white whitespace-nowrap shadow-xl">
                {m}m
              </div>
            </Html>
          </group>
        );
      })}

      {/* Top Cap */}
      <mesh position={[0, height + 2.5, 0]}>
        <sphereGeometry args={[0.5]} />
        <meshStandardMaterial color="#3b82f6" emissive="#3b82f6" emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
};

export default ElevationRuler;
