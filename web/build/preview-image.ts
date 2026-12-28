import { crc32, deflateSync } from 'node:zlib'
import type { Triangles } from '../src/models/mesh.ts'

const WIDTH = 480
const HEIGHT = 320
/** Draws larger and averages the pixels, which smooths the edges. */
const OVERSAMPLING = 3
const MARGIN = 0.06
/** Same colour as --filament in style.css, close enough to work on light and dark sheets. */
const FILAMENT = [226, 121, 176] as const
const TURN_DEGREES = -25
const TILT_DEGREES = 48

type Point = [number, number, number]

/** Draws a mesh as PNG with transparent background, seen from diagonally above. */
export function drawPreview(triangles: Triangles): Buffer {
  const width = WIDTH * OVERSAMPLING
  const height = HEIGHT * OVERSAMPLING
  const corners = fitIntoImage(toPoints(triangles).map(turnToViewer), width, height)
  const shades = new Float32Array(width * height) // 0 means empty
  const depths = new Float32Array(width * height).fill(-Infinity)
  for (let i = 0; i < corners.length; i += 3) {
    const [a, b, c] = corners.slice(i, i + 3) as [Point, Point, Point]
    fillTriangle(a, b, c, (x, y, depth, shade) => {
      const pixel = y * width + x
      if (depth <= (depths[pixel] ?? 0)) return
      depths[pixel] = depth
      shades[pixel] = shade
    })
  }
  return encodePng(WIDTH, HEIGHT, averagePixels(shades, width))
}

function toPoints(triangles: Triangles): Point[] {
  const points: Point[] = []
  for (let i = 0; i < triangles.length; i += 3) {
    points.push([...triangles.subarray(i, i + 3)] as Point)
  }
  return points
}

/** Afterwards x points right, y points up and z points towards the viewer. */
function turnToViewer([x, y, z]: Point): Point {
  const turn = (TURN_DEGREES * Math.PI) / 180
  const tilt = (-TILT_DEGREES * Math.PI) / 180
  const turnedX = x * Math.cos(turn) - y * Math.sin(turn)
  const turnedY = x * Math.sin(turn) + y * Math.cos(turn)
  return [
    turnedX,
    turnedY * Math.cos(tilt) - z * Math.sin(tilt),
    turnedY * Math.sin(tilt) + z * Math.cos(tilt),
  ]
}

function fitIntoImage(points: Point[], width: number, height: number): Point[] {
  const range = (axis: 0 | 1) => {
    let min = Infinity
    let max = -Infinity
    for (const point of points) {
      min = Math.min(min, point[axis])
      max = Math.max(max, point[axis])
    }
    return { middle: (min + max) / 2, extent: max - min }
  }
  const horizontal = range(0)
  const vertical = range(1)
  const scale = (1 - 2 * MARGIN) * Math.min(width / horizontal.extent, height / vertical.extent)
  return points.map(([x, y, z]) => [
    width / 2 + (x - horizontal.middle) * scale,
    height / 2 - (y - vertical.middle) * scale, // image rows count downwards
    z * scale,
  ])
}

type SetPixel = (x: number, y: number, depth: number, shade: number) => void

/** Visits every pixel whose centre lies inside the triangle (barycentric coordinates). */
function fillTriangle(a: Point, b: Point, c: Point, setPixel: SetPixel): void {
  const area = (b[0] - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (b[1] - a[1])
  const isBackside = area >= 0
  if (isBackside) return
  const shade = brightness(a, b, c)
  const minX = Math.max(0, Math.floor(Math.min(a[0], b[0], c[0])))
  const maxX = Math.ceil(Math.max(a[0], b[0], c[0]))
  const minY = Math.max(0, Math.floor(Math.min(a[1], b[1], c[1])))
  const maxY = Math.ceil(Math.max(a[1], b[1], c[1]))
  for (let y = minY; y <= maxY; y++) {
    for (let x = minX; x <= maxX; x++) {
      const px = x + 0.5
      const py = y + 0.5
      const weightB = ((px - a[0]) * (c[1] - a[1]) - (c[0] - a[0]) * (py - a[1])) / area
      const weightC = ((b[0] - a[0]) * (py - a[1]) - (px - a[0]) * (b[1] - a[1])) / area
      const weightA = 1 - weightB - weightC
      const isInside = weightA >= 0 && weightB >= 0 && weightC >= 0
      if (isInside) setPixel(x, y, weightA * a[2] + weightB * b[2] + weightC * c[2], shade)
    }
  }
}

/** Light comes from the upper left, in front of the part. */
function brightness(a: Point, b: Point, c: Point): number {
  const u = [b[0] - a[0], a[1] - b[1], b[2] - a[2]] as const
  const v = [c[0] - a[0], a[1] - c[1], c[2] - a[2]] as const
  const normal = [
    u[1] * v[2] - u[2] * v[1],
    u[2] * v[0] - u[0] * v[2],
    u[0] * v[1] - u[1] * v[0],
  ] as const
  const length = Math.hypot(...normal) || 1
  const light = [-0.4, 0.5, 0.77] as const
  const angle = (normal[0] * light[0] + normal[1] * light[1] + normal[2] * light[2]) / length
  return 0.45 + 0.65 * Math.max(0, angle)
}

function averagePixels(shades: Float32Array, largeWidth: number): Buffer {
  const pixels = Buffer.alloc(WIDTH * HEIGHT * 4)
  for (let y = 0; y < HEIGHT; y++) {
    for (let x = 0; x < WIDTH; x++) {
      const samples = []
      for (let i = 0; i < OVERSAMPLING ** 2; i++) {
        const row = y * OVERSAMPLING + Math.floor(i / OVERSAMPLING)
        samples.push(shades[row * largeWidth + x * OVERSAMPLING + (i % OVERSAMPLING)] ?? 0)
      }
      const filled = samples.filter((shade) => shade > 0)
      const shade = filled.reduce((sum, value) => sum + value, 0) / (filled.length || 1)
      const color = FILAMENT.map((channel) => Math.min(255, Math.round(channel * shade)))
      const opacity = Math.round((255 * filled.length) / samples.length)
      pixels.set([...color, opacity], (y * WIDTH + x) * 4)
    }
  }
  return pixels
}

/** Minimal PNG: header, compressed RGBA rows, end mark. */
function encodePng(width: number, height: number, pixels: Buffer): Buffer {
  const header = Buffer.alloc(13)
  header.writeUInt32BE(width, 0)
  header.writeUInt32BE(height, 4)
  header.set([8, 6], 8) // 8 bits per channel, RGBA
  const rows: Buffer[] = []
  for (let y = 0; y < height; y++) {
    const noFilter = Buffer.from([0])
    rows.push(noFilter, pixels.subarray(y * width * 4, (y + 1) * width * 4))
  }
  return Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    pngChunk('IHDR', header),
    pngChunk('IDAT', deflateSync(Buffer.concat(rows), { level: 9 })),
    pngChunk('IEND', Buffer.alloc(0)),
  ])
}

function pngChunk(type: string, data: Buffer): Buffer {
  const content = Buffer.concat([Buffer.from(type, 'latin1'), data])
  const length = Buffer.alloc(4)
  length.writeUInt32BE(data.length)
  const checksum = Buffer.alloc(4)
  checksum.writeUInt32BE(crc32(content))
  return Buffer.concat([length, content, checksum])
}
