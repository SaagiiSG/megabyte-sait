"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, Lightformer, MeshTransmissionMaterial } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";
import { LOGO_PIECES, LOGO_W, LOGO_H, type PieceName } from "@/lib/logo";

const UNIT = 250; // logo pixels per world unit
const DEPTH = 0.34;
const { clamp, lerp, damp } = THREE.MathUtils;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);

function usePiece(name: PieceName) {
  return useMemo(() => {
    const p = LOGO_PIECES[name];
    const shape = new THREE.Shape();
    for (let i = 0; i < p.length; i += 2) {
      const x = (p[i] - LOGO_W / 2) / UNIT;
      const y = -(p[i + 1] - LOGO_H / 2) / UNIT;
      if (i === 0) shape.moveTo(x, y);
      else shape.lineTo(x, y);
    }
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: DEPTH,
      bevelEnabled: true,
      bevelThickness: 0.05,
      bevelSize: 0.035,
      bevelSegments: 6,
    });
    geo.computeBoundingBox();
    const center = new THREE.Vector3();
    geo.boundingBox!.getCenter(center);
    geo.translate(-center.x, -center.y, -center.z);
    return { geo, home: center };
  }, [name]);
}

// Progress of the page's three logo moments, read straight from the DOM each frame.
function readScroll() {
  const vh = window.innerHeight;
  const rect = (id: string) => document.getElementById(id)?.getBoundingClientRect();
  const tag = rect("tag");
  const join = rect("join");
  return {
    hero: clamp(window.scrollY / vh, 0, 1),
    tag: tag ? clamp(-tag.top / Math.max(tag.height - vh, 1), 0, 1) : 0,
    join: join ? clamp(1 - join.top / vh, 0, 1) : 0,
  };
}

// What the glass sees through itself: a painted copy of the page's light beam.
function useBeam() {
  return useMemo(() => {
    const c = document.createElement("canvas");
    c.width = c.height = 512;
    const g = c.getContext("2d")!;
    const fill = g.createLinearGradient(0, 0, 0, 512);
    fill.addColorStop(0, "#f2a3a3");
    fill.addColorStop(0.45, "#a33a3a");
    fill.addColorStop(1, "#2a0606");
    g.fillStyle = fill;
    g.fillRect(0, 0, 512, 512);
    g.globalCompositeOperation = "lighter";
    for (let i = 0; i < 40; i++) {
      const a = Math.PI / 2 + (i / 39 - 0.5) * 2.4;
      g.strokeStyle = `rgba(255, ${170 + (i % 3) * 30}, ${170 + (i % 2) * 40}, ${0.05 + (i % 4) * 0.03})`;
      g.lineWidth = 4 + (i % 5) * 5;
      g.beginPath();
      g.moveTo(256, -40);
      g.lineTo(256 + Math.cos(a) * 900, -40 + Math.sin(a) * 900);
      g.stroke();
    }
    const tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    return tex;
  }, []);
}

