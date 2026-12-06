import * as THREE from "three";

export interface Block {
  x: number;
  y: number;
  z: number;
  color: THREE.Color;
}

export interface World {
  terrain: Block[];
  glow: Block[];
  beam: [number, number, number];
}

const PALETTE = {
  grass: "#58a46e",
  dirt: "#6e5347",
  stone: "#656980",
  stoneDark: "#4a4d62",
  brick: "#8d92ab",
  wood: "#6a4b3b",
  leaves: "#3d8a78",
  purple: "#8B5CF6",
  violet: "#A78BFA",
  cyan: "#00D4FF",
};

const RADIUS = 6;

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function heightAt(x: number, z: number) {
  return Math.round(Math.sin(x * 0.7 + 1) * 0.55 + Math.cos(z * 0.6) * 0.55);
}

/** Builds the floating island once. Deterministic, so every visit looks identical. */
export function buildWorld(): World {
  const rand = mulberry32(7);
  const terrain: Block[] = [];
  const glow: Block[] = [];

  const put = (
    list: Block[],
    x: number,
    y: number,
    z: number,
    hex: string,
    jitter = 0.035
  ) => {
    const color = new THREE.Color(hex);
    color.offsetHSL(0, 0, (rand() - 0.5) * jitter * 2);
    list.push({ x, y, z, color });
  };

  for (let x = -RADIUS; x <= RADIUS; x++) {
    for (let z = -RADIUS; z <= RADIUS; z++) {
      const d = Math.hypot(x, z);
      if (d > RADIUS - 0.2) continue;
      const top = heightAt(x, z);
      put(terrain, x, top, z, PALETTE.grass, 0.05);
      put(terrain, x, top - 1, z, PALETTE.dirt);
      if (d < RADIUS - 1.5) put(terrain, x, top - 2, z, PALETTE.dirt);
      const depth = Math.floor((RADIUS - d) * 1.15) + (rand() < 0.35 ? 1 : 0);
      for (let k = 0; k < depth; k++) {
        put(
          terrain,
          x,
          top - 3 - k,
          z,
          rand() < 0.3 ? PALETTE.stoneDark : PALETTE.stone
        );
      }
    }
  }

  // Server core tower: stone pillar, brick platform, glowing core.
  const tx = -2;
  const tz = -1;
  const ty = heightAt(tx, tz);
  for (let y = 1; y <= 4; y++) put(terrain, tx, ty + y, tz, PALETTE.brick);
  for (let dx = -1; dx <= 1; dx++) {
    for (let dz = -1; dz <= 1; dz++) {
      put(terrain, tx + dx, ty + 5, tz + dz, PALETTE.brick);
    }
  }
  for (const [dx, dz] of [
    [-1, -1],
    [1, -1],
    [-1, 1],
    [1, 1],
  ]) {
    put(terrain, tx + dx, ty + 6, tz + dz, PALETTE.stoneDark);
  }
  put(glow, tx, ty + 6, tz, PALETTE.cyan, 0);

  // Trees.
  for (const [x, z] of [
    [3, 2],
    [-4, 3],
    [1, -4],
  ]) {
    const top = heightAt(x, z);
    for (let y = 1; y <= 3; y++) put(terrain, x, top + y, z, PALETTE.wood);
    for (let layer = 3; layer <= 4; layer++) {
      for (let dx = -1; dx <= 1; dx++) {
        for (let dz = -1; dz <= 1; dz++) {
          if (layer === 4 && dx !== 0 && dz !== 0) continue;
          if (dx === 0 && dz === 0 && layer === 3) continue;
          put(terrain, x + dx, top + layer, z + dz, PALETTE.leaves, 0.05);
        }
      }
    }
    put(terrain, x, top + 5, z, PALETTE.leaves, 0.05);
  }

  // Crystal clusters.
  const crystals: Array<[number, number, number, string]> = [
    [4, -2, 3, PALETTE.purple],
    [3, -2, 1, PALETTE.violet],
    [4, -3, 2, PALETTE.purple],
    [-3, 4, 2, PALETTE.cyan],
  ];
  for (const [x, z, h, hex] of crystals) {
    const top = heightAt(x, z);
    for (let y = 1; y <= h; y++) put(glow, x, top + y, z, hex, 0.02);
  }

  return { terrain, glow, beam: [tx, ty + 12, tz] };
}

/** A tiny floating chunk with its own shape, used for the orbiting debris. */
export function buildChunk(seed: number): Block[] {
  const rand = mulberry32(seed);
  const cells: Array<[number, number]> = [[0, 0]];
  if (rand() > 0.3) cells.push([1, 0]);
  if (rand() > 0.4) cells.push([0, 1]);
  if (rand() > 0.6) cells.push([1, 1]);
  const blocks: Block[] = [];
  cells.forEach(([x, z], i) => {
    blocks.push({ x, y: 0, z, color: new THREE.Color(PALETTE.grass) });
    blocks.push({ x, y: -1, z, color: new THREE.Color(PALETTE.dirt) });
    if (i === 0) {
      blocks.push({ x, y: -2, z, color: new THREE.Color(PALETTE.stone) });
    }
  });
  return blocks;
}
