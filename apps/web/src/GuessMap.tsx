import {
  type Coordinates,
  discOutline,
  IMAGERY,
  type Position,
  type Shape,
  shapeLength,
  shapePoints,
  shortestPath,
} from '@game/core'
import {
  type ExpressionSpecification,
  type GeoJSONSource,
  LngLatBounds,
  Map as MapLibreMap,
  Marker,
  setWorkerUrl,
} from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import {
  type ReactNode,
  useEffect,
  useId,
  useMemo,
  useRef,
  useState,
} from 'react'
import { imageryCreditHtml } from './ImageryCredit.tsx'
import { Loading } from './Loading.tsx'
import { formatNumber, t, useLanguage } from './language.ts'
import mapThumbnail from './map-thumbnail.png'
import { animate } from './motion.ts'
import { CROSS } from './Puzzle.tsx'
import { RouteLine } from './RouteLine.tsx'
import { addStopPin, onDoubleClick, type VisitedStop } from './stop-pin.ts'

// Vite does not find MapLibre's worker by itself, and without it the map has
// no borders or labels.
setWorkerUrl(workerUrl)

/** Backgrounds for the view button: both show North Africa. */
const THUMBNAILS = {
  map: mapThumbnail,
  satellite: IMAGERY.tilesUrl
    .replace('{z}', '3')
    .replace('{x}', '4')
    .replace('{y}', '3'),
}

type PaintProperty = Parameters<MapLibreMap['setPaintProperty']>[1]
type PaintValue = Parameters<MapLibreMap['setPaintProperty']>[2]

/** The same green as the answer's pin. */
const SHAPE_COLOR = '#15803d'

/** On the imagery: white would outshine it. */
const BORDER_COLOR = '#e8e2d0'

/**
 * The style draws thin grey borders, which disappear on the imagery. There,
 * lines are off-white, with a soft dark edge from the "-edge" layers below them.
 */
const ON_SATELLITE: [
  layer: string,
  property: PaintProperty,
  value: PaintValue,
][] = [
  ['boundary_2', 'line-color', BORDER_COLOR],
  ['boundary_2', 'line-opacity', 0.75],
  ['boundary_2', 'line-width', lineWidth(0)],
  ['boundary_disputed', 'line-color', BORDER_COLOR],
  ['boundary_disputed', 'line-width', lineWidth(0)],
  ['boundary_3', 'line-color', BORDER_COLOR],
  ['boundary_3', 'line-opacity', 0.65],
  ['shape-fill', 'fill-color', '#4ade80'],
  ['shape-fill', 'fill-opacity', 0.2],
  ['shape-line', 'line-color', '#4ade80'],
  ['shape-line', 'line-opacity', 1],
  // Dark dashes would disappear on the imagery, white ones on the map.
  ['path', 'line-color', '#fff'],
]

/** The style starts them at zoom 5, too late to see where a region is. */
const REGION_BORDERS_ZOOM = 2
const REGION_BORDERS_ON_MAP: [property: PaintProperty, value: PaintValue][] = [
  ['line-color', '#7a6ca6'],
  ['line-opacity', ['interpolate', ['linear'], ['zoom'], 2, 0.45, 4, 0.8]],
  ['line-dasharray', [2.5, 1.5]],
  ['line-width', regionLineWidth(0)],
]

/** Of borders inside countries. Those of districts stay thinner. */
function regionLineWidth(extra: number): ExpressionSpecification {
  const width = (region: number, district: number): ExpressionSpecification => [
    'case',
    ['<=', ['get', 'admin_level'], 4],
    region + extra,
    district + extra,
  ]
  return [
    'interpolate',
    ['linear'],
    ['zoom'],
    2,
    width(0.7, 0.5),
    4,
    width(1.15, 0.6),
    12,
    width(2.3, 1.3),
  ]
}

/** Of borders on the imagery, thicker when closer. */
function lineWidth(extra: number): ExpressionSpecification {
  return [
    'interpolate',
    ['linear'],
    ['zoom'],
    1,
    1 + extra,
    5,
    1.6 + extra,
    12,
    3 + extra,
  ]
}

