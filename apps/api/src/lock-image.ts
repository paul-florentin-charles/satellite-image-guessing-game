import { createCipheriv, randomBytes } from 'node:crypto'

/** Sizes are rounded up to this: the exact one would tell images apart. */
const PADDING_BYTES = 512 * 1024

/** A new key for each round. */
export const newImageKey = () => randomBytes(32).toString('base64')

/**
 * Encrypts an image, so that the browser can load it before the round starts
 * without the player seeing it. `openImage` in apps/web does the reverse.
 */
export function lockImage(image: Buffer, key: string): Buffer {
  // Zeros after the end of a JPEG are ignored.
  const padded = Buffer.alloc(
    Math.ceil(image.length / PADDING_BYTES) * PADDING_BYTES,
  )
  image.copy(padded)
  // A key only ever encrypts one image, so the nonce can be fixed.
  const cipher = createCipheriv(
    'aes-256-gcm',
    Buffer.from(key, 'base64'),
    Buffer.alloc(12),
  )
  return Buffer.concat([
    cipher.update(padded),
    cipher.final(),
    cipher.getAuthTag(),
  ])
}
