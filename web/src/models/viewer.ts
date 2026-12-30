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
import { TrackballControls } from 'three/addons/controls/TrackballControls.js'
import { measureBounds, type Triangles } from './mesh.ts'
import { createViewCube } from './view-cube.ts'

const GRID_CELL_MM = 10
const DIAGONAL_FIELD_OF_VIEW_DEGREES = 35
/** Looks from far away with a small angle, so parallel edges stay parallel as on a drawing. */
const STRAIGHT_FIELD_OF_VIEW_DEGREES = 2
/** Turn in radians when dragging across half of the picture: a bit less than half a turn. */
const ROTATE_SPEED = 3

const HEIGHT_AXIS = new Vector3(0, 0, 1) // OpenSCAD and printers use z as height

/**
 * Where the camera stands, seen from the part; front is where y is smallest, as in OpenSCAD.
 * Top and bottom are tilted a tiny bit, because the camera needs to know which side is up.
 */
const VIEW_DIRECTIONS = {
  diagonal: [-0.45, -1, 0.95],
  front: [0, -1, 0],
  back: [0, 1, 0],
  left: [-1, 0, 0],
  right: [1, 0, 0],
  top: [0, -0.001, 1],
  bottom: [0, -0.001, -1],
} as const

export type View = keyof typeof VIEW_DIRECTIONS

export const views = Object.keys(VIEW_DIRECTIONS) as View[]

export interface Viewer {
  show(triangles: Triangles): void
  /** Turns the camera and fits the part into the picture. */
  lookFrom(view: View): void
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
  const camera = new PerspectiveCamera(DIAGONAL_FIELD_OF_VIEW_DEGREES)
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

  const controls = createFreeRotation(camera, renderer.domElement)
  const draw = () => {
    renderer.render(scene, camera)
    cube.turn(camera.matrixWorldInverse.elements)
  }
  controls.addEventListener('change', draw)

  const lookFrom = (view: View) => {
    part.geometry.computeBoundingSphere()
    const sphere = part.geometry.boundingSphere
    if (!sphere) return
    camera.fov =
      view === 'diagonal' ? DIAGONAL_FIELD_OF_VIEW_DEGREES : STRAIGHT_FIELD_OF_VIEW_DEGREES
    const halfAngle = (camera.fov / 2) * (Math.PI / 180)
    const distance = (sphere.radius * 1.05) / Math.sin(halfAngle) / Math.min(1, camera.aspect)
    const direction = new Vector3(...VIEW_DIRECTIONS[view]).normalize()
    controls.target.copy(sphere.center)
    camera.position.copy(sphere.center).addScaledVector(direction, distance)
    camera.near = distance / 100
    camera.far = distance * 10
    camera.updateProjectionMatrix()
    camera.up.copy(HEIGHT_AXIS)
    camera.lookAt(controls.target)
    // Free rotation turns around the edges of the picture, so "up" has to be exactly upwards there
    camera.up.set(0, 1, 0).applyQuaternion(camera.quaternion)
    controls.panSpeed = 2 * Math.tan(halfAngle) // the part follows the pointer at every angle
    controls.update()
    draw()
  }
  const cube = createViewCube(lookFrom)
  container.append(cube.node)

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
    controls.handleResize()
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
      if (isFirstPart) lookFrom('diagonal')
      isFirstPart = false
      draw()
    },
    lookFrom,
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

/** Turns in every direction, also upside down; the view cube leads back to a straight view. */
function createFreeRotation(camera: PerspectiveCamera, canvas: HTMLElement): TrackballControls {
  const controls = new TrackballControls(camera, canvas)
  controls.staticMoving = true // stops together with the pointer
  controls.rotateSpeed = ROTATE_SPEED
  controls.keys = ['', '', ''] // letters on the keyboard belong to the input fields
  // The controls only collect movements; one update per frame is enough to show them
  let frame = 0
  const update = () => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(() => controls.update())
  }
  canvas.addEventListener('pointermove', update)
  canvas.addEventListener('wheel', update, { passive: true })
  return controls
}