/** Dark layers below the borders on the imagery. */
const EDGES: {
  id: string
  edge: string
  width: ExpressionSpecification
  opacity: number
}[] = [
  {
    id: 'boundary_3',
    edge: 'region-edge',
    width: regionLineWidth(1.5),
    opacity: 0.22,
  },
  {
    id: 'boundary_2',
    edge: 'boundary-edge',
    width: lineWidth(2),
    opacity: 0.4,
  },
]

/** The longest: MapLibre skips flights for those who want less motion. */
const FLIGHT_MS = 4500
const RECENTER_MS = 1200
const NORTH_MS = 600
const GLOBE_WAIT_MS = 2000
const PATH_MS = 450
const ROUTE_MS = 1600

const WORLD = { center: [0, 20] as [number, number], zoom: 1 }

const lineData = (path: Coordinates[]) => ({
  type: 'Feature' as const,
  properties: {},
  geometry: {
    type: 'LineString' as const,
    coordinates: path.map(({ lat, lon }) => [lon, lat]),
  },
})

/** A part of a route. */
export interface Leg {
  color: string
  path: Coordinates[]
}

const routeLength = (route: Leg[]) =>
  route.reduce((sum, { path }) => sum + path.length, 0)

/** The first points of a route, in lines of their own colors. */
function routeData(route: Leg[], points: number) {
  let left = points
  const features = route.flatMap(({ color, path }) => {
    const drawn = path.slice(0, Math.max(0, left))
    left -= path.length
    // A line needs two points.
    if (drawn.length < 2) return []
    return [{ ...lineData(drawn), properties: { color } }]
  })
  // Where two of them share a way, the first stays on top.
  return { type: 'FeatureCollection' as const, features: features.reverse() }
}

/** Discs are drawn as polygons, so that they keep their size on the ground. */
function shapeData(shape: Shape | undefined) {
  const feature = <T,>(geometry: T) => ({
    type: 'Feature' as const,
    properties: {},
    geometry,
  })
  const polygons = (coordinates: Position[][][]) =>
    feature({ type: 'MultiPolygon' as const, coordinates })
  if (!shape) return polygons([])
  if (shape.type === 'area') return polygons(shape.polygons)
  const [first] = shape.lines
  if (first?.[0] && first.length === 1) {
    return polygons([[discOutline(first[0], shape.marginKm)]])
  }
  return feature({
    type: 'MultiLineString' as const,
    coordinates: shape.lines,
  })
}

/** On the copy of the world nearest to a longitude. */
function shapeBounds(shape: Shape, nearLon: number) {
  const disc = shape.type === 'line' && shapePoints(shape).length === 1
  const points = disc
    ? shapePoints(shape).flatMap((p) => discOutline(p, shape.marginKm))
    : shapePoints(shape)
  const bounds = new LngLatBounds()
  for (const [lon, lat] of points) {
    bounds.extend([lon + 360 * Math.round((nearLon - lon) / 360), lat])
  }
  return bounds
}

/** The ground a square image shows. */
function imageBounds({ lat, lon }: Coordinates, widthKm: number) {
  const height = widthKm / 2 / 111.2
  const width = height / Math.cos((lat * Math.PI) / 180)
  return new LngLatBounds(
    [lon - width, lat - height],
    [lon + width, lat + height],
  )
}

function createPin(
  kind: 'guess' | 'answer' | 'missed' | 'rival',
  label: string,
) {
  const pin = document.createElement('div')
  pin.className = `map-pin ${kind}`
  const text = document.createElement('span')
  text.textContent = label
  pin.append(text)
  return pin
}

const isSamePoint = (a: Coordinates, b: Coordinates) =>
  a.lat === b.lat && a.lon === b.lon

/** Shows the whole place, or what its image showed. */
function zoomTo(
  map: MapLibreMap,
  lon: number,
  place: Coordinates,
  shape: Shape | undefined,
  widthKm: number,
) {
  const bounds = shape
    ? shapeBounds(shape, lon)
    : imageBounds({ ...place, lon }, widthKm)
  map.fitBounds(bounds, { padding: shape ? 60 : 0, duration: 1000 })
}

