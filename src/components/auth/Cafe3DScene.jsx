import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import {
  createWoodTexture,
  createMarbleTexture,
  createTileTexture,
  createChalkboardTexture,
} from './cafeTextures';

const CAMERA_PRESETS = {
  lounge: {
    pos: new THREE.Vector3(-1.35, 2.35, 5.95),
    target: new THREE.Vector3(-0.35, 1.55, -0.4),
  },
  counter: {
    pos: new THREE.Vector3(-0.85, 2.1, 3.85),
    target: new THREE.Vector3(-0.4, 1.52, -0.75),
  },
  brew: {
    pos: new THREE.Vector3(-0.15, 1.85, 2.25),
    target: new THREE.Vector3(-0.35, 1.48, -0.58),
  },
};

function makeBeanGeometry() {
  const geo = new THREE.SphereGeometry(0.055, 14, 12);
  geo.scale(1.35, 0.72, 0.95);
  return geo;
}

/**
 * Full-viewport interactive Three.js 3D Café Interior:
 * - Espresso bar, marble counter, tiled backsplash, shelves & chalkboard menu
 * - Animated 3D barista crafting espresso & frothing milk
 * - Espresso machine pouring coffee into a cup + rising steam + moving coffee beans
 * - Hanging warm Edison pendant lights + cozy marble/leather café seating
 */
