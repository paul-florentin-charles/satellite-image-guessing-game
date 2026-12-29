import type { Coordinates, Shape } from '@game/core'
import { type Map as MapLibreMap, Marker, Popup } from 'maplibre-gl'
import { t } from './language.ts'

/** A place already reached, numbered along the route. */
export interface VisitedStop extends Coordinates {
  id: string
  title: string
  /** As it is called today. */
  name: string
  summary: string
  imageUrl: string
  shape: Shape
  widthKm: number
}

const MARGIN_PX = 8
const DOUBLE_TAP_MS = 350

/** With a mouse or a finger, for which browsers send no double click here. */
export function onDoubleClick(pin: HTMLElement, action: () => void) {
  pin.addEventListener('dblclick', (event) => {
    // The map would zoom in one more step.
    event.stopPropagation()
    action()
  })
  let lastTap = Number.NEGATIVE_INFINITY
  pin.addEventListener('touchend', (event) => {
    const isDouble = event.timeStamp - lastTap < DOUBLE_TAP_MS
    lastTap = isDouble ? Number.NEGATIVE_INFINITY : event.timeStamp
    // Once the map has started its own zoom, to replace it.
    if (isDouble) setTimeout(action)
  })
}

function element<K extends keyof HTMLElementTagNameMap>(tag: K, text = '') {
  const created = document.createElement(tag)
  created.textContent = text
  return created
}

function createCard({ title, name, summary, imageUrl }: VisitedStop) {
  const card = element('div')
  card.className = 'stop-card'
  const image = element('img')
  image.src = imageUrl
  image.alt = ''
  const heading = element('div')
  heading.append(element('strong', title), element('small', name))
  card.append(
    image,
    heading,
    element('p', summary),
    element('small', t.map.zoom),
  )
  return card
}

/**
 * Tells about its place on hover, focus or tap. Returns how to remove it.
 * The last one reached stands out, with its name.
 */
export function addStopPin(
  map: MapLibreMap,
  stop: VisitedStop,
  number: number,
  current: boolean,
  onZoom: () => void,
) {
  const pin = element('button', String(number))
  pin.type = 'button'
  pin.className = current ? 'stop-pin current' : 'stop-pin'
  if (current) pin.append(element('span', stop.name.replace(/,.*/, '')))
  const marker = new Marker({ element: pin })
    .setLngLat([stop.lon, stop.lat])
    .addTo(map)
  pin.setAttribute('aria-label', `${number}. ${stop.title}`)

  const popup = new Popup({
    closeButton: false,
    closeOnClick: false,
    focusAfterOpen: false,
    offset: 16,
    maxWidth: '260px',
    className: 'stop-popup',
  })
    .setLngLat([stop.lon, stop.lat])
    .setDOMContent(createCard(stop))
  const open = () => popup.addTo(map)
  const close = () => popup.remove()

  let touched = false
  pin.addEventListener('pointerdown', (event) => {
    touched = event.pointerType !== 'mouse'
  })
  pin.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') open()
  })
  pin.addEventListener('pointerleave', (event) => {
    if (event.pointerType !== 'mouse') return
    close()
    // A click gave it the focus.
    pin.blur()
  })
  pin.addEventListener('focus', open)
  pin.addEventListener('blur', close)
  let panning: ReturnType<typeof setTimeout> | undefined
  onDoubleClick(pin, () => {
    clearTimeout(panning)
    // Closes the card, which the next tap can open again.
    pin.blur()
    close()
    onZoom()
  })
  pin.addEventListener('click', (event) => {
    // Not a guess: it may be the first half of a double click.
    event.stopPropagation()
    // From the keyboard.
    if (event.detail === 0) onZoom()
    if (!touched) return
    // Safari does not focus buttons. Tapping elsewhere takes the focus away.
    pin.focus()
    // On a small map, the card may not fit below or above the pin.
    const card = popup.getElement()?.getBoundingClientRect()
    const box = map.getContainer().getBoundingClientRect()
    if (!card) return
    const below = card.bottom + MARGIN_PX - box.bottom
    const above = box.top + MARGIN_PX - card.top
    const pan = below > 0 ? below : above > 0 ? -above : 0
    // The pin must stay in place for a second tap.
    if (pan) panning = setTimeout(() => map.panBy([0, pan]), DOUBLE_TAP_MS)
  })
  return () => {
    clearTimeout(panning)
    close()
    marker.remove()
  }
}