function zoomOnDoubleClick(
  map: MapLibreMap,
  pin: HTMLElement,
  lon: number,
  place: Coordinates,
  shape: Shape | undefined,
  widthKm = 100,
) {
  pin.classList.add('zoomable')
  pin.title = t.map.zoom
  onDoubleClick(pin, () => zoomTo(map, lon, place, shape, widthKm))
}

/** What MapLibre moves or zooms the map with. */
const MOVING_KEYS = /^(Arrow|[-+=_]$)/

function describePosition({ lat, lon }: Coordinates) {
  const degrees = (value: number) => formatNumber(Math.abs(value), 1)
  return t.map.position(degrees(lat), lat >= 0, degrees(lon), lon >= 0)
}

/** Matches the thumbnail's width in style.css. */
const thumbnailWidth = () => Math.min(260, window.innerWidth * 0.35)

interface Props {
  round: number
  satelliteAllowed: boolean
  /** False to hide borders and names, whatever the player prefers. */
  bordersAllowed?: boolean
  /** The puzzle image covers the map's top left corner. */
  thumbnailShown: boolean
  guess: Coordinates | undefined
  /** The place, or its nearest point if it has a shape. */
  answer: Coordinates | undefined
  shape: Shape | undefined
  /** Ground width of the puzzle image, once answered. */
  widthKm: number | undefined
  namesAllowed: boolean
  onGuess: ((guess: Coordinates) => void) | undefined
  /** Another number shows the answer again, after moving the map. */
  recentered?: number
  /** To learn instead of guess: flies over a globe to each new answer. */
  globe?: boolean
  /** Next to the pin of the answer. */
  answerLabel?: string
  /** Shown at the start of each round, instead of the world. */
  view?: [west: number, south: number, east: number, north: number]
  /** Lines to follow, drawn on from where they ended before. */
  route?: Leg[]
  /** Whose routes they are, if there are several. */
  legend?: { name: string; color: string }[] | undefined
  /** Numbered along the route. With them, there is no other pin of the answer. */
  visited?: VisitedStop[]
  /** The last one visited is that of this round. */
  arrived?: boolean
  /** An earlier guess that was wrong. */
  missed?: (Coordinates & { label: string }) | undefined
  /** Where the opponent guessed. */
  rival?: (Coordinates & { label: string }) | undefined
  /** Cannot be moved, and has no buttons. */
  locked?: boolean
  /** Over the bottom left of the map, which keeps the answer clear of it. */
  children?: ReactNode
}

