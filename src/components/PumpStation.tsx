import React, { useRef } from 'react';
import { Html } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { motion } from 'motion/react';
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

const PressureMeter: React.FC<{ value: number; max: number; label: string; color: string }> = ({ value, max, label, color }) => {
  const percentage = Math.min((value / max) * 100, 100);
  const radius = 16;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-14 h-14 flex items-center justify-center">
        <svg className="w-full h-full -rotate-90">
          <circle
            cx="28"
            cy="28"
            r={radius}
            stroke="#1e293b"
            strokeWidth="3"
            fill="transparent"
          />
          <motion.circle
            cx="28"
            cy="28"
            r={radius}
            stroke={color}
            strokeWidth="3"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: "easeOut" }}
            fill="transparent"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-[10px] font-black text-white font-mono leading-none">{Math.round(value)}</span>
          <span className="text-[6px] text-slate-500 font-bold font-mono uppercase tracking-tighter">PSI</span>
        </div>
      </div>
      <span className="text-[7px] text-slate-400 uppercase font-mono tracking-widest mt-1 font-bold">{label}</span>
    </div>
  );
};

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
          <div className={`${isKidMode ? 'bg-[#3b82f6] border-2 border-white rounded-2xl p-6 min-w-[250px]' : 'bg-[#12161f]/95 border border-slate-700 p-5 min-w-[260px] shadow-2xl relative overflow-hidden'}`}>
            {/* Glossy background detail for professional mode */}
            {!isKidMode && <div className="absolute top-0 right-0 w-24 h-24 bg-blue-500/5 -rotate-12 translate-x-12 -translate-y-12" />}

            <div className="flex items-center justify-between gap-4 mb-3 border-b border-slate-800 pb-2">
               <div>
                  <h4 className={`${isKidMode ? 'text-lg font-black text-white' : 'text-[10px] font-bold uppercase tracking-[0.2em] text-white font-mono'}`}>{label}</h4>
                  <p className={`${isKidMode ? 'text-xs text-blue-100 font-bold' : 'text-[8px] text-slate-500 uppercase tracking-wider font-mono'}`}>{subLabel}</p>
               </div>
               {isKidMode ? <Droplets className="text-white" size={24} /> : <Activity size={12} className={`${active ? 'text-green-400 animate-pulse' : 'text-slate-600'}`} />}
            </div>
            
            {!isKidMode && (
              <div className="flex justify-between items-center px-2">
                <PressureMeter value={pressureIn} max={150} label="Inlet" color="#3b82f6" />
                <div className="h-8 w-px bg-slate-800" />
                <PressureMeter value={pressureOut} max={150} label="Outlet" color="#f59e0b" />
              </div>
            )}
            
            {isKidMode && active && (
              <div className="mt-4 flex flex-col items-center gap-2">
                 <div className="w-full bg-blue-900/50 rounded-full h-4 overflow-hidden border-2 border-white/20">
                    <motion.div 
                      animate={{ x: ["-100%", "100%"] }}
                      transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                      className="w-1/2 h-full bg-gradient-to-r from-transparent via-white/40 to-transparent"
                    />
                 </div>
                 <div className="text-[12px] font-black text-white uppercase italic animate-pulse">Water is moving!</div>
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
