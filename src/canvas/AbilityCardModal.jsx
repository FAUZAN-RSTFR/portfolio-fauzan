import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, Lightformer, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import { X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

function createCardFaceTexture(isBack, portraitImg) {
  const canvas = document.createElement('canvas');
  canvas.width = 720;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  const { personalInfo, abilityStats } = portfolioData;

  // Background gradient
  const grad = ctx.createLinearGradient(0, 0, 720, 1024);
  grad.addColorStop(0, '#1B1815');
  grad.addColorStop(0.5, '#12100E');
  grad.addColorStop(1, '#1E1A15');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 720, 1024);

  // Classic double gold ornamental border
  ctx.strokeStyle = '#C8A45D';
  ctx.lineWidth = 6;
  ctx.strokeRect(24, 24, 672, 976);

  ctx.strokeStyle = 'rgba(200, 164, 93, 0.45)';
  ctx.lineWidth = 2;
  ctx.strokeRect(38, 38, 644, 948);

  // Corner ornaments
  const corners = [
    [46, 46],
    [674, 46],
    [46, 978],
    [674, 978],
  ];
  ctx.fillStyle = '#D4AF37';
  corners.forEach(([cx, cy]) => {
    ctx.beginPath();
    ctx.arc(cx, cy, 6, 0, Math.PI * 2);
    ctx.fill();
  });

  if (!isBack) {
    // FRONT FACE
    ctx.fillStyle = '#C8A45D';
    ctx.font = '600 18px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('COLLECTIBLE EDITION // 2026', 360, 86);

    ctx.fillStyle = '#F4EFEA';
    ctx.font = 'bold 42px Georgia, serif';
    ctx.fillText(personalInfo.name.toUpperCase(), 360, 138);

    // Portrait frame
    ctx.save();
    ctx.beginPath();
    ctx.roundRect(180, 168, 360, 320, 24);
    ctx.fillStyle = '#0E0D0C';
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#C8A45D';
    ctx.stroke();
    ctx.clip();

    if (portraitImg) {
      ctx.drawImage(portraitImg, 200, 174, 320, 330);
    }
    ctx.restore();

    // Skill Stats Header
    ctx.fillStyle = '#A8A29E';
    ctx.font = '600 16px monospace';
    ctx.textAlign = 'left';
    ctx.fillText('CORE ATTRIBUTES', 76, 540);

    ctx.strokeStyle = 'rgba(200,164,93,0.3)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(76, 554);
    ctx.lineTo(644, 554);
    ctx.stroke();

    // Skill Dotted Bars + Scores
    abilityStats.slice(0, 5).forEach((skill, idx) => {
      const y = 602 + idx * 62;
      ctx.fillStyle = '#F4EFEA';
      ctx.font = '600 22px sans-serif';
      ctx.textAlign = 'left';
      ctx.fillText(skill.name, 76, y);

      ctx.fillStyle = '#D4AF37';
      ctx.font = 'bold 22px monospace';
      ctx.textAlign = 'right';
      ctx.fillText(String(skill.score), 644, y);

      // Dotted bar (15 dots)
      const totalDots = 15;
      const filledDots = Math.round((skill.score / 100) * totalDots);
      for (let d = 0; d < totalDots; d++) {
        ctx.beginPath();
        ctx.arc(82 + d * 36, y + 18, 4.5, 0, Math.PI * 2);
        ctx.fillStyle = d < filledDots ? '#C8A45D' : 'rgba(244,239,234,0.16)';
        ctx.fill();
      }
    });

    // Bottom Location & Status Badge
    ctx.fillStyle = 'rgba(200, 164, 93, 0.14)';
    ctx.beginPath();
    ctx.roundRect(76, 902, 568, 54, 27);
    ctx.fill();
    ctx.strokeStyle = 'rgba(200, 164, 93, 0.5)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = '#F4EFEA';
    ctx.font = '600 17px monospace';
    ctx.textAlign = 'center';
    ctx.fillText(`${personalInfo.location.toUpperCase()}  •  AVAILABLE`, 360, 935);
  } else {
    // BACK FACE (Bio Summary)
    ctx.fillStyle = '#C8A45D';
    ctx.font = '600 18px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('PROFILE DOSSIER // BACK', 360, 108);

    // Monogram emblem
    ctx.beginPath();
    ctx.arc(360, 230, 68, 0, Math.PI * 2);
    ctx.strokeStyle = '#C8A45D';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = '#F4EFEA';
    ctx.font = 'bold 48px Georgia, serif';
    ctx.fillText(personalInfo.initials, 360, 246);

    ctx.fillStyle = '#D4AF37';
    ctx.font = 'bold 30px Georgia, serif';
    ctx.fillText(personalInfo.name, 360, 355);

    ctx.fillStyle = '#A8A29E';
    ctx.font = '500 17px monospace';
    ctx.fillText(personalInfo.statusLabel.toUpperCase(), 360, 392);

    // Wrap Bio text
    ctx.fillStyle = '#E7E2DA';
    ctx.font = '24px sans-serif';
    ctx.textAlign = 'center';
    const words = personalInfo.bio.split(' ');
    const lines = [];
    let currentLine = '';
    words.forEach((word) => {
      const testLine = currentLine ? `${currentLine} ${word}` : word;
      if (ctx.measureText(testLine).width > 540) {
        lines.push(currentLine);
        currentLine = word;
      } else {
        currentLine = testLine;
      }
    });
    if (currentLine) lines.push(currentLine);

    lines.forEach((line, idx) => {
      ctx.fillText(line, 360, 480 + idx * 38);
    });

    ctx.fillStyle = '#C8A45D';
    ctx.font = '600 16px monospace';
    ctx.fillText('DOUBLE-CLICK TO FLIP BACK', 360, 920);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

function CollectibleCard3D() {
  const groupRef = useRef(null);
  const [portraitImg, setPortraitImg] = useState(null);
  const isDragging = useRef(false);
  const prevPointer = useRef({ x: 0, y: 0 });
  const dragRotation = useRef({ x: 0, y: 0 });
  const flipTarget = useRef(0);
  const isHovered = useRef(false);

  useEffect(() => {
    const img = new Image();
    img.onload = () => setPortraitImg(img);
    img.src = portfolioData.personalInfo.portraitColor;
  }, []);

  const frontTexture = useMemo(() => createCardFaceTexture(false, portraitImg), [portraitImg]);
  const backTexture = useMemo(() => createCardFaceTexture(true, portraitImg), [portraitImg]);

  useEffect(() => {
    return () => {
      frontTexture.dispose();
      backTexture.dispose();
    };
  }, [frontTexture, backTexture]);

  useFrame((state, delta) => {
    if (!groupRef.current) return;

    const { pointer } = state;
    const tiltX = isHovered.current && !isDragging.current ? -pointer.y * 0.28 : 0;
    const tiltY = isHovered.current && !isDragging.current ? pointer.x * 0.34 : 0;

    const targetRotX = dragRotation.current.x + tiltX;
    const targetRotY = dragRotation.current.y + tiltY + flipTarget.current;

    groupRef.current.rotation.x = THREE.MathUtils.lerp(
      groupRef.current.rotation.x,
      targetRotX,
      delta * 7
    );
    groupRef.current.rotation.y = THREE.MathUtils.lerp(
      groupRef.current.rotation.y,
      targetRotY,
      delta * 7
    );
  });

  const handlePointerDown = (e) => {
    e.stopPropagation();
    isDragging.current = true;
    prevPointer.current = { x: e.clientX, y: e.clientY };
    e.target.setPointerCapture?.(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!isDragging.current) return;
    const dx = e.clientX - prevPointer.current.x;
    const dy = e.clientY - prevPointer.current.y;
    prevPointer.current = { x: e.clientX, y: e.clientY };
    dragRotation.current.y += dx * 0.012;
    dragRotation.current.x = THREE.MathUtils.clamp(
      dragRotation.current.x + dy * 0.008,
      -0.8,
      0.8
    );
  };

  const handlePointerUp = (e) => {
    isDragging.current = false;
    e.target.releasePointerCapture?.(e.pointerId);
  };

  const handleDoubleClick = (e) => {
    e.stopPropagation();
    flipTarget.current += Math.PI;
  };

  return (
    <>
      <group
        ref={groupRef}
        onPointerOver={() => {
          isHovered.current = true;
        }}
        onPointerOut={() => {
          isHovered.current = false;
          isDragging.current = false;
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onDoubleClick={handleDoubleClick}
      >
        {/* Gold Metallic Card Rim */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[2.95, 4.18, 0.08]} />
          <meshStandardMaterial
            color="#C8A45D"
            metalness={0.92}
            roughness={0.18}
          />
        </mesh>

        {/* Front Face */}
        <mesh position={[0, 0, 0.043]}>
          <planeGeometry args={[2.86, 4.08]} />
          <meshPhysicalMaterial
            map={frontTexture}
            metalness={0.22}
            roughness={0.28}
            clearcoat={0.9}
            clearcoatRoughness={0.15}
            iridescence={0.45}
          />
        </mesh>

        {/* Back Face */}
        <mesh position={[0, 0, -0.043]} rotation={[0, Math.PI, 0]}>
          <planeGeometry args={[2.86, 4.08]} />
          <meshPhysicalMaterial
            map={backTexture}
            metalness={0.22}
            roughness={0.28}
            clearcoat={0.9}
            clearcoatRoughness={0.15}
            iridescence={0.45}
          />
        </mesh>
      </group>

      {/* Floating gold particles */}
      <Sparkles
        count={60}
        scale={[7, 6, 4]}
        size={2.2}
        speed={0.3}
        opacity={0.65}
        color="#D4AF37"
      />
    </>
  );
}

export default function AbilityCardModal({ isOpen, onClose }) {
  const [progress, setProgress] = useState(0);
  const [stageReady, setStageReady] = useState(false);

  useEffect(() => {
    if (!isOpen) {
      setProgress(0);
      setStageReady(false);
      return;
    }

    const start = performance.now();
    const duration = 1200;
    let rafId = null;

    const animate = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        rafId = requestAnimationFrame(animate);
      } else {
        setTimeout(() => setStageReady(true), 120);
      }
    };

    rafId = requestAnimationFrame(animate);

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[80] bg-[#0D0B0A] text-[#F4EFEA] flex flex-col justify-between p-6 md:p-10 select-none"
      role="dialog"
      aria-modal="true"
      aria-label="3D Collectible Ability Card"
    >
      {/* Top Bar */}
      <div className="flex items-center justify-between z-20">
        <span className="font-mono text-xs uppercase tracking-[0.25em] text-[#C8A45D]">
          ABILITY CARD // {portfolioData.personalInfo.initials}
        </span>

        <button
          type="button"
          onClick={onClose}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/15 font-mono text-xs uppercase tracking-wider text-white transition-colors"
        >
          <X className="w-3.5 h-3.5" />
          Close
        </button>
      </div>

      {/* Stage 1: 1.2s Preloader */}
      {!stageReady ? (
        <div className="my-auto flex flex-col items-center justify-center gap-6 text-center max-w-sm mx-auto w-full">
          <h2 className="font-serif text-3xl sm:text-4xl font-bold tracking-wide text-[#F4EFEA]">
            {portfolioData.personalInfo.name}
          </h2>

          <div className="w-full space-y-2.5">
            <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-[#D4AF37] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.24em] text-[#C8A45D]">
              <span>LOADING THE CARD</span>
              <span className="tabular-nums">{progress}%</span>
            </div>
          </div>
        </div>
      ) : (
        /* Stage 2: 3D R3F Collectible Card */
        <div className="relative flex-1 w-full max-w-4xl mx-auto my-2 cursor-grab active:cursor-grabbing">
          <Canvas camera={{ position: [0, 0, 6.2], fov: 42 }} dpr={[1, 2]}>
            <ambientLight intensity={0.45} />
            <spotLight position={[5, 6, 6]} angle={0.45} penumbra={1} intensity={2.5} color="#FFF3D6" />
            <spotLight position={[-5, -4, 5]} angle={0.5} penumbra={1} intensity={1.8} color="#C8A45D" />
            <Environment resolution={256}>
              <Lightformer form="rect" intensity={2} color="#FFF6E0" position={[0, 4, 4]} scale={[6, 2, 1]} />
              <Lightformer form="ring" intensity={1.5} color="#D4AF37" position={[-4, -2, 3]} scale={[4, 4, 1]} />
            </Environment>
            <CollectibleCard3D />
          </Canvas>
        </div>
      )}

      {/* Bottom Interaction Hint */}
      <div className="text-center font-mono text-[11px] uppercase tracking-[0.24em] text-zinc-400 z-20">
        HOVER TO TILT · DRAG TO ROTATE · DOUBLE-CLICK TO FLIP
      </div>
    </div>
  );
}
