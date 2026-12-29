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
  /** Of the route it is on. */
  color: string
}

const MARGIN_PX = 8
/** So that two pins touch. */
const SHIFT_PX = 26
const DOUBLE_TAP_MS = 350
/** Enough to cross the gap between the pin and its card. */
const CLOSE_MS = 200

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

interface PinOptions {
  number: number
  /** The last one reached. */
  current: boolean
  /** How many pins to move up. */
  shift: number
  onZoom: () => void
  onPick: () => void
}

/**
 * Tells about its place on hover, focus or tap. Returns how to remove it.
 * The last one reached stands out, with its name.
 */
export function addStopPin(
  map: MapLibreMap,
  stop: VisitedStop,
  { number, current, shift, onZoom, onPick }: PinOptions,
) {
  const pin = element('button', String(number))
  pin.type = 'button'
  pin.className = current ? 'stop-pin current' : 'stop-pin'
  pin.style.setProperty('--route', stop.color)
  if (current) pin.append(' ', element('span', stop.name.replace(/,.*/, '')))
  const marker = new Marker({ element: pin, offset: [0, -shift * SHIFT_PX] })
    .setLngLat([stop.lon, stop.lat])
    .addTo(map)
  // It starts with what it shows, for those who say it to press it.
  pin.setAttribute('aria-label', `${number} ${stop.name}: ${stop.title}`)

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
  let closing: ReturnType<typeof setTimeout> | undefined
  function onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Escape') close()
  }
  function open() {
    clearTimeout(closing)
    if (popup.isOpen()) return
    popup.addTo(map)
    // The mouse can move onto it, for those who magnify the screen.
    const card = popup.getElement()
    card?.addEventListener('pointerenter', () => clearTimeout(closing))
    card?.addEventListener('pointerleave', closeSoon)
    document.addEventListener('keydown', onKeyDown)
  }
  function close() {
    clearTimeout(closing)
    popup.remove()
    document.removeEventListener('keydown', onKeyDown)
  }
  function closeSoon() {
    clearTimeout(closing)
    closing = setTimeout(close, CLOSE_MS)
  }

  let touched = false
  pin.addEventListener('pointerdown', (event) => {
    touched = event.pointerType !== 'mouse'
  })
  pin.addEventListener('pointerenter', (event) => {
    if (event.pointerType === 'mouse') open()
  })
  pin.addEventListener('pointerleave', (event) => {
    if (event.pointerType === 'mouse') closeSoon()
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
  // The mouse must not give it the focus, which would keep the card open.
  pin.addEventListener('mousedown', (event) => event.preventDefault())
  pin.addEventListener('click', (event) => {
    // The map would take the spot under the pointer.
    event.stopPropagation()
    // From the keyboard.
    if (event.detail === 0) onZoom()
    else onPick()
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
