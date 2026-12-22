import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

const ROPE_SEGMENTS = 10;

function FlexibleHangingCord3D({ isDark, swayImpulseRef, pullTargetRef }) {
  const segmentRefs = useRef([]);
  const pendulumRef = useRef(null);

  // Chain of angles & velocities for flexible rope segments
  const chain = useRef(
    Array.from({ length: ROPE_SEGMENTS }, () => ({ angleZ: 0, velZ: 0, angleX: 0, velX: 0 }))
  );
  const pullState = useRef({ y: 0, vel: 0 });

  const segLength = 0.19;
  const ropeColor = isDark ? '#A3824C' : '#7D5E32';
  const pendulumColor = isDark ? '#D4AF37' : '#8D6239';

  const segGeom = useMemo(() => new THREE.CylinderGeometry(0.036, 0.038, segLength * 1.08, 12), []);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.04);
    const t = state.clock.getElapsedTime();

    // Apply cursor hover impulse mostly to lower/mid segments so the rope bends gracefully
    if (swayImpulseRef.current.active) {
      const impZ = swayImpulseRef.current.impulseZ;
      const impX = swayImpulseRef.current.impulseX;
      chain.current.forEach((node, i) => {
        const weight = (i + 1) / ROPE_SEGMENTS;
        node.velZ += impZ * weight * 1.35;
        node.velX += impX * weight * 1.1;
      });
      swayImpulseRef.current.active = false;
    }

    // Gentle ambient breeze
    const breeze = Math.sin(t * 1.5) * 0.015;

    // Coupled spring-chain physics for flexible, non-stiff rope motion
    let prevAngleZ = 0;
    let prevAngleX = 0;

    for (let i = 0; i < ROPE_SEGMENTS; i++) {
      const node = chain.current[i];
      const stiffness = 42 - i * 1.6;
      const damping = 2.6;
      const coupling = 22;

      const targetZ = prevAngleZ * 0.88 + breeze * ((i + 1) / ROPE_SEGMENTS);
      const targetX = prevAngleX * 0.88;

      const accZ =
        -stiffness * node.angleZ + coupling * (targetZ - node.angleZ) - damping * node.velZ;
      const accX =
        -stiffness * node.angleX + coupling * (targetX - node.angleX) - damping * node.velX;

      node.velZ += accZ * dt;
      node.velX += accX * dt;
      node.angleZ += node.velZ * dt;
      node.angleX += node.velX * dt;

      prevAngleZ = node.angleZ;
      prevAngleX = node.angleX;
    }

    // Vertical pull spring
    const pAcc = (pullTargetRef.current - pullState.current.y) * 130 - pullState.current.vel * 11;
    pullState.current.vel += pAcc * dt;
    pullState.current.y += pullState.current.vel * dt;

    // Position each segment sequentially from ceiling anchor
    let curX = 0;
    let curY = pullState.current.y * 0.35;
    let curZ = 0;

    for (let i = 0; i < ROPE_SEGMENTS; i++) {
      const mesh = segmentRefs.current[i];
      const node = chain.current[i];
      const segLen = segLength * (1 + Math.abs(pullState.current.y) * 0.25);

      const dx = Math.sin(node.angleZ) * segLen;
      const dy = -Math.cos(node.angleZ) * Math.cos(node.angleX) * segLen;
      const dz = Math.sin(node.angleX) * segLen;

      if (mesh) {
        mesh.position.set(curX + dx * 0.5, curY + dy * 0.5, curZ + dz * 0.5);
        mesh.rotation.set(node.angleX, 0, node.angleZ);
      }

      curX += dx;
      curY += dy;
      curZ += dz;
    }

    // Attach pendulum at the bottom end of the flexible chain
    if (pendulumRef.current) {
      const last = chain.current[ROPE_SEGMENTS - 1];
      pendulumRef.current.position.set(curX, curY, curZ);
      pendulumRef.current.rotation.set(last.angleX * 1.15, 0, last.angleZ * 1.15);
    }
  });

  return (
    <group position={[0, 1.55, 0]}>
      {/* Ceiling Brass Anchor */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[0.24, 0.28, 0.14, 24]} />
        <meshStandardMaterial color="#8C6D3F" metalness={0.88} roughness={0.25} />
      </mesh>

      {/* Flexible Rope Segments */}
      {Array.from({ length: ROPE_SEGMENTS }).map((_, idx) => (
        <mesh
          key={idx}
          ref={(el) => {
            segmentRefs.current[idx] = el;
          }}
          geometry={segGeom}
        >
          <meshStandardMaterial color={ropeColor} roughness={0.88} metalness={0.08} />
        </mesh>
      ))}

      {/* Turned Wood / Bronze Pendulum at End of Rope */}
      <group ref={pendulumRef}>
        <mesh position={[0, -0.06, 0]}>
          <cylinderGeometry args={[0.085, 0.115, 0.15, 20]} />
          <meshStandardMaterial color="#C8A45D" metalness={0.9} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.34, 0]}>
          <cylinderGeometry args={[0.14, 0.21, 0.45, 24]} />
          <meshStandardMaterial color={pendulumColor} metalness={0.75} roughness={0.25} />
        </mesh>
        <mesh position={[0, -0.57, 0]}>
          <sphereGeometry args={[0.2, 24, 16]} />
          <meshStandardMaterial color={pendulumColor} metalness={0.75} roughness={0.25} />
        </mesh>
        <mesh position={[0, -0.34, 0.19]}>
          <sphereGeometry args={[0.055, 16, 16]} />
          <meshStandardMaterial
            color={isDark ? '#F2EFE9' : '#F59E0B'}
            emissive={isDark ? '#F2EFE9' : '#F59E0B'}
            emissiveIntensity={isDark ? 1.4 : 0.6}
          />
        </mesh>
      </group>
    </group>
  );
}

