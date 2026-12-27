import { type Coordinates, IMAGERY, shortestPath } from '@game/core'
import {
  type GeoJSONSource,
  LngLatBounds,
  Map as MapLibreMap,
  Marker,
  setWorkerUrl,
} from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import { useEffect, useRef, useState } from 'react'
import { imageryCreditHtml } from './ImageryCredit.tsx'
import mapThumbnail from './map-thumbnail.png'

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

const WORLD = { center: [0, 20] as [number, number], zoom: 1 }

const lineData = (path: Coordinates[]) => ({
  type: 'Feature' as const,
  properties: {},
  geometry: {
    type: 'LineString' as const,
    coordinates: path.map(({ lat, lon }) => [lon, lat]),
  },
})

function createPin(kind: 'guess' | 'answer', label: string) {
  const pin = document.createElement('div')
  pin.className = `map-pin ${kind}`
  const text = document.createElement('span')
  text.textContent = label
  pin.append(text)
  return pin
}

/** Matches the thumbnail's width in style.css. */
const thumbnailWidth = () => Math.min(260, window.innerWidth * 0.35)

interface Props {
  round: number
  satelliteAllowed: boolean
  /** The puzzle image covers the map's top left corner. */
  thumbnailShown: boolean
  guess: Coordinates | undefined
  answer: Coordinates | undefined
  onGuess: ((guess: Coordinates) => void) | undefined
}

export function GuessMap({
  round,
  satelliteAllowed,
  thumbnailShown,
  guess,
  answer,
  onGuess,
}: Props) {
  const container = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<MapLibreMap>()
  const [styleReady, setStyleReady] = useState(false)
  const [satellite, setSatellite] = useState(false)
  /** Borders and labels on top of the satellite view. */
  const [labels, setLabels] = useState(true)
  const labelLayers = useRef<string[]>([])

  useEffect(() => {
    if (!container.current) return
    const instance = new MapLibreMap({
      container: container.current,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      ...WORLD,
      attributionControl: { compact: true },
    })
    // Start with the credits folded behind their (i) button. That is allowed
    // because the menu shows them too. MapLibre has no option for it: it only
    // opens them when it adds the "compact" class itself.
    const credits = container.current.querySelector('.maplibregl-ctrl-attrib')
    credits?.classList.add('maplibregl-compact')
    credits?.classList.remove('maplibregl-compact-show')
    instance.on('style.load', () => {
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
      labelLayers.current = layers.slice(firstLabel).map((l) => l.id)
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
      instance.addSource('path', { type: 'geojson', data: lineData([]) })
      instance.addLayer({
        id: 'path',
        type: 'line',
        source: 'path',
        paint: {
          'line-width': 3,
          'line-dasharray': [2, 1.5],
        },
      })
      setStyleReady(true)
    })
    setMap(instance)
    return () => {
      setStyleReady(false)
      instance.remove()
    }
  }, [])

  // biome-ignore lint/correctness/useExhaustiveDependencies: each new round goes back to the world view
  useEffect(() => {
    map?.stop().jumpTo({ ...WORLD, bearing: 0, pitch: 0 })
  }, [map, round])

  useEffect(() => {
    if (!map || !onGuess) return
    const subscription = map.on('click', (event) => {
      // Panning past the antimeridian gives longitudes beyond 180.
      const { lat, lng } = event.lngLat.wrap()
      onGuess({ lat, lon: lng })
    })
    return () => subscription.unsubscribe()
  }, [map, onGuess])

  useEffect(() => {
    if (!map || !guess) return
    const marker = new Marker({
      element: createPin('guess', 'Your guess'),
      anchor: 'bottom',
    })
      .setLngLat([guess.lon, guess.lat])
      .addTo(map)
    return () => {
      marker.remove()
    }
  }, [map, guess])

  useEffect(() => {
    if (!map || !answer) return
    const path = guess ? shortestPath(guess, answer) : [answer]
    // The path's end, not the answer itself: past the antimeridian it lies
    // on the next copy of the world, where the line leads.
    const end = path.at(-1) ?? answer
    const marker = new Marker({
      element: createPin('answer', 'Correct place'),
      anchor: 'center',
    })
      .setLngLat([end.lon, end.lat])
      .addTo(map)
    return () => {
      marker.remove()
    }
  }, [map, guess, answer])

  useEffect(() => {
    if (!map || !answer) return
    const bounds = new LngLatBounds()
    const path = guess ? shortestPath(guess, answer) : [answer]
    for (const { lat, lon } of path) bounds.extend([lon, lat])
    const left = thumbnailShown ? thumbnailWidth() + 60 : 90
    // The map may just have changed width.
    map.resize()
    map.fitBounds(bounds, {
      padding: { top: 90, right: 90, bottom: 90, left },
      maxZoom: guess ? 12 : 4,
      // The default flight takes over a second on long distances.
      linear: true,
      duration: 350,
    })
  }, [map, guess, answer, thumbnailShown])

  useEffect(() => {
    if (!map || !styleReady) return
    map
      .getSource<GeoJSONSource>('path')
      ?.setData(lineData(guess && answer ? shortestPath(guess, answer) : []))
  }, [map, styleReady, guess, answer])

  useEffect(() => {
    if (!map || !styleReady) return
    map.setLayoutProperty(
      'satellite',
      'visibility',
      satellite ? 'visible' : 'none',
    )
    // Dark dashes would disappear on the imagery, white ones on the map.
    map.setPaintProperty('path', 'line-color', satellite ? '#fff' : '#111827')
  }, [map, styleReady, satellite])

  useEffect(() => {
    if (!map || !styleReady) return
    const visibility = labels || !satellite ? 'visible' : 'none'
    for (const id of labelLayers.current) {
      map.setLayoutProperty(id, 'visibility', visibility)
    }
  }, [map, styleReady, satellite, labels])

  const otherView = satellite ? 'map' : 'satellite'
  const overlayLabel = `${labels ? 'Hide' : 'Show'} place names and borders`

  return (
    <div className="map">
      <div className="map-canvas" ref={container} />
      {satelliteAllowed && (
        <div className="map-switch">
          {satellite && (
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
            className="view-button"
            style={{ backgroundImage: `url("${THUMBNAILS[otherView]}")` }}
            onClick={() => setSatellite(!satellite)}
          >
            <span>{satellite ? 'Map' : 'Satellite'}</span>
          </button>
        </div>
      )}
    </div>
  )
}
