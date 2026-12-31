import type { ScenarioTexts } from '../scenario.ts'
import type { SunshineStop } from './stops.ts'

export const es: ScenarioTexts<SunshineStop> = {
  title: 'The Eternal Sunshine Tour',
  dates: '6 de junio – 1 de septiembre de 2026',
  summary:
    'Sigue a Ariana Grande en su primera gira en siete años: 41 conciertos en diez ciudades, de California al Támesis.',
  intro: [
    'En junio de 2026 Ariana Grande vuelve a salir de gira, por primera vez en siete años. Entretanto ha publicado dos álbumes y ha interpretado a Glinda en las dos películas de «Wicked».',
    'La gira lleva el nombre de su álbum «Eternal Sunshine», que debe el suyo a la película «Eternal Sunshine of the Spotless Mind». En ella la gente se hace borrar los recuerdos dolorosos. También en el escenario se cuenta una historia entre canción y canción: una mujer está a punto de olvidarlo todo, y tiene que decidir si de verdad lo quiere.',
    'Encuentra las diez ciudades, una tras otra. El color de la ruta cambia según el país al que lleva. Las ciudades, las salas y las fechas se conocen. Cómo viajaron todos entre ellas no se cuenta, así que las líneas simplemente unen las ciudades en orden.',
  ],
  ending: [
    'Tras 41 conciertos se han vendido 638.000 entradas, por casi 108 millones de dólares. Solo las diez noches de Londres reunieron a 179.000 personas.',
    'Había anunciado esta gira como una última gran despedida: durante mucho tiempo quiere actuar en vez de cantar de gira. En diciembre de 2026 se estrenaron una película del concierto y otra sobre cómo se hizo.',
    '¿Y la mujer de la historia? En el último vídeo entre canciones destroza la máquina. Se queda con sus recuerdos, también con los malos.',
  ],
  travellers: ['Estados Unidos', 'Canadá', 'Inglaterra'],
  stops: {
    oakland: {
      name: 'Oakland, Estados Unidos',
      title: 'Oakland',
      source: '6, 9 y 10 de junio · Oakland Arena',
      summary:
        'El primer concierto en siete años: pide silencio y construye un coro con su propia voz.',
      story: [
        'Todo empieza en el norte de California. Nadie canta antes que ella: en las pantallas, un reloj cuenta atrás los últimos quince minutos.',
        'Muchos llevan orejas de conejo, como ella en la portada de un álbum, o la varita de una bruja buena.',
      ],
      quest: '**Encuentra Oakland**, un gran puerto de California.',
      hint: 'Está en la orilla este de la bahía de San Francisco, justo enfrente de San Francisco.',
      outcome: [
        'Abre con «Yes, And?». Unos veinte minutos después pide a miles de personas que gritan que se callen, y se callan. Con una estación de bucles graba una línea sobre otra, hasta que empieza «Eternal Sunshine».',
        'Una canción tiene solo una semana: «Hate That I Made You Love Me». Su madre está en la sala, y la reciben como a otra estrella.',
      ],
      place: 'Seguro: los tres conciertos fueron en el Oakland Arena.',
    },
    'los-angeles': {
      name: 'Los Ángeles, Estados Unidos',
      title: 'Los Ángeles',
      source: '13–20 de junio · Crypto.com Arena y Kia Forum',
      summary:
        'Cinco conciertos en dos salas. En la segunda desvela las canciones de su próximo álbum.',
      story: [
        'La gira baja hacia el sur, a la ciudad de los estudios de cine. Aquí hay cinco conciertos, en dos salas distintas.',
        'Un millón de personas habían intentado comprar entradas para esta ciudad y la anterior.',
      ],
      quest: '**Encuentra Los Ángeles**, la mayor ciudad de California.',
      hint: 'Está en la costa del Pacífico, en el sur del estado, a unos 200 km de la frontera con México.',
      outcome: [
        'Las dos primeras noches son en el centro, en el Crypto.com Arena. Para las otras tres, el espectáculo pasa al Kia Forum de Inglewood, una pequeña ciudad aparte, justo al lado.',
        '«Thank U, Next» se convierte en una fiesta de pijamas con sus bailarines en un sofá. En el Forum muestra además los títulos de todas las canciones de «Petal», su próximo álbum.',
      ],
      place:
        'Seguro. Los carteles decían Los Ángeles para las dos salas, así que aquí son una sola etapa.',
    },
    austin: {
      name: 'Austin, Estados Unidos',
      title: 'Austin',
      source: '24, 26 y 27 de junio · Moody Center',
      summary:
        'Los únicos conciertos en Texas. El día del segundo cumple 33 años.',
      story: [
        'Desde el Pacífico, la ruta se adentra mucho en el país, hasta la única ciudad de Texas en la lista.',
        'Canta los días 24, 26 y 27 de junio. El del medio es su cumpleaños: cumple 33. Los fans empiezan a celebrarlo dos días antes.',
      ],
      quest: '**Encuentra Austin**, la capital de Texas.',
      hint: 'Está en el centro del estado, a orillas del río Colorado de Texas, entre Dallas y San Antonio.',
      outcome: [
        'En el escenario hay una casa en ruinas, y las llamas corren por el suelo y las pantallas. Para «The Boy Is Mine» aparece con una máscara de gato y hace restallar un látigo.',
        'Luego vuelve a pedir silencio. «Miles de personas obedecieron al instante», escribe el periódico local.',
      ],
      place: 'Seguro: los tres conciertos fueron en el Moody Center.',
    },
    sunrise: {
      name: 'Sunrise, Estados Unidos',
      title: 'Sunrise',
      source: '30 de junio, 2 y 3 de julio · Amerant Bank Arena',
      summary:
        'Casi en casa: aquí cantó por primera vez en un gran pabellón, a los ocho años.',
      story: [
        'Florida es su casa: creció en Boca Ratón, a solo unos 30 km de aquí.',
        'La sala no está en la famosa ciudad junto al mar, sino en un suburbio con un nombre muy apropiado, al borde de un enorme pantano, los Everglades.',
      ],
      quest: '**Encuentra Sunrise**, una pequeña ciudad del sur de Florida.',
      hint: 'Está al norte de Miami y tierra adentro desde Fort Lauderdale, donde acaban las casas y empiezan los Everglades.',
      outcome: [
        '«La primera vez que canté en un gran pabellón fue aquí», le cuenta al público. Tenía ocho años, y era el himno nacional antes de un partido de los Panthers.',
        'Al final, durante «Supernatural», un rayo de luz la eleva hasta el techo. Después los nombres de todos los que trabajaron en el espectáculo pasan por las pantallas, como tras una película.',
      ],
      place:
        'Seguro: los tres conciertos fueron en esta sala, que tenía otro nombre cuando ella era niña.',
    },
    atlanta: {
      name: 'Atlanta, Estados Unidos',
      title: 'Atlanta',
      source: '6, 8 y 9 de julio · State Farm Arena',
      summary:
        'Sus primeros conciertos aquí desde 2019, y una canción que faltaba desde hacía once años.',
      story: [
        'La ruta gira hacia el norte, a la mayor ciudad de Georgia. Cantó aquí por última vez en noviembre de 2019.',
        'Cada noche empieza puntual y dura unas dos horas, con 23 canciones de casi todos sus álbumes.',
      ],
      quest: '**Encuentra Atlanta**, la capital del estado de Georgia.',
      hint: 'Está lejos del mar, al sur de los montes Apalaches, unos 230 km al este de Birmingham, en Alabama.',
      outcome: [
        'Los gritos más fuertes son quizá para «Honeymoon Avenue», de su primer álbum. No formaba parte de una gira desde 2015.',
        'En varias canciones sube al registro de silbido, más alto de lo que alcanza la mayoría de las voces.',
      ],
      place: 'Seguro: los tres conciertos fueron en el State Farm Arena.',
    },
    'new-york': {
      name: 'Nueva York, Estados Unidos',
      title: 'Nueva York',
      source: '13–19 de julio · Barclays Center',
      summary:
        'Cinco noches en Brooklyn, un invitado que sale de la casa y una canción sin banda.',
      story: [
        'Ahora la ruta sigue la costa atlántica hacia el norte. Hay cinco conciertos previstos en la misma sala, en Brooklyn.',
        'Empiezan con un día de retraso: hay problemas de producción, y la noche del 12 de julio tiene que esperar hasta el 14.',
      ],
      quest: '**Encuentra Nueva York**, la mayor ciudad de Estados Unidos.',
      hint: 'Está donde el río Hudson desemboca en el Atlántico, en parte sobre islas, entre Filadelfia y Boston.',
      outcome: [
        'La tercera noche se abre la puerta de la casa del escenario y sale Ty Dolla $ign. Cantan «Safety Net», que grabaron juntos en 2020.',
        'La última noche falla la técnica. Canta «Be Alright» sin ningún instrumento.',
      ],
      place:
        'Seguro: los cinco conciertos fueron en el Barclays Center de Brooklyn, uno de los cinco distritos de la ciudad.',
    },
    boston: {
      name: 'Boston, Estados Unidos',
      title: 'Boston',
      source: '23, 25 y 26 de julio · TD Garden',
      summary:
        'La casa en ruinas del escenario se cubre de flores, y una vieja canción vuelve por una noche.',
      story: [
        'Otra vez hay que mover dos conciertos uno o dos días por culpa de la producción.',
        'El escenario es complicado: una casa entera, con escalera y un dormitorio arriba, que cambia a lo largo de la noche.',
      ],
      quest: '**Encuentra Boston**, la mayor ciudad de Nueva Inglaterra.',
      hint: 'Está en la costa de Massachusetts, en una bahía a unos 300 km al noreste de Nueva York.',
      outcome: [
        'La ruina se cubre poco a poco de flores y hojas. En «Imperfect for You» canta desde el dormitorio de arriba. Es precioso, escribe una crítica, pero queda lejos del público.',
        'El 25 hay una sorpresa: «Sweetener», la canción que dio nombre a su gira anterior, solo con su voz.',
      ],
      place: 'Seguro: los tres conciertos fueron en el TD Garden.',
    },
    montreal: {
      name: 'Montreal, Canadá',
      title: 'Montreal',
      source: '28, 30 y 31 de julio · Centre Bell',
      summary:
        'La única ciudad de Canadá, y la primera en oír el nuevo álbum, horas antes que el resto del mundo.',
      story: [
        'Por primera vez la gira sale de Estados Unidos. Es la única ciudad de Canadá donde canta.',
        'Y son días especiales: su octavo álbum, «Petal», sale a medianoche, después del segundo concierto.',
      ],
      quest: '**Encuentra Montreal**, la mayor ciudad de Quebec.',
      hint: 'Está en una isla del río San Lorenzo, a unos 60 km al norte de la frontera con Estados Unidos.',
      outcome: [
        'Unas horas antes canta «Like I Do», del nuevo álbum, que nadie ha oído todavía. «No hay ningún otro lugar ni otra gente con quien preferiría estar», viene a decir.',
        'También deja elegir a los fans, mirando los títulos en sus teléfonos. Sale «Sometimes», de 2016. Se ríe porque no se acuerda de cómo es, y el público la ayuda.',
      ],
      place: 'Seguro: los tres conciertos fueron en el Centre Bell.',
    },
    chicago: {
      name: 'Chicago, Estados Unidos',
      title: 'Chicago',
      source: '3, 5 y 6 de agosto · United Center',
      summary:
        'La última ciudad de América, donde el público ya conoce un álbum que tiene tres días.',
      story: [
        'De vuelta a Estados Unidos, para los tres últimos conciertos a este lado del océano.',
        'El nuevo álbum lleva tres días a la venta. El espectáculo ha crecido hasta 26 canciones.',
      ],
      quest: '**Encuentra Chicago**, la mayor ciudad del Medio Oeste.',
      hint: 'Está a orillas de uno de los Grandes Lagos, en el extremo suroeste del lago Míchigan.',
      outcome: [
        'Los fans cuentan atrás los últimos diez segundos como si fuera Nochevieja. Canta cuatro canciones de «Petal», y la mayoría del público ya se sabe cada palabra.',
        'Con esto termina América: 31 conciertos y 459.000 entradas. Ninguna parte de sus giras anteriores había recaudado tanto.',
      ],
      place: 'Seguro: los tres conciertos fueron en el United Center.',
    },
    london: {
      name: 'Londres, Reino Unido',
      title: 'Londres',
      source: '15 de agosto – 1 de septiembre · The O2 Arena',
      summary:
        'Diez noches en una misma sala, con la otra bruja de «Wicked» como invitada.',
      story: [
        'La última parte cruza el Atlántico. En una sola ciudad da diez conciertos, casi una cuarta parte de toda la gira.',
        'Dos millones de personas habían querido entradas, que volaron en 15 minutos. Conoce bien la ciudad: vivió aquí mientras se rodaba «Wicked».',
      ],
      quest: '**Encuentra Londres**, donde termina la gira.',
      hint: 'Está en el sureste de Inglaterra, a orillas del Támesis, unos 60 km antes de que el río llegue al mar.',
      outcome: [
        'La segunda noche sube al escenario Cynthia Erivo, la otra bruja. Cantan «For Good», del musical, y luego dos viejas canciones a la vez, como Judy Garland y Barbra Streisand en la televisión en 1963.',
        'El 1 de septiembre la luz la eleva hasta el techo por última vez.',
      ],
      place:
        'Seguro: los diez conciertos fueron en The O2, una enorme cúpula blanca en un meandro del Támesis.',
    },
  },
}
