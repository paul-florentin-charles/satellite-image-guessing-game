/** The image of a place already revealed. */
export const placeImageUrl = (placeId: string, size: 'full' | 'thumbnail') =>
  `/api/places/${placeId}/${size}`
