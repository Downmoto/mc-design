// These are inks for the artwork. The workbench controls use library tokens.
export const palettes = {
  Ember: [
    '#f8e6bf',
    '#ffba74',
    '#fc5836',
    '#c86446',
    '#843b3a',
    '#34424a',
    '#142d35',
  ],
  Glacier: [
    '#f6f3dc',
    '#a6daed',
    '#fff6c7',
    '#7da9ca',
    '#46699e',
    '#284668',
    '#0c2239',
  ],
  Juniper: [
    '#f8e6bc',
    '#a9c8ae',
    '#f69457',
    '#8eaf91',
    '#54867b',
    '#2b5b58',
    '#102f35',
  ],
  Twilight: [
    '#f5b69c',
    '#705b99',
    '#ffe5b9',
    '#99658b',
    '#613e6c',
    '#3a3059',
    '#1b1a35',
  ],
};

export interface Print {
  name: string;
  seed: number;
  palette: string;
  height: number;
  sun: number;
  grain: number;
  reflection: boolean;
  birds: boolean;
}

export const originals: Print[] = [
  {
    name: 'Stillwater',
    seed: 18,
    palette: 'Ember',
    height: 64,
    sun: 72,
    grain: 35,
    reflection: true,
    birds: true,
  },
  {
    name: 'North pass',
    seed: 31,
    palette: 'Glacier',
    height: 87,
    sun: 40,
    grain: 25,
    reflection: false,
    birds: true,
  },
  {
    name: 'Afterglow',
    seed: 47,
    palette: 'Twilight',
    height: 47,
    sun: 58,
    grain: 44,
    reflection: true,
    birds: false,
  },
];

export function inks(palette: string) {
  return palettes[palette as keyof typeof palettes] ?? palettes.Ember;
}

