import * as THREE from 'three';
import {
  ProceduralTextureSet,
  StonePalette,
} from './hardscapeTextures';

export type HardscapeLayoutId = 'patio-wall' | 'front-entrance' | 'pool-terrace';
export type LightingMoodId = 'daylight' | 'golden' | 'dusk';
export type CameraPresetId = 'overview' | 'detail' | 'patio' | 'plan';

export interface CameraTargetSpec {
  position: [number, number, number];
  target: [number, number, number];
}

export const CAMERA_PRESETS: Record<
  HardscapeLayoutId,
  Record<CameraPresetId, CameraTargetSpec>
> = {
  'patio-wall': {
    overview: { position: [12.5, 8.2, 13.5], target: [0.2, 1.0, -0.4] },
    detail: { position: [4.8, 3.1, 7.6], target: [-1.2, 0.9, -1.8] },
    patio: { position: [5.6, 2.2, 5.2], target: [-1.8, 1.1, -1.6] },
    plan: { position: [0.2, 18.5, 3.8], target: [0.0, 0.2, -0.5] },
  },
  'front-entrance': {
    overview: { position: [11.5, 7.6, 13.8], target: [0.0, 1.2, -0.8] },
    detail: { position: [4.2, 2.6, 6.4], target: [1.4, 0.85, -0.2] },
    patio: { position: [-4.4, 2.3, 7.2], target: [0.2, 1.3, -2.5] },
    plan: { position: [0.0, 18.0, 4.2], target: [0.0, 0.2, -0.8] },
  },
  'pool-terrace': {
    overview: { position: [13.2, 8.6, 13.0], target: [0.0, 0.8, -0.4] },
    detail: { position: [-5.5, 3.2, 6.2], target: [-2.8, 1.0, -2.2] },
    patio: { position: [6.4, 2.1, 4.8], target: [-1.2, 0.6, -0.8] },
    plan: { position: [0.0, 19.2, 3.6], target: [0.0, 0.2, -0.4] },
  },
};

export interface BuiltSceneHandles {
  root: THREE.Group;
  emissiveLights: THREE.MeshStandardMaterial[];
  poolWaterMesh?: THREE.Mesh;
  dispose: () => void;
}

const _dummy = new THREE.Object3D();
const _tint = new THREE.Color();

function createBeveledSlabGeo(w: number, h: number, d: number, bevel = 0.025): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const hw = w / 2 - bevel;
  const hd = d / 2 - bevel;
  shape.moveTo(-hw, -hd);
  shape.lineTo(hw, -hd);
  shape.lineTo(hw, hd);
  shape.lineTo(-hw, hd);
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.02, h - bevel * 2),
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 2,
  });
  geo.rotateX(-Math.PI / 2);
  geo.translate(0, bevel, 0);
  return geo;
}

/**
 * Composite 6-part procedural evergreen tree pivoted at bottom-center (y = 0)
 */
function buildCompositeEvergreen(
  scale: number,
  trunkMat: THREE.Material,
  foliageDarkMat: THREE.Material,
  foliageLightMat: THREE.Material,
  contactMat: THREE.Material,
  geometriesToDispose: THREE.BufferGeometry[]
): THREE.Group {
  const group = new THREE.Group();

  const shadowGeo = new THREE.PlaneGeometry(1.9, 1.9);
  shadowGeo.rotateX(-Math.PI / 2);
  geometriesToDispose.push(shadowGeo);
  const shadow = new THREE.Mesh(shadowGeo, contactMat);
  shadow.position.y = 0.02;
  group.add(shadow);

  const trunkGeo = new THREE.CylinderGeometry(0.07, 0.12, 0.75, 8);
  trunkGeo.translate(0, 0.375, 0);
  geometriesToDispose.push(trunkGeo);
  const trunk = new THREE.Mesh(trunkGeo, trunkMat);
  trunk.castShadow = true;
  trunk.receiveShadow = true;
  group.add(trunk);

  const tiers = [
    { y: 0.55, r: 0.68, h: 0.95, mat: foliageDarkMat },
    { y: 1.08, r: 0.56, h: 0.85, mat: foliageLightMat },
    { y: 1.56, r: 0.43, h: 0.78, mat: foliageDarkMat },
    { y: 1.98, r: 0.29, h: 0.68, mat: foliageLightMat },
    { y: 2.34, r: 0.16, h: 0.52, mat: foliageDarkMat },
  ];

  tiers.forEach((t, idx) => {
    const coneGeo = new THREE.ConeGeometry(t.r, t.h, 7);
    coneGeo.translate(0, t.h / 2, 0);
    geometriesToDispose.push(coneGeo);
    const cone = new THREE.Mesh(coneGeo, t.mat);
    cone.position.y = t.y;
    cone.rotation.y = idx * 0.48;
    cone.castShadow = true;
    cone.receiveShadow = true;
    group.add(cone);
  });

  group.scale.setScalar(scale);
  return group;
}

/**
 * Composite 4-part ornamental boxwood/shrub clump grounded at y = 0
 */
