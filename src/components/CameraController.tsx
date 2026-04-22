import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

interface CameraControllerProps {
  mode: 'overview' | 'intake' | 'booster' | 'discharge';
  isAutoPlaying: boolean;
  progress: number;
}

const CameraController: React.FC<CameraControllerProps> = ({ mode, isAutoPlaying, progress }) => {
  const { camera } = useThree();
  const targetPos = useRef(new THREE.Vector3(50, 40, 50));
  const lookAtPos = useRef(new THREE.Vector3(0, 0, 175));

  useEffect(() => {
    if (isAutoPlaying) return;

    switch (mode) {
      case 'overview':
        targetPos.current.set(150, 150, 175);
        lookAtPos.current.set(0, 0, 175);
        break;
      case 'intake':
        targetPos.current.set(20, 15, -10);
        lookAtPos.current.set(0, 0, 10);
        break;
      case 'booster':
        targetPos.current.set(30, 25, 160);
        lookAtPos.current.set(0, 5, 180);
        break;
      case 'discharge':
        targetPos.current.set(30, 40, 330);
        lookAtPos.current.set(0, 10, 355);
        break;
    }
  }, [mode, isAutoPlaying]);

  useFrame((state, delta) => {
    if (isAutoPlaying) {
      // Follow the pipeline based on progress
      const zBase = (progress / 100) * 350;
      const yBase = (progress / 100) * 10;
      
      // Offset camera to the side to see the profile better
      targetPos.current.set(60, yBase + 15, zBase - 15);
      lookAtPos.current.set(0, yBase, zBase + 20);
    }

    // Smoothly interpolate camera position and target
    camera.position.lerp(targetPos.current, 0.05);
    state.camera.lookAt(lookAtPos.current);
  });

  return null;
};

export default CameraController;
