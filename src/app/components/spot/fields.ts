// Course proofs: the maths of each course as pure (t) => Prim[] (t in [0,1) is one 30-tick loop), max 24 prims, unit square (height = 1).
// Strokes >= 0.04 of tile width so 34-cell dots resolve at 169px.
import { categories, type Course } from '../../content/courses'

// [type 0 seg | 1 disc | 2 ring, a, b, c, d, width/radius, tone, shaded 0|1|2(flat yellow)]
export type Prim = [0 | 1 | 2, number, number, number, number, number, number, number]
const S = (x1: number, y1: number, x2: number, y2: number, w: number, k = 1): Prim => [0, x1, y1, x2, y2, w, k, 0]
const D = (x: number, y: number, r: number, k = 1, sh = 1): Prim => [1, x, y, 0, 0, r, k, sh]
const poly = (pts: number[][], w: number, k = 1) => pts.slice(1).map((q, i) => S(pts[i][0], pts[i][1], q[0], q[1], w, k))
const ease = (x: number) => x * x * (3 - 2 * x)
const clamp01 = (x: number) => Math.max(0, Math.min(1, x))

export const slug = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
export const courseNames: Course[] = categories.flatMap((c) => [...c.courses])

// Python: turtle drawing a square spiral, head disc on the pen
const spiral = (() => {
  const dirs = [[1, 0], [0, 1], [-1, 0], [0, -1]]
  let x = 0, y = 0
  const pts = [[0, 0]]
  for (let k = 1; k <= 9; k++) { x += dirs[(k - 1) % 4][0] * k; y += dirs[(k - 1) % 4][1] * k; pts.push([x, y]) }
  const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1])
  const s = 0.74 / Math.max(Math.max(...xs) - Math.min(...xs), Math.max(...ys) - Math.min(...ys))
  const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2
  return pts.map((p) => [0.5 + (p[0] - cx) * s, 0.5 + (p[1] - cy) * s])
})()
const turtle = (t: number): Prim[] => {
  const n = spiral.length - 1, f = ease(clamp01(t / 0.85)) * n, whole = Math.floor(f), o: Prim[] = []
  for (let i = 0; i < Math.min(whole, n); i++) o.push(S(...(spiral[i].concat(spiral[i + 1]) as [number, number, number, number]), 0.055))
  const a = spiral[Math.min(whole, n)], b = spiral[Math.min(whole + 1, n)], r = f - whole
  const hx = a[0] + (b[0] - a[0]) * r, hy = a[1] + (b[1] - a[1]) * r
  if (whole < n) o.push(S(a[0], a[1], hx, hy, 0.055))
  o.push(D(hx, hy, 0.075))
  return o
}

// AP CSA: 8 bars, bubble sort, one compare-swap per step
const sortSteps = (() => {
  const a = [5, 2, 7, 1, 8, 3, 6, 4], out: { a: number[]; i: number }[] = []
  for (let n = a.length; n > 1; n--) for (let i = 0; i < n - 1; i++) { if (a[i] > a[i + 1]) [a[i], a[i + 1]] = [a[i + 1], a[i]]; out.push({ a: a.slice(), i }) }
  return out
})()
const bars = (t: number): Prim[] => {
  const st = sortSteps[Math.min(sortSteps.length - 1, Math.floor(t * sortSteps.length))]
  return st.a.map((h, i) => S(0.13 + i * 0.105, 0.9, 0.13 + i * 0.105, 0.9 - h * 0.09, 0.075, i === st.i || i === st.i + 1 ? 1 : 0.5))
}

// Intro to Algebra: y = 2x + 1, a point slides, slope triangle rides with it
const X = (x: number) => 0.1 + (0.8 * (x + 0.5)) / 2, Y = (y: number) => 0.9 - (0.8 * y) / 4
const algebra = (t: number): Prim[] => {
  const x = -0.4 + 1.3 * (1 - Math.abs(2 * t - 1)), y = 2 * x + 1
  return [S(0.1, 0.9, 0.9, 0.9, 0.04, 0.55), S(X(0), 0.1, X(0), 0.9, 0.04, 0.55), S(X(-0.5), Y(0), X(1.5), Y(4), 0.055),
    S(X(x), Y(y), X(x + 0.5), Y(y), 0.04, 0.7), S(X(x + 0.5), Y(y), X(x + 0.5), Y(y + 1), 0.04, 0.7), D(X(x), Y(y), 0.06)]
}

// Intro to AI / Machine Learning: a fit line settles through scattered data points
const pts = [[0.16, 0.74], [0.27, 0.69], [0.36, 0.55], [0.47, 0.58], [0.56, 0.42], [0.66, 0.4], [0.75, 0.27], [0.85, 0.22]]
const fit = (t: number): Prim[] => {
  const k = ease(1 - Math.abs(2 * t - 1)), a = 0.5 + 0.3 * k, b = 0.5 - 0.3 * k
  return [S(0.1, 0.9, 0.9, 0.9, 0.04, 0.55), S(0.1, 0.1, 0.1, 0.9, 0.04, 0.55), ...pts.map(([x, y]) => D(x, y, 0.035, 0.8)), S(0.1, a, 0.9, b, 0.05)]
}

export const fields: Record<Course, (t: number) => Prim[]> = {
  'Intro to Python Programming': turtle, 'Intro to Java / AP CSA': bars, 'Intro to AI / Machine Learning': fit, 'Intro to Algebra': algebra,
}
// frame 0 = this loop phase, so the static proof already reads as its maths
export const rest: Record<Course, number> = {
  'Intro to Python Programming': 0.9, 'Intro to Java / AP CSA': 0.32, 'Intro to AI / Machine Learning': 0.5, 'Intro to Algebra': 0.3,
}

// Pack for the shader: uPa / uPb vec4[24] as flat Float32Arrays.
export function pack(prims: Prim[]) {
  const pa = new Float32Array(96), pb = new Float32Array(96), n = Math.min(24, prims.length)
  for (let i = 0; i < n; i++) { const p = prims[i]; pa.set(p.slice(1, 5), i * 4); pb.set([p[0], p[5], p[6], p[7]], i * 4) }
  return { pa, pb, n }
}
