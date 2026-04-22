import React, { useRef, useMemo } from 'react';
import * as THREE from 'three';
import Terrain from './Terrain';
import Pipeline from './Pipeline';
import PumpStation from './PumpStation';
import DistanceMarkers from './DistanceMarkers';
import WaterBody from './WaterBody';
import { Html } from '@react-three/drei';

import ElevationRuler from './ElevationRuler';

interface SceneProps {
  isPlaying: boolean;
  isKidMode?: boolean;
}

const Scene: React.FC<SceneProps> = ({ isPlaying, isKidMode }) => {
  // Coordinate points for the 3.5km (350 unit) system
  // Start: [0, 0, 0] (Lake)
  // Booster: [0, 5, 175] (1.75km, 50m gain)
  // End: [0, 10, 350] (3.5km, 100m gain)

  const pipePath = useMemo(() => {
    const points = [
      new THREE.Vector3(0, 0, 10), // Start after intake
      new THREE.Vector3(0, 0.5, 50),
      new THREE.Vector3(0, 5, 175), // Booster input
      new THREE.Vector3(0, 5, 185), // Booster output
      new THREE.Vector3(0, 10, 350), // Destination
    ];
    return new THREE.CatmullRomCurve3(points);
  }, []);

  return (
    <>
      {/* Elevation Rulers for visual scale */}
      <ElevationRuler position={[-45, 0, -20]} height={10} />
      <ElevationRuler position={[-45, 0, 350]} height={10} />
      
      {/* 1. Water Source (Lake) */}
      <WaterBody position={[0, -0.5, -20]} size={[100, 1, 60]} />
      <Html position={[0, 4, -10]} center>
         <div className="flex flex-col items-center pointer-events-none">
            <div className={`w-12 h-6 ${isKidMode ? 'bg-blue-600' : 'bg-blue-900/40'} rounded-t-sm border border-blue-400/50 relative backdrop-blur-sm`}>
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-[1px] h-4 bg-slate-500"></div>
            </div>
            <p className={`mt-3 font-bold text-blue-400 uppercase tracking-[0.2em] font-mono ${isKidMode ? 'text-lg text-blue-300' : 'text-[10px]'}`}>
              {isKidMode ? "POINT A: THE LAKE" : "LAKE_INTAKE [EL: 0M]"}
            </p>
         </div>
      </Html>
      <Terrain length={400} width={100} heightGain={10} />
      {/* Elevation Profile Visual Aid */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.1, 150]}>
        <planeGeometry args={[100, 400]} />
        <meshStandardMaterial color="#0ea5e9" transparent opacity={0.05} />
      </mesh>
      <gridHelper args={[1000, 100, isKidMode ? "#1e3a8a" : "#1e293b", "#0f172a"]} position={[0, -0.9, 150]} />

      {/* 3. Primary Pump Station (0km) */}
      <PumpStation 
        position={[0, 0, 5]} 
        label={isKidMode ? "BIG PUMP" : "Primary Pump"} 
        subLabel={isKidMode ? "Pushes water into the straw!" : "10'' Suction / 8'' Discharge"}
        pressureIn={0}
        pressureOut={85}
        active={isPlaying}
        isKidMode={isKidMode}
      />

      {/* 4. Booster Pump Station (1.75km) */}
      <PumpStation 
        position={[0, 5, 180]} 
        label={isKidMode ? "HELPER PUMP" : "Booster Pump"} 
        subLabel={isKidMode ? "Gives water a little push!" : "Mid-line Pressure Recovery"}
        pressureIn={35}
        pressureOut={110}
        active={isPlaying}
        isKidMode={isKidMode}
      />

      {/* 5. Pipeline & Flow */}
      <Pipeline path={pipePath} isPlaying={isPlaying} />

      {/* 6. Distance Markers */}
      <DistanceMarkers length={350} isKidMode={isKidMode} />

      {/* 7. Farmland Discharge */}
      <group position={[0, 10, 355]}>
        <mesh receiveShadow>
          <boxGeometry args={[40, 2, 40]} />
          <meshStandardMaterial color={isKidMode ? "#2e7d32" : "#3d2a1d"} />
        </mesh>
        <mesh position={[0, 1, 0]}>
          <cylinderGeometry args={[10, 10, 0.5, 32]} />
          <meshStandardMaterial color="#1e40af" transparent opacity={0.6} />
        </mesh>
        <Html position={[0, 6, 0]} center>
          <div className="text-right pointer-events-none">
            <div className={`w-40 h-10 ${isKidMode ? 'bg-green-500/20 shadow-[0_0_20px_rgba(34,197,94,0.3)]' : 'bg-blue-500/10'} border-r-4 ${isKidMode ? 'border-green-500' : 'border-blue-500'} flex items-center justify-end pr-4 bg-[#12161f]/90 backdrop-blur-md`}>
              <span className={`font-bold font-mono tracking-[0.2em] uppercase text-right leading-tight ${isKidMode ? 'text-green-400 text-sm' : 'text-[10px] text-blue-400'}`}>
                {isKidMode ? "POINT B:\nTHE FARM" : "END_POINT\nNODE_3.5KM"}
              </span>
            </div>
            <p className={`mt-3 font-bold text-green-400 uppercase tracking-widest font-mono ${isKidMode ? 'text-lg' : 'text-[10px]'}`}>
               {isKidMode ? "Up 100 Meters!" : "Farmland (EL: +100m)"}
            </p>
          </div>
        </Html>
      </group>

      {/* Ground plane for background */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -1, 150]} receiveShadow>
        <planeGeometry args={[1000, 1000]} />
        <meshStandardMaterial color="#1a1a1a" />
      </mesh>
    </>
  );
};

export default Scene;
