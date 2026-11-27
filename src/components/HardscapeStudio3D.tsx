import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  ChevronDown,
  ChevronUp,
  Maximize2,
  Minimize2,
  RotateCcw,
  Sun,
  Sunset,
  Moon,
} from 'lucide-react';
import {
  createHardscapeTextures,
  STONE_PALETTES,
  StoneFinishId,
} from '../three/hardscapeTextures';
import {
  buildHardscapeLayout,
  BuiltSceneHandles,
  CAMERA_PRESETS,
  CameraPresetId,
  HardscapeLayoutId,
  LightingMoodId,
} from '../three/hardscapeScene';

interface HardscapeStudio3DProps {
  onRequestConsultation: (projectType: string) => void;
}

const LAYOUT_OPTIONS: Array<{
  id: HardscapeLayoutId;
  label: string;
  subtitle: string;
  consultType: string;
}> = [
  {
    id: 'patio-wall',
    label: 'Patio, Wall & Deck',
    subtitle: 'Interlock patio with charcoal border, raised retaining wall, stone steps & cedar deck',
    consultType: 'Interlocking patio or walkway',
  },
  {
    id: 'front-entrance',
    label: 'Front Entrance & Bed',
    subtitle: 'Driveway apron, bordered front walkway, natural stone porch overlay & backlit feature bed',
    consultType: 'Driveway or entrance',
  },
  {
    id: 'pool-terrace',
    label: 'Poolside & Armour Stone',
    subtitle: 'Pool surround patio, cantilevered stone coping, armour stone retaining wall & black steps',
    consultType: 'Retaining wall or natural stone',
  },
];

const CAMERA_OPTIONS: Array<{ id: CameraPresetId; label: string }> = [
  { id: 'overview', label: 'Overview' },
  { id: 'detail', label: 'Stonework' },
  { id: 'patio', label: 'Eye Level' },
  { id: 'plan', label: 'Plan View' },
];

const LIGHTING_CONFIGS: Record<
  LightingMoodId,
  {
    label: string;
    skyBg: number;
    fogColor: number;
    keyColor: number;
    keyIntensity: number;
    keyPos: [number, number, number];
    hemiSky: number;
    hemiGround: number;
    hemiIntensity: number;
    exposure: number;
    ledIntensity: number;
  }
> = {
  daylight: {
    label: 'Daylight',
    skyBg: 0xd9e3dc,
    fogColor: 0xd9e3dc,
    keyColor: 0xfff4e0,
    keyIntensity: 2.35,
    keyPos: [14, 19, 11],
    hemiSky: 0xd6e9ff,
    hemiGround: 0x4b5c49,
    hemiIntensity: 0.95,
    exposure: 1.08,
    ledIntensity: 0.25,
  },
  golden: {
    label: 'Golden Hour',
    skyBg: 0xdfd3c3,
    fogColor: 0xdfd3c3,
    keyColor: 0xffc478,
    keyIntensity: 2.55,
    keyPos: [-15, 9, 13],
    hemiSky: 0xffd7a8,
    hemiGround: 0x3b352d,
    hemiIntensity: 0.72,
    exposure: 1.04,
    ledIntensity: 1.4,
  },
  dusk: {
    label: 'Dusk Lights',
    skyBg: 0x16241d,
    fogColor: 0x16241d,
    keyColor: 0x8fb0d9,
    keyIntensity: 0.88,
    keyPos: [10, 14, -12],
    hemiSky: 0x3d5b7a,
    hemiGround: 0x162119,
    hemiIntensity: 0.55,
    exposure: 1.02,
    ledIntensity: 3.4,
  },
};

const _targetCamPos = new THREE.Vector3();
const _targetCtrlPos = new THREE.Vector3();

