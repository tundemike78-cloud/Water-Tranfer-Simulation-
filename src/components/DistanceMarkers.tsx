import React from 'react';
import { Html } from '@react-three/drei';

const DistanceMarkers: React.FC<{ length: number; isKidMode?: boolean }> = ({ length, isKidMode }) => {
  const steps = [0, 0.5, 1.0, 1.5, 2.0, 2.5, 3.0, 3.5]; // KM
  
  return (
    <group>
      {steps.map((km) => {
        const z = (km / 3.5) * length;
        const elevation = (km / 3.5) * 10;
        
        return (
          <group key={km} position={[15, elevation, z]}>
            <mesh castShadow receiveShadow>
              <cylinderGeometry args={[0.2, 0.2, 4]} />
              <meshStandardMaterial color={isKidMode ? "#fbbf24" : "#64748b"} />
            </mesh>
            <Html position={[0, 4, 0]} center>
              <div className={`${isKidMode ? 'bg-amber-400 text-blue-900 font-black rounded-full px-4 py-1.5' : 'bg-[#12161f]/80 backdrop-blur-sm text-slate-400 px-3 py-1 rounded-sm border border-slate-800 tracking-[0.2em] uppercase'} shadow-xl text-[10px] font-mono whitespace-nowrap`}>
                {isKidMode ? `Step ${steps.indexOf(km)}` : `NODE_MARKER: ${km.toFixed(1)} KM`}
              </div>
            </Html>
            
            {/* Ground indicator */}
            <mesh position={[-15, -0.4, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
              <planeGeometry args={[2, 0.5]} />
              <meshStandardMaterial color="#ffffff" transparent opacity={0.3} />
            </mesh>
          </group>
        );
      })}
    </group>
  );
};

export default DistanceMarkers;
