// Deterministic force layout for the flavour graph. Same input, same picture: no randomness.

export interface Position {
  x: number;
  y: number;
}

// FNV-1a, 32 bit. Used for starting angles and for the direction of nudges.
function hash(text: string): number {
  let h = 0x811c9dc5;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}

const ITERATIONS = 320;
// Distance from the box edge where the soft wall starts to push nodes back inwards.
const WALL_ZONE = 180;
const WALL_STRENGTH = 8;
// Gravity towards the centre, per unit of distance.
const GRAVITY = 0.15;
// Final clamp, and the minimum distance between any two nodes after the last pass.
const FINAL_MARGIN = 40;
const MIN_SEPARATION = 30;

/**
 * Places the nodes inside a width x height box. Nodes start on a circle at angles taken from
 * a hash of their names, then about 320 rounds of repulsion between all nodes, springs along
 * the edges (stronger for heavier edges), a soft wall near the edges and a pull to the centre.
 * Nodes are only clamped into the box at the end, followed by a pass that pushes apart any
 * two nodes closer than MIN_SEPARATION.
 */
export function layoutGraph(
  nodes: string[],
  edges: [string, string, number][],
  width: number,
  height: number,
): Map<string, Position> {
  const out = new Map<string, Position>();
  const n = nodes.length;
  if (n === 0) return out;

  const cx = width / 2;
  const cy = height / 2;
  const radius = Math.min(width, height) * 0.4;
  const index = new Map<string, number>();
  const x = new Float64Array(n);
  const y = new Float64Array(n);
  const dx = new Float64Array(n);
  const dy = new Float64Array(n);

  nodes.forEach((name, i) => {
    index.set(name, i);
    const angle = (hash(name) / 0x100000000) * Math.PI * 2;
    const r = radius * (0.9 + (i % 7) * 0.015);
    x[i] = cx + Math.cos(angle) * r;
    y[i] = cy + Math.sin(angle) * r;
  });

  const springs: [number, number, number][] = [];
  for (const [a, b, w] of edges) {
    const i = index.get(a);
    const j = index.get(b);
    if (i !== undefined && j !== undefined && i !== j) springs.push([i, j, Math.max(w, 0)]);
  }

  // Ideal distance between neighbours in a box of this area.
  const k = Math.sqrt((width * height * 0.7) / n);
  const maxStep = width / 12;

  for (let it = 0; it < ITERATIONS; it++) {
    dx.fill(0);
    dy.fill(0);

    // Repulsion between every pair of nodes.
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const ddx = x[i] - x[j];
        const ddy = y[i] - y[j];
        const d = Math.max(Math.sqrt(ddx * ddx + ddy * ddy), 0.5);
        const f = (k * k) / d;
        const fx = (ddx / d) * f;
        const fy = (ddy / d) * f;
        dx[i] += fx;
        dy[i] += fy;
        dx[j] -= fx;
        dy[j] -= fy;
      }
    }

    // Springs along edges. Heavier edges pull harder, but not without limit.
    for (const [i, j, w] of springs) {
      const ddx = x[i] - x[j];
      const ddy = y[i] - y[j];
      const d = Math.max(Math.sqrt(ddx * ddx + ddy * ddy), 0.5);
      const f = ((d * d) / k) * Math.min(3, 0.5 + Math.sqrt(w) / 2);
      const fx = (ddx / d) * f;
      const fy = (ddy / d) * f;
      dx[i] -= fx;
      dy[i] -= fy;
      dx[j] += fx;
      dy[j] += fy;
    }

    // Soft walls: inside the wall zone a node is pushed back towards the centre, in proportion
    // to how deep it is. Nothing is clamped here, so nodes do not pile up on the border.
    for (let i = 0; i < n; i++) {
      if (x[i] < WALL_ZONE) dx[i] += (WALL_ZONE - x[i]) * WALL_STRENGTH;
      if (x[i] > width - WALL_ZONE) dx[i] -= (x[i] - (width - WALL_ZONE)) * WALL_STRENGTH;
      if (y[i] < WALL_ZONE) dy[i] += (WALL_ZONE - y[i]) * WALL_STRENGTH;
      if (y[i] > height - WALL_ZONE) dy[i] -= (y[i] - (height - WALL_ZONE)) * WALL_STRENGTH;
    }

    // Pull to the centre, and a cooling limit on how far one node may move per round.
    const temperature = maxStep * (1 - it / ITERATIONS) + 0.5;
    for (let i = 0; i < n; i++) {
      dx[i] += (cx - x[i]) * GRAVITY;
      dy[i] += (cy - y[i]) * GRAVITY;
      const len = Math.max(Math.sqrt(dx[i] * dx[i] + dy[i] * dy[i]), 0.0001);
      const step = Math.min(len, temperature);
      x[i] += (dx[i] / len) * step;
      y[i] += (dy[i] / len) * step;
    }
  }

  // Final clamp into the box, then push apart any pair closer than MIN_SEPARATION.
  const lo = FINAL_MARGIN;
  const hiX = width - FINAL_MARGIN;
  const hiY = height - FINAL_MARGIN;
  const clamp = () => {
    for (let i = 0; i < n; i++) {
      x[i] = Math.min(hiX, Math.max(lo, x[i]));
      y[i] = Math.min(hiY, Math.max(lo, y[i]));
    }
  };
  clamp();
  separate(nodes, x, y, MIN_SEPARATION, clamp);

  nodes.forEach((name, i) => out.set(name, { x: x[i], y: y[i] }));
  return out;
}

/**
 * Pushes apart every pair closer than `min`, half the gap each way. Two nodes on the same spot
 * are sent in a direction taken from a hash of their names, so the result is the same every time.
 * Repeats until nothing overlaps (or a round limit is hit), clamping after each round.
 */
function separate(
  nodes: string[],
  x: Float64Array,
  y: Float64Array,
  min: number,
  clamp: () => void,
): void {
  const n = nodes.length;
  for (let round = 0; round < 200; round++) {
    let moved = false;
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        let ddx = x[j] - x[i];
        let ddy = y[j] - y[i];
        let d = Math.sqrt(ddx * ddx + ddy * ddy);
        if (d >= min) continue;
        if (d < 1e-6) {
          const angle = (hash(nodes[i] + "\u0001" + nodes[j]) / 0x100000000) * Math.PI * 2;
          ddx = Math.cos(angle);
          ddy = Math.sin(angle);
          d = 1;
        }
        const push = (min - d) / 2;
        const ux = ddx / d;
        const uy = ddy / d;
        x[i] -= ux * push;
        y[i] -= uy * push;
        x[j] += ux * push;
        y[j] += uy * push;
        moved = true;
      }
    }
    clamp();
    if (!moved) break;
  }
}
