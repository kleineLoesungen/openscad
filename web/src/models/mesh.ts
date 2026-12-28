import type { Size } from '../catalog.ts'

/** Triangle corners as x, y, z in mm; nine numbers per triangle. */
export type Triangles = Float32Array

const HEADER_BYTES = 84
const TRIANGLE_BYTES = 50
const NORMAL_BYTES = 12
const COORDINATES_PER_TRIANGLE = 9

/** Reads a binary STL file. */
export function parseStl(stl: Uint8Array): Triangles {
  const view = new DataView(stl.buffer, stl.byteOffset, stl.byteLength)
  const triangleCount = view.getUint32(HEADER_BYTES - 4, true)
  const triangles = new Float32Array(triangleCount * COORDINATES_PER_TRIANGLE)
  for (let i = 0; i < triangles.length; i++) {
    const triangle = Math.floor(i / COORDINATES_PER_TRIANGLE)
    const coordinate = i % COORDINATES_PER_TRIANGLE
    const offset = HEADER_BYTES + triangle * TRIANGLE_BYTES + NORMAL_BYTES + coordinate * 4
    triangles[i] = view.getFloat32(offset, true)
  }
  return triangles
}

export interface Bounds {
  min: Size
  max: Size
}

export function measureBounds(triangles: Triangles): Bounds {
  const min: Size = [Infinity, Infinity, Infinity]
  const max: Size = [-Infinity, -Infinity, -Infinity]
  triangles.forEach((value, i) => {
    const axis = (i % 3) as 0 | 1 | 2
    min[axis] = Math.min(min[axis], value)
    max[axis] = Math.max(max[axis], value)
  })
  return { min, max }
}

/** Outer dimensions, rounded to 0.1 mm. */
export function measureSize(triangles: Triangles): Size {
  const { min, max } = measureBounds(triangles)
  const extent = (axis: 0 | 1 | 2) => Math.round((max[axis] - min[axis]) * 10) / 10
  return [extent(0), extent(1), extent(2)]
}
