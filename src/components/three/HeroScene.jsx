import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Float, Html, Sparkles } from "@react-three/drei";
import { Suspense, useMemo, useRef } from "react";
import * as THREE from "three";

function DevWorkspace({ scrollProgress = 0 }) {
  const group = useRef(null);
  const screenMat = useMemo(
    () =>
      new THREE.MeshStandardMaterial({
        color: new THREE.Color("#0b1220"),
        emissive: new THREE.Color("#0ea5e9"),
        emissiveIntensity: 0.35,
        metalness: 0.6,
        roughness: 0.25
      }),
    []
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    const mx = state.pointer.x;
    const my = state.pointer.y;

    // Mouse-driven parallax (camera-like feel without OrbitControls)
    if (group.current) {
      group.current.rotation.y = t * 0.35 + mx * 0.6 + scrollProgress * Math.PI;
      group.current.rotation.x = -0.12 + my * 0.25 + scrollProgress * 0.35;
      group.current.position.y = -0.15 + Math.sin(t * 0.8) * 0.08 + scrollProgress * 0.25;
    }
  });

  return (
    <group ref={group} position={[0.2, -0.15, 0]}>
      {/* Base */}
      <mesh castShadow receiveShadow position={[0, -0.2, 0]}>
        <boxGeometry args={[1.9, 0.12, 1.25]} />
        <meshStandardMaterial
          color="#0b1220"
          metalness={0.65}
          roughness={0.25}
          emissive="#0a1222"
          emissiveIntensity={0.15}
        />
      </mesh>

      {/* Screen */}
      <mesh castShadow position={[0, 0.55, -0.45]} rotation={[-0.25, 0, 0]}>
        <boxGeometry args={[1.7, 1.1, 0.08]} />
        <meshStandardMaterial
          color="#070b15"
          metalness={0.5}
          roughness={0.25}
        />
      </mesh>
      <mesh position={[0, 0.55, -0.409]} rotation={[-0.25, 0, 0]}>
        <planeGeometry args={[1.55, 0.92]} />
        <primitive object={screenMat} attach="material" />
      </mesh>

      {/* Neon “code” lines */}
      <mesh position={[0, 0.58, -0.405]} rotation={[-0.25, 0, 0]}>
        <planeGeometry args={[1.5, 0.86]} />
        <meshBasicMaterial
          transparent
          opacity={0.55}
          color="#22d3ee"
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

function FloatingBadges() {
  const items = [
    { label: "React", color: "#61dafb", pos: [-1.15, 0.55, 0.25] },
    { label: "JS", color: "#facc15", pos: [1.15, 0.15, 0.15] },
    { label: "GitHub", color: "#e2e8f0", pos: [0.9, 0.95, -0.45] }
  ];

  return (
    <group>
      {items.map((it) => (
        <Float
          key={it.label}
          speed={1.6}
          rotationIntensity={0.45}
          floatIntensity={0.65}
        >
          <mesh position={it.pos} castShadow>
            <sphereGeometry args={[0.09, 24, 24]} />
            <meshStandardMaterial
              color={it.color}
              emissive={it.color}
              emissiveIntensity={0.75}
              roughness={0.2}
              metalness={0.2}
            />
          </mesh>
          <Html position={[it.pos[0], it.pos[1] + 0.16, it.pos[2]]} center>
            <div className="select-none rounded-full border border-cyan-400/40 bg-slate-950/50 px-3 py-1 text-[10px] font-semibold tracking-wide text-cyan-200 shadow-[0_0_30px_rgba(34,211,238,0.25)] backdrop-blur-xl">
              {it.label}
            </div>
          </Html>
        </Float>
      ))}
    </group>
  );
}

function Scene({ scrollProgress }) {
  return (
    <>
      <color attach="background" args={["#050816"]} />

      <ambientLight intensity={0.5} />
      <directionalLight
        position={[3.5, 5, 2.5]}
        intensity={2.2}
        color="#c7d2fe"
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <pointLight position={[-3, 1, 2]} intensity={1.4} color="#22d3ee" />
      <pointLight position={[2.5, 1.2, -1]} intensity={1.2} color="#a855f7" />

      <DevWorkspace scrollProgress={scrollProgress} />
      <FloatingBadges />

      <Sparkles count={80} speed={0.5} size={2} color="#38bdf8" scale={[6, 3, 6]} />
      <Environment preset="city" />
    </>
  );
}

export function HeroScene({ scrollProgress = 0 }) {
  return (
    <div className="absolute inset-0 -z-0">
      <Canvas
        shadows
        dpr={[1, 2]}
        camera={{ position: [0, 0.7, 3.2], fov: 45, near: 0.1, far: 100 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <Scene scrollProgress={scrollProgress} />
        </Suspense>
      </Canvas>

      {/* subtle vignette / glow overlay */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.14),transparent_55%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/30 via-transparent to-slate-950/70" />
    </div>
  );
}

