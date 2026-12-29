import type { ScenarioTexts } from '../scenario.ts'
import type { OdysseyStop } from './stops.ts'

export const es: ScenarioTexts<OdysseyStop> = {
  title: 'La Odisea',
  summary:
    'Sigue a Ulises desde las ruinas de Troya hasta su casa, en Ítaca, entre gigantes, hechiceras y monstruos.',
  intro: [
    'Troya ha caído. Tras diez años de guerra, los reyes griegos cargan sus barcos y vuelven a casa. Para Ulises, rey de la pequeña isla de Ítaca, el viaje debería durar unas semanas. Tardará diez años más.',
    'Su viaje se cuenta en la Odisea, un poema atribuido a Homero y compuesto hacia el siglo VIII a. C. Lee cada parte de la historia, encuentra en el mapa adónde te lleva y mira cómo crece su ruta.',
    'La Odisea es un mito. Troya e Ítaca están en el mapa, pero desde la Antigüedad se discute dónde ocurrió lo demás, o si ocurrió en algún sitio. Esta ruta sigue lugares que la tradición ha relacionado con la historia, y te dice hasta qué punto es seguro cada uno.',
  ],
  ending: [
    'Veinte años después de partir a la guerra, Ulises está en casa. De los doce barcos que salieron con él de Troya no volvió ninguno, y de sus tripulaciones, solo él.',
    'El sabio griego Eratóstenes no creía en mapas como este. Sabrás por dónde vagó Ulises, decía, cuando encuentres al zapatero que cosió el odre de los vientos.',
  ],
  stops: {
    troy: {
      name: 'Troya, Turquía',
      title: 'Troya',
      source: 'Odisea, canto VIII',
      summary:
        'Gracias al caballo de madera, los griegos toman la ciudad. Ulises parte hacia casa con doce barcos.',
      story: [
        'Los griegos llevan diez años asediando Troya y sus murallas siguen en pie. Entonces Ulises tiene una idea. Los griegos construyen un enorme caballo de madera, esconden dentro a sus mejores guerreros y fingen marcharse.',
        'Los troyanos arrastran el caballo hasta su ciudad y lo celebran. Por la noche, los guerreros salen y abren las puertas.',
      ],
      quest:
        '**Encuentra Troya**, la ciudad cercana al estrecho que lleva del Egeo hacia el mar Negro.',
      hint: 'Está en el extremo noroeste de Turquía, junto a la entrada de los Dardanelos.',
      outcome: [
        'La ciudad arde y la guerra ha terminado. Ulises zarpa hacia Ítaca con doce barcos, llenos de hombres que no ven a su familia desde hace diez años.',
      ],
      place:
        'Es un lugar ampliamente aceptado. Las ruinas de la colina de Hisarlık se excavan desde el siglo XIX y son Patrimonio Mundial. Si la guerra de los poemas ocurrió de verdad es otra cuestión.',
    },
    ismaros: {
      name: 'Maronea, Grecia',
      title: 'Los cícones',
      source: 'Odisea, canto IX',
      summary:
        'Los griegos saquean Ísmaro y se quedan demasiado. Mueren seis hombres de cada barco, pero Ulises se lleva un vino muy fuerte.',
      story: [
        'El viento lleva primero los barcos a Ísmaro, la ciudad de los cícones, que habían sido aliados de Troya. Ulises y sus hombres la asaltan y se reparten el botín.',
        'Él quiere irse enseguida. Sus hombres prefieren quedarse en la playa, con el vino y las ovejas.',
      ],
      quest:
        '**Encuentra Ísmaro**, en la costa de Tracia, a una corta travesía de Troya por el norte del Egeo.',
      hint: 'Mira en la costa del noreste de Grecia, al norte de la isla de Samotracia.',
      outcome: [
        'Al amanecer, los cícones vuelven con sus vecinos. Seis hombres de cada barco mueren antes de que los griegos logren escapar.',
        'Algo bueno sale de todo ello: Marón, un sacerdote a quien Ulises perdonó la vida, le ha dado un vino muy fuerte. Ese vino lo salvará.',
      ],
      place:
        'Bastante seguro: Estrabón cita Ísmaro como ciudad de los cícones, cerca de Maronea, que debería su nombre a Marón. No se conoce el lugar exacto.',
    },
    'lotus-eaters': {
      name: 'Yerba, Túnez',
      title: 'Los lotófagos',
      source: 'Odisea, canto IX',
      summary:
        'Quien prueba el loto olvida su hogar. Ulises tiene que llevar a la fuerza a sus exploradores de vuelta a los barcos.',
      story: [
        'Los barcos están a punto de doblar el cabo Malea, en el extremo sur de Grecia. Ítaca está a solo unos días. Entonces un viento del norte los arrastra por mar abierto durante nueve días.',
        'Al décimo llegan a una tierra desconocida. Su gente es amable y ofrece a los exploradores su comida: el dulce fruto del loto.',
      ],
      quest:
        '**Encuentra el país de los lotófagos**, una isla grande y llana frente a la costa del norte de África.',
      hint: 'Está en el golfo de Gabes, en el sur de Túnez, y casi toca el continente.',
      outcome: [
        'Quien prueba el loto olvida su hogar y solo quiere quedarse y comer más. Ulises lleva a la fuerza a sus exploradores, que lloran, y los ata bajo los bancos de los remeros.',
      ],
      place:
        'Una tradición antigua: el historiador Polibio eligió Yerba en el siglo II a. C. Antes que él, Heródoto había situado a los lotófagos en un cabo de la misma costa. A partir de aquí, nadie puede estar seguro.',
    },
    cyclops: {
      name: 'Islas Cíclopes, Italia',
      title: 'El cíclope',
      source: 'Odisea, canto IX',
      summary:
        'Atrapado por Polifemo, el gigante de un solo ojo, Ulises lo ciega y huye bajo sus ovejas. Poseidón vengará a su hijo.',
      story: [
        'Ulises y doce hombres exploran una cueva llena de quesos y corderos. Por la tarde vuelve su dueño: Polifemo, un gigante de un solo ojo, hijo de Poseidón, el dios del mar. Hace rodar una roca ante la entrada y se come a dos de los hombres.',
        'La tarde siguiente ya faltan seis. Ulises le sirve el fuerte vino de Marón y le dice que se llama «Nadie».',
      ],
      quest:
        '**Encuentra la costa de los cíclopes**, al pie del volcán más alto de Italia.',
      hint: 'El volcán es el Etna. Mira en la costa que tiene debajo, en el este de Sicilia, cerca de Catania.',
      outcome: [
        'Cuando el gigante se duerme, los griegos lo ciegan con una estaca ardiente. «¡Nadie me hace daño!», grita, y sus vecinos vuelven a la cama. Por la mañana los hombres escapan, agarrados al vientre de sus ovejas.',
        'Desde su barco, Ulises no puede evitar gritar su verdadero nombre. Polifemo le lanza rocas y pide venganza a su padre, Poseidón.',
      ],
      place:
        'Una tradición antigua: Tucídides y Estrabón cuentan que los cíclopes vivían en Sicilia, aunque Homero nunca lo dice. Se dice que las rocas oscuras frente a Aci Trezza son las que lanzó Polifemo.',
    },
    aeolus: {
      name: 'Lípari, Italia',
      title: 'El señor de los vientos',
      source: 'Odisea, canto X',
      summary:
        'Eolo encierra los vientos en un odre. A la vista de Ítaca, la tripulación lo abre y la tormenta los devuelve al punto de partida.',
      story: [
        'Eolo, el señor de los vientos, vive en una isla flotante con sus seis hijos y sus seis hijas. Durante un mes agasaja a sus huéspedes y les pregunta por la guerra.',
        'Como regalo de despedida, encierra todos los vientos peligrosos en un odre de cuero. Solo queda libre el suave viento del oeste: sopla desde el oeste y empuja los barcos hacia el este, hasta Ítaca.',
      ],
      quest:
        '**Encuentra la isla de Eolo**, en un grupo de islas volcánicas que lleva su nombre.',
      hint: 'Las islas Eolias están justo al norte de Sicilia. Busca la más grande.',
      outcome: [
        'Al décimo día ven las hogueras de Ítaca. Ulises, que ha llevado el timón todo el camino, se duerme. Sus hombres creen que el odre está lleno de oro y plata, y lo abren.',
        'La tormenta los devuelve al punto de partida. Esta vez Eolo los echa: los dioses deben de odiar a un hombre así.',
      ],
      place:
        'Una tradición antigua: Estrabón escribe que Eolo fue rey de las islas en torno a Lípari, que aún se llaman Eolias. Algunos decían que vivía en Estrómboli, una de las vecinas.',
    },
    laestrygonians: {
      name: 'Bonifacio, Francia',
      title: 'Los lestrigones',
      source: 'Odisea, canto X',
      summary:
        'En un puerto perfecto, unos gigantes devoradores de hombres destrozan los barcos a pedradas. De doce, queda uno.',
      story: [
        'Sin viento, los hombres reman durante seis días. Al séptimo encuentran un puerto perfecto: una entrada estrecha entre dos cabos, altos acantilados alrededor, agua sin una ola.',
        'Once barcos amarran dentro, uno junto a otro. Ulises ata el suyo a una roca, fuera.',
      ],
      quest:
        '**Encuentra el puerto de los lestrigones**, bajo unos acantilados blancos, en el estrecho entre dos grandes islas.',
      hint: 'Las islas son Córcega y Cerdeña. El puerto está en el extremo sur de Córcega.',
      outcome: [
        'La gente de esta tierra son gigantes, y comen hombres. Desde los acantilados arrojan rocas, destrozan los barcos y arponean a los marineros como a peces.',
        'Ulises corta su amarra y huye. De doce barcos, queda uno.',
      ],
      place:
        'Una idea moderna. Tucídides y Estrabón situaban a estos gigantes en Sicilia, pero en el siglo XX el marino y escritor Ernle Bradford reconoció en Bonifacio el puerto que describe Homero.',
    },
    circe: {
      name: 'Monte Circeo, Italia',
      title: 'Circe',
      source: 'Odisea, canto X',
      summary:
        'Circe convierte a los exploradores en cerdos. Con la ayuda de Hermes, Ulises los recupera y se queda un año.',
      story: [
        'El último barco llega a Eea, donde vive la diosa Circe. Lobos y leones mansos rondan su casa. Invita a entrar a los exploradores, les da queso, miel y vino, y los toca con su vara.',
        'Se convierten en cerdos. Solo un hombre, que se quedó fuera, vuelve para contarlo.',
      ],
      quest:
        '**Encuentra la morada de Circe**, una montaña solitaria que se alza junto al mar en la costa oeste de Italia.',
      hint: 'Está más o menos a medio camino entre Roma y Nápoles.',
      outcome: [
        'El dios Hermes da a Ulises una hierba, el moly, que lo protege de la magia. Circe se rinde, devuelve a los cerdos su forma humana y se convierte en su amante.',
        'Se quedan un año. Luego sus hombres le recuerdan su hogar. Circe lo deja marchar, pero antes, le dice, debe preguntar el camino a los muertos.',
      ],
      place:
        'Una tradición antigua, viva en el nombre de la montaña. Homero habla de una isla, y Estrabón explica que la montaña lo parece, entre el mar y los pantanos. En su época Circe tenía allí un templo.',
    },
    underworld: {
      name: 'Lago del Averno, Italia',
      title: 'El país de los muertos',
      source: 'Odisea, canto XI',
      summary:
        'El adivino muerto Tiresias advierte a Ulises: nadie debe tocar las vacas del dios del sol.',
      story: [
        'Ningún vivo ha navegado antes hasta allí. En el borde del mundo, Ulises cava una fosa y la llena con la sangre de un carnero y de una oveja negra.',
        'Los muertos acuden en masa, atraídos por la sangre. Él los mantiene a raya con su espada y espera solo a uno: Tiresias, el adivino ciego.',
      ],
      quest:
        '**Encuentra la entrada al inframundo**, un lago en un antiguo cráter, cerca de una gran ciudad del sur de Italia.',
      hint: 'La ciudad es Nápoles. El lago está justo al oeste, cerca de la costa.',
      outcome: [
        'Tiresias le advierte: aún puede volver a casa, pero solo si nadie toca las vacas del dios del sol. Ulises encuentra también a Aquiles, y a su propia madre, que murió de tanto añorarlo. Tres veces intenta abrazarla, y tres veces se le escapa como una sombra.',
      ],
      place:
        'Una tradición antigua. Homero sitúa el país de los muertos en el confín del océano, pero Estrabón cuenta que antes de él la escena se situaba en este lago de cráter, donde se decía que los muertos daban oráculos.',
    },
    sirens: {
      name: 'Li Galli, Italia',
      title: 'Las sirenas',
      source: 'Odisea, canto XII',
      summary:
        'Atado al mástil, Ulises escucha el canto mortal de las sirenas mientras sus hombres reman con cera en los oídos.',
      story: [
        'Tras una parada en casa de Circe, el barco pone rumbo al sur. Ella ha advertido a Ulises: quien oye cantar a las sirenas va hacia ellas y nunca se marcha. A su alrededor yacen los huesos de quienes las escucharon.',
        'Él tapa con cera los oídos de sus hombres. Pero quiere oír el canto.',
      ],
      quest:
        '**Encuentra las rocas de las sirenas**, unas islas diminutas frente a una famosa costa escarpada al sur de Nápoles.',
      hint: 'Están frente a la costa amalfitana, entre Capri y Positano.',
      outcome: [
        'Sus hombres lo atan al mástil. Las sirenas le prometen todo el saber del mundo, y él suplica que lo suelten. Tal como les ordenó, sus hombres lo atan aún más fuerte y reman hasta que el canto se apaga.',
      ],
      place:
        'Una tradición antigua: Estrabón ya llama «las Sirenas» a estos islotes desiertos y rocosos, aunque sabe que otros las sitúan cerca del estrecho de Mesina. Su nombre actual, «los gallos», recuerda que los griegos representaban a las sirenas como aves con cabeza de mujer.',
    },
    'scylla-charybdis': {
      name: 'Estrecho de Mesina, Italia',
      title: 'Escila y Caribdis',
      source: 'Odisea, canto XII',
      summary:
        'Escila atrapa a seis hombres. Luego los demás se comen las vacas sagradas y Zeus destruye el último barco.',
      story: [
        'Luego viene un estrecho con un monstruo a cada lado. Caribdis se traga el mar y lo escupe, tres veces al día. Enfrente, en una cueva en lo alto del acantilado, vive Escila, con seis cabezas sobre seis largos cuellos.',
        'Pasar cerca de Caribdis es perder el barco. Pasar cerca de Escila es perder a seis hombres. El consejo de Circe es claro: elegir a Escila.',
      ],
      quest:
        '**Encuentra el estrecho de Escila y Caribdis**, de solo unos 3 km en su punto más angosto.',
      hint: 'Separa Sicilia de la punta de la bota italiana.',
      outcome: [
        'Mientras todos miran el remolino, Escila atrapa a seis hombres. Es lo más lastimoso que Ulises vio jamás en el mar.',
        'Después, en la isla del dios del sol, sus hombres hambrientos acaban matando las vacas sagradas. Zeus fulmina el barco con un rayo. Solo sobrevive Ulises, a la deriva sobre los restos durante nueve días.',
      ],
      place:
        'Una tradición antigua, y de las más populares: Tucídides ya la menciona y la explica por las fuertes corrientes del estrecho. En el lado continental, el pueblo de Scilla lleva el nombre del monstruo.',
    },
    calypso: {
      name: 'Gozo, Malta',
      title: 'Calipso',
      source: 'Odisea, cantos V y XII',
      summary:
        'La ninfa Calipso retiene a Ulises siete años en su isla, hasta que los dioses la obligan a dejarlo marchar.',
      story: [
        'Las olas lo llevan a Ogigia, una isla lejos de todo, donde la ninfa Calipso vive en una cueva entre viñas y manantiales. Ella lo salva, se enamora y no lo deja marchar.',
        'Le ofrece hacerlo inmortal. Cada día, él se sienta en la orilla y mira el mar.',
      ],
      quest:
        '**Encuentra la isla de Calipso**, la vecina pequeña de la isla principal de un país al sur de Sicilia.',
      hint: 'El país es Malta. La isla está justo al noroeste de la principal.',
      outcome: [
        'Se queda siete años. Por fin los dioses se apiadan y envían a Hermes a decir a Calipso que lo deje marchar. Ella le da herramientas, pan y vino, y él se construye una balsa.',
      ],
      place:
        'Una tradición antigua: el poeta Calímaco ya nombraba esta isla, y Estrabón cuenta que otros se lo reprocharon. Sobre la bahía de Ramla se enseña la cueva de Calipso. Otros sitúan Ogigia lejos, en el Atlántico.',
    },
    phaeacians: {
      name: 'Corfú, Grecia',
      title: 'Los feacios',
      source: 'Odisea, cantos V a VIII',
      summary:
        'Náufrago de nuevo, Ulises es acogido por Nausícaa. A sus padres les cuenta toda su historia.',
      story: [
        'El decimoctavo día en su balsa, Ulises ve montañas. También lo ve a él Poseidón, que no ha olvidado a su hijo, el cíclope. Una tormenta hace pedazos la balsa.',
        'Nada durante dos días y dos noches, y sale a rastras a la orilla de Esqueria. Allí Nausícaa, la hija del rey, juega a la pelota con sus amigas mientras se seca la ropa.',
      ],
      quest:
        '**Encuentra la isla de los feacios**, una isla verde donde el Adriático se une al mar Jónico.',
      hint: 'Es una isla griega, muy cerca de la costa de Albania.',
      outcome: [
        'Nausícaa envía al extranjero al palacio de sus padres. En la cena, un aedo canta el caballo de madera, y Ulises llora. El rey le pregunta quién es, y él les cuenta toda la historia que acabas de seguir.',
      ],
      place:
        'Una tradición antigua: en el siglo V a. C., Tucídides ya escribía que los feacios habían vivido en Corfú. Homero los sitúa lejos de los demás hombres.',
    },
    ithaca: {
      name: 'Ítaca, Grecia',
      title: 'Ítaca',
      source: 'Odisea, cantos XIII a XXIII',
      summary:
        'Disfrazado de mendigo, Ulises vence a los 108 pretendientes de Penélope. Solo la cama la convence de que es él.',
      story: [
        'Los feacios lo llevan a casa en una noche, dormido en la cubierta de un barco veloz. Al despertar en la playa, no reconoce su propia isla.',
        'Las cosas van mal. Desde hace años, 108 hombres ocupan su palacio, se comen sus rebaños y presionan a su mujer, Penélope, para que se case con uno de ellos. La diosa Atenea le da el aspecto de un viejo mendigo.',
      ],
      quest:
        '**Encuentra Ítaca**, una isla pequeña y rocosa frente a la costa oeste de Grecia.',
      hint: 'Es una de las islas Jónicas, justo al lado de Cefalonia, mucho más grande.',
      outcome: [
        'Solo su viejo perro Argos lo reconoce, y muere. Penélope promete casarse con quien logre tensar el arco de Ulises y disparar a través de doce hachas. El mendigo lo consigue, y luego vuelve el arco contra los pretendientes.',
        'Penélope aún lo pone a prueba: que muevan nuestra cama, dice. No se puede mover, responde él. La construyó él mismo, alrededor de un olivo vivo. Ahora ella lo sabe.',
      ],
      place:
        'Ampliamente aceptado: la isla lleva ese nombre desde hace mucho. Pero la descripción de Homero no encaja bien, y algunos buscan su Ítaca en la cercana Léucade o en el oeste de Cefalonia.',
    },
  },
}