export default function PullCordToggle({ isDark, onToggle }) {
  const swayImpulseRef = useRef({ active: false, impulseZ: 0, impulseX: 0 });
  const pullTargetRef = useRef(0);
  const lastX = useRef(null);

  const handlePointerEnter = (e) => {
    lastX.current = e.clientX;
    swayImpulseRef.current = {
      active: true,
      impulseZ: 1.05,
      impulseX: 0.3,
    };
  };

  const handlePointerMove = (e) => {
    if (lastX.current === null) {
      lastX.current = e.clientX;
      return;
    }
    const dx = e.clientX - lastX.current;
    lastX.current = e.clientX;
    if (Math.abs(dx) > 0.4) {
      swayImpulseRef.current = {
        active: true,
        impulseZ: THREE.MathUtils.clamp(dx * 0.1, -1.6, 1.6),
        impulseX: 0.15,
      };
    }
  };

  const handlePointerLeave = () => {
    lastX.current = null;
  };

  const handleClick = () => {
    pullTargetRef.current = -0.65;
    setTimeout(() => {
      pullTargetRef.current = 0;
    }, 160);
    swayImpulseRef.current = {
      active: true,
      impulseZ: 0.55,
      impulseX: 0.25,
    };
    onToggle();
  };

  return (
    <div className="fixed top-0 right-2 sm:right-6 z-50 flex flex-col items-center select-none">
      <button
        type="button"
        onClick={handleClick}
        onPointerEnter={handlePointerEnter}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        aria-label={isDark ? 'Aktifkan Light Mode' : 'Aktifkan Dark Mode'}
        title={isDark ? 'Klik untuk Light Mode' : 'Klik untuk Dark Mode'}
        className="w-24 h-40 sm:w-28 sm:h-44 cursor-pointer focus:outline-none"
      >
        <Canvas
          camera={{ position: [0, 0.1, 4.3], fov: 36 }}
          gl={{ alpha: true, antialias: true }}
          dpr={[1, 2]}
        >
          <ambientLight intensity={0.75} />
          <directionalLight position={[3, 4, 5]} intensity={1.8} color="#FFF6E5" />
          <pointLight position={[-3, -2, 3]} intensity={0.9} color="#D4AF37" />
          <FlexibleHangingCord3D
            isDark={isDark}
            swayImpulseRef={swayImpulseRef}
            pullTargetRef={pullTargetRef}
          />
        </Canvas>
      </button>

      <span className="-mt-3 font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--text-secondary)] pointer-events-none">
        {isDark ? 'Light' : 'Dark'}
      </span>
    </div>
  );
}
