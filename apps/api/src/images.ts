import { fileURLToPath } from 'node:url'

export const imagesDir = fileURLToPath(new URL('../images/', import.meta.url))

export const imagePath = (locationId: string) => `${imagesDir}${locationId}.jpg`
