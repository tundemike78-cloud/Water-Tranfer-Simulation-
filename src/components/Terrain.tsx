import React, { useMemo } from 'react';
import * as THREE from 'three';

interface TerrainProps {
  length: number;
  width: number;
  heightGain: number;
}

const Terrain: React.FC<TerrainProps> = ({ length, width, heightGain }) => {
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(width, length, 10, 50);
    const pos = geo.attributes.position;
    
    // We want the elevation to gain over the length (Y in local plane, Z in scene)
    for (let i = 0; i < pos.count; i++) {
      const z = pos.getZ(i); // This is actually the local height of the plane if flat
      const y = pos.getY(i); // This is the distance along the length in plane geometry
      
      // Map local y [-length/2, length/2] to scene Z [0, length]
      // And calculate elevation
      const normalizedY = (y + length / 2) / length;
      const elevation = normalizedY * heightGain;
      
      pos.setZ(i, elevation);
    }
    
    geo.computeVertexNormals();
    return geo;
  }, [length, width, heightGain]);

  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, length / 2 - 25]} receiveShadow>
      <primitive object={geometry} />
      <meshStandardMaterial 
        color="#12161f" 
        wireframe={false} 
        flatShading={false}
        roughness={0.8}
      />
    </mesh>
  );
};

export default Terrain;
