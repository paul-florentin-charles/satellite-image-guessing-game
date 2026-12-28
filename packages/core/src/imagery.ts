import type { Coordinates } from './geo.ts'

export interface ImagerySet {
  /** Also the folder name of its puzzle images. */
  id: string
  /** Where puzzle images are rendered: a WMS server and its layer. */
  wmsUrl: string
  wmsLayer: string
  /** Tiles for the guess map's satellite view, with {z}, {x} and {y}. */
  tilesUrl: string
  maxZoom: number
  /** Shown next to the imagery, as its licence requires. */
  credit: { name: string; shortName: string; url: string; details: string }
  licence: { name: string; url: string }
  commercialUse: boolean
}

function eoxCloudless(
  year: number,
  layer: string,
  dataYears: string,
  licence: Pick<ImagerySet, 'licence' | 'commercialUse'>,
): ImagerySet {
  return {
    id: `eox-${year}`,
    wmsUrl: 'https://tiles.maps.eox.at/wms',
    wmsLayer: layer,
    tilesUrl: `https://tiles.maps.eox.at/wmts/1.0.0/${layer}/default/g/{z}/{y}/{x}.jpg`,
    maxZoom: 14,
    credit: {
      name: 'EOxCloudless',
      shortName: 'EOX',
      url: 'https://cloudless.eox.at',
      details: `by EOX IT Services GmbH (Contains modified Copernicus Sentinel data ${dataYears})`,
    },
    ...licence,
  }
}

export const IMAGERY_SETS = {
  eox2016: eoxCloudless(2016, 's2cloudless_3857', '2016 & 2017', {
    licence: {
      name: 'CC BY 4.0',
      url: 'https://creativecommons.org/licenses/by/4.0/',
    },
    commercialUse: true,
  }),
  eox2025: eoxCloudless(2025, 's2cloudless-2025_3857', '2025', {
    licence: {
      name: 'CC BY-NC-SA 4.0',
      url: 'https://creativecommons.org/licenses/by-nc-sa/4.0/',
    },
    commercialUse: false,
  }),
} satisfies Record<string, ImagerySet>

const EARTH_RADIUS_M = 6378137

/** Address of a square satellite image, centred on a place. */
export function satelliteImageUrl(
  { lat, lon, widthKm }: Coordinates & { widthKm: number },
  sizePx: number,
): string {
  const phi = (lat * Math.PI) / 180
  const x = EARTH_RADIUS_M * ((lon * Math.PI) / 180)
  const y = EARTH_RADIUS_M * Math.log(Math.tan(Math.PI / 4 + phi / 2))
  // Web Mercator stretches distances by 1 / cos(latitude).
  const half = (widthKm * 1000) / Math.cos(phi) / 2
  const params = new URLSearchParams({
    service: 'wms',
    request: 'getmap',
    version: '1.1.1',
    layers: IMAGERY.wmsLayer,
    styles: '',
    format: 'image/jpeg',
    srs: 'EPSG:3857',
    bbox: [x - half, y - half, x + half, y + half].join(','),
    width: String(sizePx),
    height: String(sizePx),
  })
  return `${IMAGERY.wmsUrl}?${params}`
}

/** The set in use. After changing it, run: npm run images */
export const IMAGERY: ImagerySet = IMAGERY_SETS.eox2025
