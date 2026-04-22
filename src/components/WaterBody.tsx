import React from 'react';

const WaterBody: React.FC<{ position: [number, number, number]; size: [number, number, number] }> = ({ position, size }) => {
  return (
    <mesh position={position} receiveShadow>
      <boxGeometry args={size} />
      <meshStandardMaterial 
        color="#1e40af" 
        transparent 
        opacity={0.6} 
        roughness={0.1} 
        metalness={0.5} 
      />
    </mesh>
  );
};

export default WaterBody;
