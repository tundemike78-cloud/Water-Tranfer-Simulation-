import React, { useRef } from 'react';
import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { Gauge, Activity, Droplets } from 'lucide-react';
import * as THREE from 'three';

interface PumpStationProps {
  position: [number, number, number];
  label: string;
  subLabel: string;
  pressureIn: number;
  pressureOut: number;
  active: boolean;
  isKidMode?: boolean;
}

const PumpStation: React.FC<PumpStationProps> = ({ 
  position, 
  label, 
  subLabel, 
  pressureIn, 
  pressureOut, 
  active,
  isKidMode
}) => {
  const vibrationRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (active && vibrationRef.current) {
      vibrationRef.current.position.y = Math.sin(state.clock.elapsedTime * 50) * 0.05;
      vibrationRef.current.position.x = Math.cos(state.clock.elapsedTime * 40) * 0.02;
    } else if (vibrationRef.current) {
      vibrationRef.current.position.set(0, 0, 0);
    }
  });

  return (
    <group position={position}>
      {/* Platform */}
      <mesh receiveShadow position={[0, -0.2, 0]}>
        <boxGeometry args={[12, 0.4, 18]} />
        <meshStandardMaterial color={isKidMode ? "#1e3a8a" : "#334155"} />
      </mesh>

      {/* Vibration Group */}
      <group ref={vibrationRef}>
        {/* Main Pump Housing */}
        <mesh castShadow position={[0, 1.5, 0]}>
          <boxGeometry args={[6, 3, 10]} />
          <meshStandardMaterial color={isKidMode ? "#3b82f6" : "#475569"} />
        </mesh>

        {/* Diesel Engine Details */}
        <mesh position={[0, 3.5, -2]} castShadow>
          <cylinderGeometry args={[0.5, 0.5, 2]} />
          <meshStandardMaterial color={isKidMode ? "#fbbf24" : "#1e293b"} />
        </mesh>
        
        <mesh position={[0, 1.5, 0]}>
          <boxGeometry args={[6.2, 3.2, 10.2]} />
          <meshStandardMaterial color={isKidMode ? "#60a5fa" : "#64748b"} wireframe />
        </mesh>
      </group>

      {/* Labels & UI Overlays in 3D Space */}
      <Html position={[0, 8, 0]} center distanceFactor={15}>
        <div className="flex flex-col items-center gap-3 pointer-events-none">
          <div className={`${isKidMode ? 'bg-[#3b82f6] border-2 border-white rounded-2xl p-6 min-w-[250px]' : 'bg-[#12161f]/95 border border-slate-700 p-4 min-w-[220px] shadow-2xl'}`}>
            <div className="flex items-center justify-between gap-4 mb-2">
               <h4 className={`${isKidMode ? 'text-lg font-black text-white' : 'text-[10px] font-bold uppercase tracking-[0.2em] text-white font-mono'}`}>{label}</h4>
               {isKidMode ? <Droplets className="text-white" size={20} /> : <Activity size={10} className={`${active ? 'text-green-400 animate-pulse' : 'text-slate-600'}`} />}
            </div>
            <p className={`${isKidMode ? 'text-xs text-blue-100 font-bold' : 'text-[8px] text-slate-500 mb-3 uppercase tracking-wider font-mono border-b border-slate-800 pb-2'}`}>{subLabel}</p>
            
            {!isKidMode && (
              <div className="grid grid-cols-2 gap-4">
                <div className="flex flex-col">
                  <span className="text-[8px] text-slate-600 uppercase font-mono tracking-tighter">Inlet / PSI</span>
                  <span className="text-sm font-mono font-bold text-blue-400">{pressureIn}</span>
                </div>
                <div className="flex flex-col items-end">
                  <span className="text-[8px] text-slate-600 uppercase font-mono tracking-tighter">Exit / PSI</span>
                  <span className="text-sm font-mono font-bold text-amber-500">{pressureOut}</span>
                </div>
              </div>
            )}
            
            {isKidMode && active && (
              <div className="mt-4 flex items-center justify-center gap-2">
                 <div className="text-[10px] font-black text-white uppercase italic animate-pulse">Pumping!</div>
              </div>
            )}
          </div>
          
          {/* Animated Indicators */}
          {active && (
            <div className="flex flex-col items-center gap-1">
               <div className="w-0.5 h-4 bg-gradient-to-b from-blue-500 to-transparent animate-bounce" />
               <div className="w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_#3b82f6]" />
            </div>
          )}
        </div>
      </Html>

      {/* Pipes connected to the pump */}
      <mesh position={[0, 1, 6]} rotation={[Math.PI/2, 0, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 4]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>
      <mesh position={[0, 1, -6]} rotation={[Math.PI/2, 0, 0]}>
        <cylinderGeometry args={[0.6, 0.6, 4]} />
        <meshStandardMaterial color="#94a3b8" />
      </mesh>
    </group>
  );
};

export default PumpStation;
