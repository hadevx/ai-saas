import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';

function Rings() {
  const outer = useRef();
  const inner = useRef();

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime;
    outer.current.rotation.x = 1.0 + Math.sin(t * 0.38) * 0.28;
    outer.current.rotation.y += delta * 0.46;
    inner.current.rotation.x = 0.4 + Math.cos(t * 0.32 + 1.2) * 0.35;
    inner.current.rotation.z += delta * 0.58;
  });

  return (
    <>
      <mesh ref={outer}>
        <torusGeometry args={[1.05, 0.26, 128, 256]} />
        <meshPhysicalMaterial
          color="#BF5200"
          metalness={1}
          roughness={0.06}
          clearcoat={1}
          clearcoatRoughness={0.04}
          envMapIntensity={3}
        />
      </mesh>

      <mesh ref={inner} scale={0.68}>
        <torusGeometry args={[1.05, 0.21, 64, 128]} />
        <meshPhysicalMaterial
          color="#FF7800"
          metalness={0.96}
          roughness={0.14}
          clearcoat={0.7}
          clearcoatRoughness={0.1}
          envMapIntensity={2.5}
        />
      </mesh>
    </>
  );
}

export default function MetallicRing() {
  return (
    <Canvas
      camera={{ position: [0, 0, 3.8], fov: 42 }}
      style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
    >
      <ambientLight intensity={0.06} />
      <pointLight position={[ 4,  4,  3]} color="#FF8C00" intensity={14} decay={2} />
      <pointLight position={[-3, -4,  1]} color="#FF3300" intensity={9}  decay={2} />
      <pointLight position={[ 0,  0,  4]} color="#FFB060" intensity={6}  decay={2} />
      <pointLight position={[ 0,  2, -3]} color="#FF5500" intensity={4}  decay={2} />
      <Suspense fallback={null}>
        <Environment preset="city" />
      </Suspense>
      <Rings />
    </Canvas>
  );
}
