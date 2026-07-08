import React, { Suspense, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, MeshDistortMaterial, Sparkles } from "@react-three/drei";

function TrophyModel({ type }) {
  const meshRef = useRef(null);

  // Animate rotation of the trophy
  useFrame((state) => {
    if (!meshRef.current) return;
    const time = state.clock.getElapsedTime();
    meshRef.current.rotation.y = time * 0.4;
    meshRef.current.rotation.x = Math.sin(time * 0.5) * 0.1;
  });

  if (type === "world-cup") {
    // World Cup style model constructed from geometry primitives
    return (
      <group ref={meshRef} scale={1.2}>
        {/* Base rings */}
        <mesh position={[0, -1.8, 0]}>
          <cylinderGeometry args={[0.7, 0.9, 0.3, 32]} />
          <meshStandardMaterial color="#0B3C1B" roughness={0.6} metalness={0.1} />
        </mesh>
        <mesh position={[0, -1.5, 0]}>
          <cylinderGeometry args={[0.6, 0.7, 0.3, 32]} />
          <meshStandardMaterial color="#D4AF37" roughness={0.1} metalness={0.9} />
        </mesh>
        {/* Stem */}
        <mesh position={[0, -0.6, 0]}>
          <cylinderGeometry args={[0.25, 0.45, 1.5, 32]} />
          <meshStandardMaterial color="#D4AF37" roughness={0.15} metalness={0.9} />
        </mesh>
        {/* Spirals / Distort mesh to represent the figures holding the globe */}
        <mesh position={[0, 0.3, 0]}>
          <torusGeometry args={[0.45, 0.15, 16, 32]} />
          <meshStandardMaterial color="#D4AF37" roughness={0.1} metalness={0.9} />
        </mesh>
        {/* Globe at the top */}
        <mesh position={[0, 0.8, 0]}>
          <sphereGeometry args={[0.65, 32, 32]} />
          <meshStandardMaterial color="#D4AF37" roughness={0.2} metalness={0.95} />
        </mesh>
      </group>
    );
  }

  if (type === "ballon-dor") {
    // Ballon d'Or style golden sphere
    return (
      <group ref={meshRef} scale={1.3}>
        {/* Dark pyrites rock base */}
        <mesh position={[0, -1.2, 0]}>
          <boxGeometry args={[1.2, 0.5, 1.2]} />
          <meshStandardMaterial color="#222222" roughness={0.8} />
        </mesh>
        {/* Globe (Football) */}
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.8, 32, 32]} />
          <meshStandardMaterial color="#D4AF37" roughness={0.1} metalness={0.95} />
        </mesh>
        {/* Intricate rings around football */}
        <mesh rotation={[0.5, 0.5, 0]}>
          <torusGeometry args={[0.82, 0.04, 8, 32]} />
          <meshStandardMaterial color="#B89020" roughness={0.1} metalness={0.95} />
        </mesh>
      </group>
    );
  }

  // Champions League - Silver cup with large handles
  return (
    <group ref={meshRef} scale={1.2}>
      {/* Base */}
      <mesh position={[0, -1.6, 0]}>
        <cylinderGeometry args={[0.5, 0.5, 0.2, 32]} />
        <meshStandardMaterial color="#DDDDDD" roughness={0.1} metalness={0.95} />
      </mesh>
      {/* Stem */}
      <mesh position={[0, -1.2, 0]}>
        <cylinderGeometry args={[0.2, 0.3, 0.6, 32]} />
        <meshStandardMaterial color="#DDDDDD" roughness={0.1} metalness={0.95} />
      </mesh>
      {/* Main Bowl */}
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.8, 0.35, 1.4, 32]} />
        <meshStandardMaterial color="#DDDDDD" roughness={0.08} metalness={0.95} />
      </mesh>
      {/* Handles */}
      <mesh position={[-0.95, 0.1, 0]} rotation={[0, 0, 0.4]}>
        <torusGeometry args={[0.4, 0.08, 16, 32, Math.PI * 1.5]} />
        <meshStandardMaterial color="#CCCCCC" roughness={0.1} metalness={0.95} />
      </mesh>
      <mesh position={[0.95, 0.1, 0]} rotation={[0, 0, -0.4]}>
        <torusGeometry args={[0.4, 0.08, 16, 32, Math.PI * 1.5]} />
        <meshStandardMaterial color="#CCCCCC" roughness={0.1} metalness={0.95} />
      </mesh>
    </group>
  );
}

export function MuseumViewer({ type }) {
  return (
    <div className="w-full h-80 relative flex justify-center items-center select-none cursor-grab active:cursor-grabbing">
      <Canvas camera={{ position: [0, 0, 4], fov: 60 }} gl={{ antialias: true }}>
        <ambientLight intensity={0.65} />
        {/* Golden spotlight beam simulation */}
        <spotLight 
          position={[5, 10, 5]} 
          angle={0.25} 
          penumbra={1} 
          intensity={2.5} 
          color={type === "ucl" ? "#97ccfe" : "#e9c349"} 
        />
        <directionalLight position={[-5, 5, -3]} intensity={0.5} />
        <pointLight position={[0, 2, 2]} intensity={0.8} />

        <Suspense fallback={null}>
          <TrophyModel type={type} />
          {/* Subtle 3D floating embers */}
          <Sparkles count={25} scale={35} size={1.8} speed={0.4} color={type === "ucl" ? "#97ccfe" : "#e9c349"} />
        </Suspense>

        <OrbitControls enableZoom={false} autoRotate={false} maxPolarAngle={Math.PI / 1.8} minPolarAngle={Math.PI / 2.5} />
      </Canvas>
    </div>
  );
}