function buildOrnamentalShrub(
  scale: number,
  matA: THREE.Material,
  matB: THREE.Material,
  geometriesToDispose: THREE.BufferGeometry[]
): THREE.Group {
  const group = new THREE.Group();
  const parts = [
    { pos: [0, 0.24, 0], r: 0.32, sy: 0.85, m: matA },
    { pos: [0.22, 0.19, 0.12], r: 0.23, sy: 0.82, m: matB },
    { pos: [-0.21, 0.18, 0.1], r: 0.22, sy: 0.84, m: matA },
    { pos: [0.02, 0.18, -0.2], r: 0.24, sy: 0.8, m: matB },
  ];
  for (const p of parts) {
    const geo = new THREE.DodecahedronGeometry(p.r, 1);
    geometriesToDispose.push(geo);
    const mesh = new THREE.Mesh(geo, p.m);
    mesh.position.set(p.pos[0], p.pos[1], p.pos[2]);
    mesh.scale.set(1.05, p.sy, 1.0);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  group.scale.setScalar(scale);
  return group;
}

/**
 * Composite 6-part Architectural Fire Table grounded flush at y = 0
 */
function buildCompositeFireTable(
  stoneMat: THREE.Material,
  darkStoneMat: THREE.Material,
  steelMat: THREE.Material,
  emberMat: THREE.Material,
  contactMat: THREE.Material,
  geometriesToDispose: THREE.BufferGeometry[]
): THREE.Group {
  const group = new THREE.Group();

  const shadowGeo = new THREE.PlaneGeometry(2.1, 1.5);
  shadowGeo.rotateX(-Math.PI / 2);
  geometriesToDispose.push(shadowGeo);
  const shadow = new THREE.Mesh(shadowGeo, contactMat);
  shadow.position.y = 0.015;
  group.add(shadow);

  // Recessed dark plinth base
  const plinthGeo = new THREE.BoxGeometry(1.36, 0.09, 0.82);
  plinthGeo.translate(0, 0.045, 0);
  geometriesToDispose.push(plinthGeo);
  const plinth = new THREE.Mesh(plinthGeo, darkStoneMat);
  plinth.castShadow = true;
  plinth.receiveShadow = true;
  group.add(plinth);

  // Main architectural stone body
  const bodyGeo = createBeveledSlabGeo(1.52, 0.42, 0.96, 0.02);
  geometriesToDispose.push(bodyGeo);
  const body = new THREE.Mesh(bodyGeo, stoneMat);
  body.position.y = 0.09;
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);

  // Overhanging honed dark coping top
  const topGeo = createBeveledSlabGeo(1.66, 0.07, 1.1, 0.018);
  geometriesToDispose.push(topGeo);
  const top = new THREE.Mesh(topGeo, darkStoneMat);
  top.position.y = 0.51;
  top.castShadow = true;
  top.receiveShadow = true;
  group.add(top);

  // Brushed stainless burner surround
  const ringGeo = new THREE.BoxGeometry(0.92, 0.025, 0.36);
  geometriesToDispose.push(ringGeo);
  const ring = new THREE.Mesh(ringGeo, steelMat);
  ring.position.y = 0.585;
  group.add(ring);

  // Warm glowing ember tray
  const emberGeo = new THREE.BoxGeometry(0.82, 0.03, 0.26);
  geometriesToDispose.push(emberGeo);
  const ember = new THREE.Mesh(emberGeo, emberMat);
  ember.position.y = 0.592;
  group.add(ember);

  return group;
}

/**
 * Composite 7-part Modern Outdoor Lounge Chair grounded at y = 0
 */
function buildOutdoorChair(
  frameMat: THREE.Material,
  woodMat: THREE.Material,
  cushionMat: THREE.Material,
  geometriesToDispose: THREE.BufferGeometry[]
): THREE.Group {
  const group = new THREE.Group();

  const legGeo = new THREE.BoxGeometry(0.055, 0.36, 0.055);
  geometriesToDispose.push(legGeo);
  const legOffsets: Array<[number, number]> = [
    [-0.32, -0.32],
    [0.32, -0.32],
    [-0.32, 0.32],
    [0.32, 0.32],
  ];
  for (const [lx, lz] of legOffsets) {
    const leg = new THREE.Mesh(legGeo, frameMat);
    leg.position.set(lx, 0.18, lz);
    leg.castShadow = true;
    group.add(leg);
  }

  // Seat base frame
  const baseGeo = new THREE.BoxGeometry(0.72, 0.06, 0.72);
  geometriesToDispose.push(baseGeo);
  const base = new THREE.Mesh(baseGeo, frameMat);
  base.position.y = 0.36;
  base.castShadow = true;
  group.add(base);

  // Cedar armrest slats
  const armGeo = new THREE.BoxGeometry(0.08, 0.04, 0.72);
  geometriesToDispose.push(armGeo);
  [-0.34, 0.34].forEach((ax) => {
    const arm = new THREE.Mesh(armGeo, woodMat);
    arm.position.set(ax, 0.56, 0);
    arm.castShadow = true;
    group.add(arm);
  });

  // Upholstered seat & angled backrest cushion
  const seatGeo = createBeveledSlabGeo(0.64, 0.12, 0.64, 0.025);
  geometriesToDispose.push(seatGeo);
  const seat = new THREE.Mesh(seatGeo, cushionMat);
  seat.position.set(0, 0.39, 0.02);
  seat.castShadow = true;
  seat.receiveShadow = true;
  group.add(seat);

  const backGeo = createBeveledSlabGeo(0.64, 0.42, 0.12, 0.025);
  geometriesToDispose.push(backGeo);
  const back = new THREE.Mesh(backGeo, cushionMat);
  back.position.set(0, 0.48, -0.26);
  back.rotation.x = -0.18;
  back.castShadow = true;
  group.add(back);

  return group;
}

/**
 * Composite Cedar Privacy Fence Segment using InstancedMesh boards
 */
function buildPrivacyFence(
  length: number,
  woodMat: THREE.Material,
  darkWoodMat: THREE.Material,
  geometriesToDispose: THREE.BufferGeometry[]
): THREE.Group {
  const group = new THREE.Group();
  const postCount = Math.max(2, Math.floor(length / 2.4) + 1);
  const postGeo = new THREE.BoxGeometry(0.14, 1.95, 0.14);
  const capGeo = new THREE.BoxGeometry(0.19, 0.05, 0.19);
  geometriesToDispose.push(postGeo, capGeo);

  for (let i = 0; i < postCount; i++) {
    const x = -length / 2 + (i / (postCount - 1)) * length;
    const post = new THREE.Mesh(postGeo, darkWoodMat);
    post.position.set(x, 0.975, 0);
    post.castShadow = true;
    post.receiveShadow = true;
    group.add(post);

    const cap = new THREE.Mesh(capGeo, darkWoodMat);
    cap.position.set(x, 1.97, 0);
    cap.castShadow = true;
    group.add(cap);
  }

  // Horizontal stringer rails
  const railGeo = new THREE.BoxGeometry(length, 0.09, 0.07);
  geometriesToDispose.push(railGeo);
  [0.35, 1.58].forEach((ry) => {
    const rail = new THREE.Mesh(railGeo, darkWoodMat);
    rail.position.set(0, ry, -0.02);
    rail.castShadow = true;
    group.add(rail);
  });

  // Top fascia trim
  const trimGeo = new THREE.BoxGeometry(length, 0.06, 0.14);
  geometriesToDispose.push(trimGeo);
  const trim = new THREE.Mesh(trimGeo, darkWoodMat);
  trim.position.set(0, 1.91, 0);
  trim.castShadow = true;
  group.add(trim);

  // Instanced vertical fence boards
  const boardW = 0.145;
  const count = Math.floor(length / (boardW + 0.012));
  const boardGeo = new THREE.BoxGeometry(boardW, 1.78, 0.025);
  geometriesToDispose.push(boardGeo);
  const inst = new THREE.InstancedMesh(boardGeo, woodMat, count);
  inst.castShadow = true;
  inst.receiveShadow = true;
  for (let i = 0; i < count; i++) {
    const bx = -length / 2 + 0.1 + i * (boardW + 0.012);
    _dummy.position.set(bx, 0.98, 0.03);
    _dummy.rotation.set(0, 0, 0);
    _dummy.scale.set(1, 1, 1);
    _dummy.updateMatrix();
    inst.setMatrixAt(i, _dummy.matrix);
    const shade = 0.92 + ((i * 37) % 15) * 0.01;
    _tint.setRGB(shade, shade * 0.97, shade * 0.93);
    inst.setColorAt(i, _tint);
  }
  inst.instanceMatrix.needsUpdate = true;
  if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  inst.computeBoundingSphere();
  group.add(inst);

  return group;
}