export function GuessMap({
  round,
  satelliteAllowed,
  bordersAllowed = true,
  thumbnailShown,
  guess,
  answer: place,
  shape,
  widthKm = 100,
  namesAllowed,
  onGuess,
  recentered = 0,
  globe = false,
  answerLabel,
  view,
  route,
  legend,
  visited,
  arrived = false,
  missed,
  rival,
  locked = false,
  children,
}: Props) {
  const covered = children !== undefined && children !== false
  // The same point for the same place, or the map would move again when only
  // its name changes, with the language.
  const { lat, lon } = place ?? {}
  const answer = useMemo(
    () => (lat === undefined || lon === undefined ? undefined : { lat, lon }),
    [lat, lon],
  )
  const container = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<MapLibreMap>()
  const [styleReady, setStyleReady] = useState(false)
  const [failed, setFailed] = useState(false)
  const [globeReady, setGlobeReady] = useState(false)
  /** How many points of the route are on the map. */
  const routeDrawn = useRef(0)
  const viewShown = useRef(false)
  const flownTo = useRef<Coordinates>(undefined)
  const lastRecentered = useRef(recentered)
  const [satellite, setSatellite] = useState(globe)
  /** The keyboard moves the map below a cross, which marks the guess. */
  const [aiming, setAiming] = useState(false)
  /** What a screen reader says: where the cross is. */
  const [position, setPosition] = useState('')
  const hintId = useId()
  const placeGuess = useRef(onGuess)
  const compass = useRef<SVGSVGElement>(null)
  /** Borders and labels, in both views. */
  const [labels, setLabels] = useState(true)
  /** Layers of borders and labels, and whether they hold names. */
  const labelLayers = useRef<{ id: string; names: boolean }[]>([])
  /** Layers with names, and what they show in English. */
  const nameLayers = useRef<{ id: string; field: ExpressionSpecification }[]>(
    [],
  )
  const language = useLanguage()
  const guessLabel = t.map.yourGuess
  const placeLabel =
    answerLabel ?? (shape && guess ? t.map.closest : t.map.correct)
  /** What ON_SATELLITE replaces. */
  const onMap = useRef<(PaintValue | undefined)[]>([])

  useEffect(() => {
    if (!container.current) return
    const instance = new MapLibreMap({
      container: container.current,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      ...WORLD,
      attributionControl: { compact: true },
      // Done below instead.
      trackResize: false,
      locale: {
        'Map.Title': t.map.label,
        'AttributionControl.ToggleAttribution': t.map.credits,
      },
    })
    // Start with the credits folded behind their (i) button. That is allowed
    // because the menu shows them too. MapLibre has no option for it: it only
    // opens them when it adds the "compact" class itself.
    const credits = container.current.querySelector('.maplibregl-ctrl-attrib')
    credits?.classList.add('maplibregl-compact')
    credits?.classList.remove('maplibregl-compact-show')
    // Without the style there is no map at all; other errors are single tiles.
    instance.on('error', () => setFailed(true))
    instance.on('style.load', () => {
      if (globe) instance.setProjection({ type: 'globe' })
      instance.addSource('satellite', {
        type: 'raster',
        tiles: [IMAGERY.tilesUrl],
        tileSize: 256,
        maxzoom: IMAGERY.maxZoom,
        attribution: imageryCreditHtml,
      })
      // The style ends with its borders, then its labels.
      const layers = instance.getStyle().layers
      const firstLabel = layers.findIndex((l) => l.id.startsWith('boundary'))
      labelLayers.current = layers
        .filter((l, i) => i >= firstLabel || l.type === 'symbol')
        .map((l) => ({ id: l.id, names: l.type === 'symbol' }))
      nameLayers.current = layers.flatMap((layer) => {
        if (layer.type !== 'symbol') return []
        const field = layer.layout?.['text-field']
        // Others show road numbers, for instance.
        return JSON.stringify(field ?? '').includes('name:latin')
          ? { id: layer.id, field: field as ExpressionSpecification }
          : []
      })
      // Below borders and labels, so that they can be shown on the imagery.
      instance.addLayer(
        {
          id: 'satellite',
          type: 'raster',
          source: 'satellite',
          layout: { visibility: 'none' },
        },
        layers[firstLabel]?.id,
      )
      for (const { id, edge, width, opacity } of EDGES) {
        const borders = layers.find((l) => l.id === id)
        if (borders?.type !== 'line') continue
        instance.addLayer(
          {
            ...borders,
            id: edge,
            ...(id === 'boundary_3' && { minzoom: REGION_BORDERS_ZOOM }),
            layout: { ...borders.layout, visibility: 'none' },
            paint: {
              'line-color': '#000',
              'line-opacity': opacity,
              'line-width': width,
            },
          },
          layers[firstLabel]?.id,
        )
      }
      if (instance.getLayer('boundary_3')) {
        instance.setLayerZoomRange('boundary_3', REGION_BORDERS_ZOOM, 24)
        for (const [property, value] of REGION_BORDERS_ON_MAP) {
          instance.setPaintProperty('boundary_3', property, value)
        }
      }
      instance.addSource('shape', {
        type: 'geojson',
        data: shapeData(undefined),
      })
      instance.addLayer({
        id: 'shape-fill',
        type: 'fill',
        source: 'shape',
        filter: ['==', ['geometry-type'], 'Polygon'],
        paint: { 'fill-color': SHAPE_COLOR, 'fill-opacity': 0.35 },
      })
      instance.addLayer({
        id: 'shape-edge',
        type: 'line',
        source: 'shape',
        layout: {
          'line-cap': 'round',
          'line-join': 'round',
          visibility: 'none',
        },
        paint: {
          'line-color': '#000',
          'line-width': ['case', ['==', ['geometry-type'], 'Polygon'], 5, 9],
          'line-opacity': 0.55,
        },
      })
      instance.addLayer({
        id: 'shape-line',
        type: 'line',
        source: 'shape',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: {
          'line-color': SHAPE_COLOR,
          'line-width': ['case', ['==', ['geometry-type'], 'Polygon'], 2.5, 6],
          'line-opacity': 0.8,
        },
      })
      instance.addSource('route', {
        type: 'geojson',
        data: routeData([], 0),
      })
      instance.addLayer({
        id: 'route-edge',
        type: 'line',
        source: 'route',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': '#fff', 'line-width': 6, 'line-opacity': 0.8 },
      })
      instance.addLayer({
        id: 'route',
        type: 'line',
        source: 'route',
        layout: { 'line-cap': 'round', 'line-join': 'round' },
        paint: { 'line-color': ['get', 'color'], 'line-width': 3 },
      })
      instance.addSource('path', { type: 'geojson', data: lineData([]) })
      instance.addLayer({
        id: 'path',
        type: 'line',
        source: 'path',
        paint: {
          'line-color': '#111827',
          'line-width': 3,
          'line-dasharray': [2, 1.5],
        },
      })
      onMap.current = ON_SATELLITE.map(
        ([layer, property]) =>
          instance.getLayer(layer) &&
          instance.getPaintProperty(layer, property),
      )
      setStyleReady(true)
    })
    setMap(instance)
    // Drawn again before the browser paints, so that the map neither flickers
    // nor lags behind while the text next to it folds.
    const resizing = new ResizeObserver(() => {
      instance.resize()
      if (instance.isStyleLoaded()) instance.redraw()
    })
    resizing.observe(container.current)
    return () => {
      resizing.disconnect()
      setStyleReady(false)
      routeDrawn.current = 0
      viewShown.current = false
      instance.remove()
    }
  }, [globe])

  // biome-ignore lint/correctness/useExhaustiveDependencies: each new round goes back to the world view
  useEffect(() => {
    if (!map || globe) return
    // Shows the answer instead, below.
    if (answer) return
    map.stop()
    if (!view) {
      map.jumpTo({ ...WORLD, bearing: 0, pitch: 0 })
      return
    }
    map.resize()
    map.fitBounds(view, {
      // The buttons cover the right side.
      padding: { top: 20, right: 90, bottom: 20, left: 20 },
      duration: viewShown.current ? RECENTER_MS : 0,
      bearing: 0,
      pitch: 0,
    })
    viewShown.current = true
  }, [map, round, globe, recentered])

  // The first flight waits for the globe to be drawn, but not forever.
  useEffect(() => {
    if (!map || !styleReady || !globe) return
    const ready = () => setGlobeReady(true)
    const timeout = setTimeout(ready, GLOBE_WAIT_MS)
    const subscription = map.on('idle', ready)
    return () => {
      clearTimeout(timeout)
      subscription.unsubscribe()
    }
  }, [map, styleReady, globe])

  // biome-ignore lint/correctness/useExhaustiveDependencies: recentering does it again
  useEffect(() => {
    if (!map || !globeReady || !answer) return
    const recentering = flownTo.current === answer
    flownTo.current = answer
    // The image shows more than a small place.
    const bounds =
      shape && shapeLength(shape) > widthKm * 1000
        ? shapeBounds(shape, answer.lon)
        : imageBounds(answer, widthKm)
    map.fitBounds(bounds, {
      padding: 60,
      duration: recentering ? RECENTER_MS : FLIGHT_MS,
      // North up again, if the player turned the map.
      bearing: 0,
      pitch: 0,
    })
  }, [map, globeReady, recentered, answer, shape, widthKm])

  useEffect(() => {
    if (!map || !onGuess) return
    const subscription = map.on('click', (event) => {
      // Panning past the antimeridian gives longitudes beyond 180.
      const { lat, lng } = event.lngLat.wrap()
      onGuess({ lat, lon: lng })
    })
    return () => subscription.unsubscribe()
  }, [map, onGuess])

  // Without a mouse or a finger: the arrow keys move the map, as MapLibre
  // provides, and the space bar puts the pin in the middle.
  const canGuess = onGuess !== undefined
  useEffect(() => {
    if (!map || !canGuess) return
    const canvas = map.getCanvas()
    canvas.setAttribute('aria-describedby', hintId)
    const middle = () => {
      const { lat, lng } = map.getCenter().wrap()
      return { lat, lon: lng }
    }
    const tell = () => setPosition(describePosition(middle()))
    function aim() {
      setAiming(true)
      tell()
    }
    /** By the keyboard, since the last pin. */
    let moved = false
    const onFocus = () => {
      if (!canvas.matches(':focus-visible')) return
      moved = true
      aim()
    }
    const stop = () => {
      moved = false
      setAiming(false)
    }
    function onKeyDown(event: KeyboardEvent) {
      if (MOVING_KEYS.test(event.key)) {
        moved = true
        aim()
      }
      // Enter is also for the button that checks the guess, once there is one.
      if (event.key !== ' ' && (event.key !== 'Enter' || !moved)) return
      event.preventDefault()
      event.stopPropagation()
      moved = false
      const here = middle()
      placeGuess.current?.(here)
      setAiming(true)
      setPosition(`${t.map.yourGuess}: ${describePosition(here)}`)
    }
    onFocus()
    canvas.addEventListener('focus', onFocus)
    canvas.addEventListener('blur', stop)
    canvas.addEventListener('pointerdown', stop)
    canvas.addEventListener('keydown', onKeyDown)
    const subscription = map.on('moveend', () => {
      if (document.activeElement === canvas) tell()
    })
    return () => {
      stop()
      setPosition('')
      canvas.removeAttribute('aria-describedby')
      canvas.removeEventListener('focus', onFocus)
      canvas.removeEventListener('blur', stop)
      canvas.removeEventListener('pointerdown', stop)
      canvas.removeEventListener('keydown', onKeyDown)
      subscription.unsubscribe()
    }
  }, [map, canGuess, hintId])

  // The needle follows the map at every frame, so React does not draw it.
  useEffect(() => {
    if (!map) return
    const subscription = map.on('rotate', () => {
      if (!compass.current) return
      compass.current.style.transform = `rotate(${-map.getBearing()}deg)`
    })
    return () => subscription.unsubscribe()
  }, [map])

  useEffect(() => {
    placeGuess.current = onGuess
  }, [onGuess])

  useEffect(() => {
    if (!map || !guess) return
    const pin = createPin('guess', guessLabel)
    // When it is on the place, there is no other pin to zoom in with.
    if (answer && isSamePoint(guess, answer)) {
      zoomOnDoubleClick(map, pin, guess.lon, answer, shape, widthKm)
    }
    const marker = new Marker({
      element: pin,
      anchor: 'bottom',
    })
      .setLngLat([guess.lon, guess.lat])
      .addTo(map)
    return () => {
      marker.remove()
    }
  }, [map, guess, answer, shape, widthKm, guessLabel])

  useEffect(() => {
    // A guess on the place needs no second pin.
    if (!map || !answer) return
    if (visited || (guess && isSamePoint(guess, answer))) return
    const path = guess ? shortestPath(guess, answer) : [answer]
    // The path's end, not the answer itself: past the antimeridian it lies
    // on the next copy of the world, where the line leads.
    const end = path.at(-1) ?? answer
    const pin = createPin('answer', placeLabel)
    zoomOnDoubleClick(map, pin, end.lon, answer, shape, widthKm)
    const marker = new Marker({
      element: pin,
      anchor: 'center',
    })
      .setLngLat([end.lon, end.lat])
      .addTo(map)
    return () => {
      marker.remove()
    }
  }, [map, guess, answer, shape, widthKm, placeLabel, visited])

  useEffect(() => {
    if (!map || !missed) return
    const marker = new Marker({
      element: createPin('missed', missed.label),
      anchor: 'bottom',
    })
      .setLngLat([missed.lon, missed.lat])
      .addTo(map)
    return () => {
      marker.remove()
    }
  }, [map, missed])

  useEffect(() => {
    if (!map || !rival) return
    const marker = new Marker({
      element: createPin('rival', rival.label),
      anchor: 'bottom',
    })
      .setLngLat([rival.lon, rival.lat])
      .addTo(map)
    return () => {
      marker.remove()
    }
  }, [map, rival])

  useEffect(() => {
    const recentering = lastRecentered.current !== recentered
    lastRecentered.current = recentered
    if (!map || !answer || globe) return
    if (view && shape && recentering) {
      map.fitBounds(shapeBounds(shape, answer.lon), {
        padding: 60,
        maxZoom: 10,
        duration: RECENTER_MS,
        bearing: 0,
        pitch: 0,
      })
      return
    }
    const bounds = new LngLatBounds()
    const path = guess ? shortestPath(guess, answer) : [answer]
    for (const { lat, lon } of path) bounds.extend([lon, lat])
    if (shape) {
      // The path may lead to another copy of the world.
      bounds.extend(shapeBounds(shape, path.at(-1)?.lon ?? answer.lon))
    }
    const left = thumbnailShown ? thumbnailWidth() + 60 : 90
    const bottom = covered ? 180 : 90
    // The map may just have changed width.
    map.resize()
    map.fitBounds(bounds, {
      padding: { top: 90, right: 90, bottom, left },
      // With a route, keeps part of it in sight.
      maxZoom: view ? 7 : guess ? 12 : 4,
      // At once after a guess, gently when the player asks for it.
      linear: !recentering,
      duration: recentering ? RECENTER_MS : 350,
      bearing: 0,
      pitch: 0,
    })
  }, [
    map,
    guess,
    answer,
    shape,
    thumbnailShown,
    globe,
    recentered,
    view,
    covered,
  ])

  useEffect(() => {
    if (!map || !styleReady) return
    map.getSource<GeoJSONSource>('shape')?.setData(shapeData(shape))
  }, [map, styleReady, shape])

  useEffect(() => {
    if (!map || !styleReady) return
    const source = map.getSource<GeoJSONSource>('path')
    const path = guess && answer ? shortestPath(guess, answer) : []
    if (path.length === 0) {
      source?.setData(lineData([]))
      return
    }
    // Draws the line from the guess to the answer.
    return animate(PATH_MS, (progress) => {
      const drawn = Math.max(2, Math.ceil(path.length * progress))
      source?.setData(lineData(path.slice(0, drawn)))
    })
  }, [map, styleReady, guess, answer])

  useEffect(() => {
    if (!map || !styleReady || !route) return
    const source = map.getSource<GeoJSONSource>('route')
    const length = routeLength(route)
    const from = Math.min(routeDrawn.current, length)
    return animate(ROUTE_MS, (progress) => {
      const drawn = Math.ceil(from + (length - from) * progress)
      routeDrawn.current = drawn
      source?.setData(routeData(route, drawn))
    })
  }, [map, styleReady, route])

  useEffect(() => {
    if (!map || !visited) return
    const removals = visited.map((stop, i) =>
      addStopPin(map, stop, {
        number: i + 1,
        current: arrived && i === visited.length - 1,
        // Above those of earlier visits to the same place.
        shift: visited.slice(0, i).filter((s) => isSamePoint(s, stop)).length,
        onZoom: () => zoomTo(map, stop.lon, stop, stop.shape, stop.widthKm),
        // The story may come back to it.
        onPick: () => placeGuess.current?.({ lat: stop.lat, lon: stop.lon }),
      }),
    )
    return () => {
      for (const remove of removals) remove()
    }
  }, [map, visited, arrived])

  useEffect(() => {
    if (!map || !styleReady) return
    map.setLayoutProperty(
      'satellite',
      'visibility',
      satellite ? 'visible' : 'none',
    )
    ON_SATELLITE.forEach(([layer, property, value], i) => {
      if (!map.getLayer(layer)) return
      const paint = satellite ? value : onMap.current[i]
      map.setPaintProperty(layer, property, paint)
    })
    map.setLayoutProperty(
      'shape-edge',
      'visibility',
      satellite ? 'visible' : 'none',
    )
  }, [map, styleReady, satellite])

  useEffect(() => {
    if (!map || !styleReady) return
    for (const { edge } of EDGES) {
      if (!map.getLayer(edge)) continue
      map.setLayoutProperty(
        edge,
        'visibility',
        satellite && labels ? 'visible' : 'none',
      )
    }
  }, [map, styleReady, satellite, labels])

  useEffect(() => {
    if (!map || !styleReady) return
    for (const { id, names } of labelLayers.current) {
      const shown = bordersAllowed && labels && (namesAllowed || !names)
      map.setLayoutProperty(id, 'visibility', shown ? 'visible' : 'none')
    }
  }, [map, styleReady, labels, bordersAllowed, namesAllowed])

  useEffect(() => {
    if (!map || !styleReady) return
    for (const { id, field } of nameLayers.current) {
      const name: ExpressionSpecification = [
        'coalesce',
        ['get', `name:${language}`],
        field,
      ]
      map.setLayoutProperty(id, 'text-field', language === 'en' ? field : name)
    }
  }, [map, styleReady, language])

  // MapLibre only takes them when it starts.
  // biome-ignore lint/correctness/useExhaustiveDependencies: the texts change with the language
  useEffect(() => {
    if (!map) return
    map.getCanvas().setAttribute('aria-label', t.map.label)
    const credits = map
      .getContainer()
      .querySelector('.maplibregl-ctrl-attrib-button')
    credits?.setAttribute('aria-label', t.map.credits)
    credits?.setAttribute('title', t.map.credits)
  }, [map, language])

  const otherView = satellite ? 'map' : 'satellite'
  const overlayLabel = namesAllowed
    ? labels
      ? t.map.hideAll
      : t.map.showAll
    : labels
      ? t.map.hideBorders
      : t.map.showBorders

  return (
    <div className={globe ? 'map globe' : 'map'}>
      <div className="map-canvas" ref={container} inert={locked} />
      {aiming && (
        <svg className="aim" viewBox="-20 -20 40 40" aria-hidden="true">
          <path d={CROSS} className="target-edge" />
          <path d={CROSS} />
        </svg>
      )}
      {onGuess && (
        <p id={hintId} className={aiming ? 'aim-hint' : 'visually-hidden'}>
          {t.map.keyboard}
        </p>
      )}
      <p className="visually-hidden" role="status">
        {position}
      </p>
      {failed && !styleReady ? (
        <p className="map-failed" role="alert">
          {t.map.failed}
        </p>
      ) : (
        !(globe ? globeReady : styleReady) && <Loading over="parent" />
      )}
      {legend && legend.length > 0 && (
        <ul className="route-legend" aria-label={t.scenario.routes}>
          {legend.map(({ name, color }) => (
            <li key={name} className="legend-entry">
              <RouteLine color={color} />
              {name}
            </li>
          ))}
        </ul>
      )}
      {children}
      <div className="map-switch" hidden={locked}>
        {satelliteAllowed && (
          <button
            type="button"
            className="view-button"
            style={{ backgroundImage: `url("${THUMBNAILS[otherView]}")` }}
            onClick={() => setSatellite(!satellite)}
          >
            <span>{satellite ? t.map.map : t.map.satellite}</span>
          </button>
        )}
        {bordersAllowed && (
          <button
            type="button"
            className="icon-button"
            aria-label={overlayLabel}
            title={overlayLabel}
            onClick={() => setLabels(!labels)}
          >
            <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 4h16v16h-16z M4 9.33h16 M4 14.67h16 M9.33 4v16 M14.67 4v16" />
              {!labels && <path d="M2 2l20 20" className="icon-slash" />}
            </svg>
          </button>
        )}
        <button
          type="button"
          className="icon-button"
          aria-label={t.map.north}
          title={t.map.north}
          onClick={() => map?.resetNorthPitch({ duration: NORTH_MS })}
        >
          <svg
            ref={compass}
            className="icon compass"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <path d="M12 2l4 10h-8z" className="needle-north" />
            <path d="M12 22l4 -10h-8z" />
          </svg>
        </button>
        {/* For those who cannot pinch, scroll or drag. */}
        <div className="zoom-buttons">
          {(['zoomIn', 'zoomOut'] as const).map((zoom) => (
            <button
              key={zoom}
              type="button"
              className="icon-button"
              aria-label={t.map[zoom]}
              title={t.map[zoom]}
              onClick={() => map?.[zoom]()}
            >
              <svg className="icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d={zoom === 'zoomIn' ? 'M5 12h14M12 5v14' : 'M5 12h14'} />
              </svg>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
