/** Twice as large as it is shown, for sharp screens. */
const SIZE = 192

/**
 * The middle of a picture file, as a small JPEG in a data address. Drawing it
 * again also drops what cameras add, such as where a photo was taken.
 */
export async function readPhoto(file: Blob): Promise<string> {
  const image = await createImageBitmap(file)
  const canvas = document.createElement('canvas')
  canvas.width = SIZE
  canvas.height = SIZE
  const context = canvas.getContext('2d')
  if (!context) throw new Error('This browser cannot draw')
  // JPEG has no transparency, which would turn black.
  context.fillStyle = '#fff'
  context.fillRect(0, 0, SIZE, SIZE)
  const side = Math.min(image.width, image.height)
  context.imageSmoothingQuality = 'high'
  context.drawImage(
    image,
    (image.width - side) / 2,
    (image.height - side) / 2,
    side,
    side,
    0,
    0,
    SIZE,
    SIZE,
  )
  image.close()
  return canvas.toDataURL('image/jpeg', 0.85)
}
