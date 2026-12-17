import * as THREE from 'three';

function createCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  return canvas;
}

/**
 * Rich roasted walnut / caramel oak grain texture for counter panels, beams, and floorboards.
 */
export function createWoodTexture(baseHex = '#5B341B', grainHex = '#381C0D', repeatX = 2, repeatY = 2) {
  const canvas = createCanvas(512, 512);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = baseHex;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle plank seams and organic wood streaks
  for (let i = 0; i < 64; i += 1) {
    const y = (i / 64) * 512;
    ctx.strokeStyle = grainHex;
    ctx.globalAlpha = 0.08 + (i % 5) * 0.03;
    ctx.lineWidth = 1 + (i % 3);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(160, y + ((i % 7) - 3) * 3, 340, y - ((i % 5) - 2) * 3, 512, y);
    ctx.stroke();
  }

  // Plank dividers
  ctx.globalAlpha = 0.28;
  ctx.fillStyle = '#1E0D05';
  for (let p = 1; p < 4; p += 1) {
    ctx.fillRect(0, p * 128, 512, 2);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Creamy veined caramel-beige marble texture for the coffee bar countertop & bistro tables.
 */
export function createMarbleTexture(repeatX = 2, repeatY = 1) {
  const canvas = createCanvas(512, 512);
  const ctx = canvas.getContext('2d');

  const grad = ctx.createLinearGradient(0, 0, 512, 512);
  grad.addColorStop(0, '#FDF6EC');
  grad.addColorStop(0.5, '#F6E8D5');
  grad.addColorStop(1, '#EAD3B7');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Warm caramel & gold-taupe marble veins
  for (let v = 0; v < 18; v += 1) {
    ctx.beginPath();
    ctx.strokeStyle = v % 3 === 0 ? 'rgba(196, 134, 72, 0.26)' : 'rgba(138, 91, 52, 0.16)';
    ctx.lineWidth = v % 4 === 0 ? 2.4 : 1.1;
    let x = (v * 47) % 512;
    let y = 0;
    ctx.moveTo(x, y);
    for (let step = 1; step <= 8; step += 1) {
      x += Math.sin(v + step * 0.9) * 38;
      y = step * 64;
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(repeatX, repeatY);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Warm cream subway tile backsplash texture for behind the espresso bar.
 */
export function createTileTexture() {
  const canvas = createCanvas(512, 512);
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#3B2316';
  ctx.fillRect(0, 0, 512, 512);

  const rows = 8;
  const cols = 4;
  const tileW = 512 / cols;
  const tileH = 512 / rows;

  for (let r = 0; r < rows; r += 1) {
    const offset = (r % 2) * (tileW / 2);
    for (let c = -1; c <= cols; c += 1) {
      const x = c * tileW + offset + 3;
      const y = r * tileH + 3;
      const w = tileW - 6;
      const h = tileH - 6;

      const tileGrad = ctx.createLinearGradient(x, y, x + w, y + h);
      tileGrad.addColorStop(0, '#F5E7D3');
      tileGrad.addColorStop(1, '#DFC3A1');
      ctx.fillStyle = tileGrad;
      ctx.fillRect(x, y, w, h);

      ctx.strokeStyle = 'rgba(255, 250, 240, 0.55)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(x + 1, y + 1, w - 2, h - 2);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3.2, 1.6);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Artisan café chalkboard menu hanging behind the barista counter.
 */
export function createChalkboardTexture() {
  const canvas = createCanvas(768, 384);
  const ctx = canvas.getContext('2d');

  // Slate espresso chalkboard background
  const bg = ctx.createLinearGradient(0, 0, 768, 384);
  bg.addColorStop(0, '#221813');
  bg.addColorStop(1, '#150F0B');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 768, 384);

  // Inner golden chalk border
  ctx.strokeStyle = 'rgba(246, 196, 83, 0.55)';
  ctx.lineWidth = 4;
  ctx.strokeRect(18, 18, 732, 348);

  ctx.textAlign = 'center';
  ctx.fillStyle = '#F6C453';
  ctx.font = 'bold 34px Georgia, serif';
  ctx.fillText('PERKMITRA ROASTERY', 384, 78);

  ctx.fillStyle = '#F3DFC1';
  ctx.font = '600 18px sans-serif';
  ctx.fillText('HANDCRAFTED LOYALTY BREWS', 384, 112);

  ctx.strokeStyle = 'rgba(243, 223, 193, 0.25)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(150, 134);
  ctx.lineTo(618, 134);
  ctx.stroke();

  ctx.textAlign = 'left';
  ctx.font = '600 22px Georgia, serif';
  const items = [
    ['Single Origin Espresso', '2 Stamps'],
    ['Salted Caramel Latte', '1 Stamp'],
    ['Velvet Flat White', '1 Stamp'],
    ['8 Stamps Reward', 'FREE BREW ★'],
  ];

  items.forEach(([name, value], idx) => {
    const y = 186 + idx * 44;
    ctx.fillStyle = '#FFF5E4';
    ctx.fillText(name, 95, y);
    ctx.fillStyle = idx === 3 ? '#F6C453' : '#E7A866';
    ctx.textAlign = 'right';
    ctx.fillText(value, 673, y);
    ctx.textAlign = 'left';
  });

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}
