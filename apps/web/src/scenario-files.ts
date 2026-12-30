/** Music and sounds: `<scenario>-intro`, the id of a stop, `<scenario>-ending`. */
export const soundUrl = (name: string) => `/sounds/${name}.mp3`

export const paintingUrl = (scenarioId: string) =>
  `/scenarios/${scenarioId}.webp`
