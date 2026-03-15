import { useRef, useMemo } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float } from "@react-three/drei";
import * as THREE from "three";

function Particles({ count = 200 }) {
  const mesh = useRef<THREE.Points>(null);
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count * 3; i++) {
      pos[i] = (Math.random() - 0.5) * 20;
    }
    return pos;
  }, [count]);

  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.02;
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.01) * 0.1;
    }
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial size={0.03} color="#0ea5e9" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

function FloatingCube({ position, scale = 0.3 }: { position: [number, number, number]; scale?: number }) {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x = state.clock.elapsedTime * 0.3;
      mesh.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh ref={mesh} position={position} scale={scale}>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#7c3aed" transparent opacity={0.15} wireframe />
      </mesh>
    </Float>
  );
}

function CodeBracket({ position }: { position: [number, number, number] }) {
  const mesh = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });
  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.8}>
      <mesh ref={mesh} position={position}>
        <torusGeometry args={[0.15, 0.05, 8, 20]} />
        <meshStandardMaterial color="#0ea5e9" transparent opacity={0.3} emissive="#0ea5e9" emissiveIntensity={0.5} />
      </mesh>
    </Float>
  );
}

function Laptop() {
  const group = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3) * 0.1;
      group.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });

  return (
    <group ref={group} position={[0, -0.5, 0]}>
      {/* Base */}
      <mesh position={[0, 0, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <boxGeometry args={[2.4, 1.6, 0.08]} />
        <meshStandardMaterial color="#1a1f35" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Screen */}
      <group position={[0, 0.85, -0.75]} rotation={[0.3, 0, 0]}>
        <mesh>
          <boxGeometry args={[2.3, 1.5, 0.05]} />
          <meshStandardMaterial color="#1a1f35" metalness={0.8} roughness={0.2} />
        </mesh>
        {/* Screen face */}
        <mesh position={[0, 0, 0.03]}>
          <planeGeometry args={[2.1, 1.3]} />
          <meshStandardMaterial color="#0B0F19" emissive="#0ea5e9" emissiveIntensity={0.15} />
        </mesh>
        {/* Code lines on screen */}
        {Array.from({ length: 8 }).map((_, i) => (
          <mesh key={i} position={[-0.6 + Math.random() * 0.3, 0.45 - i * 0.13, 0.04]}>
            <planeGeometry args={[0.6 + Math.random() * 0.8, 0.04]} />
            <meshStandardMaterial
              color={i % 3 === 0 ? "#0ea5e9" : i % 3 === 1 ? "#7c3aed" : "#94a3b8"}
              emissive={i % 3 === 0 ? "#0ea5e9" : "#7c3aed"}
              emissiveIntensity={0.5}
              transparent
              opacity={0.7}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

function CameraRig() {
  const { camera } = useThree();
  
  useFrame((state) => {
    const t = state.clock.elapsedTime;
    camera.position.x = Math.sin(t * 0.1) * 0.3;
    camera.position.y = 1 + Math.sin(t * 0.15) * 0.1;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

const Scene3D = () => {
  return (
    <div className="absolute inset-0 z-0">
      <Canvas
        camera={{ position: [0, 1, 5], fov: 50 }}
        gl={{ antialias: true, alpha: true }}
        dpr={[1, 1.5]}
      >
        <fog attach="fog" args={["#0B0F19", 5, 20]} />
        <ambientLight intensity={0.15} />
        <pointLight position={[5, 5, 5]} intensity={0.8} color="#0ea5e9" />
        <pointLight position={[-5, 3, -5]} intensity={0.5} color="#7c3aed" />
        <spotLight position={[0, 8, 0]} intensity={0.4} angle={0.5} penumbra={1} color="#0ea5e9" />

        <CameraRig />
        <Laptop />
        <Particles />
        
        <FloatingCube position={[-3, 2, -2]} scale={0.25} />
        <FloatingCube position={[3.5, 1, -3]} scale={0.2} />
        <FloatingCube position={[-2, -1, -4]} scale={0.35} />
        <FloatingCube position={[2, 3, -5]} scale={0.15} />

        <CodeBracket position={[-2.5, 1.5, -1]} />
        <CodeBracket position={[3, 2, -2]} />
        <CodeBracket position={[1, -0.5, -3]} />

        {/* Grid floor */}
        <gridHelper args={[30, 30, "#0ea5e9", "#1e293b"]} position={[0, -2, 0]} />
      </Canvas>
    </div>
  );
};

export default Scene3D;
