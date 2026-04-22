import React, { Suspense, useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Sky, OrbitControls, Environment, PerspectiveCamera, Stars } from '@react-three/drei';
import { motion, AnimatePresence } from 'motion/react';
import { Settings, Play, Info, Map as MapIcon, RotateCcw, Droplets, Activity, Baby, Sparkles } from 'lucide-react';
import Scene from './components/Scene';
import CameraController from './components/CameraController';
import Narrative from './components/Narrative';

export default function App() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentView, setCurrentView] = useState<'overview' | 'intake' | 'booster' | 'discharge'>('overview');
  const [progress, setProgress] = useState(0);
  const [isKidMode, setIsKidMode] = useState(true);

  // Auto-playing sequence logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setProgress((p) => {
          const next = p + (isKidMode ? 0.3 : 0.1); // Faster/Slower based on context if needed
          if (next >= 100) {
            setIsPlaying(false);
            return 100;
          }
          return next;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [isPlaying, isKidMode]);

  return (
    <div className={`w-full h-screen font-sans overflow-hidden flex flex-col border border-slate-800 ${isKidMode ? 'bg-[#0a0c10]' : 'bg-[#0b0e14]'}`}>
      {/* TOP NAVIGATION / HEADER */}
      <header className="h-16 border-b border-slate-800 flex items-center justify-between px-4 sm:px-8 bg-[#12161f] z-20 shrink-0">
        <div className="flex items-center gap-4">
          <div className={`w-10 h-10 ${isKidMode ? 'bg-blue-400 rotate-12' : 'bg-blue-500'} rounded-sm flex items-center justify-center font-bold text-white shadow-lg transition-all`}>
            {isKidMode ? <Droplets /> : 'A'}
          </div>
          <div>
            <h1 className={`${isKidMode ? 'text-lg font-black tracking-normal' : 'text-sm font-bold tracking-[0.2em]'} text-white uppercase leading-none transition-all`}>
              {isKidMode ? "The Water's Long Trip!" : "HydroFlow Simulation"}
            </h1>
            <p className="text-[9px] text-slate-500 font-mono mt-1 tracking-wider uppercase">
              {isKidMode ? "Let's see how water travels 3.5 km and goes up high!" : "SYS_VER: 4.2.0-STABLE // PROJECT: AQUAFORCE_3.5KM"}
            </p>
          </div>
        </div>
        
        <div className="flex items-center gap-4 sm:gap-10">
          <button 
            onClick={() => setIsKidMode(!isKidMode)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-[10px] font-bold uppercase transition-all border ${
              isKidMode 
              ? 'bg-blue-500 text-white border-blue-400 shadow-lg shadow-blue-500/20' 
              : 'bg-slate-800 text-slate-400 border-slate-700 hover:text-white'
            }`}
          >
            {isKidMode ? <Sparkles size={12}/> : <Baby size={12}/>}
            {isKidMode ? "EASY MODE: ON" : "EASY MODE: OFF"}
          </button>

          <div className="hidden sm:flex gap-10 font-mono">
            <div className="text-right">
              <p className="text-[9px] text-slate-500 uppercase tracking-widest mb-0.5">Flow</p>
              <p className="text-blue-400 font-bold text-sm">1,854 <span className="text-[10px] opacity-60">GPM</span></p>
            </div>
            <div className="text-right">
              <p className="text-[9px] text-slate-500 uppercase tracking-widest mb-0.5">Height</p>
              <p className="text-amber-500 font-bold text-sm">+100.0 <span className="text-[10px] opacity-60">M</span></p>
            </div>
          </div>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 relative flex overflow-hidden">
        {/* Grid Background Overlay */}
        <div className="absolute inset-0 geometric-grid opacity-20 pointer-events-none z-0" />

        {/* Narrative Overlay (Center Top) */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 z-30 w-full flex justify-center pointer-events-none px-4">
           {isKidMode && isPlaying && <Narrative progress={progress} />}
           {isKidMode && !isPlaying && progress === 0 && (
             <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="bg-blue-600 p-8 rounded-3xl shadow-2xl pointer-events-auto border-4 border-blue-400 flex flex-col items-center gap-4"
             >
                <Droplets size={48} className="text-blue-100 animate-bounce" />
                <h2 className="text-2xl font-black text-white text-center">Ready to see where water goes?</h2>
                <p className="text-blue-100 text-sm text-center">We will move water from the lake to the farm!</p>
                <button 
                  onClick={() => setIsPlaying(true)}
                  className="mt-2 bg-yellow-400 text-blue-950 px-10 py-4 rounded-2xl font-black text-xl hover:bg-yellow-300 hover:scale-105 transition-all shadow-xl flex items-center gap-3"
                >
                  <Play fill="currentColor" size={24} /> START THE TRIP!
                </button>
             </motion.div>
           )}
        </div>

        {/* Control Panels */}
        {!isKidMode && (
          <>
            <div className="absolute top-6 left-6 z-10 w-64 pointer-events-none">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                className="geometric-card p-5 shadow-2xl pointer-events-auto"
              >
                <div className="flex items-center gap-2 mb-4">
                  <Activity size={14} className="text-blue-500" />
                  <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Sequence Engine</h3>
                </div>
                
                <button 
                  onClick={() => {
                    if(progress === 100) setProgress(0);
                    setIsPlaying(!isPlaying);
                  }}
                  className={`w-full py-2.5 rounded-sm font-bold text-xs flex items-center justify-center gap-3 transition-all ${
                    isPlaying 
                    ? 'bg-red-500/10 text-red-500 border border-red-500/30' 
                    : 'bg-blue-600 text-white hover:bg-blue-500 shadow-lg shadow-blue-600/10 border border-blue-500/50'
                  }`}
                >
                  {isPlaying ? <RotateCcw size={14}/> : <Play size={14}/>}
                  {isPlaying ? 'ABORT SEQUENCE' : 'INITIATE TRANSIT'}
                </button>

                <div className="mt-5">
                  <div className="flex justify-between text-[9px] text-slate-500 uppercase font-mono mb-2">
                    <span>Progress</span>
                    <span className="text-slate-300 font-bold">{Math.round(progress)}%</span>
                  </div>
                  <div className="w-full h-1 bg-slate-900 overflow-hidden">
                    <motion.div 
                      initial={false}
                      animate={{ width: `${progress}%` }}
                      className="h-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.5)]"
                    />
                  </div>
                </div>
              </motion.div>
            </div>

            <div className="absolute top-6 right-6 z-10 w-56 flex flex-col gap-4 pointer-events-none">
              <div className="geometric-card p-4 shadow-2xl pointer-events-auto backdrop-blur-sm bg-[#161b22]/90">
                  <h3 className="text-[9px] font-bold text-slate-500 uppercase tracking-[0.2em] mb-3 px-1 flex items-center gap-2">
                    <MapIcon size={12} /> Camera Context
                  </h3>
                  <div className="flex flex-col gap-1.5">
                    {['overview', 'intake', 'booster', 'discharge'].map((view) => (
                      <button
                        key={view}
                        onClick={() => {
                          setCurrentView(view as any);
                          setIsPlaying(false);
                        }}
                        className={`flex items-center gap-3 px-3 py-2 rounded-sm text-[10px] font-mono transition-all text-left uppercase border tracking-wider ${
                          currentView === view 
                          ? 'bg-slate-800 text-white border-blue-500/50 shadow-[inset_0_0_8px_rgba(59,130,246,0.1)]' 
                          : 'hover:bg-slate-800/50 text-slate-400 border-transparent'
                        }`}
                      >
                        <div className={`w-1.5 h-1.5 rounded-full ${currentView === view ? 'bg-blue-400 shadow-[0_0_4px_#60a5fa]' : 'bg-slate-700'}`} />
                        {view} View
                      </button>
                    ))}
                  </div>
              </div>
            </div>
          </>
        )}

        {/* 3D Canvas */}
        <Canvas shadows className="z-0">
          <PerspectiveCamera makeDefault position={[50, 40, 50]} fov={45} />
          <CameraController mode={currentView} isAutoPlaying={isPlaying} progress={progress} />
          
          <Suspense fallback={null}>
            <Sky distance={450000} sunPosition={[10, 20, 10]} inclination={0} azimuth={0.25} />
            <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
            <Environment preset="city" />
            
            <ambientLight intensity={isKidMode ? 0.4 : 0.2} />
            <directionalLight
              position={[100, 100, 50]}
              intensity={isKidMode ? 1.2 : 0.8}
              castShadow
              shadow-mapSize={[2048, 2048]}
            />
            
            <Scene isPlaying={isPlaying || progress > 0} isKidMode={isKidMode} />
          </Suspense>

          <OrbitControls 
            enableDamping 
            dampingFactor={0.05}
            maxPolarAngle={Math.PI / 2.1}
            minDistance={5}
            maxDistance={400}
            enabled={!isKidMode || !isPlaying}
          />
        </Canvas>

        {/* Bottom HUD - Hidden in Kid Mode or replaced */}
        <div className="absolute bottom-16 left-1/2 -translate-x-1/2 z-10 w-full max-w-5xl px-8 pointer-events-none">
          {/* Elevation Height HUD */}
          <div className="flex justify-center mb-6">
             <div className="bg-[#12161f]/90 backdrop-blur-xl border border-blue-500/30 px-6 py-2.5 rounded-sm flex items-center gap-6 shadow-2xl">
                <div className="flex flex-col">
                  <span className="text-[8px] font-bold text-slate-500 uppercase tracking-[0.2em] font-mono">Current Altitude</span>
                  <div className="flex items-baseline gap-1">
                    <span className="text-2xl font-black text-white font-mono">{progress.toFixed(1)}</span>
                    <span className="text-blue-500 font-mono text-[10px] font-bold uppercase">M</span>
                  </div>
                </div>
                <div className="w-32 h-1.5 bg-slate-900 rounded-sm overflow-hidden relative">
                  <div className="absolute inset-0 bg-blue-500/10" />
                  <motion.div 
                    animate={{ width: `${progress}%` }}
                    className="h-full bg-blue-500 shadow-[0_0_10px_#3b82f6]"
                  />
                </div>
             </div>
          </div>

          {isKidMode && isPlaying ? (
            <div className="flex flex-col items-center gap-2">
                 <div className="w-full max-w-2xl h-6 bg-slate-900 rounded-full border-4 border-slate-800 overflow-hidden relative shadow-2xl">
                    <div className="absolute inset-0 bg-blue-900/20" />
                    <motion.div 
                       animate={{ width: `${progress}%` }}
                       className="h-full bg-blue-500 shadow-[0_0_20px_#3b82f6]"
                    />
                    <div className="absolute top-1/2 left-0 w-full flex justify-between px-10 -translate-y-1/2 text-[10px] font-black text-white/50 uppercase tracking-widest italic">
                       <span>Point A (Lake)</span>
                       <span>The Hill</span>
                       <span>Point B (Farm)</span>
                    </div>
                 </div>
                 {progress === 100 && (
                   <button 
                     onClick={() => setProgress(0)}
                     className="mt-2 bg-yellow-400 text-blue-950 px-6 py-2 rounded-full font-black text-xs pointer-events-auto shadow-xl"
                   >
                     PLAY AGAIN!
                   </button>
                 )}
            </div>
          ) : !isKidMode && (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-[#161b22]/90 backdrop-blur-md p-4 rounded-sm border border-slate-800 border-l-4 border-l-blue-500 shadow-2xl">
                <p className="text-[9px] uppercase text-slate-500 font-bold tracking-widest mb-1 font-mono">System Pressure</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold text-white font-mono">142</span>
                  <span className="text-[9px] text-slate-400 font-mono tracking-tighter uppercase">AVG PSI</span>
                </div>
              </div>
              <div className="bg-[#161b22]/90 backdrop-blur-md p-4 rounded-sm border border-slate-800 border-l-4 border-l-amber-500 shadow-2xl">
                <p className="text-[9px] uppercase text-slate-500 font-bold tracking-widest mb-1 font-mono">Pump Efficiency</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold text-white font-mono">91.4</span>
                  <span className="text-[9px] text-slate-400 font-mono tracking-tighter uppercase">%</span>
                </div>
              </div>
              <div className="bg-[#161b22]/90 backdrop-blur-md p-4 rounded-sm border border-slate-800 border-l-4 border-l-green-500 shadow-2xl">
                <p className="text-[9px] uppercase text-slate-500 font-bold tracking-widest mb-1 font-mono">Flow Velocity</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold text-white font-mono">5.8</span>
                  <span className="text-[9px] text-slate-400 font-mono tracking-tighter uppercase">FT/S</span>
                </div>
              </div>
              <div className="bg-[#161b22]/90 backdrop-blur-md p-4 rounded-sm border border-slate-800 border-l-4 border-l-slate-500 shadow-2xl">
                <p className="text-[9px] uppercase text-slate-500 font-bold tracking-widest mb-1 font-mono">Fuel Status</p>
                <div className="flex items-baseline gap-2">
                  <span className="text-xl font-bold text-white font-mono">18.5</span>
                  <span className="text-[9px] text-slate-400 font-mono tracking-tighter uppercase">HRS REMAIN</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* FOOTER STATUS BAR */}
      <footer className="h-10 bg-[#0f1218] border-t border-slate-800 px-8 flex items-center justify-between text-[9px] font-mono text-slate-500 z-20 shrink-0">
        <div className="flex gap-8">
          <span className="flex items-center gap-2">
            <div className={`w-1.5 h-1.5 rounded-full ${isPlaying ? 'bg-green-500 animate-pulse' : 'bg-green-800'}`}></div> 
            {!isKidMode ? 'LIVE TELEMETRY ACTIVE' : 'WATER TRACKER ACTIVE'}
          </span>
          <span className="hidden md:block">LAT: 42.3601 N // LONG: 71.0589 W</span>
        </div>
        <div className="flex gap-6">
          <span className={`${isKidMode ? 'text-blue-400' : 'text-slate-400'} uppercase hidden sm:block font-bold`}>
            {isKidMode ? "Let's Go!" : "Protocol: AUTO-ENGAGED"}
          </span>
          <span className="text-slate-400 uppercase">Emergency Stop: <span className="text-red-500/80">READY</span></span>
        </div>
      </footer>
    </div>
  );
}
