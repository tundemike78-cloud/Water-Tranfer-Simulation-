import React, { useMemo } from 'react';
import * as THREE from 'three';

interface TerrainProps {
  length: number;
  width: number;
  heightGain: number;
}

const Terrain: React.FC<TerrainProps> = ({ length, width, heightGain }) => {
  const geometry = useMemo(() => {
    const geo = new THREE.PlaneGeometry(width, length, 10, 80);
    const pos = geo.attributes.position;
    
    for (let i = 0; i < pos.count; i++) {
      const y = pos.getY(i);
      const normalizedY = (y + length / 2) / length;
      const elevation = normalizedY * heightGain;
      pos.setZ(i, elevation);
    }
    
    geo.computeVertexNormals();
    return geo;
  }, [length, width, heightGain]);

  // Create "Side Walls" to visualize the slope profile
  const wallGeometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(0, 0);
    shape.lineTo(length, 0);
    shape.lineTo(length, heightGain);
    shape.lineTo(0, 0);
    shape.closePath();
    return new THREE.ShapeGeometry(shape);
  }, [length, heightGain]);

  return (
    <group>
      {/* Main Surface */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, length / 2 - 25]} receiveShadow>
        <primitive object={geometry} />
        <meshStandardMaterial 
          color="#12161f" 
          roughness={0.8}
        />
      </mesh>

      {/* Profile Walls (Left & Right) */}
      <mesh position={[width / 2, 0, -25]} rotation={[0, -Math.PI / 2, 0]}>
        <primitive object={wallGeometry} />
        <meshStandardMaterial color="#1e293b" side={THREE.DoubleSide} />
      </mesh>
      <mesh position={[-width / 2, 0, -25]} rotation={[0, -Math.PI / 2, 0]}>
        <primitive object={wallGeometry} />
        <meshStandardMaterial color="#1e293b" side={THREE.DoubleSide} />
      </mesh>

      {/* Grid on the walls for scale */}
      <mesh position={[width / 2 + 0.1, 0, -25]} rotation={[0, -Math.PI / 2, 0]}>
        <primitive object={wallGeometry} />
        <meshStandardMaterial color="#3b82f6" wireframe transparent opacity={0.2} />
      </mesh>
    </group>
  );
};

export default Terrain;