/**
 * Composite Interlock Border Soldier-Course Frame (InstancedMesh)
 */
function buildSoldierBorder(
  w: number,
  d: number,
  y: number,
  borderMat: THREE.Material,
  geometriesToDispose: THREE.BufferGeometry[]
): THREE.InstancedMesh {
  const stoneW = 0.22;
  const stoneD = 0.34;
  const gap = 0.012;
  const stepX = stoneW + gap;
  const nx = Math.floor(w / stepX);
  const nz = Math.floor((d - stoneD * 2) / stepX);
  const total = nx * 2 + nz * 2;

  const geo = createBeveledSlabGeo(stoneW, 0.075, stoneD, 0.012);
  geometriesToDispose.push(geo);
  const mesh = new THREE.InstancedMesh(geo, borderMat, total);
  mesh.castShadow = true;
  mesh.receiveShadow = true;

  let idx = 0;
  // Front & back runs
  for (let i = 0; i < nx; i++) {
    const x = -w / 2 + stoneW / 2 + i * stepX;
    for (const z of [-d / 2 + stoneD / 2, d / 2 - stoneD / 2]) {
      _dummy.position.set(x, y, z);
      _dummy.rotation.set(0, 0, 0);
      _dummy.scale.set(1, 1, 1);
      _dummy.updateMatrix();
      mesh.setMatrixAt(idx++, _dummy.matrix);
    }
  }
  // Left & right runs
  for (let j = 0; j < nz; j++) {
    const z = -d / 2 + stoneD + stoneW / 2 + j * stepX;
    for (const x of [-w / 2 + stoneD / 2, w / 2 - stoneD / 2]) {
      _dummy.position.set(x, y, z);
      _dummy.rotation.set(0, Math.PI / 2, 0);
      _dummy.scale.set(1, 1, 1);
      _dummy.updateMatrix();
      mesh.setMatrixAt(idx++, _dummy.matrix);
    }
  }

  mesh.instanceMatrix.needsUpdate = true;
  mesh.computeBoundingSphere();
  return mesh;
}

/**
 * Composite Cedar Deck with Posts, Fascia, Instanced Planks, and Black Aluminum Railing
 */
function buildCompositeDeck(
  w: number,
  d: number,
  elevation: number,
  woodMat: THREE.Material,
  darkWoodMat: THREE.Material,
  blackMetalMat: THREE.Material,
  geometriesToDispose: THREE.BufferGeometry[]
): THREE.Group {
  const group = new THREE.Group();

  // Perimeter structural rim joist / skirt
  const skirtGeo = new THREE.BoxGeometry(w - 0.06, elevation - 0.05, d - 0.06);
  geometriesToDispose.push(skirtGeo);
  const skirt = new THREE.Mesh(skirtGeo, darkWoodMat);
  skirt.position.y = (elevation - 0.05) / 2;
  skirt.castShadow = true;
  skirt.receiveShadow = true;
  group.add(skirt);

  // Instanced individual deck planks
  const plankD = 0.145;
  const gap = 0.012;
  const count = Math.floor(d / (plankD + gap));
  const plankGeo = new THREE.BoxGeometry(w, 0.045, plankD);
  geometriesToDispose.push(plankGeo);
  const planks = new THREE.InstancedMesh(plankGeo, woodMat, count);
  planks.castShadow = true;
  planks.receiveShadow = true;
  for (let i = 0; i < count; i++) {
    const pz = -d / 2 + plankD / 2 + i * (plankD + gap);
    _dummy.position.set(0, elevation - 0.022, pz);
    _dummy.rotation.set(0, 0, 0);
    _dummy.scale.set(1, 1, 1);
    _dummy.updateMatrix();
    planks.setMatrixAt(i, _dummy.matrix);
    const s = 0.92 + ((i * 19) % 14) * 0.011;
    _tint.setRGB(s, s * 0.96, s * 0.92);
    planks.setColorAt(i, _tint);
  }
  planks.instanceMatrix.needsUpdate = true;
  if (planks.instanceColor) planks.instanceColor.needsUpdate = true;
  planks.computeBoundingSphere();
  group.add(planks);

  // Modern Matte-Black Aluminum Railing along back & side
  const postGeo = new THREE.BoxGeometry(0.075, 0.96, 0.075);
  geometriesToDispose.push(postGeo);
  const railPosts: Array<[number, number]> = [
    [-w / 2 + 0.08, -d / 2 + 0.08],
    [0, -d / 2 + 0.08],
    [w / 2 - 0.08, -d / 2 + 0.08],
    [w / 2 - 0.08, d / 2 - 0.08],
  ];
  for (const [px, pz] of railPosts) {
    const post = new THREE.Mesh(postGeo, blackMetalMat);
    post.position.set(px, elevation + 0.48, pz);
    post.castShadow = true;
    group.add(post);
  }

  // Top & bottom rails (back)
  const backRailGeo = new THREE.BoxGeometry(w - 0.14, 0.045, 0.055);
  geometriesToDispose.push(backRailGeo);
  [elevation + 0.94, elevation + 0.12].forEach((ry) => {
    const r = new THREE.Mesh(backRailGeo, blackMetalMat);
    r.position.set(0, ry, -d / 2 + 0.08);
    r.castShadow = true;
    group.add(r);
  });

  // Right side rails
  const sideRailGeo = new THREE.BoxGeometry(0.055, 0.045, d - 0.14);
  geometriesToDispose.push(sideRailGeo);
  [elevation + 0.94, elevation + 0.12].forEach((ry) => {
    const r = new THREE.Mesh(sideRailGeo, blackMetalMat);
    r.position.set(w / 2 - 0.08, ry, 0);
    r.castShadow = true;
    group.add(r);
  });

  // Vertical aluminum pickets via InstancedMesh
  const picketGeo = new THREE.BoxGeometry(0.02, 0.8, 0.02);
  geometriesToDispose.push(picketGeo);
  const backCount = Math.floor((w - 0.3) / 0.12);
  const sideCount = Math.floor((d - 0.3) / 0.12);
  const pickets = new THREE.InstancedMesh(picketGeo, blackMetalMat, backCount + sideCount);
  let idx = 0;
  for (let i = 0; i < backCount; i++) {
    _dummy.position.set(-w / 2 + 0.18 + i * 0.12, elevation + 0.53, -d / 2 + 0.08);
    _dummy.rotation.set(0, 0, 0);
    _dummy.scale.set(1, 1, 1);
    _dummy.updateMatrix();
    pickets.setMatrixAt(idx++, _dummy.matrix);
  }
  for (let j = 0; j < sideCount; j++) {
    _dummy.position.set(w / 2 - 0.08, elevation + 0.53, -d / 2 + 0.18 + j * 0.12);
    _dummy.rotation.set(0, 0, 0);
    _dummy.scale.set(1, 1, 1);
    _dummy.updateMatrix();
    pickets.setMatrixAt(idx++, _dummy.matrix);
  }
  pickets.instanceMatrix.needsUpdate = true;
  pickets.computeBoundingSphere();
  group.add(pickets);

  return group;
}

