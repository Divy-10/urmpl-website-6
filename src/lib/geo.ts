export const MAP_WIDTH = 1000;
export const MAP_HEIGHT = 406;

const CENTER_LNG = 150;
const SCALE = 184.7336141284268;
const TX = 500;
const TY = 237.97591003847137;

const A1 = 1.340264;
const A2 = -0.081106;
const A3 = 0.000893;
const A4 = 0.003796;
const M = Math.sqrt(3) / 2;

/** Project longitude/latitude (degrees) to SVG coordinates in the Pacific-centred map viewBox. */
export function project(lng: number, lat: number): [number, number] {
  let lambda = lng - CENTER_LNG;
  lambda = ((((lambda + 180) % 360) + 360) % 360) - 180;
  const l = (lambda * Math.PI) / 180;
  const phi = (lat * Math.PI) / 180;
  const theta = Math.asin(M * Math.sin(phi));
  const t2 = theta * theta;
  const t6 = t2 * t2 * t2;
  const x = (l * Math.cos(theta)) / (M * (A1 + 3 * A2 * t2 + t6 * (7 * A3 + 9 * A4 * t2)));
  const y = theta * (A1 + A2 * t2 + t6 * (A3 + A4 * t2));
  return [TX + SCALE * x, TY - SCALE * y];
}

/** Quadratic Bézier trade lane arc bowed away from the equator. */
export function arcPath([x1, y1]: [number, number], [x2, y2]: [number, number], bend = 0.22): string {
  const mx = (x1 + x2) / 2;
  const my = (y1 + y2) / 2;
  const dx = x2 - x1;
  const dy = y2 - y1;
  const dist = Math.hypot(dx, dy);
  let nx = -dy / (dist || 1);
  let ny = dx / (dist || 1);
  if (ny > 0) {
    nx = -nx;
    ny = -ny;
  }
  const cx = mx + nx * dist * bend;
  const cy = my + ny * dist * bend;
  return `M${x1.toFixed(1)} ${y1.toFixed(1)}Q${cx.toFixed(1)} ${cy.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}