function detectSoftwareGl(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export const HardscapeStudio3D: React.FC<HardscapeStudio3DProps> = ({
  onRequestConsultation,
}) => {
  const [layout, setLayout] = useState<HardscapeLayoutId>('patio-wall');
  const [finish, setFinish] = useState<StoneFinishId>('charcoal-grey');
  const [lighting, setLighting] = useState<LightingMoodId>('daylight');
  const [cameraPreset, setCameraPreset] = useState<CameraPresetId>('overview');
  const [dockCollapsed, setDockCollapsed] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [webglError, setWebglError] = useState(false);

  const mountRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef({
    layout,
    finish,
    lighting,
    cameraPreset,
  });
  stateRef.current = { layout, finish, lighting, cameraPreset };

  // Mutable handles kept outside React render cycle so UI clicks never tear down WebGL
  const engineRef = useRef<{
    scene: THREE.Scene;
    camera: THREE.PerspectiveCamera;
    renderer: THREE.WebGLRenderer;
    controls: OrbitControls;
    keyLight: THREE.DirectionalLight;
    hemiLight: THREE.HemisphereLight;
    rimLight: THREE.DirectionalLight;
    currentBuilt: BuiltSceneHandles | null;
    currentTextures: ReturnType<typeof createHardscapeTextures> | null;
    isSoftwareGl: boolean;
    transitionActive: boolean;
    requestRender: () => void;
    rebuildGeometry: (layoutId: HardscapeLayoutId, finishId: StoneFinishId) => void;
    applyLighting: (mood: LightingMoodId) => void;
    flyToPreset: (layoutId: HardscapeLayoutId, presetId: CameraPresetId) => void;
  } | null>(null);

  // Initialize Three.js once on mount
  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = detectSoftwareGl();
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const width = container.clientWidth || 960;
    const height = container.clientHeight || 580;
    renderer.setSize(width, height, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    renderer.domElement.style.display = 'block';
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const initMood = LIGHTING_CONFIGS[stateRef.current.lighting];
    scene.background = new THREE.Color(initMood.skyBg);
    scene.fog = new THREE.Fog(initMood.fogColor, 20, 48);

    // Mandatory RoomEnvironment IBL for realistic stone/steel PBR reflections
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envRT = pmremGenerator.fromScene(new RoomEnvironment(), 0.04);
    scene.environment = envRT.texture;
    pmremGenerator.dispose();

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.2, 120);
    const initialCam = CAMERA_PRESETS[stateRef.current.layout].overview;
    camera.position.set(...initialCam.position);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.target.set(...initialCam.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.07;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.minPolarAngle = 0.14;
    controls.minDistance = 4.5;
    controls.maxDistance = 26;
    controls.enablePan = true;
    controls.update();

    // Balanced 3-Point Outdoor Architectural Lighting Rig (1 shadow caster)
    const keyLight = new THREE.DirectionalLight(initMood.keyColor, initMood.keyIntensity);
    keyLight.position.set(...initMood.keyPos);
    keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.width = 2048;
    keyLight.shadow.mapSize.height = 2048;
    keyLight.shadow.camera.near = 2;
    keyLight.shadow.camera.far = 48;
    const d = 13;
    keyLight.shadow.camera.left = -d;
    keyLight.shadow.camera.right = d;
    keyLight.shadow.camera.top = d;
    keyLight.shadow.camera.bottom = -d;
    keyLight.shadow.bias = -0.0005;
    keyLight.shadow.normalBias = 0.025;
    scene.add(keyLight);

    const hemiLight = new THREE.HemisphereLight(
      initMood.hemiSky,
      initMood.hemiGround,
      initMood.hemiIntensity
    );
    scene.add(hemiLight);

    const rimLight = new THREE.DirectionalLight(0xc2d8cc, 0.45);
    rimLight.position.set(-12, 8, -14);
    scene.add(rimLight);

    // On-demand coalesced rendering loop with software-WebGL fence pacing
    let frameId = 0;
    let renderBusy = false;
    let renderDirty = false;
    let disposed = false;
    let lastTime = performance.now();

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (typeof gl.fenceSync !== 'function') {
        frameId = window.setTimeout(cb, 80);
        return;
      }
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = () => {
        if (disposed) {
          if (sync) gl.deleteSync(sync);
          return;
        }
        const state = sync && gl.getSyncParameter(sync, gl.SYNC_STATUS);
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function requestRender() {
      if (disposed) return;
      if (renderBusy) {
        renderDirty = true;
        return;
      }
      renderBusy = true;
      frameId = requestAnimationFrame(() => {
        if (disposed) return;
        renderDirty = false;
        const now = performance.now();
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        const eng = engineRef.current;
        let stillMoving = false;

        if (eng && eng.transitionActive) {
          const factor = isSoftwareGl ? 1 : 1 - Math.exp(-6.5 * dt);
          camera.position.lerp(_targetCamPos, factor);
          controls.target.lerp(_targetCtrlPos, factor);
          if (
            camera.position.distanceTo(_targetCamPos) < 0.03 &&
            controls.target.distanceTo(_targetCtrlPos) < 0.03
          ) {
            camera.position.copy(_targetCamPos);
            controls.target.copy(_targetCtrlPos);
            eng.transitionActive = false;
          } else {
            stillMoving = true;
          }
        }

        const damped = controls.update();
        if (damped && !isSoftwareGl) {
          stillMoving = true;
        }

        renderer.render(scene, camera);

        const done = () => {
          renderBusy = false;
          if (renderDirty || stillMoving) {
            requestRender();
          }
        };
        if (isSoftwareGl) afterDraw(done);
        else done();
      });
    }

    const applyLighting = (moodId: LightingMoodId) => {
      const cfg = LIGHTING_CONFIGS[moodId];
      (scene.background as THREE.Color).setHex(cfg.skyBg);
      if (scene.fog instanceof THREE.Fog) {
        scene.fog.color.setHex(cfg.fogColor);
      }
      keyLight.color.setHex(cfg.keyColor);
      keyLight.intensity = cfg.keyIntensity;
      keyLight.position.set(...cfg.keyPos);
      hemiLight.color.setHex(cfg.hemiSky);
      hemiLight.groundColor.setHex(cfg.hemiGround);
      hemiLight.intensity = cfg.hemiIntensity;
      renderer.toneMappingExposure = cfg.exposure;

      const built = engineRef.current?.currentBuilt;
      if (built) {
        built.emissiveLights.forEach((mat) => {
          mat.emissiveIntensity = cfg.ledIntensity;
        });
      }
      requestRender();
    };

    const rebuildGeometry = (layoutId: HardscapeLayoutId, finishId: StoneFinishId) => {
      const eng = engineRef.current;
      if (!eng) return;
      if (eng.currentBuilt) {
        scene.remove(eng.currentBuilt.root);
        eng.currentBuilt.dispose();
        eng.currentBuilt = null;
      }
      if (eng.currentTextures) {
        eng.currentTextures.dispose();
        eng.currentTextures = null;
      }

      const palette = STONE_PALETTES[finishId];
      const maxAniso = renderer.capabilities.getMaxAnisotropy();
      const textures = createHardscapeTextures(palette, maxAniso);
      const built = buildHardscapeLayout(layoutId, palette, textures, isSoftwareGl);

      eng.currentTextures = textures;
      eng.currentBuilt = built;
      scene.add(built.root);
      applyLighting(stateRef.current.lighting);
    };

    const flyToPreset = (layoutId: HardscapeLayoutId, presetId: CameraPresetId) => {
      const eng = engineRef.current;
      if (!eng) return;
      const spec = CAMERA_PRESETS[layoutId][presetId];
      _targetCamPos.set(...spec.position);
      _targetCtrlPos.set(...spec.target);
      eng.transitionActive = true;
      requestRender();
    };

    engineRef.current = {
      scene,
      camera,
      renderer,
      controls,
      keyLight,
      hemiLight,
      rimLight,
      currentBuilt: null,
      currentTextures: null,
      isSoftwareGl,
      transitionActive: false,
      requestRender,
      rebuildGeometry,
      applyLighting,
      flyToPreset,
    };

    // Cancel scripted flight immediately when user grabs the viewport
    const onControlStart = () => {
      if (engineRef.current) engineRef.current.transitionActive = false;
    };
    const onControlChange = () => requestRender();
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('change', onControlChange);

    // WebGL context loss guard
    const onContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);

    // Initial scene build
    rebuildGeometry(stateRef.current.layout, stateRef.current.finish);
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }
    requestRender();

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(200, Math.floor(entry.contentRect.width));
      const h = Math.max(200, Math.floor(entry.contentRect.height));
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      requestRender();
    });
    resizeObserver.observe(container);

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      resizeObserver.disconnect();
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('change', onControlChange);
      controls.dispose();
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);

      if (engineRef.current?.currentBuilt) {
        scene.remove(engineRef.current.currentBuilt.root);
        engineRef.current.currentBuilt.dispose();
      }
      if (engineRef.current?.currentTextures) {
        engineRef.current.currentTextures.dispose();
      }
      envRT.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
      engineRef.current = null;
    };
  }, []);

  // React to layout & finish changes without remounting WebGL
  useEffect(() => {
    const eng = engineRef.current;
    if (!eng) return;
    eng.rebuildGeometry(layout, finish);
  }, [layout, finish]);

  // React to lighting changes smoothly
  useEffect(() => {
    const eng = engineRef.current;
    if (!eng) return;
    eng.applyLighting(lighting);
  }, [lighting]);

  // React to camera preset changes smoothly
  useEffect(() => {
    const eng = engineRef.current;
    if (!eng) return;
    eng.flyToPreset(layout, cameraPreset);
  }, [layout, cameraPreset]);

  // Keyboard Escape exits fullscreen & 'H' toggles HUD
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isFullscreen]);

  const activeLayoutMeta = LAYOUT_OPTIONS.find((item) => item.id === layout)!;

  return (
    <section
      id="studio-3d"
      aria-labelledby="studio-3d-heading"
      className="bg-[#0D1912] text-[#F4F4F4] border-y border-white/10"
    >
      {/* Editorial Intro Header (outside canvas so 3D viewport remains 100% unobstructed) */}
      <div className="max-w-7xl mx-auto px-6 lg:px-10 pt-20 pb-10">
        <div className="grid lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono tracking-wider text-[#FCB614] mb-3">
              Interactive 3D Hardscape Preview
            </p>
            <h2
              id="studio-3d-heading"
              className="text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold tracking-tight text-white leading-[1.12]"
            >
              Visualise Stonework, Retaining Walls &amp; Layout Proportions.
            </h2>
          </div>
          <div className="lg:col-span-5 lg:pb-1">
            <p className="text-sm sm:text-base text-[#B7C9BE] leading-relaxed">
              Orbit around three outdoor construction layouts inspired by our completed work.
              Compare interlocking stone tones, test daylight against dusk step lighting, and bring
              your preferred direction into your free consultation.
            </p>
          </div>
        </div>
      </div>

      {/* Interactive 3D Viewport Container (Full-bleed when expanded, wide architectural frame inline) */}
      <div
        className={
          isFullscreen
            ? 'fixed inset-0 z-50 w-screen h-screen bg-[#0D1912]'
            : 'relative max-w-7xl mx-auto px-0 sm:px-6 lg:px-10 pb-20'
        }
      >
        <div
          className={
            isFullscreen
              ? 'relative w-full h-full overflow-hidden'
              : 'relative w-full h-[540px] sm:h-[620px] lg:h-[680px] sm:rounded-xl overflow-hidden border border-white/12 bg-[#14241B]'
          }
        >
          {/* Stable Isolated WebGL Canvas Mount */}
          {!webglError ? (
            <div
              ref={mountRef}
              className="w-full h-full cursor-grab active:cursor-grabbing"
              aria-label="Interactive 3D outdoor hardscape viewer — drag to orbit, scroll to zoom"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#14241B]">
              <img
                src="/src/assets/images/hero_patio_sm.webp"
                alt="Lakes Landscapes completed interlocking patio"
                className="w-full max-w-lg rounded-lg object-cover mb-5 opacity-90"
              />
              <p className="text-base font-medium text-white">
                3D hardware preview is currently unavailable on this browser.
              </p>
              <p className="text-sm text-[#B7C9BE] mt-1 max-w-md">
                Explore our completed project photographs below or book a free consultation directly with Olly.
              </p>
            </div>
          )}

          {/* Minimal Top-Left Scene Label (Static, zero pulsing dots, solid/rgba surface — no backdrop-filter over WebGL) */}
          <div className="pointer-events-none absolute top-4 left-4 right-4 flex items-start justify-between gap-4 z-10">
            <div className="pointer-events-auto bg-[#0D1912]/90 border border-white/15 rounded-lg px-4 py-2.5 max-w-md">
              <div className="flex items-center gap-2 text-xs text-[#B7C9BE]">
                <span className="font-medium text-white">{activeLayoutMeta.label}</span>
                <span aria-hidden="true">·</span>
                <span>{STONE_PALETTES[finish].label}</span>
                <span aria-hidden="true">·</span>
                <span>{LIGHTING_CONFIGS[lighting].label}</span>
              </div>
              <p className="text-xs text-[#B7C9BE]/90 mt-1 hidden sm:block">
                {activeLayoutMeta.subtitle}
              </p>
            </div>

            <div className="pointer-events-auto flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setCameraPreset('overview');
                  engineRef.current?.flyToPreset(layout, 'overview');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-[#0D1912]/90 hover:bg-[#00471C] border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                title="Reset camera angle"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Reset View</span>
              </button>
              <button
                type="button"
                onClick={() => setIsFullscreen((prev) => !prev)}
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-white bg-[#0D1912]/90 hover:bg-[#00471C] border border-white/15 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                title={isFullscreen ? 'Exit full screen' : 'Expand 3D viewer to full screen'}
              >
                {isFullscreen ? (
                  <>
                    <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Exit Full Screen</span>
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden sm:inline">Full Screen</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Unified Collapsible Bottom Control Dock (Zero side-panel occlusion, no backdrop-filter over WebGL) */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 w-[min(940px,94%)] z-20 flex flex-col items-center">
            <button
              type="button"
              onClick={() => setDockCollapsed((c) => !c)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-medium text-[#F4F4F4] bg-[#0D1912]/95 border border-white/15 border-b-0 rounded-t-lg hover:bg-[#14241B] transition-colors whitespace-nowrap cursor-pointer"
              aria-expanded={!dockCollapsed}
            >
              {dockCollapsed ? (
                <>
                  <ChevronUp className="w-3.5 h-3.5 text-[#FCB614]" aria-hidden="true" />
                  <span>Show Controls</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-3.5 h-3.5 text-[#FCB614]" aria-hidden="true" />
                  <span>Hide Controls</span>
                </>
              )}
            </button>

            {!dockCollapsed && (
              <div className="w-full bg-[#0D1912]/95 border border-white/15 rounded-xl px-4 py-3.5 shadow-2xl">
                <div className="flex flex-wrap items-center justify-between gap-x-5 gap-y-3">
                  {/* Layout Switcher */}
                  <div className="flex flex-col gap-1">
                    <span className="text-[11px] font-medium text-[#B7C9BE]">Layout Concept</span>
                    <div className="flex items-center gap-1 bg-[#14241B] p-1 rounded-lg border border-white/10">
                      {LAYOUT_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setLayout(opt.id);
                            setCameraPreset('overview');
                          }}
                          className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            layout === opt.id
                              ? 'bg-[#00471C] text-white'
                              : 'text-[#B7C9BE] hover:text-white'
                          }`}
                        >
                          {opt.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Stone Finish */}
                  <div className="flex flex-col gap-1">
                    <span className="text-[11px] font-medium text-[#B7C9BE]">Stone Tone</span>
                    <div className="flex items-center gap-1.5 bg-[#14241B] p-1 rounded-lg border border-white/10">
                      {(Object.keys(STONE_PALETTES) as StoneFinishId[]).map((id) => {
                        const p = STONE_PALETTES[id];
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setFinish(id)}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              finish === id
                                ? 'bg-white text-[#080808]'
                                : 'text-[#B7C9BE] hover:text-white'
                            }`}
                          >
                            <span
                              className="w-2.5 h-2.5 rounded-sm border border-black/25 shrink-0"
                              style={{ backgroundColor: p.paverBase }}
                              aria-hidden="true"
                            />
                            <span>{p.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Lighting Mood */}
                  <div className="flex flex-col gap-1">
                    <span className="text-[11px] font-medium text-[#B7C9BE]">Lighting</span>
                    <div className="flex items-center gap-1 bg-[#14241B] p-1 rounded-lg border border-white/10">
                      <button
                        type="button"
                        onClick={() => setLighting('daylight')}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          lighting === 'daylight'
                            ? 'bg-[#FCB614] text-[#080808]'
                            : 'text-[#B7C9BE] hover:text-white'
                        }`}
                      >
                        <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Day</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setLighting('golden')}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          lighting === 'golden'
                            ? 'bg-[#FCB614] text-[#080808]'
                            : 'text-[#B7C9BE] hover:text-white'
                        }`}
                      >
                        <Sunset className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Golden</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setLighting('dusk')}
                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          lighting === 'dusk'
                            ? 'bg-[#FCB614] text-[#080808]'
                            : 'text-[#B7C9BE] hover:text-white'
                        }`}
                      >
                        <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Dusk</span>
                      </button>
                    </div>
                  </div>

                  {/* Camera Viewpoints + Consult Action */}
                  <div className="flex items-end gap-3 flex-wrap">
                    <div className="flex flex-col gap-1">
                      <span className="text-[11px] font-medium text-[#B7C9BE]">Camera</span>
                      <div className="flex items-center gap-1 bg-[#14241B] p-1 rounded-lg border border-white/10">
                        {CAMERA_OPTIONS.map((cam) => (
                          <button
                            key={cam.id}
                            type="button"
                            onClick={() => setCameraPreset(cam.id)}
                            className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              cameraPreset === cam.id
                                ? 'bg-[#3D7252] text-white'
                                : 'text-[#B7C9BE] hover:text-white'
                            }`}
                          >
                            {cam.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        if (isFullscreen) setIsFullscreen(false);
                        onRequestConsultation(activeLayoutMeta.consultType);
                      }}
                      className="px-4 py-2 text-xs font-semibold text-[#080808] bg-[#FCB614] hover:bg-[#e5a40e] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Plan a Similar Space
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