function Logo({ reduced }: { reduced: boolean }) {
  const beam = useBeam();
  const group = useRef<THREE.Group>(null);
  const meshes = useRef<Record<PieceName, THREE.Mesh | null>>({ left: null, slash: null, right: null });
  const pieces = { left: usePiece("left"), slash: usePiece("slash"), right: usePiece("right") };

  useFrame((state, dt) => {
    const g = group.current;
    if (!g) return;
    const { hero, tag, join } = readScroll();
    const wide = state.viewport.aspect >= 1;
    const t = reduced ? 0 : state.clock.elapsedTime;

    // Hero: parked right (desktop) or up top (phone), then glides to centre.
    const h = ease(hero);
    let x = lerp(wide ? 1.5 : 0, 0, h);
    let y = lerp(wide ? 0.05 : 1.3, 0, h);
    let s = lerp(wide ? 0.62 : 0.36, wide ? 0.72 : 0.42, h);

    // Signature: the tag opens to hold the quote, then lifts away.
    let open = ease(clamp(tag / 0.4, 0, 1));
    const exit = ease(clamp((tag - 0.8) / 0.2, 0, 1));
    y += exit * 5;

    // Close: it rises back in from below and the tag shuts.
    if (join > 0) {
      const j = ease(join);
      y = lerp(-5, wide ? 0.62 : 0.95, j);
      x = 0;
      s = wide ? 0.5 : 0.36;
      open = 1 - j;
    }
    // Phones have no room beside the quote, so the open tag rises above it instead.
    if (!wide && join === 0) {
      y += open * 1.35;
      s *= 1 - open * 0.2;
    }
    // Park each bracket near its screen edge, whatever the width.
    const edge = (state.viewport.width / 2 - (wide ? 0.85 : 0.3)) / s - 1.356;
    const spread = open * clamp(edge, 0.2, 2.4);

    g.position.x = damp(g.position.x, x, 6, dt);
    g.position.y = damp(g.position.y, y, 6, dt);
    g.scale.setScalar(damp(g.scale.x, s, 6, dt));
    g.rotation.y = damp(g.rotation.y, Math.sin(t * 0.45) * 0.32 + state.pointer.x * 0.35 - (1 - open) * hero * 0.6, 4, dt);
    g.rotation.x = damp(g.rotation.x, -state.pointer.y * 0.22 + Math.sin(t * 0.3) * 0.06, 4, dt);

    for (const name of ["left", "slash", "right"] as const) {
      const m = meshes.current[name];
      if (!m) continue;
      const home = pieces[name].home;
      const dir = name === "left" ? -1 : name === "right" ? 1 : 0;
      m.position.x = damp(m.position.x, home.x + dir * spread, 7, dt);
      if (name === "slash") {
        // The slash spins out of the way so the quote can sit where it was.
        m.rotation.y = damp(m.rotation.y, open * Math.PI * 2, 5, dt);
        m.scale.setScalar(damp(m.scale.x, Math.max(1 - open, 0.001), 7, dt));
      } else m.rotation.y = damp(m.rotation.y, -dir * open * 0.35, 5, dt);
    }
  });

  return (
    <group ref={group}>
      {(["left", "slash", "right"] as const).map((name) => (
        <mesh key={name} ref={(m) => { meshes.current[name] = m; }} geometry={pieces[name].geo} position={pieces[name].home}>
          <MeshTransmissionMaterial
            backside
            backsideThickness={0.25}
            thickness={0.45}
            roughness={0.04}
            ior={1.5}
            chromaticAberration={0.18}
            anisotropicBlur={0.15}
            distortion={0.12}
            distortionScale={0.4}
            temporalDistortion={0.04}
            iridescence={0.55}
            iridescenceIOR={1.3}
            color="#ffe3e3"
            attenuationColor="#9f3535"
            attenuationDistance={1.8}
            background={beam}
            samples={6}
            resolution={384}
          />
        </mesh>
      ))}
    </group>
  );
}

export function GlassLogo({ reduced = false }: { reduced?: boolean }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0">
      <Canvas
        dpr={[1, 1.75]}
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [0, 0, 7], fov: 32 }}
        eventSource={typeof document !== "undefined" ? document.body : undefined}
        eventPrefix="client"
      >
        <Logo reduced={reduced} />
        {/* Studio lights in brand colours: a white beam from above, rose and yellow rims like reference 1. */}
        <Environment resolution={256} frames={1}>
          <Lightformer form="rect" intensity={6} position={[0, 5, -1]} rotation-x={Math.PI / 2} scale={[8, 2, 1]} />
          <Lightformer form="rect" intensity={4} color="#d97e7e" position={[-5, 0.5, 0]} rotation-y={Math.PI / 2} scale={[3, 8, 1]} />
          <Lightformer form="rect" intensity={2.6} color="#efea55" position={[5, -1, -1]} rotation-y={-Math.PI / 2} scale={[2, 6, 1]} />
          <Lightformer form="ring" intensity={2} color="#a1dcd4" position={[0, 0, -6]} scale={4} />
          <Lightformer form="rect" intensity={1.2} position={[0, 0, 6]} scale={[6, 3, 1]} />
        </Environment>
      </Canvas>
    </div>
  );
}
