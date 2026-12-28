import { strToU8, zipSync } from 'fflate'
import type { Triangles } from './mesh.ts'

const CONTENT_TYPES = `<?xml version="1.0" encoding="UTF-8"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="model" ContentType="application/vnd.ms-package.3dmanufacturing-3dmodel+xml"/>
</Types>`

const RELATIONSHIPS = `<?xml version="1.0" encoding="UTF-8"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Target="/3D/3dmodel.model" Id="rel0" Type="http://schemas.microsoft.com/3dmanufacturing/2013/01/3dmodel"/>
</Relationships>`

/**
 * Builds a 3MF file, which is a ZIP archive with the mesh as XML.
 * We do this ourselves because the 3MF export of the OpenSCAD WebAssembly build crashes.
 */
export function create3mf(triangles: Triangles): Uint8Array {
  return zipSync({
    '[Content_Types].xml': strToU8(CONTENT_TYPES),
    '_rels/.rels': strToU8(RELATIONSHIPS),
    '3D/3dmodel.model': strToU8(createModelXml(triangles)),
  })
}

function createModelXml(triangles: Triangles): string {
  const { vertices, corners } = shareVertices(triangles)
  const vertexXml = vertices.map(([x, y, z]) => `<vertex x="${x}" y="${y}" z="${z}"/>`)
  const triangleXml: string[] = []
  for (let i = 0; i < corners.length; i += 3) {
    const [v1, v2, v3] = corners.slice(i, i + 3)
    // Rounding can collapse tiny triangles; 3MF forbids triangles without area
    const hasArea = v1 !== v2 && v2 !== v3 && v3 !== v1
    if (hasArea) triangleXml.push(`<triangle v1="${v1}" v2="${v2}" v3="${v3}"/>`)
  }
  return `<?xml version="1.0" encoding="UTF-8"?>
<model unit="millimeter" xmlns="http://schemas.microsoft.com/3dmanufacturing/core/2015/02">
<resources><object id="1" type="model"><mesh>
<vertices>${vertexXml.join('')}</vertices>
<triangles>${triangleXml.join('')}</triangles>
</mesh></object></resources>
<build><item objectid="1"/></build>
</model>`
}

/** STL repeats every corner per triangle; 3MF needs shared vertices to be watertight. */
function shareVertices(triangles: Triangles) {
  const indexByPosition = new Map<string, number>()
  const vertices: number[][] = []
  const corners: number[] = []
  for (let i = 0; i < triangles.length; i += 3) {
    const position = Array.from(triangles.subarray(i, i + 3))
    const key = position.join()
    let index = indexByPosition.get(key)
    if (index === undefined) {
      index = vertices.push(position) - 1
      indexByPosition.set(key, index)
    }
    corners.push(index)
  }
  return { vertices, corners }
}
