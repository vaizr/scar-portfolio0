import {
  memo,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  type MutableRefObject,
  type ReactNode,
} from "react";
import * as THREE from "three";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Float, Sparkles } from "@react-three/drei";
import {
  Bloom,
  DepthOfField,
  EffectComposer,
} from "@react-three/postprocessing";
import { buildChunk, buildWorld, type Block } from "./voxelWorld";

let noiseTexture: THREE.CanvasTexture | null = null;

/** 16x16 pixel noise shared by every block, so faces read as pixel art. */
function getNoise() {
  if (noiseTexture) return noiseTexture;
  const canvas = document.createElement("canvas");
  canvas.width = 16;
  canvas.height = 16;
  const ctx = canvas.getContext("2d")!;
  let seed = 11;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let x = 0; x < 16; x++) {
    for (let y = 0; y < 16; y++) {
      const v = Math.floor(222 + rand() * 33);
      ctx.fillStyle = `rgb(${v},${v},${v})`;
      ctx.fillRect(x, y, 1, 1);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.SRGBColorSpace;
  noiseTexture = tex;
  return tex;
}

function disposeNoise() {
  noiseTexture?.dispose();
  noiseTexture = null;
}

const Voxels = memo(function Voxels({
  blocks,
  glow = false,
}: {
  blocks: Block[];
  glow?: boolean;
}) {
  const ref = useRef<THREE.InstancedMesh>(null);
  const map = getNoise();

  useLayoutEffect(() => {
    const mesh = ref.current;
    if (!mesh) return;
    const dummy = new THREE.Object3D();
    blocks.forEach((b, i) => {
      dummy.position.set(b.x, b.y, b.z);
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);
      mesh.setColorAt(i, b.color);
    });
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [blocks]);

  return (
    <instancedMesh
      key={blocks.length}
      ref={ref}
      args={[undefined, undefined, blocks.length]}
      castShadow={!glow}
      receiveShadow={!glow}
      frustumCulled={false}
    >
      <boxGeometry args={[1, 1, 1]} />
      {glow ? (
        <meshBasicMaterial map={map} toneMapped={false} />
      ) : (
        <meshStandardMaterial map={map} roughness={0.92} metalness={0} />
      )}
    </instancedMesh>
  );
});

const CHUNKS: Array<{
  pos: [number, number, number];
  scale: number;
  seed: number;
  speed: number;
}> = [
  { pos: [-8, 4.5, -2], scale: 0.6, seed: 3, speed: 1.4 },
  { pos: [7, 6, -5], scale: 0.5, seed: 8, speed: 1.1 },
  { pos: [-5.5, -3.5, 5], scale: 0.55, seed: 21, speed: 1.6 },
  { pos: [8.5, -2, 3], scale: 0.45, seed: 34, speed: 1.2 },
  { pos: [0, 9, -6], scale: 0.5, seed: 55, speed: 1.0 },
  { pos: [-9, -0.5, -7], scale: 0.4, seed: 89, speed: 1.3 },
];

function Chunk({
  pos,
  scale,
  seed,
  speed,
  reduced,
}: (typeof CHUNKS)[number] & { reduced: boolean }) {
  const blocks = useMemo(() => buildChunk(seed), [seed]);
  return (
    <Float
      speed={reduced ? 0 : speed}
      rotationIntensity={reduced ? 0 : 0.6}
      floatIntensity={reduced ? 0 : 1.2}
    >
      <group position={pos} scale={scale}>
        <Voxels blocks={blocks} />
      </group>
    </Float>
  );
}

function Rig({
  reduced,
  scroll,
  children,
}: {
  reduced: boolean;
  scroll: MutableRefObject<number>;
  children: ReactNode;
}) {
  const group = useRef<THREE.Group>(null);
  const viewport = useThree((s) => s.viewport);
  const wide = viewport.width / viewport.height > 1.05;

  const scale = wide
    ? THREE.MathUtils.clamp(
        Math.min(viewport.height / 15, (viewport.width * 0.55) / 14),
        0.35,
        1.2
      )
    : THREE.MathUtils.clamp(
        Math.min(viewport.width / 15, (viewport.height * 0.42) / 14),
        0.3,
        1
      );
  const position: [number, number, number] = wide
    ? [viewport.width * 0.2, -0.3, 0]
    : [0, viewport.height * 0.2, 0];

  useFrame((state, delta) => {
    const g = group.current;
    if (!g) return;
    const t = state.clock.elapsedTime;
    const targetY = reduced
      ? 0.55
      : state.pointer.x * 0.4 + t * 0.06 + scroll.current * 2.2;
    const targetX = reduced ? 0 : -state.pointer.y * 0.12 + scroll.current * 0.3;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, targetY, 2.5, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, targetX, 2.5, delta);
  });

  return (
    <group ref={group} position={position} scale={scale}>
      {children}
    </group>
  );
}

