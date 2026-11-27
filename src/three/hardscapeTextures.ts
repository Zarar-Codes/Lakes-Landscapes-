import * as THREE from 'three';

export type StoneFinishId = 'charcoal-grey' | 'natural-limestone' | 'warm-cobble';

export interface StonePalette {
  id: StoneFinishId;
  label: string;
  paverBase: string;
  paverVarA: string;
  paverVarB: string;
  jointColor: string;
  borderHex: number;
  wallHex: number;
  stepHex: number;
  copingHex: number;
}

export const STONE_PALETTES: Record<StoneFinishId, StonePalette> = {
  'charcoal-grey': {
    id: 'charcoal-grey',
    label: 'Grey & Charcoal',
    paverBase: '#8a8e91',
    paverVarA: '#7a7f83',
    paverVarB: '#989ca0',
    jointColor: '#4a4e52',
    borderHex: 0x26292c,
    wallHex: 0x7b8084,
    stepHex: 0x232629,
    copingHex: 0x3b3f44,
  },
  'natural-limestone': {
    id: 'natural-limestone',
    label: 'Natural Limestone',
    paverBase: '#b8b4aa',
    paverVarA: '#a7a298',
    paverVarB: '#c5c1b7',
    jointColor: '#726e65',
    borderHex: 0x4b4a46,
    wallHex: 0x9b968c,
    stepHex: 0x3a3b3c,
    copingHex: 0x8a857b,
  },
  'warm-cobble': {
    id: 'warm-cobble',
    label: 'Warm Cobble',
    paverBase: '#9a8b7d',
    paverVarA: '#87786a',
    paverVarB: '#ac9d8f',
    jointColor: '#544a42',
    borderHex: 0x2d2926,
    wallHex: 0x85796e,
    stepHex: 0x2a2725,
    copingHex: 0x5c534b,
  },
};

export interface ProceduralTextureSet {
  paverAlbedo: THREE.CanvasTexture;
  paverBump: THREE.CanvasTexture;
  wallAlbedo: THREE.CanvasTexture;
  wallBump: THREE.CanvasTexture;
  woodAlbedo: THREE.CanvasTexture;
  woodBump: THREE.CanvasTexture;
  grassAlbedo: THREE.CanvasTexture;
  grassBump: THREE.CanvasTexture;
  contactShadow: THREE.CanvasTexture;
  addressPlaque: THREE.CanvasTexture;
  dispose: () => void;
}