export const Cafe3DScene = ({ cameraPreset = 'lounge', brewTrigger = 0, onWebGLError }) => {
  const containerRef = useRef(null);
  const presetRef = useRef(cameraPreset);
  const brewSurgeRef = useRef(0);

  useEffect(() => {
    presetRef.current = cameraPreset;
  }, [cameraPreset]);

  useEffect(() => {
    if (brewTrigger > 0) {
      brewSurgeRef.current = 1.0;
    }
  }, [brewTrigger]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      if (onWebGLError) onWebGLError();
      return undefined;
    }

    const disposables = [];
    const track = (obj) => {
      disposables.push(obj);
      return obj;
    };

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    // Scene & warm golden-espresso interior atmosphere
    const scene = new THREE.Scene();
    scene.background = new THREE.Color('#1A0F0A');
    scene.fog = new THREE.FogExp2('#24140D', 0.042);

    const camera = new THREE.PerspectiveCamera(
      46,
      container.clientWidth / Math.max(container.clientHeight, 1),
      0.1,
      45
    );
    const currentCamPos = CAMERA_PRESETS.lounge.pos.clone();
    const currentLookAt = CAMERA_PRESETS.lounge.target.clone();
    camera.position.copy(currentCamPos);
    camera.lookAt(currentLookAt);

    // Procedural PBR Textures
    const walnutTex = track(createWoodTexture('#552E17', '#2E160A', 3, 2));
    const floorTex = track(createWoodTexture('#462512', '#261107', 5, 5));
    const marbleTex = track(createMarbleTexture(2.4, 1));
    const tableMarbleTex = track(createMarbleTexture(1, 1));
    const tileTex = track(createTileTexture());
    const menuTex = track(createChalkboardTexture());

    // Reusable Materials
    const walnutMat = track(
      new THREE.MeshStandardMaterial({ map: walnutTex, roughness: 0.55, metalness: 0.06 })
    );
    const darkEspressoWoodMat = track(
      new THREE.MeshStandardMaterial({ color: '#2B160B', roughness: 0.62, metalness: 0.05 })
    );
    const floorMat = track(
      new THREE.MeshStandardMaterial({ map: floorTex, roughness: 0.42, metalness: 0.08 })
    );
    const counterMarbleMat = track(
      new THREE.MeshStandardMaterial({ map: marbleTex, roughness: 0.22, metalness: 0.05 })
    );
    const tableMarbleMat = track(
      new THREE.MeshStandardMaterial({ map: tableMarbleTex, roughness: 0.2, metalness: 0.05 })
    );
    const tileMat = track(
      new THREE.MeshStandardMaterial({ map: tileTex, roughness: 0.35, metalness: 0.04 })
    );
    const brassMat = track(
      new THREE.MeshStandardMaterial({ color: '#E0A443', roughness: 0.24, metalness: 0.88 })
    );
    const chromeMat = track(
      new THREE.MeshStandardMaterial({ color: '#EAE5DF', roughness: 0.16, metalness: 0.92 })
    );
    const machineBodyMat = track(
      new THREE.MeshStandardMaterial({ color: '#341C10', roughness: 0.26, metalness: 0.55 })
    );
    const porcelainMat = track(
      new THREE.MeshStandardMaterial({ color: '#FFF8EE', roughness: 0.14, metalness: 0.05 })
    );
    const coffeeLiquidMat = track(
      new THREE.MeshStandardMaterial({ color: '#3B1907', roughness: 0.12, metalness: 0.15 })
    );
    const caramelCremaMat = track(
      new THREE.MeshStandardMaterial({ color: '#C67D3B', roughness: 0.28, metalness: 0.08 })
    );
    const milkFoamMat = track(
      new THREE.MeshStandardMaterial({ color: '#FFF7E8', roughness: 0.32, metalness: 0.02 })
    );
    const leatherMat = track(
      new THREE.MeshStandardMaterial({ color: '#9D5624', roughness: 0.48, metalness: 0.05 })
    );
    const glassMat = track(
      new THREE.MeshPhysicalMaterial({
        color: '#FFF1DB',
        transparent: true,
        opacity: 0.38,
        roughness: 0.08,
        metalness: 0.05,
        transmission: 0.45,
      })
    );
    const beanMat = track(
      new THREE.MeshStandardMaterial({ color: '#47210D', roughness: 0.32, metalness: 0.14 })
    );

    // -------------------------------------------------------------
    // 1. Lighting: Warm Cafe Interior, Sunbeam & Edison Pendants
    // -------------------------------------------------------------
    const ambientLight = new THREE.AmbientLight('#FFE6C7', 0.52);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight('#FFD9A0', '#2B1409', 0.65);
    scene.add(hemiLight);

    // Golden afternoon window sunlight from left side
    const sunLight = new THREE.DirectionalLight('#FFD18C', 1.35);
    sunLight.position.set(-6.5, 5.8, 3.5);
    sunLight.castShadow = true;
    sunLight.shadow.mapSize.set(1024, 1024);
    sunLight.shadow.camera.near = 1;
    sunLight.shadow.camera.far = 18;
    sunLight.shadow.camera.left = -6;
    sunLight.shadow.camera.right = 6;
    sunLight.shadow.camera.top = 6;
    sunLight.shadow.camera.bottom = -4;
    sunLight.shadow.bias = -0.001;
    scene.add(sunLight);

    // -------------------------------------------------------------
    // 2. Architecture: Floor, Walls, Window Glow, Chalkboard & Shelves
    // -------------------------------------------------------------
    const floor = new THREE.Mesh(track(new THREE.PlaneGeometry(24, 20)), floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    // Backsplash tiled wall
    const backWall = new THREE.Mesh(track(new THREE.BoxGeometry(16, 7, 0.2)), tileMat);
    backWall.position.set(0, 3.5, -3.2);
    backWall.receiveShadow = true;
    scene.add(backWall);

    // Lower dark wainscoting & upper timber beam
    const wallBeam = new THREE.Mesh(track(new THREE.BoxGeometry(16, 0.38, 0.32)), darkEspressoWoodMat);
    wallBeam.position.set(0, 4.95, -3.05);
    scene.add(wallBeam);

    // Side café wall with warm arched golden window glow on left
    const leftWall = new THREE.Mesh(track(new THREE.BoxGeometry(0.25, 7, 14)), darkEspressoWoodMat);
    leftWall.position.set(-6.8, 3.5, 1.5);
    leftWall.receiveShadow = true;
    scene.add(leftWall);

    const windowGlowMat = track(
      new THREE.MeshBasicMaterial({ color: '#FFCF87', transparent: true, opacity: 0.72 })
    );
    const warmWindow = new THREE.Mesh(track(new THREE.PlaneGeometry(2.6, 3.2)), windowGlowMat);
    warmWindow.rotation.y = Math.PI / 2;
    warmWindow.position.set(-6.64, 2.75, 0.9);
    scene.add(warmWindow);

    // Hanging Chalkboard Menu behind barista
    const menuFrame = new THREE.Mesh(track(new THREE.BoxGeometry(3.25, 1.65, 0.08)), brassMat);
    menuFrame.position.set(-0.5, 3.35, -3.05);
    scene.add(menuFrame);

    const menuBoard = new THREE.Mesh(
      track(new THREE.PlaneGeometry(3.08, 1.5)),
      track(new THREE.MeshStandardMaterial({ map: menuTex, roughness: 0.75 }))
    );
    menuBoard.position.set(-0.5, 3.35, -2.99);
    scene.add(menuBoard);

    // Floating Oak Shelves with jars, cups & syrup bottles
    const shelfPositions = [
      { x: -3.25, y: 2.55, w: 1.9 },
      { x: -3.25, y: 3.45, w: 1.9 },
      { x: 2.25, y: 2.55, w: 1.9 },
    ];
    shelfPositions.forEach((s) => {
      const shelf = new THREE.Mesh(track(new THREE.BoxGeometry(s.w, 0.08, 0.42)), walnutMat);
      shelf.position.set(s.x, s.y, -2.86);
      shelf.castShadow = true;
      shelf.receiveShadow = true;
      scene.add(shelf);
    });

    // Syrup bottles & coffee canisters on shelves
    const bottleColors = ['#D97706', '#92400E', '#F59E0B', '#78350F'];
    bottleColors.forEach((hex, idx) => {
      const bottleMat = track(
        new THREE.MeshPhysicalMaterial({
          color: hex,
          roughness: 0.14,
          metalness: 0.05,
          transparent: true,
          opacity: 0.85,
        })
      );
      const bottle = new THREE.Mesh(track(new THREE.CylinderGeometry(0.065, 0.072, 0.36, 14)), bottleMat);
      bottle.position.set(-3.8 + idx * 0.28, 2.77, -2.84);
      scene.add(bottle);

      const pump = new THREE.Mesh(track(new THREE.CylinderGeometry(0.015, 0.015, 0.09, 8)), brassMat);
      pump.position.set(-3.8 + idx * 0.28, 2.98, -2.84);
      scene.add(pump);
    });

    // Stacked porcelain espresso cups on right shelf
    for (let i = 0; i < 4; i += 1) {
      const cup = new THREE.Mesh(track(new THREE.CylinderGeometry(0.075, 0.055, 0.12, 14)), porcelainMat);
      cup.position.set(1.65 + i * 0.3, 2.65, -2.84);
      scene.add(cup);
    }

    // -------------------------------------------------------------
    // 3. Hero Coffee Counter Bar
    // -------------------------------------------------------------
    const counterGroup = new THREE.Group();
    counterGroup.position.set(-0.55, 0, -0.72);
    scene.add(counterGroup);

    const counterBase = new THREE.Mesh(track(new THREE.BoxGeometry(5.8, 1.05, 1.05)), walnutMat);
    counterBase.position.y = 0.525;
    counterBase.castShadow = true;
    counterBase.receiveShadow = true;
    counterGroup.add(counterBase);

    // Decorative vertical fluted slats along front of bar
    for (let sx = -2.7; sx <= 2.7; sx += 0.18) {
      const slat = new THREE.Mesh(track(new THREE.BoxGeometry(0.05, 0.96, 0.04)), darkEspressoWoodMat);
      slat.position.set(sx, 0.52, 0.54);
      counterGroup.add(slat);
    }

    // Brass foot rail along counter base
    const footRail = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.025, 0.025, 5.6, 12)),
      brassMat
    );
    footRail.rotation.z = Math.PI / 2;
    footRail.position.set(0, 0.16, 0.68);
    counterGroup.add(footRail);

    // Creamy veined marble countertop
    const counterTop = new THREE.Mesh(track(new THREE.BoxGeometry(6.05, 0.1, 1.24)), counterMarbleMat);
    counterTop.position.set(0, 1.1, 0.02);
    counterTop.castShadow = true;
    counterTop.receiveShadow = true;
    counterGroup.add(counterTop);

    // Pastry display dome on left counter
    const tray = new THREE.Mesh(track(new THREE.CylinderGeometry(0.32, 0.34, 0.04, 24)), walnutMat);
    tray.position.set(-2.05, 1.17, 0.15);
    counterGroup.add(tray);

    const croissantMat = track(new THREE.MeshStandardMaterial({ color: '#D48A3B', roughness: 0.65 }));
    for (let c = 0; c < 3; c += 1) {
      const pastry = new THREE.Mesh(track(new THREE.TorusGeometry(0.075, 0.035, 10, 14, Math.PI * 1.15)), croissantMat);
      pastry.rotation.x = Math.PI / 2;
      pastry.rotation.z = c * 1.9;
      pastry.position.set(-2.05 + Math.cos(c * 2.1) * 0.12, 1.22, 0.15 + Math.sin(c * 2.1) * 0.11);
      counterGroup.add(pastry);
    }

    const cloche = new THREE.Mesh(
      track(new THREE.SphereGeometry(0.3, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2)),
      glassMat
    );
    cloche.position.set(-2.05, 1.19, 0.15);
    counterGroup.add(cloche);

    // -------------------------------------------------------------
    // 4. 3D Espresso Machine + Coffee Pour + Milk Frothing + Hopper
    // -------------------------------------------------------------
    const machineGroup = new THREE.Group();
    machineGroup.position.set(0.22, 1.15, -0.02);
    counterGroup.add(machineGroup);

    // Base drip tray
    const dripTray = new THREE.Mesh(track(new THREE.BoxGeometry(1.16, 0.08, 0.66)), chromeMat);
    dripTray.position.set(0, 0.04, 0.06);
    dripTray.castShadow = true;
    machineGroup.add(dripTray);

    // Main sculpted espresso body
    const machineBack = new THREE.Mesh(track(new THREE.BoxGeometry(1.12, 0.62, 0.42)), machineBodyMat);
    machineBack.position.set(0, 0.39, -0.1);
    machineBack.castShadow = true;
    machineGroup.add(machineBack);

    const topPlate = new THREE.Mesh(track(new THREE.BoxGeometry(1.15, 0.06, 0.45)), chromeMat);
    topPlate.position.set(0, 0.71, -0.1);
    machineGroup.add(topPlate);

    // Glowing brass pressure dial & status light
    const brewGlowMat = track(
      new THREE.MeshBasicMaterial({ color: '#FFB800' })
    );
    const gauge = new THREE.Mesh(track(new THREE.CylinderGeometry(0.065, 0.065, 0.03, 18)), chromeMat);
    gauge.rotation.x = Math.PI / 2;
    gauge.position.set(0, 0.55, 0.12);
    machineGroup.add(gauge);

    const gaugeFace = new THREE.Mesh(track(new THREE.CircleGeometry(0.048, 18)), brewGlowMat);
    gaugeFace.position.set(0, 0.55, 0.138);
    machineGroup.add(gaugeFace);

    // Left group head (active coffee pouring) & right group head
    [-0.27, 0.27].forEach((gx) => {
      const groupHead = new THREE.Mesh(track(new THREE.CylinderGeometry(0.085, 0.075, 0.12, 18)), chromeMat);
      groupHead.position.set(gx, 0.5, 0.18);
      machineGroup.add(groupHead);

      const handle = new THREE.Mesh(track(new THREE.CylinderGeometry(0.022, 0.028, 0.24, 12)), walnutMat);
      handle.rotation.x = Math.PI / 2.25;
      handle.position.set(gx, 0.43, 0.3);
      machineGroup.add(handle);
    });

    // Coffee Cup under left spout receiving freshly poured espresso
    const activeCupGroup = new THREE.Group();
    activeCupGroup.position.set(-0.27, 0.08, 0.18);
    machineGroup.add(activeCupGroup);

    const saucer = new THREE.Mesh(track(new THREE.CylinderGeometry(0.12, 0.085, 0.02, 20)), porcelainMat);
    saucer.position.y = 0.01;
    activeCupGroup.add(saucer);

    const cupBody = new THREE.Mesh(track(new THREE.CylinderGeometry(0.082, 0.062, 0.13, 20)), porcelainMat);
    cupBody.position.y = 0.085;
    cupBody.castShadow = true;
    activeCupGroup.add(cupBody);

    const cupCrema = new THREE.Mesh(track(new THREE.CircleGeometry(0.074, 20)), caramelCremaMat);
    cupCrema.rotation.x = -Math.PI / 2;
    cupCrema.position.y = 0.145;
    activeCupGroup.add(cupCrema);

    // Animated Espresso Pour Stream
    const espressoStream = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.008, 0.014, 0.27, 10)),
      coffeeLiquidMat
    );
    espressoStream.position.set(-0.27, 0.3, 0.18);
    machineGroup.add(espressoStream);

    // Right Steam Wand & Milk Frothing Pitcher
    const steamWand = new THREE.Mesh(track(new THREE.CylinderGeometry(0.01, 0.009, 0.28, 10)), chromeMat);
    steamWand.rotation.z = -0.25;
    steamWand.rotation.x = 0.18;
    steamWand.position.set(0.45, 0.34, 0.2);
    machineGroup.add(steamWand);

    const pitcherGroup = new THREE.Group();
    pitcherGroup.position.set(0.49, 0.17, 0.23);
    machineGroup.add(pitcherGroup);

    const pitcher = new THREE.Mesh(track(new THREE.CylinderGeometry(0.075, 0.09, 0.18, 18)), chromeMat);
    pitcher.castShadow = true;
    pitcherGroup.add(pitcher);

    const frothSurface = new THREE.Mesh(track(new THREE.CircleGeometry(0.07, 18)), milkFoamMat);
    frothSurface.rotation.x = -Math.PI / 2;
    frothSurface.position.y = 0.082;
    pitcherGroup.add(frothSurface);

    // Glass Bean Hopper on top of espresso machine filled with moving beans
    const hopperGroup = new THREE.Group();
    hopperGroup.position.set(-0.82, 0.34, -0.05);
    machineGroup.add(hopperGroup);

    const grinderBase = new THREE.Mesh(track(new THREE.CylinderGeometry(0.11, 0.13, 0.34, 18)), machineBodyMat);
    grinderBase.position.y = -0.17;
    hopperGroup.add(grinderBase);

    const hopperGlass = new THREE.Mesh(track(new THREE.CylinderGeometry(0.16, 0.08, 0.34, 18)), glassMat);
    hopperGlass.position.y = 0.17;
    hopperGroup.add(hopperGlass);

    const hopperBeans = [];
    const beanGeo = track(makeBeanGeometry());
    for (let b = 0; b < 18; b += 1) {
      const bean = new THREE.Mesh(beanGeo, beanMat);
      const angle = (b / 18) * Math.PI * 2;
      const radius = 0.03 + (b % 3) * 0.03;
      bean.scale.setScalar(0.58);
      bean.position.set(Math.cos(angle) * radius, 0.06 + (b % 5) * 0.04, Math.sin(angle) * radius);
      bean.rotation.set(b, b * 0.7, 0);
      hopperGroup.add(bean);
      hopperBeans.push({ mesh: bean, baseY: bean.position.y, phase: b * 0.6 });
    }

    // -------------------------------------------------------------
    // 5. Stylized 3D Barista Behind the Counter Preparing Coffee
    // -------------------------------------------------------------
    const baristaGroup = new THREE.Group();
    baristaGroup.position.set(-0.98, 0, -1.52);
    scene.add(baristaGroup);

    const shirtMat = track(new THREE.MeshStandardMaterial({ color: '#F3E5D0', roughness: 0.72 }));
    const apronMat = track(new THREE.MeshStandardMaterial({ color: '#4B2816', roughness: 0.7 }));
    const skinMat = track(new THREE.MeshStandardMaterial({ color: '#E0AC82', roughness: 0.55 }));
    const hairCapMat = track(new THREE.MeshStandardMaterial({ color: '#24140B', roughness: 0.68 }));

    // Torso & Apron
    const torso = new THREE.Mesh(track(new THREE.CapsuleGeometry(0.22, 0.44, 8, 16)), shirtMat);
    torso.position.y = 1.28;
    torso.castShadow = true;
    baristaGroup.add(torso);

    const apron = new THREE.Mesh(track(new THREE.CylinderGeometry(0.23, 0.27, 0.62, 16)), apronMat);
    apron.position.set(0, 1.14, 0.04);
    baristaGroup.add(apron);

    // Head + Cap
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 1.77, 0);
    baristaGroup.add(headGroup);

    const head = new THREE.Mesh(track(new THREE.SphereGeometry(0.165, 20, 18)), skinMat);
    head.castShadow = true;
    headGroup.add(head);

    const capCrown = new THREE.Mesh(
      track(new THREE.SphereGeometry(0.172, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55)),
      hairCapMat
    );
    capCrown.position.y = 0.025;
    headGroup.add(capCrown);

    const capBrim = new THREE.Mesh(track(new THREE.CylinderGeometry(0.18, 0.18, 0.02, 16, 1, false, -0.8, 1.6)), hairCapMat);
    capBrim.position.set(0, 0.04, 0.08);
    capBrim.rotation.x = 0.25;
    headGroup.add(capBrim);

    // Articulated Left & Right Barista Arms reaching toward espresso & frother
    const leftArmGroup = new THREE.Group();
    leftArmGroup.position.set(-0.24, 1.48, 0.04);
    baristaGroup.add(leftArmGroup);
    const leftUpper = new THREE.Mesh(track(new THREE.CapsuleGeometry(0.06, 0.34, 6, 12)), shirtMat);
    leftUpper.position.set(0.04, -0.15, 0.16);
    leftUpper.rotation.x = -0.95;
    leftArmGroup.add(leftUpper);
    const leftHand = new THREE.Mesh(track(new THREE.SphereGeometry(0.06, 12, 12)), skinMat);
    leftHand.position.set(0.06, -0.28, 0.36);
    leftArmGroup.add(leftHand);

    const rightArmGroup = new THREE.Group();
    rightArmGroup.position.set(0.24, 1.48, 0.04);
    baristaGroup.add(rightArmGroup);
    const rightUpper = new THREE.Mesh(track(new THREE.CapsuleGeometry(0.06, 0.38, 6, 12)), shirtMat);
    rightUpper.position.set(0.06, -0.16, 0.22);
    rightUpper.rotation.x = -1.05;
    rightUpper.rotation.z = -0.22;
    rightArmGroup.add(rightUpper);
    const rightHand = new THREE.Mesh(track(new THREE.SphereGeometry(0.06, 12, 12)), skinMat);
    rightHand.position.set(0.14, -0.29, 0.44);
    rightArmGroup.add(rightHand);

    // -------------------------------------------------------------
    // 6. Rising Steam Particles & Floating Ambient Coffee Beans
    // -------------------------------------------------------------
    const steamMat = track(
      new THREE.MeshBasicMaterial({
        color: '#FFF6E8',
        transparent: true,
        opacity: 0.28,
        depthWrite: false,
      })
    );
    const steamGeo = track(new THREE.SphereGeometry(0.055, 10, 10));
    const steamParticles = [];

    const createSteamEmitter = (originVec, count, spread) => {
      for (let i = 0; i < count; i += 1) {
        const mesh = new THREE.Mesh(steamGeo, steamMat.clone());
        track(mesh.material);
        mesh.position.copy(originVec);
        scene.add(mesh);
        steamParticles.push({
          mesh,
          origin: originVec.clone(),
          progress: i / count,
          speed: 0.24 + (i % 4) * 0.04,
          driftX: ((i % 3) - 1) * spread,
          driftZ: (((i + 1) % 3) - 1) * spread,
        });
      }
    };

    // Cup steam + Frother wand steam
    createSteamEmitter(new THREE.Vector3(-0.6, 1.38, -0.56), 10, 0.04);
    createSteamEmitter(new THREE.Vector3(0.16, 1.42, -0.51), 12, 0.06);

    // Floating ambient roasted coffee beans drifting slowly through the warm light
    const ambientBeans = [];
    for (let i = 0; i < 20; i += 1) {
      const bean = new THREE.Mesh(beanGeo, beanMat);
      const bx = -4.2 + (i % 7) * 1.15;
      const by = 1.1 + (i % 5) * 0.55;
      const bz = -1.2 + (i % 4) * 1.15;
      bean.position.set(bx, by, bz);
      bean.rotation.set(i * 0.5, i * 0.9, i * 0.3);
      bean.scale.setScalar(0.75);
      scene.add(bean);
      ambientBeans.push({
        mesh: bean,
        basePos: new THREE.Vector3(bx, by, bz),
        speed: 0.4 + (i % 4) * 0.16,
        phase: i * 0.7,
      });
    }

    // -------------------------------------------------------------
    // 7. Hanging Warm Edison Pendant Lights
    // -------------------------------------------------------------
    const pendantLights = [];
    const pendantPositions = [
      { x: -2.2, y: 3.45, z: -0.65 },
      { x: -0.55, y: 3.35, z: -0.65 },
      { x: 1.15, y: 3.45, z: -0.65 },
      { x: -2.4, y: 3.55, z: 2.25 },
    ];

    pendantPositions.forEach((p, idx) => {
      const pendantGroup = new THREE.Group();
      pendantGroup.position.set(p.x, 5.2, p.z);
      scene.add(pendantGroup);

      const cordLen = 5.2 - p.y;
      const cord = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.012, 0.012, cordLen, 8)),
        darkEspressoWoodMat
      );
      cord.position.y = -cordLen / 2;
      pendantGroup.add(cord);

      const shade = new THREE.Mesh(
        track(new THREE.ConeGeometry(0.24, 0.2, 20, 1, true)),
        brassMat
      );
      shade.position.y = -cordLen;
      pendantGroup.add(shade);

      const bulb = new THREE.Mesh(
        track(new THREE.SphereGeometry(0.075, 14, 14)),
        track(new THREE.MeshBasicMaterial({ color: '#FFE08A' }))
      );
      bulb.position.y = -cordLen - 0.06;
      pendantGroup.add(bulb);

      const pointLight = new THREE.PointLight('#FFBD59', idx === 1 ? 4.2 : 2.9, 9.5, 1.6);
      pointLight.position.set(p.x, p.y - 0.18, p.z);
      scene.add(pointLight);

      pendantLights.push({ group: pendantGroup, phase: idx * 1.3 });
    });

    // -------------------------------------------------------------
    // 8. Cozy Foreground Café Bistro Seating & Botanical Plant
    // -------------------------------------------------------------
    const createBistroTable = (tx, tz) => {
      const tableGroup = new THREE.Group();
      tableGroup.position.set(tx, 0, tz);
      scene.add(tableGroup);

      const baseDisk = new THREE.Mesh(track(new THREE.CylinderGeometry(0.26, 0.3, 0.05, 18)), darkEspressoWoodMat);
      baseDisk.position.y = 0.025;
      tableGroup.add(baseDisk);

      const leg = new THREE.Mesh(track(new THREE.CylinderGeometry(0.04, 0.045, 0.72, 12)), brassMat);
      leg.position.y = 0.38;
      tableGroup.add(leg);

      const top = new THREE.Mesh(track(new THREE.CylinderGeometry(0.56, 0.56, 0.05, 28)), tableMarbleMat);
      top.position.y = 0.76;
      top.castShadow = true;
      top.receiveShadow = true;
      tableGroup.add(top);

      // Cozy coffee cup + saucer on table
      const tableCup = new THREE.Mesh(track(new THREE.CylinderGeometry(0.06, 0.045, 0.09, 14)), porcelainMat);
      tableCup.position.set(0.14, 0.83, -0.06);
      tableGroup.add(tableCup);

      // Pair of cozy leather café chairs
      [-0.78, 0.78].forEach((cx, cIdx) => {
        const chair = new THREE.Group();
        chair.position.set(cx, 0, 0.05);
        chair.rotation.y = cIdx === 0 ? Math.PI / 2.2 : -Math.PI / 2.2;
        tableGroup.add(chair);

        const seat = new THREE.Mesh(track(new THREE.CylinderGeometry(0.24, 0.22, 0.07, 16)), leatherMat);
        seat.position.y = 0.45;
        seat.castShadow = true;
        chair.add(seat);

        const backrest = new THREE.Mesh(track(new THREE.BoxGeometry(0.4, 0.38, 0.06)), leatherMat);
        backrest.position.set(0, 0.67, -0.19);
        backrest.rotation.x = -0.12;
        chair.add(backrest);

        const chairLeg = new THREE.Mesh(track(new THREE.CylinderGeometry(0.03, 0.03, 0.44, 10)), darkEspressoWoodMat);
        chairLeg.position.y = 0.22;
        chair.add(chairLeg);
      });
    };

    createBistroTable(-2.45, 2.25);

    // Potted artisan botanical plant near left cafe window
    const plantGroup = new THREE.Group();
    plantGroup.position.set(-4.35, 0, 0.55);
    scene.add(plantGroup);

    const pot = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.28, 0.2, 0.46, 16)),
      track(new THREE.MeshStandardMaterial({ color: '#B4532A', roughness: 0.75 }))
    );
    pot.position.y = 0.23;
    pot.castShadow = true;
    plantGroup.add(pot);

    const leafMat = track(new THREE.MeshStandardMaterial({ color: '#2F5E38', roughness: 0.5 }));
    for (let l = 0; l < 7; l += 1) {
      const leaf = new THREE.Mesh(track(new THREE.SphereGeometry(0.18, 10, 8)), leafMat);
      leaf.scale.set(0.65, 1.45, 0.16);
      const a = (l / 7) * Math.PI * 2;
      leaf.position.set(Math.cos(a) * 0.16, 0.62 + (l % 3) * 0.14, Math.sin(a) * 0.16);
      leaf.rotation.set(0.45, a, 0.25);
      plantGroup.add(leaf);
    }

    // -------------------------------------------------------------
    // 9. Pointer Parallax + Animation Loop
    // -------------------------------------------------------------
    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    };
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = Math.max(container.clientHeight, 1);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let frameId = 0;

    const animate = () => {
      frameId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Decay manual brew surge smoothly
      if (brewSurgeRef.current > 0) {
        brewSurgeRef.current = Math.max(0, brewSurgeRef.current - 0.008);
      }
      const surge = brewSurgeRef.current;

      // Smooth camera preset interpolation + gentle mouse parallax
      const preset = CAMERA_PRESETS[presetRef.current] || CAMERA_PRESETS.lounge;
      const desiredPos = preset.pos.clone();
      desiredPos.x += pointer.x * 0.28;
      desiredPos.y -= pointer.y * 0.14;
      currentCamPos.lerp(desiredPos, 0.045);

      const desiredTarget = preset.target.clone();
      desiredTarget.x += pointer.x * 0.14;
      currentLookAt.lerp(desiredTarget, 0.05);

      camera.position.copy(currentCamPos);
      camera.lookAt(currentLookAt);

      // Animate Barista crafting espresso & frothing milk
      baristaGroup.position.y = Math.sin(elapsed * 1.4) * 0.015;
      headGroup.rotation.y = Math.sin(elapsed * 0.65) * 0.22;
      headGroup.rotation.x = 0.08 + Math.sin(elapsed * 1.2) * 0.04;
      leftArmGroup.rotation.x = Math.sin(elapsed * 1.8) * 0.12;
      rightArmGroup.rotation.x = Math.cos(elapsed * (2.1 + surge * 2.0)) * 0.14;
      rightArmGroup.rotation.z = Math.sin(elapsed * 1.5) * 0.08;

      // Animate Espresso Pour Stream & Crema Glow
      const pourActive = Math.sin(elapsed * 0.85) > -0.45 || surge > 0.1;
      const streamPulse = pourActive ? 0.85 + Math.sin(elapsed * 16) * 0.18 + surge * 0.35 : 0.18;
      espressoStream.scale.set(streamPulse, 1, streamPulse);
      espressoStream.visible = pourActive;
      cupCrema.position.y = 0.138 + Math.sin(elapsed * 1.6) * 0.004 + surge * 0.008;

      // Animate Milk Frothing Pitcher swirl & foam bob
      pitcherGroup.position.y = 0.17 + Math.sin(elapsed * (2.6 + surge * 2.5)) * 0.012;
      pitcherGroup.rotation.z = -0.14 + Math.sin(elapsed * 3.1) * 0.05;
      frothSurface.scale.setScalar(0.95 + Math.sin(elapsed * 4.5) * 0.05 + surge * 0.08);

      // Animate Hopper Beans & Ambient Floating Coffee Beans
      hopperBeans.forEach((b) => {
        b.mesh.position.y = b.baseY + Math.sin(elapsed * 2.4 + b.phase) * 0.008;
        b.mesh.rotation.y += 0.008 + surge * 0.03;
      });
      ambientBeans.forEach((b) => {
        b.mesh.position.y = b.basePos.y + Math.sin(elapsed * b.speed + b.phase) * 0.14;
        b.mesh.rotation.x += 0.004 * b.speed;
        b.mesh.rotation.y += 0.007 * b.speed;
      });

      // Animate Rising Steam Plumes
      steamParticles.forEach((p) => {
        p.progress += (p.speed + surge * 0.25) * 0.014;
        if (p.progress >= 1) p.progress = 0;

        const life = p.progress;
        p.mesh.position.set(
          p.origin.x + Math.sin(elapsed * 1.8 + p.driftX * 20) * 0.03 + p.driftX * life,
          p.origin.y + life * (0.48 + surge * 0.2),
          p.origin.z + p.driftZ * life
        );
        const s = 0.45 + life * 1.45;
        p.mesh.scale.setScalar(s);
        p.mesh.material.opacity = Math.sin(life * Math.PI) * (0.28 + surge * 0.16);
      });

      // Gentle Pendant Light Sway
      pendantLights.forEach((pl) => {
        pl.group.rotation.z = Math.sin(elapsed * 0.75 + pl.phase) * 0.02;
      });

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      window.removeEventListener('pointermove', handlePointerMove);
      disposables.forEach((item) => {
        if (item && typeof item.dispose === 'function') {
          item.dispose();
        }
      });
      renderer.dispose();
      if (renderer.domElement && renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onWebGLError]);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 w-full h-full z-0"
      aria-hidden="true"
    />
  );
};