function Island({ reduced }: { reduced: boolean }) {
  const world = useMemo(() => buildWorld(), []);
  return (
    <Float
      speed={reduced ? 0 : 1.1}
      rotationIntensity={0.04}
      floatIntensity={reduced ? 0 : 0.7}
    >
      <Voxels blocks={world.terrain} />
      <Voxels blocks={world.glow} glow />
      <mesh position={world.beam}>
        <cylinderGeometry args={[0.16, 0.5, 11, 12, 1, true]} />
        <meshBasicMaterial
          color="#00D4FF"
          transparent
          opacity={0.16}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
          side={THREE.DoubleSide}
          toneMapped={false}
        />
      </mesh>
      <pointLight position={[-2, 8, -1]} color="#00D4FF" intensity={40} distance={16} />
    </Float>
  );
}

interface Props {
  active: boolean;
  reduced: boolean;
  mobile: boolean;
  scroll: MutableRefObject<number>;
  onReady: () => void;
}

export default function HeroScene({
  active,
  reduced,
  mobile,
  scroll,
  onReady,
}: Props) {
  useEffect(() => disposeNoise, []);
  const chunks = mobile ? CHUNKS.slice(0, 3) : CHUNKS;

  return (
    <Canvas
      className="hero__canvas"
      shadows={!mobile}
      dpr={[1, mobile ? 1.5 : 2]}
      frameloop={reduced ? "demand" : active ? "always" : "never"}
      camera={{ position: [0, 4, 17], fov: 32, near: 0.1, far: 80 }}
      gl={{ antialias: !mobile, powerPreference: "high-performance" }}
      onCreated={() => onReady()}
      aria-hidden="true"
    >
      <color attach="background" args={["#07080D"]} />
      <fog attach="fog" args={["#07080D", 20, 46]} />

      <hemisphereLight args={["#a78bfa", "#0b0d18", 0.9]} />
      <directionalLight
        position={[8, 14, 6]}
        intensity={2.4}
        color="#fff1e0"
        castShadow={!mobile}
        shadow-mapSize={[1024, 1024]}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={12}
        shadow-camera-bottom={-12}
        shadow-bias={-0.0004}
      />
      <pointLight position={[-8, 3, 6]} color="#8B5CF6" intensity={120} distance={30} />

      <Rig reduced={reduced} scroll={scroll}>
        <Island reduced={reduced} />
        {chunks.map((c) => (
          <Chunk key={c.seed} {...c} reduced={reduced} />
        ))}
        <Sparkles
          count={mobile ? 30 : 80}
          scale={[18, 14, 14]}
          size={mobile ? 3 : 4}
          speed={reduced ? 0 : 0.35}
          color="#A78BFA"
          opacity={0.7}
        />
      </Rig>

      {!mobile && !reduced && (
        <EffectComposer multisampling={4}>
          <Bloom
            mipmapBlur
            intensity={0.8}
            luminanceThreshold={0.85}
            luminanceSmoothing={0.2}
          />
          {/* Delete this effect if depth of field looks too soft on your display. */}
          <DepthOfField
            target={[0, 0, 0]}
            focalLength={0.5}
            bokehScale={2.2}
            height={480}
          />
        </EffectComposer>
      )}
    </Canvas>
  );
}
