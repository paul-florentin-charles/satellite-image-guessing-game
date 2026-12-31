# Your own music

Songs you own can play in a scenario in place of the music of the game. Put the files in this folder. They stay on this computer: git ignores them, and `npm run build` leaves them out.

The name of a file starts with the sound it replaces. What follows is shown while it plays:

    sunshine-oakland - Yes, And.mp3

MP3, M4A, AAC, OGG, Opus, FLAC and WAV work, without copy protection. The whole song plays, again and again until the next stop. Where there is no file, the music of the game plays.

For the Eternal Sunshine Tour, songs that fit what each stop tells:

| Name of the file starts with        | Song                                       |
| ----------------------------------- | ------------------------------------------ |
| `sunshine-intro` (also in the list) | Intro (End of the World)                   |
| `sunshine-oakland`                  | Yes, And? (Windows allows no `?` in names) |
| `sunshine-los-angeles`              | Thank U, Next                              |
| `sunshine-austin`                   | The Boy Is Mine                            |
| `sunshine-sunrise`                  | Supernatural                               |
| `sunshine-atlanta`                  | Honeymoon Avenue                           |
| `sunshine-new-york`                 | Safety Net                                 |
| `sunshine-boston`                   | Imperfect for You                          |
| `sunshine-montreal`                 | Like I Do                                  |
| `sunshine-chicago`                  | Petal                                      |
| `sunshine-london`                   | For Good                                   |
| `sunshine-ending`                   | Ordinary Things                            |

It works for the other scenarios too: the names are those of the files in `apps/web/public/sounds`.
