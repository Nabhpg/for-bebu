
import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial, Stars, Float, PerspectiveCamera } from '@react-three/drei';
import * as THREE from 'three';
import { AppState } from '../types';
import { COLORS } from '../constants';

const HeartParticles = ({ isTransitioning }: { isTransitioning: boolean }) => {
  const pointsRef = useRef<THREE.Points>(null!);
  
  const count = 1500;
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 50;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 100;
    }
    return pos;
  }, []);

  useFrame((state, delta) => {
    if (pointsRef.current) {
      pointsRef.current.rotation.z += delta * 0.05;
      pointsRef.current.position.z += isTransitioning ? delta * 80 : delta * 0.5;
      
      // Reset position when they go too far
      if (pointsRef.current.position.z > 50) {
        pointsRef.current.position.z = -50;
      }
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color={COLORS.softPink}
        size={0.15}
        sizeAttenuation={true}
        depthWrite={false}
        opacity={0.6}
      />
    </Points>
  );
};

const Petals = ({ isTransitioning }: { isTransitioning: boolean }) => {
  const petalsRef = useRef<THREE.Group>(null!);
  const count = 40;
  
  const petalData = useMemo(() => {
    return Array.from({ length: count }).map(() => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 20,
        (Math.random() - 0.5) * 40
      ),
      rotation: new THREE.Euler(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI),
      speed: Math.random() * 0.02 + 0.01
    }));
  }, []);

  useFrame((state, delta) => {
    if (petalsRef.current) {
      petalsRef.current.children.forEach((child, i) => {
        child.rotation.x += delta * petalData[i].speed * 2;
        child.rotation.y += delta * petalData[i].speed;
        child.position.y -= delta * petalData[i].speed * 5;
        child.position.z += isTransitioning ? delta * 50 : delta * 0.1;
        
        if (child.position.y < -15) child.position.y = 15;
        if (child.position.z > 20) child.position.z = -20;
      });
    }
  });

  return (
    <group ref={petalsRef}>
      {petalData.map((data, i) => (
        <mesh key={i} position={data.position} rotation={data.rotation}>
          <planeGeometry args={[0.2, 0.2]} />
          <meshBasicMaterial color={COLORS.cherryBlossom} side={THREE.DoubleSide} transparent opacity={0.7} />
        </mesh>
      ))}
    </group>
  );
};

const Background3D: React.FC<{ appState: AppState }> = ({ appState }) => {
  const isTransitioning = appState === AppState.TRANSITION;
  const isMain = appState === AppState.MAIN;

  return (
    <div className="fixed inset-0 z-0">
      <Canvas>
        <color attach="background" args={[isMain ? COLORS.deepGloom : COLORS.duskyPlum]} />
        <fogExp2 attach="fog" args={[COLORS.deepGloom, 0.04]} />
        
        <PerspectiveCamera makeDefault position={[0, 0, isTransitioning ? 5 : 10]} />
        
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} color={COLORS.softPink} />
        
        <HeartParticles isTransitioning={isTransitioning} />
        <Petals isTransitioning={isTransitioning} />
        
        <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
        
        {isMain && (
          <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
            <mesh position={[0, 0, -5]}>
              <sphereGeometry args={[10, 32, 32]} />
              <meshBasicMaterial color={COLORS.duskyRose} wireframe transparent opacity={0.05} />
            </mesh>
          </Float>
        )}
      </Canvas>
    </div>
  );
};

export default Background3D;