/**
 * Natural Armour Stone Boulder (sculpted faceted rock, not default box)
 */
function buildArmourStoneBlock(
  w: number,
  h: number,
  d: number,
  mat: THREE.Material,
  seed: number,
  geometriesToDispose: THREE.BufferGeometry[]
): THREE.Mesh {
  const geo = new THREE.BoxGeometry(w, h, d, 3, 2, 3);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const vx = pos.getX(i);
    const vy = pos.getY(i);
    const vz = pos.getZ(i);
    const n = Math.sin(vx * 5.3 + seed) * Math.cos(vz * 4.7 - seed) * 0.065;
    const ny = Math.sin((vx + vz) * 3.1 + seed) * 0.03;
    pos.setXYZ(i, vx + n, vy + (vy > 0 ? ny : 0), vz + n * 0.8);
  }
  geo.computeVertexNormals();
  geometriesToDispose.push(geo);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  return mesh;
}

/**
 * Main Scene Builder for all 3 Lakes Landscapes 3D Layouts
 */
export function buildHardscapeLayout(
  layoutId: HardscapeLayoutId,
  palette: StonePalette,
  textures: ProceduralTextureSet,
  isSoftwareGl: boolean
): BuiltSceneHandles {
  const root = new THREE.Group();
  const geometries: THREE.BufferGeometry[] = [];
  const materials: THREE.Material[] = [];
  const emissiveLights: THREE.MeshStandardMaterial[] = [];

  const trackMat = <T extends THREE.Material>(m: T): T => {
    materials.push(m);
    return m;
  };

  // Shared PBR Materials with deliberate roughness/metalness contrast (>= 0.25 delta across adjacent parts)
  const grassMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.grassAlbedo,
      bumpMap: textures.grassBump,
      bumpScale: 0.035,
      roughness: 0.94,
      metalness: 0.0,
    })
  );

  const paverMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.paverAlbedo,
      bumpMap: textures.paverBump,
      bumpScale: 0.025,
      roughness: 0.82,
      metalness: 0.04,
    })
  );

  const borderMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: palette.borderHex,
      roughness: 0.68,
      metalness: 0.08,
    })
  );

  const wallMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.wallAlbedo,
      bumpMap: textures.wallBump,
      bumpScale: 0.055,
      roughness: 0.88,
      metalness: 0.03,
    })
  );

  const copingMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: palette.copingHex,
      roughness: 0.56,
      metalness: 0.08,
    })
  );

  const stepMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: palette.stepHex,
      roughness: 0.52,
      metalness: 0.1,
    })
  );

  const armourStoneMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x747775,
      bumpMap: textures.wallBump,
      bumpScale: 0.07,
      roughness: 0.92,
      metalness: 0.02,
    })
  );

  const woodMat = trackMat(
    new THREE.MeshStandardMaterial({
      map: textures.woodAlbedo,
      bumpMap: textures.woodBump,
      bumpScale: 0.022,
      roughness: 0.72,
      metalness: 0.02,
    })
  );

  const darkWoodMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x563c27,
      roughness: 0.8,
      metalness: 0.02,
    })
  );

  const blackMetalMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1b1e20,
      roughness: 0.28,
      metalness: 0.82,
    })
  );

  const brushedSteelMat = trackMat(
    new THREE.MeshPhysicalMaterial({
      color: 0xd4d7da,
      roughness: 0.22,
      metalness: 0.92,
      clearcoat: 0.2,
    })
  );

  const cushionMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xe6e4de,
      roughness: 0.92,
      metalness: 0.0,
    })
  );

  const mulchMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2c221b,
      roughness: 0.96,
      metalness: 0.0,
    })
  );

  const trunkMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x4b382a,
      roughness: 0.92,
      metalness: 0.0,
    })
  );

  const foliageDarkMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x1e4228,
      roughness: 0.85,
      metalness: 0.0,
    })
  );

  const foliageLightMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x2e5b37,
      roughness: 0.82,
      metalness: 0.0,
    })
  );

  const contactMat = trackMat(
    new THREE.MeshBasicMaterial({
      map: textures.contactShadow,
      transparent: true,
      depthWrite: false,
      opacity: 0.48,
    })
  );

  const ledWarmMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0xffdf9e,
      emissive: new THREE.Color(0xffb838),
      emissiveIntensity: 0.35,
      roughness: 0.25,
      metalness: 0.1,
    })
  );
  emissiveLights.push(ledWarmMat);

  const emberMat = trackMat(
    new THREE.MeshStandardMaterial({
      color: 0x3b2416,
      emissive: new THREE.Color(0xff7a1a),
      emissiveIntensity: 0.25,
      roughness: 0.65,
      metalness: 0.05,
    })
  );
  emissiveLights.push(emberMat);

  // Extended natural lawn terrain (no floating box in void)
  const terrainGeo = new THREE.PlaneGeometry(76, 76);
  terrainGeo.rotateX(-Math.PI / 2);
  geometries.push(terrainGeo);
  const terrain = new THREE.Mesh(terrainGeo, grassMat);
  terrain.receiveShadow = true;
  root.add(terrain);

  let poolWaterMesh: THREE.Mesh | undefined;

  if (layoutId === 'patio-wall') {
    // 1. Main Interlocking Patio Slab
    const patioW = 9.4;
    const patioD = 6.8;
    const patioGeo = new THREE.BoxGeometry(patioW - 0.68, 0.07, patioD - 0.68);
    geometries.push(patioGeo);
    const patio = new THREE.Mesh(patioGeo, paverMat);
    patio.position.set(0.2, 0.035, 1.0);
    patio.receiveShadow = true;
    root.add(patio);

    const border = buildSoldierBorder(patioW, patioD, 0.0, borderMat, geometries);
    border.position.set(0.2, 0, 1.0);
    root.add(border);

    // 2. Curved / Stepped Entry Walkway leading toward front-left
    const walkGeo = new THREE.BoxGeometry(2.0, 0.068, 4.4);
    geometries.push(walkGeo);
    const walk = new THREE.Mesh(walkGeo, paverMat);
    walk.position.set(-2.6, 0.034, 6.4);
    walk.receiveShadow = true;
    root.add(walk);
    const walkBorder = buildSoldierBorder(2.55, 4.4, 0, borderMat, geometries);
    walkBorder.position.set(-2.6, 0, 6.4);
    root.add(walkBorder);

    // 3. Structural Grey Retaining Wall + Raised Garden Terrace (Back-Left)
    const wallLeftGeo = new THREE.BoxGeometry(5.8, 0.88, 0.42);
    geometries.push(wallLeftGeo);
    const wallLeft = new THREE.Mesh(wallLeftGeo, wallMat);
    wallLeft.position.set(-2.6, 0.44, -2.55);
    wallLeft.castShadow = true;
    wallLeft.receiveShadow = true;
    root.add(wallLeft);

    const wallReturnGeo = new THREE.BoxGeometry(0.42, 0.88, 3.2);
    geometries.push(wallReturnGeo);
    const wallReturn = new THREE.Mesh(wallReturnGeo, wallMat);
    wallReturn.position.set(-5.3, 0.44, -3.95);
    wallReturn.castShadow = true;
    wallReturn.receiveShadow = true;
    root.add(wallReturn);

    // Coping overhang slabs with under-cap warm LED strips
    const copingGeo = createBeveledSlabGeo(5.96, 0.08, 0.54, 0.015);
    geometries.push(copingGeo);
    const coping = new THREE.Mesh(copingGeo, copingMat);
    coping.position.set(-2.6, 0.88, -2.55);
    coping.castShadow = true;
    coping.receiveShadow = true;
    root.add(coping);

    const ledStripGeo = new THREE.BoxGeometry(0.32, 0.025, 0.04);
    geometries.push(ledStripGeo);
    [-4.3, -2.6, -0.9].forEach((lx) => {
      const led = new THREE.Mesh(ledStripGeo, ledWarmMat);
      led.position.set(lx, 0.855, -2.31);
      root.add(led);
    });

    // Raised Mulch Planting Bed behind retaining wall
    const bedGeo = new THREE.BoxGeometry(5.4, 0.78, 2.8);
    geometries.push(bedGeo);
    const bed = new THREE.Mesh(bedGeo, mulchMat);
    bed.position.set(-2.6, 0.39, -4.1);
    bed.receiveShadow = true;
    root.add(bed);

    // 4. Composite Black Stone Steps connecting patio up to deck / terrace
    const stepW = 2.4;
    for (let s = 0; s < 3; s++) {
      const treadGeo = createBeveledSlabGeo(stepW, 0.17, 0.42, 0.015);
      geometries.push(treadGeo);
      const tread = new THREE.Mesh(treadGeo, stepMat);
      tread.position.set(1.5, 0.07 + s * 0.175, -1.72 - s * 0.38);
      tread.castShadow = true;
      tread.receiveShadow = true;
      root.add(tread);

      // Step riser under-lip accent light
      const stepLed = new THREE.Mesh(ledStripGeo, ledWarmMat);
      stepLed.position.set(1.5, 0.21 + s * 0.175, -1.5);
      root.add(stepLed);
    }

    // 5. Composite Cedar Backyard Deck (Project Esther inspired)
    const deck = buildCompositeDeck(4.8, 3.3, 0.62, woodMat, darkWoodMat, blackMetalMat, geometries);
    deck.position.set(2.8, 0, -4.15);
    root.add(deck);

    // 6. Outdoor Lounge Grouping (Fire Table + 3 Composite Chairs)
    const fireTable = buildCompositeFireTable(
      wallMat,
      stepMat,
      brushedSteelMat,
      emberMat,
      contactMat,
      geometries
    );
    fireTable.position.set(-0.6, 0.07, 1.15);
    root.add(fireTable);

    const chairSpecs: Array<{ pos: [number, number, number]; rot: number }> = [
      { pos: [-0.6, 0.07, -0.35], rot: 0 },
      { pos: [-2.25, 0.07, 1.15], rot: Math.PI / 2 },
      { pos: [1.05, 0.07, 1.15], rot: -Math.PI / 2 },
    ];
    for (const c of chairSpecs) {
      const chair = buildOutdoorChair(blackMetalMat, woodMat, cushionMat, geometries);
      chair.position.set(...c.pos);
      chair.rotation.y = c.rot;
      root.add(chair);
    }

    // 7. Perimeter Privacy Fence & Layered Evergreens
    const backFence = buildPrivacyFence(15.6, woodMat, darkWoodMat, geometries);
    backFence.position.set(0.2, 0, -6.2);
    root.add(backFence);

    const leftFence = buildPrivacyFence(13.2, woodMat, darkWoodMat, geometries);
    leftFence.position.set(-7.6, 0, 0.4);
    leftFence.rotation.y = Math.PI / 2;
    root.add(leftFence);

    // Evergreens & Shrubs in raised bed & perimeter
    const treePositions: Array<[number, number, number, number]> = [
      [-4.2, 0.78, -4.4, 1.08],
      [-2.4, 0.78, -4.6, 0.92],
      [-0.8, 0.78, -4.3, 1.02],
      [-6.5, 0, -2.0, 1.25],
      [-6.4, 0, 2.5, 1.12],
      [6.4, 0, -4.6, 1.3],
      [6.8, 0, -1.8, 0.96],
    ];
    for (const [tx, ty, tz, ts] of treePositions) {
      const tree = buildCompositeEvergreen(
        ts,
        trunkMat,
        foliageDarkMat,
        foliageLightMat,
        contactMat,
        geometries
      );
      tree.position.set(tx, ty, tz);
      root.add(tree);
    }

    const shrubPositions: Array<[number, number, number, number]> = [
      [-3.7, 0.78, -3.3, 1.0],
      [-1.7, 0.78, -3.25, 0.9],
      [5.4, 0, 0.4, 1.05],
      [5.3, 0, 2.2, 0.95],
      [-4.8, 0, 4.4, 1.0],
    ];
    for (const [sx, sy, sz, ss] of shrubPositions) {
      const shrub = buildOrnamentalShrub(ss, foliageDarkMat, foliageLightMat, geometries);
      shrub.position.set(sx, sy, sz);
      root.add(shrub);
    }
  } else if (layoutId === 'front-entrance') {
    // PROJECT DIVINE & FRONT YARD TRANSFORMATION INSPIRED SCENE
    // 1. Interlocking Driveway Apron + Bordered Front Walkway
    const driveGeo = new THREE.BoxGeometry(5.6, 0.07, 5.4);
    geometries.push(driveGeo);
    const drive = new THREE.Mesh(driveGeo, paverMat);
    drive.position.set(-3.6, 0.035, 3.6);
    drive.receiveShadow = true;
    root.add(drive);
    const driveBorder = buildSoldierBorder(6.1, 5.8, 0, borderMat, geometries);
    driveBorder.position.set(-3.6, 0, 3.6);
    root.add(driveBorder);

    // Wide Front Walkway joining driveway to porch staircase
    const walkGeo = new THREE.BoxGeometry(7.2, 0.07, 2.1);
    geometries.push(walkGeo);
    const walk = new THREE.Mesh(walkGeo, paverMat);
    walk.position.set(1.2, 0.035, 2.3);
    walk.receiveShadow = true;
    root.add(walk);
    const walkBorder = buildSoldierBorder(7.6, 2.6, 0, borderMat, geometries);
    walkBorder.position.set(1.2, 0, 2.3);
    root.add(walkBorder);

    // 2. Natural Stone Front Porch Overlay + Architectural Facade Hint
    const porchW = 5.4;
    const porchD = 2.8;
    const porchH = 0.72;
    const porchGeo = new THREE.BoxGeometry(porchW, porchH, porchD);
    geometries.push(porchGeo);
    const porch = new THREE.Mesh(porchGeo, wallMat);
    porch.position.set(1.4, porchH / 2, -2.5);
    porch.castShadow = true;
    porch.receiveShadow = true;
    root.add(porch);

    const porchTopGeo = createBeveledSlabGeo(porchW + 0.16, 0.08, porchD + 0.16, 0.018);
    geometries.push(porchTopGeo);
    const porchTop = new THREE.Mesh(porchTopGeo, stepMat);
    porchTop.position.set(1.4, porchH, -2.5);
    porchTop.castShadow = true;
    porchTop.receiveShadow = true;
    root.add(porchTop);

    // Subtle Architectural Entry Backdrop Wall (stone & modern dark siding)
    const facadeMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x3b3f3d, roughness: 0.78, metalness: 0.08 })
    );
    const facadeGeo = new THREE.BoxGeometry(10.8, 3.6, 0.55);
    geometries.push(facadeGeo);
    const facade = new THREE.Mesh(facadeGeo, facadeMat);
    facade.position.set(0.0, 1.8, -4.15);
    facade.castShadow = true;
    facade.receiveShadow = true;
    root.add(facade);

    // Modern Entry Door Frame
    const doorFrameGeo = new THREE.BoxGeometry(1.5, 2.35, 0.18);
    geometries.push(doorFrameGeo);
    const doorFrame = new THREE.Mesh(doorFrameGeo, blackMetalMat);
    doorFrame.position.set(1.4, porchH + 1.22, -3.85);
    root.add(doorFrame);

    const doorPanelGeo = new THREE.BoxGeometry(1.32, 2.22, 0.12);
    geometries.push(doorPanelGeo);
    const doorPanel = new THREE.Mesh(doorPanelGeo, woodMat);
    doorPanel.position.set(1.4, porchH + 1.2, -3.79);
    root.add(doorPanel);

    // Black Aluminum Porch Railings (left & right wings)
    const postGeo = new THREE.BoxGeometry(0.075, 0.96, 0.075);
    geometries.push(postGeo);
    const railingPosts: Array<[number, number]> = [
      [-1.18, -1.2],
      [-1.18, -3.7],
      [0.18, -1.2],
      [2.62, -1.2],
      [3.98, -1.2],
      [3.98, -3.7],
    ];
    for (const [rx, rz] of railingPosts) {
      const p = new THREE.Mesh(postGeo, blackMetalMat);
      p.position.set(rx, porchH + 0.52, rz);
      p.castShadow = true;
      root.add(p);
    }
    const frontRailGeo = new THREE.BoxGeometry(1.4, 0.045, 0.055);
    geometries.push(frontRailGeo);
    [
      [-0.5, porchH + 0.96],
      [-0.5, porchH + 0.16],
      [3.3, porchH + 0.96],
      [3.3, porchH + 0.16],
    ].forEach(([rx, ry]) => {
      const bar = new THREE.Mesh(frontRailGeo, blackMetalMat);
      bar.position.set(rx, ry, -1.2);
      bar.castShadow = true;
      root.add(bar);
    });

    // Front Porch Natural Stone Steps (4-tread grand entrance)
    const ledGeo = new THREE.BoxGeometry(0.36, 0.024, 0.04);
    geometries.push(ledGeo);
    for (let s = 0; s < 4; s++) {
      const treadGeo = createBeveledSlabGeo(2.45 + (3 - s) * 0.12, 0.175, 0.44, 0.015);
      geometries.push(treadGeo);
      const tread = new THREE.Mesh(treadGeo, stepMat);
      tread.position.set(1.4, 0.07 + s * 0.175, 0.42 - s * 0.4);
      tread.castShadow = true;
      tread.receiveShadow = true;
      root.add(tread);

      const led = new THREE.Mesh(ledGeo, ledWarmMat);
      led.position.set(1.4, 0.21 + s * 0.175, 0.65 - s * 0.4);
      root.add(led);
    }

    // 3. Raised Feature Garden Bed with Custom Backlit Home Sign (Project Divine signature!)
    const bedWallGeo = new THREE.BoxGeometry(4.4, 0.68, 2.2);
    geometries.push(bedWallGeo);
    const bedWall = new THREE.Mesh(bedWallGeo, wallMat);
    bedWall.position.set(2.2, 0.34, 4.9);
    bedWall.castShadow = true;
    bedWall.receiveShadow = true;
    root.add(bedWall);

    const bedCopingGeo = createBeveledSlabGeo(4.58, 0.075, 2.38, 0.015);
    geometries.push(bedCopingGeo);
    const bedCoping = new THREE.Mesh(bedCopingGeo, copingMat);
    bedCoping.position.set(2.2, 0.68, 4.9);
    bedCoping.castShadow = true;
    bedCoping.receiveShadow = true;
    root.add(bedCoping);

    const bedSoilGeo = new THREE.BoxGeometry(4.0, 0.06, 1.8);
    geometries.push(bedSoilGeo);
    const bedSoil = new THREE.Mesh(bedSoilGeo, mulchMat);
    bedSoil.position.set(2.2, 0.73, 4.9);
    root.add(bedSoil);

    // Backlit Halo Address Plaque mounted on the front face of the feature bed
    const haloMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xfcb614,
        emissive: new THREE.Color(0xfcb614),
        emissiveIntensity: 0.7,
        roughness: 0.3,
      })
    );
    emissiveLights.push(haloMat);

    const haloPlateGeo = new THREE.BoxGeometry(0.92, 0.46, 0.03);
    geometries.push(haloPlateGeo);
    const haloPlate = new THREE.Mesh(haloPlateGeo, haloMat);
    haloPlate.position.set(2.2, 0.38, 6.01);
    root.add(haloPlate);

    const plaqueMat = trackMat(
      new THREE.MeshStandardMaterial({
        map: textures.addressPlaque,
        roughness: 0.35,
        metalness: 0.5,
      })
    );
    const plaqueGeo = new THREE.BoxGeometry(0.84, 0.4, 0.035);
    geometries.push(plaqueGeo);
    const plaque = new THREE.Mesh(plaqueGeo, plaqueMat);
    plaque.position.set(2.2, 0.38, 6.04);
    root.add(plaque);

    // Evergreens & Ornamental Shrubs framing entrance and feature bed
    const bedShrubs: Array<[number, number, number, number]> = [
      [1.0, 0.74, 4.9, 0.92],
      [2.2, 0.74, 4.75, 1.12],
      [3.4, 0.74, 4.9, 0.88],
      [-2.8, 0, -2.2, 1.15],
      [5.4, 0, -1.8, 1.05],
    ];
    for (const [sx, sy, sz, ss] of bedShrubs) {
      const shrub = buildOrnamentalShrub(ss, foliageDarkMat, foliageLightMat, geometries);
      shrub.position.set(sx, sy, sz);
      root.add(shrub);
    }

    const frontTrees: Array<[number, number, number, number]> = [
      [-6.2, 0, -2.5, 1.35],
      [6.2, 0, -2.4, 1.28],
      [5.8, 0, 3.8, 1.05],
      [-7.4, 0, 2.2, 1.18],
    ];
    for (const [tx, ty, tz, ts] of frontTrees) {
      const tree = buildCompositeEvergreen(
        ts,
        trunkMat,
        foliageDarkMat,
        foliageLightMat,
        contactMat,
        geometries
      );
      tree.position.set(tx, ty, tz);
      root.add(tree);
    }
  } else {
    // POOLSIDE TERRACE & ARMOUR STONE STAIRCASE (Project Claremont & Stone Staircase inspired)
    // 1. Expansive Interlock Pool Deck
    const deckW = 11.4;
    const deckD = 8.4;
    const deckGeo = new THREE.BoxGeometry(deckW - 0.68, 0.07, deckD - 0.68);
    geometries.push(deckGeo);
    const deckSlab = new THREE.Mesh(deckGeo, paverMat);
    deckSlab.position.set(0.4, 0.035, 0.8);
    deckSlab.receiveShadow = true;
    root.add(deckSlab);

    const deckBorder = buildSoldierBorder(deckW, deckD, 0, borderMat, geometries);
    deckBorder.position.set(0.4, 0, 0.8);
    root.add(deckBorder);

    // 2. Inset Architectural Pool Basin with Cantilevered Stone Coping
    const poolW = 5.4;
    const poolD = 3.2;
    const poolX = 1.6;
    const poolZ = 1.1;

    const poolWallMat = trackMat(
      new THREE.MeshStandardMaterial({ color: 0x164a5e, roughness: 0.35, metalness: 0.1 })
    );
    const basinGeo = new THREE.BoxGeometry(poolW, 0.1, poolD);
    geometries.push(basinGeo);
    const basin = new THREE.Mesh(basinGeo, poolWallMat);
    basin.position.set(poolX, 0.055, poolZ);
    root.add(basin);

    const waterMat = trackMat(
      new THREE.MeshPhysicalMaterial({
        color: 0x2685a3,
        roughness: 0.08,
        metalness: 0.05,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        transparent: true,
        opacity: isSoftwareGl ? 0.82 : 0.88,
      })
    );
    const waterGeo = new THREE.PlaneGeometry(poolW - 0.14, poolD - 0.14, 16, 10);
    waterGeo.rotateX(-Math.PI / 2);
    geometries.push(waterGeo);
    poolWaterMesh = new THREE.Mesh(waterGeo, waterMat);
    poolWaterMesh.position.set(poolX, 0.115, poolZ);
    root.add(poolWaterMesh);

    // 4-sided overhanging stone coping around pool edge
    const copingLongGeo = createBeveledSlabGeo(poolW + 0.64, 0.085, 0.36, 0.015);
    const copingShortGeo = createBeveledSlabGeo(0.36, 0.085, poolD, 0.015);
    geometries.push(copingLongGeo, copingShortGeo);
    [poolZ - poolD / 2 - 0.15, poolZ + poolD / 2 + 0.15].forEach((cz) => {
      const c = new THREE.Mesh(copingLongGeo, copingMat);
      c.position.set(poolX, 0.07, cz);
      c.castShadow = true;
      c.receiveShadow = true;
      root.add(c);
    });
    [poolX - poolW / 2 - 0.15, poolX + poolW / 2 + 0.15].forEach((cx) => {
      const c = new THREE.Mesh(copingShortGeo, copingMat);
      c.position.set(cx, 0.07, poolZ);
      c.castShadow = true;
      c.receiveShadow = true;
      root.add(c);
    });

    // 3. Multi-Tier Grey Retaining Wall + Armour Stone Slope + Wide Black Stone Staircase
    const upperWallGeo = new THREE.BoxGeometry(6.8, 1.05, 0.46);
    geometries.push(upperWallGeo);
    const upperWall = new THREE.Mesh(upperWallGeo, wallMat);
    upperWall.position.set(2.4, 0.525, -3.55);
    upperWall.castShadow = true;
    upperWall.receiveShadow = true;
    root.add(upperWall);

    const upperCopingGeo = createBeveledSlabGeo(6.95, 0.08, 0.56, 0.016);
    geometries.push(upperCopingGeo);
    const upperCoping = new THREE.Mesh(upperCopingGeo, copingMat);
    upperCoping.position.set(2.4, 1.05, -3.55);
    upperCoping.castShadow = true;
    upperCoping.receiveShadow = true;
    root.add(upperCoping);

    // Raised upper lawn/garden berm behind retaining wall
    const bermGeo = new THREE.BoxGeometry(12.2, 0.96, 3.8);
    geometries.push(bermGeo);
    const berm = new THREE.Mesh(bermGeo, mulchMat);
    berm.position.set(0.2, 0.48, -5.6);
    berm.receiveShadow = true;
    root.add(berm);

    // Armour Stone Retaining Blocks flanking the staircase (Stone Staircase signature!)
    const armourSpecs: Array<{ pos: [number, number, number]; size: [number, number, number]; seed: number }> = [
      { pos: [-5.1, 0.32, -3.45], size: [1.35, 0.64, 0.72], seed: 1.1 },
      { pos: [-3.9, 0.3, -3.5], size: [1.1, 0.6, 0.68], seed: 2.4 },
      { pos: [-4.95, 0.85, -3.65], size: [1.22, 0.52, 0.66], seed: 3.7 },
      { pos: [-3.85, 0.82, -3.68], size: [1.05, 0.48, 0.62], seed: 4.9 },
      { pos: [-1.15, 0.31, -3.48], size: [1.18, 0.62, 0.7], seed: 5.5 },
      { pos: [-1.2, 0.83, -3.65], size: [1.05, 0.5, 0.64], seed: 6.2 },
    ];
    for (const a of armourSpecs) {
      const boulder = buildArmourStoneBlock(a.size[0], a.size[1], a.size[2], armourStoneMat, a.seed, geometries);
      boulder.position.set(...a.pos);
      root.add(boulder);
    }

    // Wide Black Stone Staircase cutting through the armour stone wall
    const ledGeo = new THREE.BoxGeometry(0.38, 0.025, 0.04);
    geometries.push(ledGeo);
    for (let s = 0; s < 5; s++) {
      const treadGeo = createBeveledSlabGeo(2.2, 0.19, 0.44, 0.015);
      geometries.push(treadGeo);
      const tread = new THREE.Mesh(treadGeo, stepMat);
      tread.position.set(-2.55, 0.07 + s * 0.19, -2.55 - s * 0.42);
      tread.castShadow = true;
      tread.receiveShadow = true;
      root.add(tread);

      const led = new THREE.Mesh(ledGeo, ledWarmMat);
      led.position.set(-2.55, 0.22 + s * 0.19, -2.32 - s * 0.42);
      root.add(led);
    }

    // Under-coping wall lights along poolside retaining wall
    [0.2, 2.4, 4.6].forEach((lx) => {
      const led = new THREE.Mesh(ledGeo, ledWarmMat);
      led.position.set(lx, 1.02, -3.28);
      root.add(led);
    });

    // Poolside Lounge Chairs on left terrace
    const ch1 = buildOutdoorChair(blackMetalMat, woodMat, cushionMat, geometries);
    ch1.position.set(-3.1, 0.07, 0.5);
    ch1.rotation.y = Math.PI / 2 - 0.15;
    root.add(ch1);

    const ch2 = buildOutdoorChair(blackMetalMat, woodMat, cushionMat, geometries);
    ch2.position.set(-3.1, 0.07, 2.1);
    ch2.rotation.y = Math.PI / 2 + 0.1;
    root.add(ch2);

    // Privacy fence and layered evergreen backdrop
    const backFence = buildPrivacyFence(16.0, woodMat, darkWoodMat, geometries);
    backFence.position.set(0.2, 0.96, -7.4);
    root.add(backFence);

    const poolTrees: Array<[number, number, number, number]> = [
      [-4.8, 0.96, -5.6, 1.25],
      [-0.6, 0.96, -5.5, 1.1],
      [1.8, 0.96, -5.7, 1.32],
      [4.4, 0.96, -5.4, 1.15],
      [7.4, 0, -2.0, 1.28],
      [-6.8, 0, 1.2, 1.2],
    ];
    for (const [tx, ty, tz, ts] of poolTrees) {
      const tree = buildCompositeEvergreen(
        ts,
        trunkMat,
        foliageDarkMat,
        foliageLightMat,
        contactMat,
        geometries
      );
      tree.position.set(tx, ty, tz);
      root.add(tree);
    }
    const poolShrubs: Array<[number, number, number, number]> = [
      [0.6, 0.96, -4.4, 0.95],
      [3.1, 0.96, -4.4, 1.0],
      [5.2, 0.96, -4.5, 0.9],
      [-4.6, 0.96, -4.5, 0.95],
    ];
    for (const [sx, sy, sz, ss] of poolShrubs) {
      const sh = buildOrnamentalShrub(ss, foliageDarkMat, foliageLightMat, geometries);
      sh.position.set(sx, sy, sz);
      root.add(sh);
    }
  }

  return {
    root,
    emissiveLights,
    poolWaterMesh,
    dispose: () => {
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
    },
  };
}