function seededRand(seed: number): () => number {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function createCanvas(size: number): [HTMLCanvasElement, CanvasRenderingContext2D] {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  return [canvas, ctx];
}

function configureTexture(
  canvas: HTMLCanvasElement,
  isColor: boolean,
  repeatX: number,
  repeatY: number,
  maxAniso: number
): THREE.CanvasTexture {
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.anisotropy = maxAniso;
  tex.colorSpace = isColor ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function createHardscapeTextures(
  palette: StonePalette,
  maxAniso: number
): ProceduralTextureSet {
  const rand = seededRand(4021);

  // 1. Interlocking Modular Ashlar Paver Albedo + Bump
  const [pCanvas, pCtx] = createCanvas(512);
  const [pbCanvas, pbCtx] = createCanvas(512);
  pCtx.fillStyle = palette.jointColor;
  pCtx.fillRect(0, 0, 512, 512);
  pbCtx.fillStyle = '#222222';
  pbCtx.fillRect(0, 0, 512, 512);

  const tiles: Array<[number, number, number, number]> = [
    [0, 0, 170, 128],
    [170, 0, 128, 128],
    [298, 0, 214, 128],
    [0, 128, 128, 128],
    [128, 128, 214, 128],
    [342, 128, 170, 128],
    [0, 256, 214, 128],
    [214, 256, 170, 128],
    [384, 256, 128, 128],
    [0, 384, 170, 128],
    [170, 384, 172, 128],
    [342, 384, 170, 128],
  ];

  const tones = [palette.paverBase, palette.paverVarA, palette.paverVarB];
  for (const [x, y, w, h] of tiles) {
    const pad = 4;
    const fill = tones[Math.floor(rand() * tones.length)];
    pCtx.fillStyle = fill;
    pCtx.fillRect(x + pad, y + pad, w - pad * 2, h - pad * 2);

    // Subtle stone fleck noise
    for (let i = 0; i < 65; i++) {
      const gx = x + pad + rand() * (w - pad * 2);
      const gy = y + pad + rand() * (h - pad * 2);
      const bright = rand() > 0.5;
      pCtx.fillStyle = bright ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.07)';
      pCtx.fillRect(gx, gy, 2 + rand() * 3, 2 + rand() * 3);
    }

    // Bevel highlight on bump map
    pbCtx.fillStyle = '#c8c8c8';
    pbCtx.fillRect(x + pad, y + pad, w - pad * 2, h - pad * 2);
    pbCtx.strokeStyle = '#909090';
    pbCtx.lineWidth = 3;
    pbCtx.strokeRect(x + pad + 1.5, y + pad + 1.5, w - pad * 2 - 3, h - pad * 2 - 3);
  }

  const paverAlbedo = configureTexture(pCanvas, true, 4.5, 3.5, maxAniso);
  const paverBump = configureTexture(pbCanvas, false, 4.5, 3.5, maxAniso);

  // 2. Split-Face Retaining Wall Stone Albedo + Bump
  const [wCanvas, wCtx] = createCanvas(512);
  const [wbCanvas, wbCtx] = createCanvas(512);
  wCtx.fillStyle = '#3d4145';
  wCtx.fillRect(0, 0, 512, 512);
  wbCtx.fillStyle = '#1d1d1d';
  wbCtx.fillRect(0, 0, 512, 512);

  const rows = 6;
  const rowH = 512 / rows;
  for (let r = 0; r < rows; r++) {
    const offset = (r % 2) * 85;
    let cx = -offset;
    while (cx < 512) {
      const bw = 128 + Math.floor(rand() * 2) * 64;
      const tone = tones[Math.floor(rand() * tones.length)];
      wCtx.fillStyle = tone;
      wCtx.fillRect(cx + 3, r * rowH + 3, bw - 6, rowH - 6);
      wbCtx.fillStyle = '#bcbcbc';
      wbCtx.fillRect(cx + 3, r * rowH + 3, bw - 6, rowH - 6);

      // Chiseled split-face striation
      for (let s = 0; s < 24; s++) {
        const sx = cx + 6 + rand() * (bw - 12);
        const sy = r * rowH + 6 + rand() * (rowH - 12);
        wCtx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.11)';
        wCtx.fillRect(sx, sy, 8 + rand() * 14, 2 + rand() * 3);
        wbCtx.fillStyle = rand() > 0.5 ? '#dedede' : '#7a7a7a';
        wbCtx.fillRect(sx, sy, 8 + rand() * 14, 2 + rand() * 3);
      }
      cx += bw;
    }
  }

  const wallAlbedo = configureTexture(wCanvas, true, 3, 1.2, maxAniso);
  const wallBump = configureTexture(wbCanvas, false, 3, 1.2, maxAniso);

  // 3. Architectural Cedar Decking Wood Grain
  const [wdCanvas, wdCtx] = createCanvas(512);
  const [wdbCanvas, wdbCtx] = createCanvas(512);
  wdCtx.fillStyle = '#8b6140';
  wdCtx.fillRect(0, 0, 512, 512);
  wdbCtx.fillStyle = '#999999';
  wdbCtx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 160; i++) {
    const y = rand() * 512;
    wdCtx.fillStyle = rand() > 0.5 ? 'rgba(55,32,16,0.18)' : 'rgba(182,136,92,0.14)';
    wdCtx.fillRect(0, y, 512, 1.5 + rand() * 3.5);
    wdbCtx.fillStyle = rand() > 0.5 ? '#757575' : '#b8b8b8';
    wdbCtx.fillRect(0, y, 512, 1.5 + rand() * 2.5);
  }
  const woodAlbedo = configureTexture(wdCanvas, true, 2, 2, maxAniso);
  const woodBump = configureTexture(wdbCanvas, false, 2, 2, maxAniso);

  // 4. Manicured Ontario Sod / Turf Grass
  const [gCanvas, gCtx] = createCanvas(512);
  const [gbCanvas, gbCtx] = createCanvas(512);
  gCtx.fillStyle = '#385d37';
  gCtx.fillRect(0, 0, 512, 512);
  gbCtx.fillStyle = '#808080';
  gbCtx.fillRect(0, 0, 512, 512);

  // Subtle mowing stripes
  for (let i = 0; i < 4; i++) {
    gCtx.fillStyle = i % 2 === 0 ? 'rgba(255,255,255,0.035)' : 'rgba(0,0,0,0.04)';
    gCtx.fillRect(i * 128, 0, 128, 512);
  }
  for (let i = 0; i < 3200; i++) {
    const gx = rand() * 512;
    const gy = rand() * 512;
    const shade = rand();
    gCtx.fillStyle =
      shade > 0.65 ? 'rgba(92,135,76,0.34)' : shade > 0.3 ? 'rgba(42,74,40,0.34)' : 'rgba(24,48,26,0.3)';
    gCtx.fillRect(gx, gy, 2, 4 + rand() * 4);
    gbCtx.fillStyle = shade > 0.5 ? '#a8a8a8' : '#585858';
    gbCtx.fillRect(gx, gy, 2, 4);
  }
  const grassAlbedo = configureTexture(gCanvas, true, 16, 16, maxAniso);
  const grassBump = configureTexture(gbCanvas, false, 16, 16, maxAniso);

  // 5. Soft Radial Contact Shadow Plane
  const [csCanvas, csCtx] = createCanvas(256);
  const grad = csCtx.createRadialGradient(128, 128, 18, 128, 128, 124);
  grad.addColorStop(0, 'rgba(6, 14, 9, 0.55)');
  grad.addColorStop(0.55, 'rgba(6, 14, 9, 0.22)');
  grad.addColorStop(1, 'rgba(6, 14, 9, 0.0)');
  csCtx.fillStyle = grad;
  csCtx.fillRect(0, 0, 256, 256);
  const contactShadow = new THREE.CanvasTexture(csCanvas);
  contactShadow.colorSpace = THREE.SRGBColorSpace;

  // 6. Backlit Modern Address Plaque Texture (Project Divine inspired)
  const [apCanvas, apCtx] = createCanvas(256);
  apCtx.fillStyle = '#181c1a';
  apCtx.fillRect(0, 0, 256, 256);
  apCtx.strokeStyle = '#FCB614';
  apCtx.lineWidth = 6;
  apCtx.strokeRect(18, 56, 220, 144);
  apCtx.fillStyle = '#f4f4f4';
  apCtx.font = '700 68px "Plus Jakarta Sans", sans-serif';
  apCtx.textAlign = 'center';
  apCtx.textBaseline = 'middle';
  apCtx.fillText('2021', 128, 128);
  const addressPlaque = new THREE.CanvasTexture(apCanvas);
  addressPlaque.colorSpace = THREE.SRGBColorSpace;
  addressPlaque.anisotropy = maxAniso;

  return {
    paverAlbedo,
    paverBump,
    wallAlbedo,
    wallBump,
    woodAlbedo,
    woodBump,
    grassAlbedo,
    grassBump,
    contactShadow,
    addressPlaque,
    dispose: () => {
      paverAlbedo.dispose();
      paverBump.dispose();
      wallAlbedo.dispose();
      wallBump.dispose();
      woodAlbedo.dispose();
      woodBump.dispose();
      grassAlbedo.dispose();
      grassBump.dispose();
      contactShadow.dispose();
      addressPlaque.dispose();
    },
  };
}
