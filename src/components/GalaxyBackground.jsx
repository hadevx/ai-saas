import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const COUNT   = 10000;
const RADIUS  = 7;
const BRANCHES = 3;
const SPIN    = 1.4;
const SPREAD  = 0.28;
const POWER   = 3.5;

function Galaxy() {
  const ref = useRef();

  const [positions, colors] = useMemo(() => {
    const pos      = new Float32Array(COUNT * 3);
    const col      = new Float32Array(COUNT * 3);
    const cInner   = new THREE.Color('#FF8C00');
    const cOuter   = new THREE.Color('#FF2200');

    for (let i = 0; i < COUNT; i++) {
      const i3     = i * 3;
      const r      = Math.random() * RADIUS;
      const branch = ((i % BRANCHES) / BRANCHES) * Math.PI * 2;
      const spin   = r * SPIN;

      const rand = () =>
        Math.pow(Math.random(), POWER) * (Math.random() < 0.5 ? 1 : -1);

      pos[i3    ] = Math.cos(branch + spin) * r + rand() * SPREAD * r;
      pos[i3 + 1] = rand() * 0.45;
      pos[i3 + 2] = Math.sin(branch + spin) * r + rand() * SPREAD * r;

      const c = cInner.clone().lerp(cOuter, r / RADIUS);
      col[i3    ] = c.r;
      col[i3 + 1] = c.g;
      col[i3 + 2] = c.b;
    }

    return [pos, col];
  }, []);

  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.04;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={COUNT}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={COUNT}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={0.022}
        sizeAttenuation
        vertexColors
        transparent
        opacity={0.82}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

export default function GalaxyBackground() {
  return (
    <Canvas
      camera={{ position: [0, 2.8, 7], fov: 62 }}
      style={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
      gl={{ antialias: false, alpha: true }}
      dpr={[1, 1.5]}
    >
      <Galaxy />
    </Canvas>
  );
}
