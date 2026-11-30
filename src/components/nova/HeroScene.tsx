import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Float, Sparkles } from "@react-three/drei";
import type { Group, Mesh } from "three";

function Objects() {
  const group = useRef<Group>(null);
  const sphere = useRef<Mesh>(null);
  const torus = useRef<Mesh>(null);
  useFrame((state, d) => {
    const dt = Math.min(d, 0.05);
    const t = state.clock.elapsedTime;
    const scroll = Math.min(window.scrollY / window.innerHeight, 1.5);
    const g = group.current;
    if (g) {
      const k = 1 - Math.exp(-3 * dt);
      g.rotation.y += (state.pointer.x * 0.4 - g.rotation.y) * k;
      g.rotation.x += (-state.pointer.y * 0.25 - g.rotation.x) * k;
      g.position.y += (scroll * 2.5 - g.position.y) * k;
      g.position.z += (-scroll * 3 - g.position.z) * k;
    }
    if (sphere.current) sphere.current.rotation.y = t * 0.15;
    if (torus.current) { torus.current.rotation.x = t * 0.25; torus.current.rotation.y = t * 0.18; }
  });
  return (
    <group ref={group}>
      <Float speed={1.2} floatIntensity={0.8} rotationIntensity={0.3}>
        <mesh ref={sphere} position={[2.2, 0.2, -1]}>
          <sphereGeometry args={[1.6, 96, 96]} />
          <meshStandardMaterial color="#c9c9d6" metalness={1} roughness={0.12} />
        </mesh>
      </Float>
      <mesh ref={torus} position={[2.2, 0.2, -1]}>
        <torusGeometry args={[2.6, 0.08, 32, 200]} />
        <meshStandardMaterial color="#9d6bff" metalness={1} roughness={0.2} emissive="#5b21b6" emissiveIntensity={0.6} />
      </mesh>
      <Float speed={2} floatIntensity={1.5}>
        <mesh position={[-3.6, 1.6, -2.5]} rotation={[0.5, 0.3, 0]}>
          <torusKnotGeometry args={[0.45, 0.15, 128, 16]} />
          <meshStandardMaterial color="#7dd3fc" metalness={1} roughness={0.15} />
        </mesh>
      </Float>
      <Float speed={1.6} floatIntensity={1.2}>
        <mesh position={[-2.8, -1.8, -1.5]}>
          <icosahedronGeometry args={[0.5, 0]} />
          <meshStandardMaterial color="#d8b4fe" metalness={1} roughness={0.25} flatShading />
        </mesh>
      </Float>
      <Sparkles count={140} scale={[14, 8, 6]} size={2.5} speed={0.3} color="#a78bfa" />
      <Sparkles count={60} scale={[14, 8, 6]} size={3} speed={0.2} color="#7dd3fc" />
    </group>
  );
}

function MovingLights() {
  const a = useRef<Group>(null);
  useFrame((s) => { if (a.current) a.current.rotation.y = s.clock.elapsedTime * 0.4; });
  return (
    <group ref={a}>
      <pointLight position={[5, 2, 2]} intensity={60} color="#a855f7" />
      <pointLight position={[-5, -1, 3]} intensity={50} color="#38bdf8" />
    </group>
  );
}

export default function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 0, 7], fov: 45 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }}
      onCreated={({ gl }) => gl.domElement.parentElement?.parentElement?.setAttribute("data-scene-ready", "true")}>
      <ambientLight intensity={0.2} />
      <MovingLights />
      <Environment resolution={256}>
        <Lightformer intensity={3} color="#a855f7" position={[4, 3, 2]} scale={[6, 2, 1]} />
        <Lightformer intensity={3} color="#38bdf8" position={[-5, 0, 1]} rotation-y={Math.PI / 2} scale={[10, 2, 1]} />
        <Lightformer intensity={1.5} color="#ffffff" position={[0, 5, -2]} scale={[8, 1, 1]} />
      </Environment>
      <Objects />
    </Canvas>
  );
}
