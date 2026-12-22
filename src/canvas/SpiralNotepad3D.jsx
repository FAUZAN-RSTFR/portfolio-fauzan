import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function createNotepadPageTexture(role, location, indexText) {
  const canvas = document.createElement('canvas');
  canvas.width = 960;
  canvas.height = 460;
  const ctx = canvas.getContext('2d');

  // Warm paper background
  ctx.fillStyle = '#FCF9F5';
  ctx.fillRect(0, 0, 960, 460);

  // Subtle border
  ctx.strokeStyle = 'rgba(20, 20, 20, 0.12)';
  ctx.lineWidth = 4;
  ctx.strokeRect(2, 2, 956, 456);

  // Ruled horizontal lines
  ctx.strokeStyle = 'rgba(20, 20, 20, 0.06)';
  ctx.lineWidth = 2;
  for (let y = 140; y <= 360; y += 55) {
    ctx.beginPath();
    ctx.moveTo(54, y);
    ctx.lineTo(906, y);
    ctx.stroke();
  }

  // Top label
  ctx.fillStyle = '#B68938';
  ctx.font = '600 22px monospace';
  ctx.fillText('ROLE // CLICK TO FLIP', 56, 108);

  // Main Role Title
  ctx.fillStyle = '#141414';
  ctx.font = 'bold 54px Onest, ui-sans-serif, system-ui, sans-serif';
  ctx.fillText(role, 56, 224, 848);

  // Dashed divider
  ctx.setLineDash([8, 8]);
  ctx.strokeStyle = 'rgba(20, 20, 20, 0.18)';
  ctx.beginPath();
  ctx.moveTo(56, 330);
  ctx.lineTo(904, 330);
  ctx.stroke();
  ctx.setLineDash([]);

  // Footer: Location & 01 / 05
  ctx.fillStyle = '#6E6A66';
  ctx.font = '500 24px monospace';
  ctx.textAlign = 'left';
  ctx.fillText(location, 56, 396);

  ctx.fillStyle = '#141414';
  ctx.font = 'bold 26px monospace';
  ctx.textAlign = 'right';
  ctx.fillText(indexText, 904, 396);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function NotepadMesh({ role, location, indexText }) {
  const rootRef = useRef(null);
  const pagePivotRef = useRef(null);
  const flipProgress = useRef(1);
  const prevRole = useRef(role);
  const isHovered = useRef(false);

  const texture = useMemo(
    () => createNotepadPageTexture(role, location, indexText),
    [role, location, indexText]
  );

  useEffect(() => {
    return () => texture.dispose();
  }, [texture]);

  useEffect(() => {
    if (prevRole.current !== role) {
      prevRole.current = role;
      flipProgress.current = 0;
    }
  }, [role]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const { pointer } = state;

    if (flipProgress.current < 1) {
      flipProgress.current = Math.min(1, flipProgress.current + dt * 2.5);
    }

    if (pagePivotRef.current) {
      // Smooth 3D page flip from top spiral (-115 deg -> 0 deg)
      const ease = 1 - Math.pow(1 - flipProgress.current, 3);
      pagePivotRef.current.rotation.x = THREE.MathUtils.lerp(-Math.PI * 0.65, 0, ease);
    }

    if (rootRef.current) {
      const targetRotX = isHovered.current ? -pointer.y * 0.14 : 0.06;
      const targetRotY = isHovered.current ? pointer.x * 0.18 : -0.04;
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        dt * 6
      );
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        dt * 6
      );
    }
  });

  const ringPositions = [-1.85, -1.39, -0.93, -0.46, 0, 0.46, 0.93, 1.39, 1.85];

  return (
    <group
      ref={rootRef}
      onPointerOver={() => {
        isHovered.current = true;
      }}
      onPointerOut={() => {
        isHovered.current = false;
      }}
    >
      {/* Stacked Paper Base Layers */}
      <mesh position={[0, -0.06, -0.14]}>
        <boxGeometry args={[4.45, 2.15, 0.06]} />
        <meshStandardMaterial color="#DFD6CA" roughness={0.85} />
      </mesh>
      <mesh position={[0, -0.03, -0.07]}>
        <boxGeometry args={[4.48, 2.15, 0.06]} />
        <meshStandardMaterial color="#EDE6DC" roughness={0.8} />
      </mesh>
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[4.5, 2.15, 0.06]} />
        <meshStandardMaterial color="#F7F3ED" roughness={0.72} />
      </mesh>

      {/* Top Flipping Page Pivoting on the Spiral Spine */}
      <group ref={pagePivotRef} position={[0, 1.07, 0.04]}>
        <mesh position={[0, -1.07, 0]}>
          <planeGeometry args={[4.48, 2.13]} />
          <meshStandardMaterial map={texture} roughness={0.65} metalness={0.04} />
        </mesh>
      </group>

      {/* 3D Metallic Spiral Wire Rings */}
      {ringPositions.map((xPos, idx) => (
        <mesh key={idx} position={[xPos, 1.08, 0.03]} rotation={[0, Math.PI / 2, 0]}>
          <torusGeometry args={[0.13, 0.024, 12, 24]} />
          <meshStandardMaterial color="#B8B3AC" metalness={0.92} roughness={0.22} />
        </mesh>
      ))}
    </group>
  );
}

export default function SpiralNotepad3D({ role, location, indexText, onFlip }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      onClick={onFlip}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onFlip();
        }
      }}
      title="Klik untuk membalik halaman peran"
      className={`w-full max-w-[440px] h-[215px] sm:h-[235px] cursor-pointer transition-transform duration-300 ${
        hovered ? '-translate-y-1' : ''
      }`}
    >
      <Canvas
        camera={{ position: [0, 0.05, 4.15], fov: 36 }}
        gl={{ alpha: true, antialias: true }}
        dpr={[1, 2]}
      >
        <ambientLight intensity={0.85} />
        <directionalLight position={[4, 5, 6]} intensity={1.3} color="#FFFBF4" />
        <pointLight position={[-4, -2, 4]} intensity={0.5} color="#C8A45D" />
        <NotepadMesh role={role} location={location} indexText={indexText} />
      </Canvas>
    </div>
  );
}
