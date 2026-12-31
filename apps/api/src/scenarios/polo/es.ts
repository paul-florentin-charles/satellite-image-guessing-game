import type { ScenarioTexts } from '../scenario.ts'
import type { PoloStop } from './stops.ts'

export const es: ScenarioTexts<PoloStop> = {
  title: 'Los viajes de Marco Polo',
  dates: '1271–1298',
  summary:
    'Sal de Venecia con 17 años y vuelve 24 años después: por la Ruta de la Seda hasta la corte de Kublai Kan, por China como su enviado, y de vuelta por los mares de la India.',
  intro: [
    'En 1271 tres mercaderes salen de Venecia: Niccolò Polo, su hermano Maffeo y su hijo Marco, que tiene unos 17 años. Van al otro extremo del mundo conocido, a la corte de Kublai Kan, soberano de los mongoles y señor de una parte cada vez mayor de China.',
    'Sigue a Marco hasta allí, en dos viajes por China, y de vuelta a casa por mar. Lee cada parte de la historia, encuentra en el mapa adónde te lleva y mira cómo crecen las rutas, un color para cada viaje.',
    'Todo esto lo sabemos por un solo libro, que Marco dictó a un escritor, Rustichello de Pisa. El original se perdió, y unas 150 copias difieren entre sí. Mezcla lo que vio con lo que oyó, y pocas veces dice cuál es cuál. Algunos historiadores dudan de que llegara a China. La mayoría cree que sí, porque sabía cosas que ningún otro viajero anotó. Cada parada te dice hasta qué punto es segura.',
  ],
  ending: [
    'Marco quedó libre en 1299 y volvió a casa. Se casó con Donata Badoer, tuvo tres hijas con ella y comerció en Venecia el resto de su vida. Al morir, en enero de 1324, dejó dinero a un criado al que llamaba Pedro el Tártaro, y le dio la libertad.',
    'Muchos no le creían. Poco después de su muerte se contaba que sus amigos le pidieron, en su lecho de muerte, que quitara del libro lo que no fuera verdad. Él respondió que no había contado ni la mitad de lo que había visto de verdad.',
    'El libro se copió por toda Europa. En 1375 sus nombres llenaron el este del Atlas catalán, y Cristóbal Colón lo leyó y escribió notas en los márgenes. Buscaba la tierra del Gran Kan cuando encontró América.',
  ],
  travellers: [
    'Hacia el Gran Kan, 1271–1275',
    'Enviado al suroeste',
    'El rico sur',
    'El viaje de vuelta, hacia 1291–1298',
  ],
  stops: {
    venice: {
      name: 'Venecia, Italia',
      title: 'Venecia',
      source: '1271',
      summary:
        'Marco, de unos 17 años, parte con un padre y un tío a los que conoce desde hace solo dos años.',
      story: [
        'Marco tenía 15 años cuando vio a su padre por primera vez. Niccolò y Maffeo Polo se habían ido por negocios antes de que él naciera, y habían faltado muchos años. Mientras tanto, su madre había muerto.',
        'Los hermanos volvieron con una historia increíble. Habían estado en la corte del Gran Kan. Este les había dado una tablilla de oro, que abría todos los caminos de su imperio, y una carta para el papa: pedía cien hombres sabios que defendieran la fe cristiana.',
      ],
      quest:
        '**Encuentra Venecia**, una ciudad construida sobre las islas de una laguna.',
      hint: 'Está en el extremo norte del mar Adriático, cerca de las desembocaduras del Po y del Piave.',
      outcome: [
        'No hay papa a quien dar la carta: el último ha muerto, y los cardenales llevan más de dos años discutiendo sobre el siguiente. Los hermanos no quieren hacer esperar más al Kan.',
        'Así que se hacen a la mar sin respuesta. Esta vez se llevan a Marco.',
      ],
      place:
        'Seguro: era ciudadano de Venecia, como muestra su testamento. La casa de la familia estaba cerca de Rialto.',
    },
    acre: {
      name: 'Acre, Israel',
      title: 'Acre',
      source: '1271',
      summary:
        'En el último gran puerto de los cruzados, un amigo de los Polo está a punto de ser papa sin saberlo.',
      story: [
        'El primer puerto de Oriente es la principal ciudad que conservan los cruzados. Aquí vive un clérigo al que los hermanos conocen de su último viaje, Teobaldo de Piacenza.',
        'El Kan ha pedido también aceite de la lámpara que arde en el Santo Sepulcro. Los Polo van a Jerusalén a buscarlo y regresan. Teobaldo escribe cartas para explicar por qué llegan sin respuesta del papa.',
      ],
      quest:
        '**Encuentra Acre**, un viejo puerto amurallado en la costa de Tierra Santa.',
      hint: 'Está en el extremo norte de una amplia bahía, enfrente de Haifa.',
      outcome: [
        'Apenas se han ido cuando los cardenales eligen por fin. El nuevo papa es el propio Teobaldo, que toma el nombre de Gregorio X.',
        'Veinte años más tarde, en 1291, los mamelucos de Egipto toman esta ciudad, y los cruzados pierden Tierra Santa.',
      ],
      place:
        'Seguro: el libro nombra la ciudad varias veces, y Teobaldo estaba en ella cuando lo eligieron.',
    },
    ayas: {
      name: 'Yumurtalık, Turquía',
      title: 'Ayas',
      source: 'Finales de 1271',
      summary:
        'Dos frailes tienen que acompañarlos a China. No pasan del primer puerto.',
      story: [
        'En el reino cristiano de la Pequeña Armenia hay un puerto al que llegan todas las especias y sedas de Oriente. Quien quiera viajar al interior sale de aquí, dice el libro.',
        'Aquí se enteran los Polo de la noticia sobre su amigo. El rey de Armenia les presta una galera para volver a verlo. El nuevo papa no puede enviar a cien sabios. Envía a dos frailes.',
      ],
      quest:
        '**Encuentra Ayas**, hoy un pueblo turco de playa con las ruinas de un castillo en el agua.',
      hint: 'Está en la esquina nororiental del Mediterráneo, en el lado oeste del golfo de Alejandreta, a unos 40 km de Adana.',
      outcome: [
        'Acaban de regresar cuando el sultán de Egipto invade Armenia. Los frailes tienen tanto miedo que entregan todas sus cartas y regalos a los Polo y dan media vuelta.',
        'Los tres venecianos siguen solos. El viaje les llevará tres años y medio.',
      ],
      place:
        'Casi seguro: Ayas, o Laiazzo para los italianos, es un antiguo nombre de este pueblo.',
    },
    tabriz: {
      name: 'Tabriz, Irán',
      title: 'Tabriz',
      source: 'Hacia 1272',
      summary:
        'En el gran mercado de Persia, mercaderes de la India, Bagdad y Génova comercian con seda, oro y perlas.',
      story: [
        'El camino lleva a Persia por las montañas de Armenia. La tierra pertenece al Ilkanato, el imperio de la familia del Kan en el oeste.',
        'Su mayor mercado es una ciudad rodeada de jardines llenos de fruta. Aquí se tejen seda y oro, y se compran piedras preciosas. Marco se fija en quiénes conviven en ella: musulmanes, armenios, georgianos y cristianos de Oriente a los que llama nestorianos.',
      ],
      quest:
        '**Encuentra la ciudad de Tauris**, como la llamaban en Europa, en el noroeste de Persia.',
      hint: 'Está en un valle entre líneas de montañas rojizas, al este del gran lago salado de Urmía.',
      outcome: [
        '«Es una ciudad donde los mercaderes hacen grandes ganancias», dice el libro. Para un veneciano no hay mayor elogio. Los genoveses, los grandes rivales de Venecia, ya están aquí.',
        'Marco volverá a pasar por Persia más de veinte años después, con una princesa.',
      ],
      place:
        'Casi seguro: la ciudad está bien descrita y es fácil de reconocer. No se sabe si la vio a la ida o solo a la vuelta.',
    },
    hormuz: {
      name: 'Antigua Ormuz, cerca de Minab, Irán',
      title: 'Ormuz',
      source: 'Hacia 1272',
      summary:
        'Los Polo llegan al océano, miran los barcos y parecen preferir el desierto y las montañas más altas del mundo.',
      story: [
        'Desde Persia se puede ir a China por mar. Los Polo cabalgan semanas hacia el sur, por desiertos, y luego bajan a una llanura ardiente llena de palmeras datileras, pájaros y bandidos.',
        'En la costa encuentran un puerto donde los barcos de la India descargan especias, perlas y colmillos de elefante. El sol es terrible. Cuando un mercader extranjero muere aquí, el rey se queda con todo lo que tiene.',
      ],
      quest:
        '**Encuentra el antiguo puerto del reino**, en tierra firme, donde un río llega al mar.',
      hint: 'Está en la entrada estrecha del golfo Pérsico, en el lado norte, cerca de la ciudad de Minab. La famosa isla queda un poco al oeste.',
      outcome: [
        'Los barcos son «una cosa miserable, y muchos se pierden». Sus tablas están cosidas con cuerda de fibra de coco, porque no hay clavos de hierro. Sobre la carga viajan de pie caballos hacia la India.',
        'El libro no dice por qué dieron media vuelta. Quizá fueron estos barcos. Regresan al norte y toman el camino por tierra.',
      ],
      place:
        'Casi seguro en cuanto a la ciudad. Sus ruinas están hoy tierra adentro, porque el río ha rellenado el canal. Hacia 1300 los habitantes se mudaron a la isla que ahora lleva el nombre.',
    },
    balkh: {
      name: 'Balj, Afganistán',
      title: 'Balj',
      source: 'Hacia 1273',
      summary:
        'Una noble ciudad yace en ruinas, cincuenta años después del paso de los mongoles.',
      story: [
        'Durante semanas cruzan los desiertos del este de Persia. Después llegan a una ciudad que fue de las más grandes de Asia. Los griegos la llamaban Bactra, y se cuenta que Alejandro Magno se casó aquí con la hija de Darío.',
        'En 1220 llegó Gengis Kan, el abuelo del hombre al que van a ver.',
      ],
      quest:
        '**Encuentra Bactra**, una vieja ciudad de murallas redondas en la llanura del norte de Afganistán.',
      hint: 'Está a unos 20 km al noroeste de Mazar-e Sarif, donde acaban las montañas y empieza la llanura del Amu Daria.',
      outcome: [
        'Los palacios de mármol siguen ahí, en ruinas. Más allá de la ciudad cabalgan doce días sin ver una casa: la gente ha huido a las montañas por culpa de los bandidos y los ejércitos.',
        'El libro lo cuenta sin una palabra contra los mongoles. Marco trabajaría para ellos durante diecisiete años.',
      ],
      place:
        'Casi seguro: el nombre, las ruinas y el camino que sigue encajan. La boda es una leyenda: Alejandro se casó con Roxana cerca de aquí, y con la hija de Darío en Susa.',
    },
    pamir: {
      name: 'Cordillera del Pamir, Tayikistán y Afganistán',
      title: 'El techo del mundo',
      source: 'Hacia 1273–1274',
      summary:
        'En la llanura más alta de la que ha oído hablar, el fuego arde mal y no vuela ningún pájaro.',
      story: [
        'El camino sube por el río Oxus, por la estrecha tierra de Wakhan. Después asciende tres días más, «a tal altura que dicen que es el lugar más alto del mundo».',
        'Entre dos montañas hay un lago, y de él sale un río por los mejores pastos que existen. Un animal flaco engorda aquí en diez días. Viven ovejas salvajes, con cuernos de seis palmos de largo.',
      ],
      quest:
        '**Encuentra el lago en la alta llanura** donde nace un brazo del río Oxus.',
      hint: 'Mira la esquina nororiental de Afganistán, en la frontera con Tayikistán. El lago está a más de 4000 m de altura.',
      outcome: [
        'Durante doce días no ven ninguna casa ni nada verde. Hace tanto frío que no vuela ningún pájaro. El fuego no brilla como siempre, dice Marco, y cocina mal la comida.',
        'Él le echa la culpa al frío. En realidad es la altura: aquí arriba el agua hierve a una temperatura más baja. Las ovejas de cuernos largos llevan hoy su nombre en la ciencia, Ovis ammon polii.',
      ],
      place:
        'Casi seguro en cuanto a la región. No se sabe cuál de los dos valles tomó, ni por tanto qué lago vio. El lago Zorkul, que se muestra aquí, encaja bien.',
    },
    kashgar: {
      name: 'Kasgar, China',
      title: 'Kasgar',
      source: 'Hacia 1274',
      summary:
        'Al bajar de las montañas llega al primer gran oasis de las tierras del Gran Kan.',
      story: [
        'Al otro lado de las montañas hay un desierto tan grande como Alemania. La Ruta de la Seda lo rodea, de un oasis a otro.',
        'El primero y más hermoso tiene jardines, viñas y campos de algodón. Sus mercaderes viajan por todo el mundo. A Marco no le gustan: los llama tacaños y dice que comen y beben mal.',
      ],
      quest:
        '**Encuentra la puerta occidental de China**, un oasis al pie de las montañas.',
      hint: 'Es la ciudad más occidental de China, donde las montañas de Kirguistán y Tayikistán se encuentran con el desierto de Taklamakán.',
      outcome: [
        'Desde aquí la tierra pertenece al Gran Kan. La gente es musulmana, dice el libro, y hay cristianos que tienen sus propias iglesias.',
        'Los Polo toman el camino del sur. Pasa por Yarkand y Jotán, donde se busca jade en los ríos.',
      ],
      place:
        'Casi seguro: el nombre apenas ha cambiado, y está en el único camino que encaja.',
    },
    lop: {
      name: 'Desierto de Lop, China',
      title: 'El desierto de Lop',
      source: 'Hacia 1274',
      summary:
        'Durante un mes cruzan un desierto donde los espíritus llaman a los viajeros por su nombre.',
      story: [
        'En la última ciudad antes del desierto todos descansan una semana y compran comida para un mes. Allí no hay nada que comer, ni siquiera animales salvajes. Hay agua en unos 28 lugares, para cincuenta o cien personas a la vez.',
        'Quien se queda atrás de noche oye voces. Suenan como las de sus amigos, lo llaman por su nombre y se lo llevan hasta que nadie lo encuentra jamás. Incluso de día se oyen tambores y música en el aire.',
      ],
      quest:
        '**Encuentra el gran desierto** entre los oasis del oeste y las primeras ciudades de China.',
      hint: 'Está al este del Taklamakán. Busca el lecho seco de un enorme lago salado, cuyas antiguas orillas parecen una oreja vistas desde el cielo.',
      outcome: [
        'Por eso los viajeros van muy juntos. Atan campanillas a sus animales, y antes de dormir ponen una señal que indica el camino para la mañana siguiente.',
        'Tras treinta días lo han cruzado. Los sonidos, por cierto, son reales: cuando la arena seca resbala por las dunas puede zumbar, e incluso retumbar como un tambor.',
      ],
      place:
        'Casi seguro en cuanto al desierto. El lago se secó en el siglo XX. No se conoce su camino exacto. Probablemente pasaba por el sur del lago.',
    },
    dunhuang: {
      name: 'Dunhuang, China',
      title: 'La ciudad de la arena',
      source: 'Hacia 1274',
      summary:
        'Al final del desierto conoce el budismo, con más templos y estatuas de los que puede contar.',
      story: [
        'Tras treinta días de desierto aparece una isla verde. Aquí se juntan los caminos que rodean el desierto, y aquí empieza China.',
        'La ciudad está llena de monasterios y de «ídolos de muchas clases». En año nuevo los padres llevan una oveja ante la estatua, para proteger a sus hijos. La cocinan, la ponen delante y rezan. Después se la llevan a casa y la comen en familia.',
      ],
      quest:
        '**Encuentra Sachiu, la ciudad de la arena**, un oasis junto a altas dunas.',
      hint: 'Está en el extremo oeste de la provincia de Gansu. Las dunas empiezan justo al sur de la ciudad.',
      outcome: [
        'Muy cerca, los monjes excavaron cientos de cuevas en un acantilado y las pintaron durante casi mil años: las cuevas de Mogao. El libro no las menciona.',
        'Marco cuenta más de los funerales. Los muertos esperan meses en casa, hasta que un astrólogo encuentra el día adecuado. Entonces los queman con figuras de papel de criados, camellos y caballos, que serán reales en el otro mundo.',
      ],
      place:
        'Casi seguro: Sachiu es Shazhou, «distrito de arena», el nombre de la ciudad en aquel tiempo.',
    },
    zhangye: {
      name: 'Zhangye, China',
      title: 'Campichu',
      source: 'Hacia 1274',
      summary:
        'En una ciudad de budas gigantes y dorados, los Polo se quedan un año entero.',
      story: [
        'El camino pasa entre montañas nevadas y el desierto, por un corredor de solo unas decenas de kilómetros de ancho. En medio está la capital de la provincia.',
        'Los cristianos tienen aquí tres iglesias muy bellas. Los budistas tienen muchos templos, con estatuas enormes cubiertas de oro. Las más grandes están tumbadas de lado, con figuras más pequeñas alrededor que parecen adorarlas.',
      ],
      quest:
        '**Encuentra Campichu**, la antigua capital en medio del corredor de Gansu.',
      hint: 'Es un oasis verde a unos 500 km al sureste de la ciudad de la arena, con los montes Qilian al sur.',
      outcome: [
        'El libro dice que Maffeo y Marco vivieron aquí un año entero, en una misión. No dice cuál ni cuándo.',
        'Un buda dormido de hacia el año 1100 sigue aquí. Mide más de 30 metros, y puede ser uno de los que vio Marco.',
      ],
      place:
        'Casi seguro: Campichu es Ganzhou, el antiguo nombre de la ciudad, y la estatua tumbada sigue ahí. El año en ella podría ser también de un viaje posterior.',
    },
    shangdu: {
      name: 'Shangdu (Xanadú), Mongolia Interior, China',
      title: 'El palacio de verano',
      source: 'Verano de 1275',
      summary:
        'Tras tres años y medio se arrodillan ante el Gran Kan, que pregunta quién es ese joven.',
      story: [
        'El Kan se entera de que vienen y manda gente a recibirlos a cuarenta días de camino. Pasa los meses de calor en las praderas de Mongolia, en un palacio de mármol con salas doradas.',
        'A su alrededor, un muro protege un parque con arroyos, prados y ciervos. En él hay un segundo palacio, hecho de bambú y sujeto con doscientas cuerdas de seda. Se puede desmontar como una tienda.',
      ],
      quest:
        '**Encuentra la capital de verano de Kublai Kan**, unas murallas cuadradas en la pradera vacía.',
      hint: 'Está a unos 270 km al norte de Pekín, en Mongolia Interior. Desde el cielo aún se ven las líneas de las murallas.',
      outcome: [
        'Se arrodillan y entregan las cartas y el aceite santo. «¿Quién viene con vosotros?», pregunta el Kan. «Mi hijo, y vuestro servidor», dice Niccolò. «Bienvenido sea él también.»',
        'Un día de 1797 el poeta inglés Coleridge leyó sobre este lugar, se durmió y soñó un poema: «En Xanadú, Kubla Kan mandó alzar un majestuoso palacio de placer».',
      ],
      place:
        'Casi seguro: las ruinas encajan con su descripción y hoy son patrimonio mundial. El libro llama Kemenfu al lugar del primer encuentro, un nombre más antiguo del mismo sitio.',
    },
    khanbaliq: {
      name: 'Pekín, China',
      title: 'Janbalic',
      source: 'Desde 1275',
      summary:
        'En la nueva capital del Kan todo es más grande que en Venecia, y se paga con papel.',
      story: [
        'En invierno el Kan vive en su nueva capital, «la ciudad del Kan». Las calles son tan rectas que se ve de una puerta a la otra, y las manzanas están dispuestas como las casillas de un tablero de ajedrez.',
        'Lo que más sorprende al mercader es el dinero. El Kan lo hace con la corteza de las moreras y lo manda marcar con un sello rojo. No le cuesta nada, y con él compra oro, plata y perlas. Quien lo rechaza, o lo copia, se juega la vida.',
      ],
      quest:
        '**Encuentra la capital de invierno del Kan**, hoy la capital de un país mucho más grande.',
      hint: 'Está en el borde norte de la gran llanura de China, con montañas al norte y al oeste, a unos 150 km del mar.',
      outcome: [
        'Marco aprende las costumbres y las lenguas de la corte. Se da cuenta de otra cosa: los demás enviados vuelven y solo informan de su encargo, y el Kan los llama necios. Preferiría oír hablar de países extraños.',
        'Así que en cada viaje Marco recuerda todo lo nuevo o curioso. Eso lo convierte en el narrador favorito del Kan, y más tarde llena su libro.',
      ],
      place:
        'Seguro en cuanto a la ciudad: su trazado aún se ve en las calles de Pekín. El palacio estaba donde después se construyó la Ciudad Prohibida.',
    },
    xian: {
      name: 'Xi’an, China',
      title: 'Kenjanfu',
      source: 'Hacia 1277–1280',
      summary:
        'En su primera misión cruza un puente famoso y llega a una ciudad de seda que un día gobernó China.',
      story: [
        'El Kan envía al joven en misión a un país a seis meses de camino. Al sur de la capital cruza un puente de mármol con hileras de leones de piedra, y piensa que no tiene igual en el mundo.',
        'Tras semanas entre moreras y gusanos de seda llega a una gran ciudad que fue sede de reyes poderosos. Ahora gobierna allí un hijo del Kan, Mangalai.',
      ],
      quest:
        '**Encuentra Kenjanfu**, una antigua capital de emperadores en el valle del río Wei.',
      hint: 'Está en la provincia de Shaanxi, justo al norte de los montes Qinling. Su muralla sigue formando un rectángulo perfecto.',
      outcome: [
        'Aquí se tejen seda y oro, y se fabrica el equipo del ejército. Fuera de la ciudad está el palacio del príncipe, con salas pintadas de oro. Gobierna bien y lo quieren, dice el libro.',
        'Lo que no dice: 1500 años antes, el primer emperador de China fue enterrado cerca de aquí con un ejército de barro. Nadie sabía de esos soldados. Los encontraron en 1974.',
      ],
      place:
        'Casi seguro: Kenjanfu es Jingzhao, el nombre de la ciudad en aquel tiempo, y al príncipe lo conocen también los libros chinos. Las fechas de este viaje son una suposición.',
    },
    chengdu: {
      name: 'Chengdu, China',
      title: 'Sindafu',
      source: 'Hacia 1277–1280',
      summary:
        'Detrás de las montañas hay una ciudad de canales, con un puente cubierto lleno de tiendas.',
      story: [
        'Durante veinte días cabalga por montañas con bosques. Entonces la tierra se abre y ante él aparece una rica llanura.',
        'Un rey dividió un día su capital entre sus tres hijos, cada uno con su propia muralla. Por el medio pasa un río tan ancho, dice el libro, que parece un mar, con más barcos de los que nadie creería en su tierra.',
      ],
      quest:
        '**Encuentra Sindafu**, la capital de Sichuan, en una llanura rodeada de montañas.',
      hint: 'Está a unos 600 km al suroeste de la última parada. Al oeste la tierra sube directamente al Tíbet.',
      outcome: [
        'Sobre el río va un puente con techo pintado sobre columnas de mármol. Por la mañana montan en él tiendas de madera, y por la noche las desmontan. El peaje del Kan da mil piezas de oro al día.',
        'Más allá, la guerra ha vaciado la tierra y rondan los tigres. De noche los viajeros echan bambú verde al fuego: estalla con tanto ruido que ningún animal se acerca, y hay que tapar los oídos a los caballos.',
      ],
      place:
        'Casi seguro: el nombre y la llanura encajan. Los ríos de la ciudad son hoy mucho más pequeños, pero aún hay aquí puentes con tiendas.',
    },
    kunming: {
      name: 'Kunming, China',
      title: 'Yachi',
      source: 'Hacia 1277–1280',
      summary:
        'En una provincia conquistada pocos años antes se paga con conchas y se come carne cruda con ajo.',
      story: [
        'Ahora llega al extremo suroeste, que el propio Kublai conquistó antes de ser emperador. Aquí gobierna un nieto del Kan.',
        'La gente tiene buenos caballos y sal de pozos profundos. En la capital viven musulmanes, budistas y algunos cristianos. Cerca hay un gran lago, lleno de los mejores peces del mundo.',
      ],
      quest:
        '**Encuentra Yachi**, una ciudad en el extremo norte de un largo lago, en las tierras altas de Yunnan.',
      hint: 'Hoy es la capital de Yunnan, a casi 1900 m de altura. El lago que tiene al sur se llama Dian.',
      outcome: [
        'Aquí ni siquiera el papel moneda sirve de mucho. Se paga con cauríes, pequeñas conchas blancas que vienen del mar lejano: ochenta por un poco de plata.',
        'Es una de las mejores pruebas de que Marco estuvo de verdad en China. Documentos y hallazgos de aquel tiempo le dan la razón, y ningún otro autor extranjero lo cuenta con tanta exactitud.',
      ],
      place:
        'Casi seguro: los estudiosos coinciden en que Yachi es Kunming, por el lago y por el camino que lleva allí.',
    },
    dali: {
      name: 'Dali, China',
      title: 'Carajan',
      source: 'Hacia 1277–1280',
      summary:
        'En los ríos de un antiguo reino hay oro, y hay serpientes capaces de tragarse a un hombre.',
      story: [
        'Diez días más al oeste hay otra capital, entre un lago y un muro de montañas. Hasta 1253 reinaron aquí reyes propios. Entonces el ejército de Kublai cruzó las montañas.',
        'Hay tanto oro en los ríos que lo dan por solo seis veces su peso en plata.',
      ],
      quest:
        '**Encuentra la antigua capital del reino**, en la orilla oeste de un lago con forma de oreja.',
      hint: 'Está en el oeste de Yunnan, a unos 250 km de la última parada. A menudo hay nieve en las montañas que tiene detrás.',
      outcome: [
        'Entonces el libro describe un monstruo: diez pasos de largo y grueso como un tonel, con dos patas cortas, garras de león y una boca que puede tragarse a un hombre entero. De día se esconde del calor, de noche va a beber. Los cazadores entierran cuchillas en su rastro.',
        'Lo más probable es que fuera un cocodrilo. Le puso dos patas de menos, así que quizá solo había oído hablar de él. Lo cazaban por su hiel, una medicina que valía mucho.',
      ],
      place:
        'Casi seguro: Carajan era el nombre de toda la provincia, y esta su antigua capital. Después habla de Birmania, pero no está claro que fuera allí.',
    },
    yangzhou: {
      name: 'Yangzhou, China',
      title: 'Yanju',
      source: 'Hacia 1282–1285',
      summary:
        'Marco gobernó esta rica ciudad durante tres años, dice el libro. La mayoría de los historiadores lo dudan.',
      story: [
        'En 1279 Kublai derrota a la última flota de la dinastía Song, y toda China es suya. El sur es más rico que cualquier cosa del norte. Se llega por el Gran Canal, por el que miles de barcas llevan arroz y sal.',
        'Cerca del Yangtsé hay una ciudad que tiene otras 27 a su cargo. La gente vive del comercio, y de hacer armaduras y sillas de montar para el ejército.',
      ],
      quest:
        '**Encuentra Yanju**, donde el Gran Canal llega al gran río Yangtsé.',
      hint: 'Está en el lado norte del Yangtsé, a unos 70 km al noreste de Nankín.',
      outcome: [
        '«Micer Marco Polo en persona gobernó esta ciudad tres años enteros, por orden del Gran Kan.» Es la frase más atrevida del libro.',
        'Se conservan las listas de gobernadores, y él no aparece. Quizá tuvo un cargo menor, o alguien copió mal una palabra. Sabe mucho de la sal y de sus impuestos, así que pudo trabajar para la oficina de la sal.',
      ],
      place:
        'Casi seguro en cuanto a la ciudad. Que viviera aquí es posible, que la gobernara es poco probable. No se conoce ninguna fuente china que lo nombre.',
    },
    hangzhou: {
      name: 'Hangzhou, China',
      title: 'Kinsay, la ciudad del cielo',
      source: 'Hacia 1285',
      summary:
        'Entre un lago y un río está «la ciudad más bella del mundo», con doce mil puentes.',
      story: [
        'Hasta 1276 vivieron aquí los emperadores Song. Cuando se acercó el ejército del Kan, la emperatriz describió la ciudad en una carta a su general para que la respetara. Y así lo hizo.',
        'Las calles y los canales son anchos, y barcas y carros traen todo lo que se pueda desear. Los días de mercado acuden 40 000 o 50 000 personas a cada una de las diez plazas.',
      ],
      quest:
        '**Encuentra la ciudad del cielo**, entre un pequeño lago y la ancha desembocadura de un río.',
      hint: 'Está en el extremo sur del Gran Canal, a unos 170 km al suroeste de Shanghái.',
      outcome: [
        'Marco dice que estuvo aquí a menudo. Habla de barcas pintadas para las fiestas en el lago, de ropa de seda y baños calientes, y de un guardia en una torre que golpea una tabla cuando hay fuego. Hay doce mil puentes, dice. Hasta un amigo de los números tuvo que sonreír.',
        'Aun así, no iba tan desencaminado: quizá vivía aquí un millón de personas. Probablemente era la ciudad más grande del mundo, y Venecia tenía más o menos la décima parte.',
      ],
      place:
        'Casi seguro: Kinsay viene del chino para «residencia provisional» del emperador. «Ciudad del cielo» es un error, o el recuerdo de un viejo dicho que comparaba la ciudad con el paraíso.',
    },
    quanzhou: {
      name: 'Quanzhou, China',
      title: 'Zayton',
      source: 'Hacia 1291',
      summary:
        'El Kan no quiere dejarlos marchar. Una princesa de 17 años les abre el camino a casa.',
      story: [
        'Tras diecisiete años los Polo quieren volver a casa. Son ricos, y el Kan es viejo. ¿Y si muere y a su sucesor no le gustan los extranjeros? Pero cada vez que lo piden, él dice que no.',
        'Entonces llegan enviados de Arghun, que gobierna Persia. Su esposa ha muerto, y quiere otra de la misma familia. El Kan elige a Kököchin, de 17 años. El camino está cerrado por la guerra, así que debe ir por mar. ¿Y quién conoce el mar? Los tres venecianos.',
      ],
      quest:
        '**Encuentra el puerto de Zayton**, en la provincia que está frente a Taiwán.',
      hint: 'Está en la costa de Fujian, entre Fuzhou y Xiamen, en la desembocadura del río Jin.',
      outcome: [
        'Por cada barco de pimienta que va a Alejandría, aquí llegan cien, dice Marco: es uno de los dos mayores puertos del mundo. La porcelana es tan barata que por una monedita de Venecia se compran tres buenos cuencos.',
        'Kublai les da dos tablillas de oro y cartas para los reyes de Europa. Con trece barcos de cuatro mástiles y 600 personas, sin contar a los marineros, se hacen a la mar.',
      ],
      place:
        'Casi seguro en cuanto a Zayton, uno de los grandes puertos de aquel tiempo. El libro no dice dónde embarcaron, pero hace empezar aquí la ruta del mar.',
    },
    champa: {
      name: 'Vijaya, cerca de Quy Nhon, Vietnam',
      title: 'Champa',
      source: 'Hacia 1285 o 1291',
      summary: 'Un viejo rey ha salvado su país enviando elefantes al Kan.',
      story: [
        'Más allá del mar de China está el reino de Champa. En la década de 1280 el Kan envió allí un ejército. Destruyó mucho, pero no pudo conservar la tierra.',
        'El libro lo cuenta así: el rey era muy viejo y sentía pena por su pueblo. Ofreció al Kan tantos elefantes al año como quisiera, con tal de que el ejército se fuera. El Kan sintió compasión y aceptó: veinte de los más grandes y hermosos.',
      ],
      quest:
        '**Encuentra la costa del antiguo reino**, en el centro del Vietnam actual. Su capital estaba cerca de la ciudad de Quy Nhon.',
      hint: 'Mira al sur de Da Nang y al norte de Nha Trang, donde el país es estrecho y las montañas se acercan al mar.',
      outcome: [
        'Marco estuvo aquí en persona, dice el libro, en el año 1285: así que ya antes había navegado para el Kan. El rey tenía 326 hijos.',
        'Los bosques están llenos de elefantes, de ébano para piezas de ajedrez y de una madera perfumada que se quema como incienso.',
      ],
      place:
        'Casi seguro en cuanto al reino, probable en cuanto al lugar: el libro no nombra ninguna ciudad. Las torres de ladrillo rojo de los cham siguen en pie en las colinas de Quy Nhon.',
    },
    sumatra: {
      name: 'Pasai, Sumatra, Indonesia',
      title: 'Java la Menor',
      source: 'Hacia 1292',
      summary:
        'Durante cinco meses el viento los retiene en una isla donde Marco ve unicornios, y se lleva una decepción.',
      story: [
        'Por un estrecho entre costas bajas los barcos llegan a una gran isla. Aquí deben esperar a que cambie el viento. Tarda cinco meses.',
        'Unas 2000 personas bajan a tierra. Cavan un foso alrededor del campamento y levantan torres de madera, porque han oído que hay devoradores de hombres. Pero la gente de la isla viene a comerciar y les trae comida.',
      ],
      quest:
        '**Encuentra el puerto de Samara**, en la costa norte de la isla que hoy se llama Sumatra.',
      hint: 'Está en la provincia de Aceh, cerca del extremo norte de la isla, junto a la ciudad de Lhokseumawe.',
      outcome: [
        '¡Hay unicornios! Pero son «muy feos»: casi tan grandes como elefantes, con pelo de búfalo y un grueso cuerno negro. Les encanta el barro, y jamás apoyarían la cabeza en el regazo de una muchacha. Es la primera noticia europea del rinoceronte de Sumatra.',
        'Marco prueba el vino de palma y los cocos, y come pan hecho de un árbol. Se lleva semillas de una madera para teñir. En Venecia no brota nada: demasiado frío, piensa.',
      ],
      place:
        'Casi seguro en cuanto al norte de Sumatra. Samara es probablemente Samudra, la ciudad que más tarde dio nombre a toda la isla.',
    },
    ceylon: {
      name: 'Sri Lanka',
      title: 'Seilan',
      source: 'Hacia 1292–1293',
      summary:
        '«La mejor isla del mundo para su tamaño» tiene el mayor rubí de la tierra, y la tumba del primer hombre en una montaña.',
      story: [
        'Por el mar abierto llegan a una isla que es, dice el libro, la mejor del mundo para su tamaño. Su rey tiene un rubí largo como una mano y grueso como un brazo, «rojo como el fuego». El Kan ofreció una ciudad por él. El rey dijo que no: era de sus antepasados.',
        'En el centro se alza una montaña escarpada. De la roca cuelgan cadenas para poder subir. Los musulmanes dicen que Adán está enterrado en la cima. Los budistas, que es el primero de sus santos.',
      ],
      quest:
        '**Encuentra la isla de Seilan**, con forma de gota, muy cerca del sur de la India.',
      hint: 'Colombo es su mayor ciudad. Una cadena de bancos de arena casi la une con la India.',
      outcome: [
        'Marco cuenta la vida de Buda, un príncipe que vio por primera vez a un anciano y a un muerto, y dejó su palacio. Ningún europeo la había contado tan bien antes que él. «Si hubiera sido cristiano, habría sido un gran santo.»',
        'La gente sigue subiendo la montaña, de noche, para ver salir el sol. Se llama Pico de Adán, y en la cima se ve una huella: de Buda, de Shiva o de Adán.',
      ],
      place:
        'Casi seguro: Seilan es Ceilán, el nombre de Sri Lanka hasta 1972. La imagen muestra la montaña. No se sabe si subió a ella.',
    },
    mylapore: {
      name: 'Mylapore, Chennai, India',
      title: 'La tumba de santo Tomás',
      source: 'Hacia 1293',
      summary:
        'En un pequeño pueblo de la India, cristianos y musulmanes rezan ante la tumba de un apóstol.',
      story: [
        'En la costa de la India se bucea para buscar perlas, y el rey no lleva más que un paño, y más joyas de las que vale una ciudad.',
        'En un pueblecito al que casi nunca van mercaderes yace el cuerpo de santo Tomás, el apóstol que no quería creer. Cristianos y musulmanes van allí en peregrinación. Se llevan un poco de la tierra roja y se la dan a quien tiene fiebre.',
      ],
      quest:
        '**Encuentra la tumba de santo Tomás**, junto al mar en el sureste de la India.',
      hint: 'Está en la mayor ciudad de Tamil Nadu, que durante mucho tiempo se llamó Madrás, unos kilómetros al sur de su puerto.',
      outcome: [
        'Marco oye hablar de un milagro de pocos años antes. Un señor había llenado con su arroz las casas de los peregrinos. De noche se le apareció el santo, le puso una horca en la garganta y le ordenó vaciarlas. A la mañana siguiente las casas estaban vacías.',
        'Y le cuentan cómo murió Tomás: rezaba en el bosque entre sus pavos reales cuando un cazador apuntó a una de las aves y le dio al santo.',
      ],
      place:
        'Casi seguro en cuanto al lugar de la tumba, sobre la que hoy se alza una iglesia. Que Marco fuera en persona es probable, no seguro. Que Tomás muriera aquí es una antigua tradición.',
    },
    kollam: {
      name: 'Kollam, India',
      title: 'Coilum',
      source: 'Hacia 1293',
      summary:
        'En la costa de la pimienta todo es distinto de casa, «y más hermoso y mejor».',
      story: [
        'Tras rodear la punta sur de la India, los barcos llegan a la costa de la que Europa recibe la pimienta. Pocos en su tierra han visto nunca cómo crece.',
        'No crece silvestre, explica Marco. La plantan y la riegan, y la recogen de mayo a julio. Aquí vienen barcos de China y de Arabia. En el reino viven hindúes, cristianos y judíos.',
      ],
      quest:
        '**Encuentra Coilum**, un viejo puerto de la pimienta en el suroeste de la India.',
      hint: 'Está en Kerala, a unos 60 km al noroeste de Thiruvananthapuram, entre el mar y un lago de muchos brazos.',
      outcome: [
        'Hace tanto calor que se podría cocer un huevo en el río, dice. Hay leones negros, loros blancos y pavos reales más grandes que los nuestros. «Todo lo que tienen es distinto de lo nuestro, y más hermoso y mejor.»',
        'Para un hombre de Venecia era más que una bonita historia. Cada saco de pimienta pasaba por muchas manos antes de llegar allí, y cada una se quedaba su parte. Doscientos años después los portugueses vinieron a buscarla ellos mismos.',
      ],
      place:
        'Casi seguro: Coilum es Kollam, también llamada Quilon, uno de los grandes puertos de la India durante mil años.',
    },
    trebizond: {
      name: 'Trabzon, Turquía',
      title: 'Trebisonda',
      source: 'Hacia 1294–1295',
      summary:
        'De 600 personas casi nadie sigue con vida. La princesa sí, y llora cuando se van.',
      story: [
        'El viaje de China a Persia dura unos dos años. De los 600 viajeros mueren casi todos, dice el libro, y no dice cómo. Los tres venecianos y la princesa sobreviven.',
        'Arghun, con quien iba a casarse, también ha muerto. Así que se casa con su hijo Ghazan. Cuando los Polo se despiden, ella llora: la habían cuidado como a una hija.',
      ],
      quest:
        '**Encuentra el puerto del mar Negro** donde acaba su largo camino por tierra.',
      hint: 'Está en el noreste de Turquía, al pie de montañas verdes. Era la capital de un pequeño imperio griego.',
      outcome: [
        'Viajan con tablillas de oro, que ordenan a todos darles caballos, comida y guardias, a veces doscientos jinetes. Por el camino se enteran de que Kublai Kan ha muerto.',
        'Así que ya no hay vuelta a Oriente. En esta ciudad acaban las tierras de los mongoles, y con ellas el poder de las tablillas. Desde aquí los Polo navegan como todos los demás mercaderes de Italia.',
      ],
      place:
        'Casi seguro: el libro nombra la ciudad, y está en el camino habitual de Tabriz a Constantinopla.',
    },
    homecoming: {
      name: 'Venecia, la casa de los Polo',
      title: 'En casa',
      source: '1295',
      summary:
        'Tres extraños en harapos llaman a su propia puerta, y nadie los deja entrar.',
      story: [
        'Por Constantinopla y las islas griegas navegan a casa. Es 1295. Han estado fuera 24 años, y todos creen que murieron hace mucho.',
        'Doscientos cincuenta años después aún se contaba en la ciudad cómo llegaron a su puerta: tres hombres con abrigos mongoles rotos, que casi habían olvidado su propia lengua. En la casa vivían parientes, que no querían dejarlos entrar.',
      ],
      quest:
        '**Encuentra la casa de los Polo**, cerca de Rialto, en la ciudad donde empezó todo.',
      hint: 'Es de donde salió el primer viaje, en lo alto del Adriático.',
      outcome: [
        'Entonces dieron un gran banquete, sigue la historia. Al final Marco trajo los tres viejos abrigos y abrió las costuras. Cayeron rubíes, zafiros, diamantes y esmeraldas. Entonces todos los reconocieron.',
        'El patio donde estaba la casa aún se llama Corte del Milion, por el apodo de Marco, «Milione». Quizá se lo ganó por todos los millones de sus historias.',
      ],
      place:
        'Seguro en cuanto a la ciudad y casi seguro en cuanto a la casa. El banquete es una leyenda, escrita por Ramusio en el siglo XVI.',
    },
    genoa: {
      name: 'Génova, Italia',
      title: 'La prisión',
      source: '1298',
      summary:
        'Un prisionero de guerra cuenta su vida a un escritor preso con él, y nace uno de los libros más famosos del mundo.',
      story: [
        'Venecia está en guerra con su gran rival. Marco sale al mar contra ella y lo capturan. Ahora está en la ciudad del enemigo y tiene tiempo.',
        'Con él está Rustichello de Pisa, preso desde hace años, que escribe novelas sobre los caballeros del rey Arturo. Marco habla. Rustichello escribe, en francés, la lengua de las buenas historias.',
      ],
      quest:
        '**Encuentra la ciudad de la prisión**, la gran rival de Venecia en el otro mar de Italia.',
      hint: 'Es un puerto del noroeste, entre el mar y montañas empinadas, en el centro de la costa de Liguria.',
      outcome: [
        '«Emperadores y reyes, duques y marqueses, condes, caballeros y burgueses, tomad este libro y haced que os lo lean», empieza. Ningún hombre, dice, ha visto tanto del mundo desde que Dios creó a Adán.',
        'Sin la guerra, Marco quizá habría sido solo un mercader con buenas historias de sobremesa. En 1299 las dos ciudades hacen las paces, y él vuelve a casa.',
      ],
      place:
        'Seguro en cuanto a la ciudad: lo dice el propio libro. Se cuenta que la prisión fue el palacio San Giorgio. Se discute en qué batalla lo capturaron.',
    },
  },
}