// A fixed seed keeps the preview, thumbnail and exported print in register.
function randomSource(seed: number) {
  let state = seed;
  return () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

export function paint(canvas: HTMLCanvasElement, print: Print) {
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Canvas unavailable');
  const { seed, palette, height, sun, grain, reflection, birds } = print;
  const [paper, sky, disc, far, middle, near, ink] = inks(palette);
  const random = randomSource(seed);
  const scale = canvas.width / 1200;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  const shore = reflection ? 550 : 800;
  const centre = 600 + 195 * Math.sin(seed * 0.42);
  const gradient = ctx.createLinearGradient(0, 0, 0, shore);
  gradient.addColorStop(0, sky);
  gradient.addColorStop(0.83, paper);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, 1200, 800);
  ctx.fillStyle = disc;
  ctx.beginPath();
  ctx.arc(centre, 294, sun * 2.24, 0, Math.PI * 2);
  ctx.fill();

  // Thin cloud banks, cut across the disc like a second ink pass.
  for (let i = 0; i < 53; i++) {
    ctx.globalAlpha = 0.12 + random() * 0.45;
    ctx.fillStyle = paper;
    ctx.fillRect(
      random() * 1400 - 260,
      86 + random() * 292,
      30 + random() * 310,
      0.7 + random() * 4,
    );
  }
  ctx.globalAlpha = 1;
  // Always sample the flock so hiding it leaves the ridges unchanged.
  ctx.strokeStyle = ink;
  for (let i = 0; i < 7; i++) {
    const x = (centre > 600 ? 230 : 830) + random() * 190;
    const y = 105 + random() * 90;
    const size = 6 + random() * 10;
    if (!birds) continue;
    ctx.lineWidth = size / 6;
    ctx.beginPath();
    ctx.moveTo(x - size, y - size / 3);
    ctx.quadraticCurveTo(x - size / 3, y - size / 3, x, y + size / 4);
    ctx.quadraticCurveTo(x + size / 3, y - size / 2, x + size, y - size / 2);
    ctx.stroke();
  }

  function pine(c: CanvasRenderingContext2D, x: number, y: number, h: number) {
    c.fillRect(x - h * 0.012, y - h, h * 0.024, h);
    c.beginPath();
    const levels = h > 60 ? 32 : 7;
    for (let i = 1; i <= levels; i++) {
      const f = i / levels;
      const width = h * (0.015 + f * 0.15);
      const top = y - h + f * h * 0.82;
      c.moveTo(x, top - h * 0.14);
      c.lineTo(x - width * (0.5 + random()), top + h * 0.11);
      c.lineTo(x, top);
      c.lineTo(x + width * (0.5 + random()), top + h * 0.1);
    }
    c.fill();
  }

  // Sum ridges at progressively finer scales to give each silhouette a rocky edge.
  for (const [layer, colour] of [far, middle, near, ink].entries()) {
    const phases = Array.from({ length: 8 }, () => random() * Math.PI * 2);
    ctx.fillStyle = colour;
    const ridge = Array.from({ length: 601 }, (_, i) => {
      const x = i * 2;
      const edge = Math.abs(x - centre) / 720;
      const noise = phases.reduce(
        (sum, phase, j) =>
          sum + Math.sin(x * 0.009 * 2 ** j + phase) * 0.56 ** j,
        0,
      );
      const rise =
        (4 - layer) * 0.082 + edge * (0.32 - layer * 0.027) + noise * 0.055;
      return shore - Math.max(5, rise * (0.35 + height / 82) * shore);
    });
    ctx.beginPath();
    ctx.moveTo(0, shore);
    ridge.forEach((y, i) => ctx.lineTo(i * 2, y));
    ctx.lineTo(1200, shore);
    ctx.fill();
    if (layer >= 2) {
      ridge.forEach((y, i) =>
        pine(ctx, i * 2, y + 5, 8 + random() ** 3 * (layer === 2 ? 17 : 47)),
      );
    }
  }
  if (reflection) {
    // Mirror the printed skyline in narrow, horizontally displaced ripples.
    ctx.fillStyle = paper;
    ctx.fillRect(0, shore, 1200, 800 - shore);
    ctx.resetTransform();
    const horizon = Math.floor(shore * scale);
    const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const stride = canvas.width * 4;
    // Sample in print coordinates so all resolutions share the same ripples.
    for (let depth = 0; depth < 800 - shore; depth++) {
      const shift = Math.round((random() - 0.5) * (4 + depth * 0.26) * scale);
      const source = horizon - 1 - Math.floor(depth * 1.35 * scale);
      const start = source * stride + Math.max(0, -shift * 4);
      const end = (source + 1) * stride - Math.max(0, shift * 4);
      for (
        let y = Math.floor(depth * scale);
        y < Math.floor((depth + 1) * scale);
        y++
      ) {
        image.data.copyWithin(
          (horizon + y) * stride + Math.max(0, shift * 4),
          start,
          end,
        );
      }
    }
    ctx.putImageData(image, 0, 0);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = sky;
    ctx.fillRect(0, shore, 1200, 250);
    for (let i = 0; i < 640; i++) {
      const depth = random() * 250;
      ctx.globalAlpha = random() * 0.7;
      ctx.fillStyle = random() > 0.25 ? paper : ink;
      ctx.fillRect(
        random() * 1200,
        shore + depth,
        random() * (16 + depth * 0.45),
        1 + depth / 190,
      );
    }
    ctx.globalAlpha = 1;
  }

  // A close stand of trees frames the water.
  ctx.fillStyle = ink;
  for (const side of [0, 1]) {
    ctx.save();
    if (side) {
      ctx.translate(1200, 0);
      ctx.scale(-1, 1);
    }
    const span = side ? 305 : 450;
    for (let x = 0; x < span; x += 3) {
      const f = 1 - x / span;
      const y = 800 - 130 * f * f + Math.sin(x / 29) * 8;
      ctx.fillRect(x, y, 4, 810 - y);
      pine(ctx, x, y + 12, 15 + f * (22 + random() ** 4 * 165));
    }
    ctx.restore();
  }
  if (grain) {
    const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < image.data.length; i += 4) {
      const delta = (random() - 0.5) * grain * 1.35;
      for (let j = 0; j < 3; j++) image.data[i + j] += delta;
    }
    ctx.putImageData(image, 0, 0);
  }
}
