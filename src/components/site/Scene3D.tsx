import { Suspense, useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Sparkles, Cylinder, Torus, Box, MeshDistortMaterial } from "@react-three/drei";
import * as THREE from "three";

function Piston() {
  const rod = useRef<THREE.Group>(null);
  const piston = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const t = state.clock.getElapsedTime() * 3;
    if (piston.current) piston.current.position.y = Math.sin(t) * 0.35;
    if (rod.current) rod.current.rotation.z = Math.cos(t) * 0.08;
  });
  return (
    <group>
      {/* cylinder housing */}
      <Cylinder args={[0.55, 0.55, 1.6, 32]} position={[0, 0, 0]}>
        <meshStandardMaterial color="#1a1a1a" metalness={0.9} roughness={0.25} />
      </Cylinder>
      {/* cooling fins */}
      {[...Array(6)].map((_, i) => (
        <Torus key={i} args={[0.6, 0.03, 12, 40]} position={[0, -0.65 + i * 0.15, 0]} rotation={[Math.PI / 2, 0, 0]}>
          <meshStandardMaterial color="#2a2a2a" metalness={1} roughness={0.35} />
        </Torus>
      ))}
      <group ref={rod}>
        <mesh ref={piston} position={[0, 0, 0]}>
          <cylinderGeometry args={[0.5, 0.5, 0.4, 32]} />
          <meshStandardMaterial color="#c4c4c8" metalness={1} roughness={0.15} />
        </mesh>
        <mesh position={[0, -0.6, 0]}>
          <boxGeometry args={[0.15, 0.9, 0.15]} />
          <meshStandardMaterial color="#8a8a90" metalness={1} roughness={0.2} />
        </mesh>
      </group>
    </group>
  );
}

function Gear({ position, radius = 0.7, teeth = 14, speed = 1, color = "#ff6a1a" }: {
  position: [number, number, number]; radius?: number; teeth?: number; speed?: number; color?: string;
}) {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.z += dt * speed; });
  const teethMeshes = useMemo(() => {
    return [...Array(teeth)].map((_, i) => {
      const a = (i / teeth) * Math.PI * 2;
      return { x: Math.cos(a) * radius, y: Math.sin(a) * radius, r: a };
    });
  }, [teeth, radius]);
  return (
    <group ref={ref} position={position}>
      <Cylinder args={[radius, radius, 0.18, 48]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#26262a" metalness={1} roughness={0.3} />
      </Cylinder>
      {teethMeshes.map((t, i) => (
        <mesh key={i} position={[t.x, t.y, 0]} rotation={[0, 0, t.r]}>
          <boxGeometry args={[0.14, 0.16, 0.2]} />
          <meshStandardMaterial color="#3a3a3e" metalness={1} roughness={0.35} />
        </mesh>
      ))}
      <Cylinder args={[0.15, 0.15, 0.24, 24]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.6} metalness={0.6} roughness={0.3} />
      </Cylinder>
    </group>
  );
}

function BrakeDisc() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.z += dt * 0.6; });
  return (
    <group ref={ref}>
      <Cylinder args={[1.1, 1.1, 0.06, 64]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#5a5a60" metalness={1} roughness={0.2} />
      </Cylinder>
      {[...Array(8)].map((_, i) => {
        const a = (i / 8) * Math.PI * 2;
        return (
          <mesh key={i} position={[Math.cos(a) * 0.75, Math.sin(a) * 0.75, 0]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.09, 0.09, 0.08, 24]} />
            <meshStandardMaterial color="#111" metalness={0.4} roughness={0.6} />
          </mesh>
        );
      })}
      <Cylinder args={[0.28, 0.28, 0.1, 32]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#c9c9cf" metalness={1} roughness={0.15} />
      </Cylinder>
    </group>
  );
}

function SparkPlug() {
  return (
    <Float speed={2} rotationIntensity={0.6} floatIntensity={0.8}>
      <group rotation={[0, 0, Math.PI / 6]}>
        <Cylinder args={[0.18, 0.18, 0.5, 24]} position={[0, 0.25, 0]}>
          <meshStandardMaterial color="#e0e0e5" metalness={1} roughness={0.15} />
        </Cylinder>
        <Cylinder args={[0.13, 0.13, 0.4, 24]} position={[0, -0.15, 0]}>
          <meshStandardMaterial color="#c48a3a" metalness={0.8} roughness={0.3} />
        </Cylinder>
        <Cylinder args={[0.06, 0.06, 0.14, 16]} position={[0, -0.45, 0]}>
          <meshStandardMaterial color="#888" metalness={1} roughness={0.2} />
        </Cylinder>
      </group>
    </Float>
  );
}

