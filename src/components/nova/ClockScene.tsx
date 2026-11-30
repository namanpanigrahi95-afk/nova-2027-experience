import { useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, Float } from "@react-three/drei";
import type { Group } from "three";

function Clock() {
  const root = useRef<Group>(null), h = useRef<Group>(null), m = useRef<Group>(null), s = useRef<Group>(null);
  useFrame((st, d) => {
    const dt = Math.min(d, 0.05), k = 1 - Math.exp(-3 * dt);
    if (root.current) {
      root.current.rotation.y += (st.pointer.x * 0.5 - 0.35 - root.current.rotation.y) * k;
      root.current.rotation.x += (-st.pointer.y * 0.3 - root.current.rotation.x) * k;
    }
    const now = new Date(), sec = now.getSeconds() + now.getMilliseconds() / 1000, min = now.getMinutes() + sec / 60, hr = (now.getHours() % 12) + min / 60;
    if (s.current) s.current.rotation.z = -(sec / 60) * Math.PI * 2;
    if (m.current) m.current.rotation.z = -(min / 60) * Math.PI * 2;
    if (h.current) h.current.rotation.z = -(hr / 12) * Math.PI * 2;
  });
  const hand = (len: number, w: number, color: string, glow = 0) => (
    <mesh position={[0, len / 2, 0]}><boxGeometry args={[w, len, 0.05]} /><meshStandardMaterial color={color} metalness={0.8} roughness={0.2} emissive={color} emissiveIntensity={glow} /></mesh>
  );
  return (
    <Float speed={1.5} floatIntensity={0.8} rotationIntensity={0.2}>
      <group ref={root}>
        <mesh rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[1.6, 1.6, 0.25, 96]} /><meshPhysicalMaterial color="#1a1030" metalness={0.5} roughness={0.15} clearcoat={1} /></mesh>
        <mesh><torusGeometry args={[1.65, 0.12, 32, 128]} /><meshStandardMaterial color="#d4d4dc" metalness={1} roughness={0.1} /></mesh>
        <mesh position={[0, 0, 0.05]}><torusGeometry args={[1.45, 0.02, 16, 128]} /><meshBasicMaterial color="#a855f7" /></mesh>
        {Array.from({ length: 12 }, (_, i) => {
          const a = (i / 12) * Math.PI * 2;
          return <mesh key={i} position={[Math.sin(a) * 1.3, Math.cos(a) * 1.3, 0.15]}><sphereGeometry args={[i % 3 === 0 ? 0.07 : 0.04, 16, 16]} /><meshBasicMaterial color={i % 3 === 0 ? "#38bdf8" : "#c4b5fd"} /></mesh>;
        })}
        <group position={[0, 0, 0.18]}>
          <group ref={h}>{hand(0.75, 0.09, "#e5e5ee")}</group>
          <group ref={m} position={[0, 0, 0.04]}>{hand(1.1, 0.06, "#e5e5ee")}</group>
          <group ref={s} position={[0, 0, 0.08]}>{hand(1.2, 0.02, "#38bdf8", 1.5)}</group>
          <mesh position={[0, 0, 0.12]}><sphereGeometry args={[0.08, 24, 24]} /><meshStandardMaterial color="#a855f7" metalness={1} roughness={0.1} /></mesh>
        </group>
      </group>
    </Float>
  );
}

export default function ClockScene() {
  return (
    <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }} dpr={[1, 1.5]} gl={{ alpha: true }}>
      <pointLight position={[3, 3, 3]} intensity={30} color="#a855f7" />
      <pointLight position={[-3, -2, 3]} intensity={30} color="#38bdf8" />
      <Environment resolution={128}>
        <Lightformer intensity={3} color="#a855f7" position={[3, 2, 2]} scale={[4, 2, 1]} />
        <Lightformer intensity={3} color="#38bdf8" position={[-3, 0, 2]} scale={[4, 2, 1]} />
        <Lightformer intensity={1.5} position={[0, 4, 1]} scale={[5, 1, 1]} />
      </Environment>
      <Clock />
    </Canvas>
  );
}
