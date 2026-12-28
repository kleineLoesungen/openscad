import {
  BufferAttribute,
  BufferGeometry,
  Color,
  DirectionalLight,
  GridHelper,
  HemisphereLight,
  Mesh,
  MeshStandardMaterial,
  PerspectiveCamera,
  Scene,
  Vector3,
  WebGLRenderer,
} from 'three'
import { OrbitControls } from 'three/addons/controls/OrbitControls.js'
import { measureBounds, type Triangles } from './mesh.ts'

const GRID_CELL_MM = 10
const FIELD_OF_VIEW_DEGREES = 35
const VIEW_DIRECTION = new Vector3(-0.45, -1, 0.95).normalize()

export interface Viewer {
  show(triangles: Triangles): void
  center(): void
  dispose(): void
}

/**
 * Shows a mesh on a print bed with 10 mm squares.
 * @throws if the browser has no WebGL
 */
export function createViewer(container: HTMLElement): Viewer {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2))
  container.prepend(renderer.domElement)

  const colors = getComputedStyle(container)
  const cssColor = (name: string) => new Color(colors.getPropertyValue(name).trim())

  const scene = new Scene()
  const camera = new PerspectiveCamera(FIELD_OF_VIEW_DEGREES)
  camera.up.set(0, 0, 1) // OpenSCAD and printers use z as height
  const lamp = new DirectionalLight(0xffffff, 2)
  camera.add(lamp)
  scene.add(camera, new HemisphereLight(0xffffff, 0x8899bb, 1.6))

  const material = new MeshStandardMaterial({
    color: cssColor('--filament'),
    flatShading: true,
    roughness: 0.75,
  })
  const part = new Mesh(new BufferGeometry(), material)
  scene.add(part)
  let bed: GridHelper | undefined

  const controls = new OrbitControls(camera, renderer.domElement)
  const draw = () => renderer.render(scene, camera)
  controls.addEventListener('change', draw)

  const center = () => {
    part.geometry.computeBoundingSphere()
    const sphere = part.geometry.boundingSphere
    if (!sphere) return
    const halfAngle = (FIELD_OF_VIEW_DEGREES / 2) * (Math.PI / 180)
    const distance = (sphere.radius * 1.05) / Math.sin(halfAngle) / Math.min(1, camera.aspect)
    controls.target.copy(sphere.center)
    camera.position.copy(sphere.center).addScaledVector(VIEW_DIRECTION, distance)
    camera.near = distance / 100
    camera.far = distance * 10
    camera.updateProjectionMatrix()
    controls.update()
    draw()
  }

  const replaceBed = (triangles: Triangles) => {
    const { min, max } = measureBounds(triangles)
    const reach = Math.max(...[...min.slice(0, 2), ...max.slice(0, 2)].map(Math.abs))
    const cells = 2 * (Math.ceil(reach / GRID_CELL_MM) + 1)
    bed?.removeFromParent()
    bed?.dispose()
    bed = new GridHelper(cells * GRID_CELL_MM, cells, cssColor('--ink'), cssColor('--line'))
    bed.rotateX(Math.PI / 2)
    bed.position.z = min[2] - 0.05 // just below the part, otherwise the lines flicker
    scene.add(bed)
  }

  const observer = new ResizeObserver(() => {
    const { clientWidth, clientHeight } = container
    camera.aspect = clientWidth / clientHeight
    camera.updateProjectionMatrix()
    renderer.setSize(clientWidth, clientHeight)
    draw()
  })
  observer.observe(container)

  let isFirstPart = true
  return {
    show(triangles) {
      part.geometry.dispose()
      part.geometry = new BufferGeometry()
      part.geometry.setAttribute('position', new BufferAttribute(triangles, 3))
      part.geometry.computeVertexNormals()
      replaceBed(triangles)
      if (isFirstPart) center()
      isFirstPart = false
      draw()
    },
    center,
    dispose() {
      observer.disconnect()
      controls.dispose()
      part.geometry.dispose()
      material.dispose()
      bed?.dispose()
      renderer.dispose()
    },
  }
}
