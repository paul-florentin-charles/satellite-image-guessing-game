import { type Coordinates, shortestPath } from '@game/core'
import {
  type GeoJSONSource,
  LngLatBounds,
  Map as MapLibreMap,
  Marker,
  setWorkerUrl,
} from 'maplibre-gl'
import workerUrl from 'maplibre-gl/dist/maplibre-gl-worker.mjs?url'
import { useEffect, useRef, useState } from 'react'

// Vite does not find MapLibre's worker by itself, and without it the map has
// no borders or labels.
setWorkerUrl(workerUrl)

const WORLD = { center: [0, 20] as [number, number], zoom: 1 }

// The same CC BY layer as the puzzle images: newer ones are non-commercial.
const SATELLITE_TILES =
  'https://tiles.maps.eox.at/wmts/1.0.0/s2cloudless_3857/default/g/{z}/{y}/{x}.jpg'
const SATELLITE_ATTRIBUTION =
  '<a href="https://s2maps.eu">Sentinel-2 cloudless</a> by EOX IT Services GmbH (contains modified Copernicus Sentinel data 2016 &amp; 2017)'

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
  /** The puzzle image covers the map's top left corner. */
  thumbnailShown: boolean
  guess: Coordinates | undefined
  answer: Coordinates | undefined
  onGuess: ((guess: Coordinates) => void) | undefined
}

export function GuessMap({
  round,
  thumbnailShown,
  guess,
  answer,
  onGuess,
}: Props) {
  const container = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<MapLibreMap>()
  const [styleReady, setStyleReady] = useState(false)
  const [satellite, setSatellite] = useState(false)

  useEffect(() => {
    if (!container.current) return
    const instance = new MapLibreMap({
      container: container.current,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      ...WORLD,
    })
    instance.on('style.load', () => {
      instance.addSource('satellite', {
        type: 'raster',
        tiles: [SATELLITE_TILES],
        tileSize: 256,
        maxzoom: 14,
        attribution: SATELLITE_ATTRIBUTION,
      })
      // Below borders and labels, which stay visible on top of the imagery.
      instance.addLayer(
        {
          id: 'satellite',
          type: 'raster',
          source: 'satellite',
          layout: { visibility: 'none' },
        },
        instance.getStyle().layers.find((l) => l.id.startsWith('boundary'))?.id,
      )
      instance.addSource('path', { type: 'geojson', data: lineData([]) })
      // The white edge keeps the line readable on dark imagery.
      instance.addLayer({
        id: 'path-edge',
        type: 'line',
        source: 'path',
        paint: { 'line-color': '#fff', 'line-width': 6 },
      })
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
  }, [map, styleReady, satellite])

  return (
    <div className="map">
      <div className="map-canvas" ref={container} />
      <button
        type="button"
        className="map-switch"
        onClick={() => setSatellite(!satellite)}
      >
        {satellite ? 'Map view' : 'Satellite view'}
      </button>
    </div>
  )
}
