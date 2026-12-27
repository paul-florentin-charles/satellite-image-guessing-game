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

interface Props {
  round: number
  guess: Coordinates | undefined
  answer: Coordinates | undefined
  onGuess: ((guess: Coordinates) => void) | undefined
}

export function GuessMap({ round, guess, answer, onGuess }: Props) {
  const container = useRef<HTMLDivElement>(null)
  const [map, setMap] = useState<MapLibreMap>()
  const [styleReady, setStyleReady] = useState(false)

  useEffect(() => {
    if (!container.current) return
    const instance = new MapLibreMap({
      container: container.current,
      style: 'https://tiles.openfreemap.org/styles/liberty',
      ...WORLD,
    })
    instance.on('style.load', () => {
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
    if (!map || !guess || !answer) return
    const path = shortestPath(guess, answer)
    // The path's end, not the answer itself: past the antimeridian it lies
    // on the next copy of the world, where the line leads.
    const end = path.at(-1) ?? answer
    const marker = new Marker({
      element: createPin('answer', 'Correct place'),
      anchor: 'center',
    })
      .setLngLat([end.lon, end.lat])
      .addTo(map)
    const bounds = new LngLatBounds()
    for (const { lat, lon } of path) bounds.extend([lon, lat])
    map.fitBounds(bounds, { padding: 90, maxZoom: 12 })
    return () => {
      marker.remove()
    }
  }, [map, guess, answer])

  useEffect(() => {
    if (!map || !styleReady) return
    map
      .getSource<GeoJSONSource>('path')
      ?.setData(lineData(guess && answer ? shortestPath(guess, answer) : []))
  }, [map, styleReady, guess, answer])

  return <div className="map" ref={container} />
}