function Scene() {
  const group = useRef<THREE.Group>(null);
  useFrame((state) => {
    if (!group.current) return;
    const { x, y } = state.pointer;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, x * 0.4, 0.05);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, -y * 0.2, 0.05);
  });
  return (
    <group ref={group}>
      <group position={[-1.4, 0.3, 0]}>
        <Piston />
      </group>
      <group position={[1.6, -0.4, 0]}>
        <BrakeDisc />
      </group>
      <Gear position={[0.6, 1.1, -0.5]} radius={0.55} teeth={12} speed={0.8} />
      <Gear position={[-0.2, -1.2, 0.2]} radius={0.4} teeth={10} speed={-1.2} color="#ff3d1f" />
      <group position={[2.4, 1.2, 0.3]}><SparkPlug /></group>
      <group position={[-2.4, 1.1, 0.4]} scale={0.8}><SparkPlug /></group>

      <Sparkles count={60} scale={[8, 4, 4]} size={2.2} speed={0.4} color="#ff7a2a" />
    </group>
  );
}

export function HeroScene() {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0, 6], fov: 45 }}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <color attach="background" args={["#0a0a0c"]} />
        <fog attach="fog" args={["#0a0a0c", 6, 14]} />
        <ambientLight intensity={0.15} />
        <directionalLight position={[5, 5, 4]} intensity={1.4} color="#ff8a3a" />
        <directionalLight position={[-4, 2, 3]} intensity={0.6} color="#4a6a9a" />
        <pointLight position={[0, -2, 2]} intensity={2} color="#ff4a1a" distance={8} />
        <Scene />
        <Environment preset="warehouse" />
      </Suspense>
    </Canvas>
  );
}

/* --- Rotating wheel used as a decorative element --- */
function AlloyWheel() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, dt) => { if (ref.current) ref.current.rotation.z -= dt * 0.7; });
  return (
    <group ref={ref}>
      <Torus args={[1.4, 0.25, 24, 48]}>
        <meshStandardMaterial color="#111" metalness={0.9} roughness={0.4} />
      </Torus>
      <Cylinder args={[0.2, 0.2, 0.4, 24]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#c9c9cf" metalness={1} roughness={0.15} />
      </Cylinder>
      {[...Array(5)].map((_, i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <Box key={i} args={[0.14, 1.15, 0.1]} position={[Math.cos(a - Math.PI / 2) * 0.6, Math.sin(a - Math.PI / 2) * 0.6, 0]} rotation={[0, 0, a]}>
            <meshStandardMaterial color="#38383c" metalness={1} roughness={0.25} />
          </Box>
        );
      })}
    </group>
  );
}

export function WheelScene() {
  return (
    <Canvas dpr={[1, 1.6]} camera={{ position: [0, 0, 5], fov: 40 }} gl={{ alpha: true, antialias: true }}>
      <Suspense fallback={null}>
        <ambientLight intensity={0.3} />
        <directionalLight position={[3, 3, 4]} intensity={1.2} color="#ff8a3a" />
        <directionalLight position={[-3, -1, 2]} intensity={0.6} color="#6a8aff" />
        <AlloyWheel />
      </Suspense>
    </Canvas>
  );
}

/* --- Glowing orb used behind cards --- */
export function GlowOrb() {
  return (
    <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 3.4], fov: 45 }} gl={{ alpha: true }}>
      <ambientLight intensity={0.4} />
      <pointLight position={[2, 2, 2]} intensity={3} color="#ff6a1a" />
      <Float speed={1.2} rotationIntensity={1} floatIntensity={1}>
        <mesh>
          <icosahedronGeometry args={[1.1, 3]} />
          <MeshDistortMaterial color="#ff5a1a" emissive="#ff3010" emissiveIntensity={0.6} metalness={0.8} roughness={0.2} distort={0.35} speed={2} />
        </mesh>
      </Float>
    </Canvas>
  );
}
