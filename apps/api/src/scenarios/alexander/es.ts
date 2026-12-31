import type { ScenarioTexts } from '../scenario.ts'
import type { AlexanderStop } from './stops.ts'

export const es: ScenarioTexts<AlexanderStop> = {
  title: 'Alejandro Magno',
  dates: '356–323 a. C.',
  summary:
    'Cabalga con Alejandro desde sus primeras batallas de adolescente hasta los confines de la India, y hasta su muerte en Babilonia a los 32 años.',
  intro: [
    'En el año 356 a. C. nace un príncipe en Macedonia, un reino del norte de Grecia. Cuando muere, antes de cumplir 33 años, gobierna desde el Adriático hasta el Indo, y nunca ha perdido una batalla.',
    'Sigue a Alejandro durante todo su viaje, más de 20 000 km. Lee cada parte de la historia, encuentra en el mapa adónde te lleva y mira cómo crece la ruta.',
    'Esto es historia, pero contada tarde. Los mejores relatos que tenemos, los de Arriano y Plutarco, se escribieron más de 400 años después, a partir de libros de testigos que se han perdido. Lo admiran, y no siempre están de acuerdo. Cada etapa te dice si su lugar es seguro.',
  ],
  ending: [
    'Su hijo aún no había nacido. En pocos años sus generales luchaban por el imperio, que se rompió en reinos donde se hablaba griego desde Egipto hasta Afganistán. Su madre, su esposa Roxana y su hijo fueron asesinados.',
    'Su cuerpo fue llevado a Egipto, y emperadores romanos fueron a verlo a Alejandría. Desde entonces, la tumba está perdida. Más de cien expediciones la han buscado.',
    'Unos recuerdan a un genio; otros, las ciudades que quemó y la gente que vendió. Los autores antiguos ya lo discutían.',
  ],
  stops: {
    pella: {
      name: 'Pela, Grecia',
      title: 'Pela',
      source: '356–340 a. C.',
      summary:
        'Alejandro crece en la corte de su padre Filipo, doma al caballo Bucéfalo y tiene como maestro a Aristóteles.',
      story: [
        'El rey Filipo II ha hecho de Macedonia la mayor potencia de Grecia. Un día, un tratante le ofrece un espléndido caballo negro, Bucéfalo, que nadie consigue montar. Filipo lo rechaza.',
        'Su joven hijo Alejandro ha notado algo: el caballo tiene miedo de su propia sombra. Lo gira hacia el sol, lo acaricia y salta sobre su lomo.',
      ],
      quest:
        '**Encuentra Pela**, la capital de Macedonia, en la llanura al oeste de la actual Tesalónica.',
      hint: 'Está en el norte de Grecia, a unos 40 km al noroeste del fondo del golfo Termaico.',
      outcome: [
        '«Hijo mío, busca un reino a tu medida —dice Filipo—. Macedonia es demasiado pequeña para ti». Bucéfalo llevará a Alejandro hasta la India.',
        'A los 13 años recibe un maestro: Aristóteles, el mayor filósofo de su tiempo. Las clases son en Mieza, no lejos de aquí.',
      ],
      place:
        'Seguro: las ruinas de la ciudad, con su palacio y sus mosaicos, se pueden visitar. Entonces estaba cerca del mar; desde entonces, los ríos han rellenado el golfo.',
    },
    maedi: {
      name: 'Sandanski, Bulgaria',
      title: 'La primera campaña',
      source: '340 a. C., 16 años',
      summary:
        'Regente a los 16 años, Alejandro derrota a los medos de Tracia y funda la primera ciudad con su nombre.',
      story: [
        'Filipo parte a sitiar Bizancio y entrega el sello real a su hijo. Alejandro tiene 16 años, y gobierna Macedonia en su ausencia.',
        'Los medos de Tracia, un pueblo de las montañas del norte que no hay que confundir con los de Persia, ven su oportunidad y se rebelan. Alejandro no espera a su padre.',
      ],
      quest:
        '**Encuentra la tierra de los medos de Tracia**, en el curso medio del río Estrimón, que baja de las montañas al Egeo.',
      hint: 'Hoy el río se llama Struma. Busca en el extremo suroeste de Bulgaria, cerca de la frontera con Grecia.',
      outcome: [
        'Los derrota, toma su ciudad y los expulsa. Instala allí a otra gente, y la llama Alejandrópolis, «la ciudad de Alejandro». Es la primera de muchas.',
      ],
      place:
        'Se conoce la región, pero no la ciudad: nunca se ha encontrado. Algunos arqueólogos la buscan entre Petrich y Sandanski, donde se tomó esta imagen.',
    },
    chaeronea: {
      name: 'Queronea, Grecia',
      title: 'Queronea',
      source: '338 a. C., 18 años',
      summary:
        'Filipo derrota a Atenas y Tebas. Se dice que Alejandro fue el primero en romper las filas del Batallón Sagrado.',
      story: [
        'Atenas y Tebas se unen contra Filipo. Su mejor unidad es el Batallón Sagrado de Tebas, 300 hombres escogidos que tienen fama de invencibles.',
        'Filipo manda en persona un ala de los macedonios. Su hijo, de 18 años, lucha en la otra, frente a los tebanos.',
      ],
      quest:
        '**Encuentra Queronea**, una pequeña ciudad en la llanura entre Delfos y Tebas, en el camino hacia el centro de Grecia.',
      hint: 'Está en Beocia, a unos 100 km al noroeste de Atenas, no lejos del pie del monte Parnaso.',
      outcome: [
        'Dicen que Alejandro es el primero en romper las filas del Batallón Sagrado. Sus hombres mueren allí mismo. Filipo es ahora el amo de Grecia, y planea atacar el Imperio persa.',
        'Dos años después lo asesinan en la boda de su hija. Alejandro es rey a los 20 años.',
      ],
      place:
        'Seguro: un león de piedra sigue en pie en el campo de batalla, junto a una tumba con 254 esqueletos. A menudo se cree que son los hombres del Batallón Sagrado.',
    },
    danube: {
      name: 'Zimnicea, Rumanía',
      title: 'Al otro lado del Danubio',
      source: '335 a. C., 20 años',
      summary:
        'Alejandro cruza el Danubio en una noche. Después destruye Tebas, que se ha rebelado.',
      story: [
        'Los pueblos del norte no tienen mucho respeto por el joven rey. Él cruza los montes Balcanes y llega al Danubio, el mayor río que conoce. En la otra orilla esperan 14 000 guerreros getas.',
        'A Alejandro le entra el deseo de cruzar. Sus hombres rellenan de heno el cuero de las tiendas para hacer flotadores, y reúnen las barcas de los pescadores.',
      ],
      quest:
        '**Encuentra el Danubio** donde corre al norte de los montes Balcanes, entre las actuales Bulgaria y Rumanía.',
      hint: 'Sigue la frontera entre los dos países, y busca cerca de su curva más al sur, más o menos a la mitad.',
      outcome: [
        'Más de 5000 hombres cruzan en una sola noche y desembarcan en un campo de trigo alto. Los getas no dan crédito a sus ojos, y huyen.',
        'Mientras tanto, en Grecia corre el rumor de que Alejandro ha muerto. Tebas se rebela. En pocas semanas está de vuelta, y destruye la ciudad: 6000 muertos, y 30 000 vendidos como esclavos. Ninguna otra ciudad se atreve a moverse.',
      ],
      place:
        'El río es seguro, el punto exacto es una suposición. Este es un tramo posible: cerca de Zimnicea había una fortaleza de los getas y dacios.',
    },
    granicus: {
      name: 'Río Biga, Turquía',
      title: 'El Gránico',
      source: '334 a. C., 21 años',
      summary:
        'Primera victoria sobre los persas. En la lucha junto al río, Clito le salva la vida a Alejandro.',
      story: [
        'Alejandro pasa a Asia con unos 40 000 hombres. Primero visita Troya, donde honra a Aquiles, su héroe, y toma un escudo sagrado del templo.',
        'Los gobernadores persas lo esperan detrás de un río de orillas empinadas. Es tarde, y su general Parmenión le aconseja acampar. Alejandro responde que, tras haber cruzado el Helesponto, le daría vergüenza que lo detuviera un arroyo.',
      ],
      quest:
        '**Encuentra el río Gránico**, que desemboca en el mar de Mármara, a unos días de marcha al este de Troya.',
      hint: 'Está en el noroeste de Turquía, entre los Dardanelos y la península de Kapıdağ.',
      outcome: [
        'Entra a caballo en el agua, con sus plumas blancas a la vista de todos. Un persa levanta la espada detrás de él, pero Clito, un oficial, le corta el brazo. Recuerda su nombre.',
        'El camino a Asia Menor está abierto. Sardes se rinde; Mileto y Halicarnaso caen tras un asedio.',
      ],
      place:
        'Casi seguro: el Gránico es el actual río Biga. Se discute dónde lucharon exactamente, porque el río puede haberse movido.',
    },
    gordion: {
      name: 'Yassıhüyük, Turquía',
      title: 'El nudo gordiano',
      source: '333 a. C., 22 años',
      summary:
        'Quien suelte el nudo gobernará Asia. Alejandro lo consigue, con la espada o con un truco.',
      story: [
        'En la ciudadela de Gordio, la antigua capital de Frigia, hay un carro antiquísimo. Su yugo está atado con un nudo de corteza que no muestra ni principio ni fin.',
        'Quien lo suelte, dice la gente, gobernará Asia. Todos miran cómo Alejandro busca un cabo y no lo encuentra.',
      ],
      quest:
        '**Encuentra Gordio**, en la meseta del centro de Asia Menor, donde el camino cruza el río Sakarya.',
      hint: 'Está a unos 80 km al suroeste de Ankara.',
      outcome: [
        'Según la mayoría de los autores, sacó la espada y partió el nudo en dos. Aristóbulo, que estaba con él, dice que solo quitó la clavija que lo sujetaba. Por la noche hubo truenos y relámpagos, y todos lo tomaron como señal de que los dioses estaban de acuerdo.',
      ],
      place:
        'Seguro: la ciudadela se excava desde 1900 cerca del pueblo de Yassıhüyük, entre más de cien túmulos.',
    },
    issus: {
      name: 'Payas, Turquía',
      title: 'Issos',
      source: '333 a. C., 23 años',
      summary:
        'En una llanura estrecha junto al mar, Alejandro derrota a Darío III, que huye y abandona a su familia.',
      story: [
        'Darío III, el Gran Rey de Persia, viene ahora en persona, con un ejército enorme. Los dos se cruzan sin verse en las montañas, y de pronto Darío está detrás de Alejandro, en la costa.',
        'Alejandro da la vuelta. La llanura entre las montañas y el mar es estrecha: aquí los persas no pueden aprovechar su número.',
      ],
      quest:
        '**Encuentra el campo de batalla de Issos**, en la costa donde Asia Menor gira hacia Siria.',
      hint: 'Está en la esquina nororiental del Mediterráneo, al fondo del golfo de Alejandreta (İskenderun).',
      outcome: [
        'Alejandro carga directamente contra Darío, que da la vuelta a su carro y huye. Deja atrás su escudo, su manto y su arco, y en el campamento a su madre, su esposa y sus hijos. Alejandro hace que los traten como a reyes.',
        'Más tarde, Darío le ofrece tierras y dinero a cambio de la paz. Alejandro se niega.',
      ],
      place:
        'La llanura es casi segura, el río no: los ejércitos estaban a ambos lados del Pínaro, que es el actual Deli o el Payas, a unos 10 km uno del otro.',
    },
    tyre: {
      name: 'Tiro, Líbano',
      title: 'Tiro',
      source: '332 a. C., 23 años',
      summary:
        'La ciudad isla resiste siete meses, hasta que Alejandro construye un camino a través del mar.',
      story: [
        'Las ciudades de Fenicia abren sus puertas, y con ellas los persas pierden su flota. Solo una se niega a dejarlo entrar: Tiro, en una isla de altas murallas, a casi un kilómetro de la costa.',
        'Alejandro no tiene flota para tomarla. Así que decide ir a pie, y manda construir un camino a través del mar.',
      ],
      quest:
        '**Encuentra Tiro**, antes una isla frente a la costa de Fenicia, en el actual Líbano.',
      hint: 'Está en el extremo sur del Líbano, a unos 20 km de la frontera con Israel.',
      outcome: [
        'Los tirios queman sus torres con un barco en llamas. Él ensancha el camino, trae barcos de Sidón y de Chipre, y a los siete meses abre brecha en la muralla. Mueren unos 8000 tirios, y 30 000 son vendidos como esclavos.',
        'Tiro no volvió a ser una isla. La arena se acumuló junto al camino, y la ciudad está ahora en una península.',
      ],
      place:
        'Seguro, y visible desde el espacio: la lengua de tierra de la imagen se formó alrededor del camino de Alejandro.',
    },
    alexandria: {
      name: 'Alejandría, Egipto',
      title: 'Alejandría',
      source: '331 a. C., 24 años',
      summary:
        'Egipto recibe bien a Alejandro. Él elige el lugar de la más famosa de las ciudades con su nombre.',
      story: [
        'Egipto está harto de los persas, y se rinde sin luchar. Alejandro quiere fundar una ciudad griega junto al mar.',
        'En un sueño, cuenta Plutarco, un anciano le recita un verso de Homero sobre una isla llamada Faro, frente a Egipto. Por la mañana va allí, y ve una franja de tierra entre el mar y una laguna.',
      ],
      quest:
        '**Encuentra Alejandría**, en la costa del Mediterráneo, en el borde occidental del delta del Nilo.',
      hint: 'Está a unos 180 km al noroeste de El Cairo.',
      outcome: [
        'No hay tiza para marcar las calles, así que usan harina de cebada. Bandadas de pájaros vienen y se la comen toda. ¿Mala señal? No, dicen los adivinos: esta ciudad alimentará a muchos.',
        'Tienen razón. Se convierte en una de las mayores ciudades de la Antigüedad, con su biblioteca y su faro. Alejandro nunca verá una sola casa.',
      ],
      place:
        'Seguro: la ciudad nunca se abandonó. Faro está hoy unida a la costa.',
    },
    siwa: {
      name: 'Oasis de Siwa, Egipto',
      title: 'El oráculo de Amón',
      source: '331 a. C., 24 años',
      summary:
        'Tras una marcha por el desierto, el sacerdote saluda a Alejandro como hijo de un dios.',
      story: [
        'Muy adentro en el desierto hay un oasis con un oráculo del dios Amón, a quien los griegos identifican con Zeus. Alejandro quiere hacerle una pregunta.',
        'Primero sigue la costa hacia el oeste, y luego se adentra en el desierto. La arena cubre las huellas, y hasta los guías se pierden. Dos cuervos, dicen algunos, mostraron el camino.',
      ],
      quest:
        '**Encuentra el oasis de Amón**, en pleno desierto, en el oeste de Egipto.',
      hint: 'Está a unos 50 km de la frontera con Libia y a 300 km al sur del Mediterráneo, junto a grandes lagos salados.',
      outcome: [
        'El sacerdote lo saluda como hijo de Zeus. Según una anécdota fue un desliz: quería decir «hijo mío» en griego, y se equivocó en la terminación. A Alejandro le gustó el error.',
        'Nunca contó a nadie qué había preguntado. Solo dijo que había oído lo que deseaba oír.',
      ],
      place:
        'Seguro: las ruinas del templo del oráculo se alzan sobre una roca del oasis.',
    },
    gaugamela: {
      name: 'Tel Gomel, Irak',
      title: 'Gaugamela',
      source: '331 a. C., 25 años',
      summary:
        'Alejandro encuentra un hueco en el enorme ejército de Darío. El Imperio persa es suyo.',
      story: [
        'Darío ha reunido un nuevo ejército de todo su imperio, con carros que llevan cuchillas en las ruedas y 15 elefantes. Esta vez elige una gran llanura, y la hace allanar para los carros.',
        'Los autores antiguos hablan de un millón de hombres. Casi seguro que son demasiados, pero los 47 000 de Alejandro están en clara desventaja.',
      ],
      quest:
        '**Encuentra la llanura de Gaugamela**, más allá del Tigris, cerca de las ruinas de Nínive.',
      hint: 'Está en el norte de Irak, entre Mosul y las primeras montañas del Kurdistán.',
      outcome: [
        'Alejandro cabalga muy a la derecha, y los persas lo siguen, hasta que se abre un hueco en su línea. Forma una cuña de jinetes y carga por él contra Darío, que huye otra vez.',
        'Babilonia y Susa abren sus puertas. A Alejandro lo llaman ahora rey de Asia.',
      ],
      place:
        'Probable: Tel Gomel es la más citada de varias colinas en la llanura al este de Mosul. El nombre tiene algo que ver con un camello.',
    },
    persepolis: {
      name: 'Persépolis, Irán',
      title: 'Persépolis',
      source: '330 a. C., 25 años',
      summary:
        'Alejandro quema el palacio de los reyes persas. Poco después, a Darío lo asesinan los suyos.',
      story: [
        'En el corazón de Persia, los Grandes Reyes han construido una ciudad de columnas y escalinatas, y la han llenado de tesoros. Hacen falta miles de mulas y camellos para llevárselo todo.',
        'Los macedonios pasan allí el invierno. Una noche de vino, Tais de Atenas toma la palabra: le gustaría prender fuego a la casa de Jerjes, que una vez quemó su ciudad.',
      ],
      quest:
        '**Encuentra Persépolis**, la ciudad de los reyes persas, en una llanura alta de los montes Zagros.',
      hint: 'Está en el sur de Irán, a unos 60 km al noreste de Shiraz.',
      outcome: [
        'Alejandro toma una antorcha y va delante. Eso dice Plutarco. Según Arriano no fue un capricho sino una venganza por Grecia, y poco sensata: quemaba lo que ya era suyo.',
        'Después persigue a Darío hacia el noreste, y lo encuentra moribundo, apuñalado por Bessos, su propio gobernador. Envía el cuerpo de vuelta para que lo entierren con los reyes.',
      ],
      place:
        'Seguro: la terraza, los relieves y algunas columnas siguen allí. En los palacios se hallaron huellas del incendio.',
    },
    'hindu-kush': {
      name: 'Paso de Khawak, Afganistán',
      title: 'El Hindú Kush',
      source: '329 a. C., 26 años',
      summary:
        'El ejército cruza la nieve del Hindú Kush para atrapar a Bessos, el asesino de Darío.',
      story: [
        'Bessos ha huido a Bactriana, al otro lado de las montañas, y se hace llamar Gran Rey. Ha arrasado las tierras al pie de la cordillera, para que nadie pueda seguirlo.',
        'Alejandro funda otra Alejandría más, al norte de la actual Kabul. En primavera, con la nieve aún alta, empieza a subir.',
      ],
      quest:
        '**Encuentra el paso del Hindú Kush**, las altas montañas entre Kabul y las llanuras de Asia Central.',
      hint: 'Está en lo alto del valle del Panjshir, a unos 140 km al noreste de Kabul.',
      outcome: [
        'El ejército casi no tiene qué comer, pero cruza. Bessos quema sus barcas en el río Oxus y sigue huyendo. Pronto lo entregan sus propios hombres, y Alejandro lo hace ejecutar.',
      ],
      place:
        'Una tradición: suele pensarse en el paso de Khawak, a 3848 m. Hay otros, y ninguna prueba.',
    },
    jaxartes: {
      name: 'Juyand, Tayikistán',
      title: 'Alejandría la Más Lejana',
      source: '329 a. C., 27 años',
      summary:
        'Junto al río Jaxartes, Alejandro levanta una ciudad en veinte días y lucha contra los jinetes escitas.',
      story: [
        'Alejandro llega al río Jaxartes, en el límite del Imperio persa. Más allá viven los escitas, un pueblo de jinetes.',
        'Quiere aquí una ciudad para guardar la frontera: Alejandría Escate, «la Más Lejana». Entonces toda la región se rebela a sus espaldas.',
      ],
      quest:
        '**Encuentra Alejandría la Más Lejana**, donde el río Jaxartes sale del valle de Ferganá.',
      hint: 'El río es el actual Sir Daria. Busca en el norte de Tayikistán, a unos 120 km al sur de Taskent.',
      outcome: [
        'Las murallas están en pie en veinte días. Los escitas disparan desde la otra orilla y se burlan de él, así que cruza sobre flotadores rellenos de heno, como una vez en el Danubio, cubierto por sus catapultas.',
        'Gana, pero enferma por el agua en mal estado. La rebelión lo retendrá dos años en esta región.',
      ],
      place:
        'Casi seguro: estaba en Juyand o muy cerca, en la orilla sur del río.',
    },
    maracanda: {
      name: 'Samarcanda, Uzbekistán',
      title: 'La muerte de Clito',
      source: '328 a. C., 28 años',
      summary:
        'En una pelea de borrachos, Alejandro mata a Clito, que le había salvado la vida. Al año siguiente se casa con Roxana.',
      story: [
        'Alejandro viste ahora ropa persa y espera que lo saluden como a un rey persa. A sus viejos soldados no les gusta.',
        'En un banquete con mucho vino, unos aduladores lo ponen por encima de los héroes, y un cantor se burla de oficiales macedonios que perdieron un combate. Clito, que le salvó la vida en el Gránico, se levanta: fue la sangre de los macedonios la que hizo grande a Alejandro.',
      ],
      quest:
        '**Encuentra Maracanda**, la capital de Sogdiana, más tarde una ciudad famosa de la Ruta de la Seda.',
      hint: 'Está en el este de Uzbekistán, en el valle del río Zeravshan.',
      outcome: [
        'Unos amigos sacan a Clito, pero él vuelve a entrar. Alejandro agarra una lanza y lo atraviesa. Al instante se horroriza. Pasa días tumbado en su tienda, sin comer.',
        'En 327 a. C. ataca una fortaleza sobre una roca, cuyos defensores le aconsejan que busque soldados con alas. Trescientos hombres trepan de noche con cuerdas y piquetas de tienda. Entre los prisioneros está Roxana, y se casa con ella.',
      ],
      place:
        'Seguro: la antigua Maracanda es la colina de Afrasiab, al borde de la ciudad actual. Dónde estaba la roca de Roxana, nadie lo sabe.',
    },
    hydaspes: {
      name: 'Río Jhelum, Pakistán',
      title: 'Los elefantes de Poros',
      source: '326 a. C., 29 años',
      summary:
        'Alejandro derrota al rey Poros y a sus elefantes, y le devuelve su reino. Muere Bucéfalo.',
      story: [
        'Alejandro entra en la India. En la otra orilla del río Hidaspes, crecido por el deshielo, está el rey Poros, un hombre gigantesco, con una fila de elefantes de guerra. Los caballos les tienen miedo, así que es imposible desembarcar.',
        'Noche tras noche, Alejandro hace que sus hombres armen ruido por la orilla, hasta que Poros deja de prestarles atención.',
      ],
      quest:
        '**Encuentra el río Hidaspes**, el primero de los cinco ríos del Punyab cuando se viene del oeste.',
      hint: 'Está en el norte de Pakistán, a unos 120 km al sureste de Islamabad, donde el río sale de las montañas.',
      outcome: [
        'En una noche de tormenta cruza río arriba, oculto por una isla. En la batalla, los elefantes heridos pisotean a amigos y enemigos. Poros lucha hasta el final. ¿Cómo quiere que lo traten? «Como a un rey». Alejandro le devuelve su reino, y más tierras.',
        'Aquí muere el viejo Bucéfalo. Alejandro da su nombre a una ciudad.',
      ],
      place:
        'El río es seguro: es el actual Jhelum. Se discute por dónde cruzó, a lo largo de unos 50 km de orilla.',
    },
    hyphasis: {
      name: 'Río Beas, India',
      title: 'Ni un paso más',
      source: '326 a. C., 30 años',
      summary:
        'Después de ocho años, los soldados se niegan a seguir. Alejandro da la vuelta.',
      story: [
        'Más allá del próximo río, dice la gente, hay tierras ricas, con reyes que tienen miles de elefantes. Alejandro quiere seguir, hasta el fin del mundo.',
        'Sus soldados llevan ocho años fuera. Llueve desde hace semanas. Se reúnen en el campamento, y dicen que no darán un paso más.',
      ],
      quest:
        '**Encuentra el río Hífasis**, uno de los cinco ríos del Punyab, lo más al este que llegó Alejandro.',
      hint: 'Está en el noroeste de la India, al este de la ciudad de Amritsar.',
      outcome: [
        'Alejandro da un discurso. Silencio. Se encierra tres días en su tienda, pero nadie cede. Al final hace consultar a los dioses: las señales están en contra de cruzar. Los soldados lloran de alegría.',
        'Hace construir doce altares, altos como torres, para mostrar hasta dónde llegó. Después da la vuelta.',
      ],
      place:
        'El río es seguro: es el Beas. Los altares nunca se han encontrado, así que este es solo un tramo posible.',
    },
    malli: {
      name: 'Multán, Pakistán',
      title: 'Solo dentro de la fortaleza',
      source: '325 a. C., 30 años',
      summary:
        'Alejandro salta solo dentro de una fortaleza de los malios, y una flecha le atraviesa el pecho.',
      story: [
        'El ejército baja por los ríos hacia el océano, en una flota construida para ello. Por el camino ataca a los malios, que no quieren someterse. Mueren a millares.',
        'En su ciudadela, el asalto es demasiado lento para Alejandro. Agarra una escalera y sube el primero. Detrás de él, las escaleras se rompen. Está sobre la muralla con tres hombres, un blanco fácil.',
      ],
      quest:
        '**Encuentra la ciudad de los malios**, en la llanura donde se juntan los ríos del Punyab.',
      hint: 'Está en el centro de Pakistán, al este del río Chenab, a unos 300 km al suroeste de Lahore.',
      outcome: [
        'Salta, pero hacia dentro. De espaldas al muro, lucha hasta que una flecha le atraviesa la coraza y se le clava en el pecho. Peucestas lo cubre con el escudo de Troya. Los soldados irrumpen, y no perdonan a nadie.',
        'El ejército lo cree muerto. En cuanto puede moverse, hace que lo lleven en barco ante el campamento, y levanta la mano.',
      ],
      place:
        'Probable, no seguro: la mayoría identifica la ciudad con Multán, una de las más antiguas de Pakistán.',
    },
    indus: {
      name: 'Delta del Indo, Pakistán',
      title: 'El océano',
      source: '325 a. C., 31 años',
      summary:
        'Alejandro llega al océano, cuyas mareas asustan a sus hombres, y envía una flota al golfo Pérsico.',
      story: [
        'En Patala, el gran río se divide en dos. Alejandro manda construir un puerto, y baja por uno de los brazos.',
        'De pronto el agua desaparece, y los barcos quedan en seco. Los macedonios solo conocen el Mediterráneo, que casi no tiene mareas. Se asustan todavía más cuando el mar vuelve.',
      ],
      quest:
        '**Encuentra las bocas del río Indo**, donde desemboca en el mar Arábigo.',
      hint: 'Están en el sur de Pakistán, justo al sureste de Karachi.',
      outcome: [
        'Alejandro sale a mar abierto, para poder decir que lo hizo. Sacrifica toros a Poseidón, y arroja copas de oro a las olas.',
        'Su amigo Nearco navegará por la costa desconocida hasta el golfo Pérsico. Él irá por tierra.',
      ],
      place:
        'El delta es seguro, pero desde entonces el río ha cambiado de curso muchas veces, y la costa se ha movido. No se sabe dónde estaba Patala.',
    },
    gedrosia: {
      name: 'Makrán, Pakistán',
      title: 'El desierto de Gedrosia',
      source: '325 a. C., 31 años',
      summary:
        'Sesenta días de calor, arena y sed destruyen gran parte del ejército.',
      story: [
        'Alejandro elige el peor camino a casa: el desierto de Gedrosia. Dicen que ningún ejército ha salido vivo de él, salvo un puñado de hombres de la reina Semíramis y de Ciro. Él quiere hacerlo mejor, y llevar provisiones a la flota.',
        'Marchan de noche por el calor. La arena es profunda como la nieve. A quien se duerme, lo dejan atrás.',
      ],
      quest:
        '**Encuentra el desierto de Gedrosia**, a lo largo de la costa entre el Indo y la entrada del golfo Pérsico.',
      hint: 'Mira la costa del suroeste de Pakistán, cerca de la frontera con Irán.',
      outcome: [
        'Cuando casi no queda agua, unos soldados le llevan un poco en un casco. Él la derrama delante de todos: no beberá si ellos no pueden.',
        'Una noche, una riada se lleva a las mujeres y los niños del campamento. Después de sesenta días llegan a Pura. Fue peor, escribe Arriano, que todo lo que habían sufrido en Asia.',
      ],
      place:
        'La región es segura, la ruta exacta no: iba en parte por la costa y en parte por el interior, hasta Pura, seguramente cerca de Bampur, en Irán.',
    },
    susa: {
      name: 'Susa, Irán',
      title: 'Susa',
      source: '324 a. C., 31 años',
      summary:
        'Alejandro y ochenta de los suyos se casan con mujeres persas. Unos meses después muere su amigo Hefestión.',
      story: [
        'De vuelta en Persia, Alejandro castiga a gobernadores que no esperaban que regresara. Después celebra la mayor boda de su tiempo.',
        'Él mismo se casa con una hija de Darío, aunque ya tiene esposa. Su mejor amigo, Hefestión, se casa con la hermana: sus hijos serán primos.',
      ],
      quest:
        '**Encuentra Susa**, la capital de invierno de los reyes persas, en la llanura al este del Tigris.',
      hint: 'Está en el suroeste de Irán, a unos 100 km al norte de Ahvaz.',
      outcome: [
        'Ochenta oficiales se casan el mismo día con nobles persas, a la manera persa. Diez mil soldados que ya viven con mujeres de Asia reciben regalos. Macedonios y persas deben gobernar juntos, pero a pocos les gusta la idea.',
        'En otoño, en Ecbatana, Hefestión enferma y muere. Alejandro está fuera de sí.',
      ],
      place:
        'Seguro: las ruinas están junto a la ciudad de Shush. Allí vive gente desde hace más de 6000 años.',
    },
    babylon: {
      name: 'Babilonia, Irak',
      title: 'Babilonia',
      source: '323 a. C., 32 años',
      summary:
        'Alejandro planea conquistar Arabia, pero enferma después de un banquete, y muere a los 32 años.',
      story: [
        'Unos sacerdotes de Babilonia advierten a Alejandro que no entre en su ciudad. Él entra. Caen cuervos muertos a sus pies, y un desconocido se sienta en su trono. Todos ven malos presagios.',
        'Ya está haciendo planes otra vez: una flota, un puerto, una campaña en Arabia. Entonces pasa dos noches bebiendo con un amigo llamado Medio, y se siente con fiebre.',
      ],
      quest:
        '**Encuentra Babilonia**, la gran ciudad del Éufrates donde termina el viaje.',
      hint: 'Está en Irak, a unos 85 km al sur de Bagdad.',
      outcome: [
        'La fiebre no baja. Cuando ya no puede hablar, los soldados exigen verlo. Desfilan uno a uno ante su cama, y él saluda a cada uno con un movimiento de la cabeza o de los ojos.',
        '¿A quién deja su imperio? «Al más fuerte», se dice que respondió. Muere en junio de 323 a. C., antes de cumplir 33 años.',
      ],
      place:
        'Seguro: una tablilla de arcilla babilónica anota incluso la muerte del rey. No se conoce la causa: se ha pensado en la malaria, la fiebre tifoidea, el vino o el veneno.',
    },
  },
}
