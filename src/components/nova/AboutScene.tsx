import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Float } from "@react-three/drei";
import type { Group } from "three";

function Cluster() {
  const g = useRef<Group>(null);
  useFrame((s, d) => {
    const dt = Math.min(d, 0.05);
    if (!g.current) return;
    g.current.rotation.y += dt * 0.2;
    const k = 1 - Math.exp(-3 * dt);
    g.current.rotation.x += (-s.pointer.y * 0.3 - g.current.rotation.x) * k;
  });
  return (
    <group ref={g}>
      <Float speed={1.4} floatIntensity={0.6}>
        <mesh>
          <icosahedronGeometry args={[1.3, 0]} />
          <meshPhysicalMaterial color="#c4b5fd" metalness={0.6} roughness={0.08} clearcoat={1} iridescence={1} iridescenceIOR={1.6} transparent opacity={0.85} flatShading />
        </mesh>
      </Float>
      <Float speed={2} floatIntensity={1.2}>
        <mesh position={[1.9, 1.1, -0.5]}><sphereGeometry args={[0.45, 48, 48]} /><meshStandardMaterial color="#d4d4dc" metalness={1} roughness={0.1} /></mesh>
      </Float>
      <Float speed={1.7} floatIntensity={1.4}>
        <mesh position={[-1.8, -1.2, 0.3]} rotation={[0.6, 0.4, 0]}><torusGeometry args={[0.5, 0.17, 32, 96]} /><meshStandardMaterial color="#7dd3fc" metalness={1} roughness={0.15} /></mesh>
      </Float>
      <Float speed={2.4} floatIntensity={1}>
        <mesh position={[1.4, -1.5, 0.6]} rotation={[0.3, 0.8, 0.2]}><octahedronGeometry args={[0.35]} /><meshStandardMaterial color="#a855f7" metalness={0.9} roughness={0.2} emissive="#6d28d9" emissiveIntensity={0.4} /></mesh>
      </Float>
      <mesh rotation={[Math.PI / 2.3, 0, 0]}><torusGeometry args={[2.4, 0.015, 16, 200]} /><meshBasicMaterial color="#38bdf8" /></mesh>
    </group>
  );
}

export default function AboutScene() {
  return (
    <Canvas camera={{ position: [0, 0, 7.5], fov: 45 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
      <pointLight position={[4, 3, 3]} intensity={40} color="#a855f7" />
      <pointLight position={[-4, -2, 3]} intensity={40} color="#38bdf8" />
      <Environment resolution={128}>
        <Lightformer intensity={3} color="#a855f7" position={[3, 3, 2]} scale={[5, 2, 1]} />
        <Lightformer intensity={3} color="#38bdf8" position={[-4, 0, 1]} rotation-y={Math.PI / 2} scale={[8, 2, 1]} />
        <Lightformer intensity={1.5} position={[0, 4, -2]} scale={[6, 1, 1]} />
      </Environment>
      <Cluster />
    </Canvas>
  );
}
