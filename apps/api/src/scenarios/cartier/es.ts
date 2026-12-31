import type { ScenarioTexts } from '../scenario.ts'
import type { CartierStop } from './stops.ts'

export const es: ScenarioTexts<CartierStop> = {
  title: 'Los viajes de Jacques Cartier',
  dates: '1534–1542',
  summary:
    'Cruza tres veces el Atlántico con el capitán de Saint-Malo, de 1534 a 1542, y remonta un gran río hasta el país que él llama Canadá.',
  intro: [
    'En 1534, el rey Francisco I de Francia envía a un marino bretón, Jacques Cartier, al otro lado del Atlántico. Los pescadores europeos ya conocen la costa exterior de Terranova. Lo que hay detrás no lo muestra ningún mapa. El rey espera encontrar oro, y un paso hacia Asia.',
    'Sigue a Cartier en sus tres viajes. Lee cada parte de la historia, busca en el mapa adónde te lleva y mira cómo crecen las rutas, una de cada color.',
    'Los conocemos por relatos escritos por el propio Cartier o por alguien a bordo. Los dos primeros se conservan en francés. El tercero solo existe en el inglés de Richard Hakluyt, y se corta a la mitad. Todos dan la versión de los franceses: lo que pensaba la gente que vivía allí solo podemos imaginarlo. Cada parada te dice hasta qué punto es seguro el lugar.',
  ],
  ending: [
    'El tesoro no valía nada. El oro era seguramente pirita y los diamantes eran cuarzo, y en Francia nació un dicho: «falso como un diamante de Canadá». Los colonos de Roberval pasaron un invierno en el fuerte abandonado por Cartier. Unos cincuenta murieron de escorbuto, y en 1543 los demás volvieron a casa.',
    'Que sepamos, Cartier no volvió a cruzar el océano. Vivió en Saint-Malo y en su granja cercana, y murió el 1 de septiembre de 1557. No se conoce ningún retrato hecho en vida.',
    'Cuando los franceses volvieron para quedarse, en 1608, Stadacona y Hochelaga habían desaparecido, y su gente también. La guerra, quizá también las enfermedades llegadas de Europa: nadie sabe con certeza por qué. Su palabra «kanata», aldea, es hoy el nombre del segundo país más grande del mundo.',
  ],
  travellers: [
    'Primer viaje, 1534',
    'Segundo viaje, 1535–1536',
    'Tercer viaje, 1541–1542',
  ],
  stops: {
    'saint-malo': {
      name: 'Saint-Malo, Francia',
      title: 'Saint-Malo',
      source: '20 de abril de 1534',
      summary:
        'Cartier zarpa de su ciudad natal con dos naves y 61 hombres, en busca de tierras nuevas y de un camino hacia Asia.',
      story: [
        'Jacques Cartier es marino, hijo de este puerto, y tiene unos 42 años. Parece que ya conoce la ruta de Terranova, y quizá Brasil.',
        'El obispo de la ciudad lo ha recomendado al rey. Tiene órdenes de encontrar islas y tierras donde se dice que hay mucho oro.',
      ],
      quest:
        '**Encuentra Saint-Malo**, un puerto amurallado en la costa norte de Bretaña.',
      hint: 'Está en la desembocadura del río Rance, frente al canal de la Mancha, a unos 40 km al oeste del Monte Saint-Michel.',
      outcome: [
        'El 20 de abril parten dos naves de unas 60 toneladas cada una, con 61 hombres. Todos juran servir bien al rey.',
        'El viento es favorable. Cruzan el océano en veinte días.',
      ],
      place:
        'Seguro: el relato nombra el puerto, y Cartier vivía aquí. Los tres viajes empiezan en él.',
    },
    bonavista: {
      name: 'Cabo Bonavista, Terranova',
      title: 'Bonavista',
      source: '10 de mayo de 1534',
      summary:
        'La primera tierra que ven es un cabo de Terranova, con tanto hielo que tienen que esperar diez días.',
      story: [
        'El 10 de mayo ven tierra: un cabo rocoso al que otros marinos ya habían dado el nombre de «buena vista».',
        'Pero aquí el invierno no ha terminado. Hay hielo a la deriva por toda la orilla, y más vale que dos naves de madera no lo toquen.',
      ],
      quest:
        '**Encuentra el cabo de Bonavista**, en la punta de una larga península de la costa este de Terranova.',
      hint: 'Está en el lado de la isla que mira a Europa, a unos 140 km al norte de San Juan, entre dos grandes bahías.',
      outcome: [
        'Se refugian en un puerto unos 25 km al sur, y preparan sus botes mientras el hielo se aleja.',
        'Tardan diez días. Luego un viento del oeste les permite navegar hacia el norte.',
      ],
      place:
        'Casi seguro: el relato da este nombre al cabo, y una latitud que solo se desvía 25 km.',
    },
    'funk-island': {
      name: 'Isla Funk, Terranova',
      title: 'La isla de los Pájaros',
      source: '21 de mayo de 1534',
      summary:
        'En una roca desnuda en medio del océano, los marinos matan cientos de alcas gigantes, unas aves que no vuelan.',
      story: [
        'Lejos de la costa hay una roca rodeada por un anillo de hielo roto. El aire está lleno de aves, y en el suelo hay cien veces más.',
        'Algunas son grandes como gansos, blancas y negras, y tan gordas que es una maravilla. Sus alas miden media mano, y no pueden volar.',
      ],
      quest:
        '**Encuentra la isla de los Pájaros**, una roca plana y diminuta en pleno océano, frente a la costa noreste de Terranova.',
      hint: 'Mide menos de un kilómetro, y está a unos 60 km de la costa, al norte del cabo donde Cartier vio tierra por primera vez.',
      outcome: [
        'En menos de media hora, los hombres llenan dos botes de alcas gigantes. Cada nave sala cuatro o cinco barriles. Otras aves, blancas, «muerden como perros».',
        'Un oso polar también ha venido a comer, a nado, «grande como una vaca y blanco como un cisne». Salta al mar delante de ellos. Al día siguiente lo atrapan nadando, y se lo comen. Las aves se siguieron matando aquí durante tres siglos más, hasta que no quedó ninguna.',
      ],
      place:
        'Casi seguro: ninguna otra isla encaja con la distancia, el tamaño y las aves. En su suelo todavía hay huesos de alcas gigantes.',
    },
    'blanc-sablon': {
      name: 'Blanc-Sablon, Quebec',
      title: 'Blanc-Sablon',
      source: 'Junio de 1534',
      summary:
        'Más allá de un estrecho lleno de hielo, Cartier halla buenos puertos y una tierra tan pobre que cree que Dios se la dio a Caín.',
      story: [
        'Entre Terranova y el continente corre un estrecho. Durante dos semanas, el hielo y el viento retienen las naves en su entrada. El 9 de junio logran pasar.',
        'Los pescadores conocen estos puertos: Cartier incluso encuentra una gran nave de La Rochelle que se ha perdido. Explora en bote la costa hacia el oeste. Nada más que «piedras y rocas espantosas».',
      ],
      quest:
        '**Encuentra Blanc-Sablon**, «arena blanca», una bahía en el lado continental del estrecho.',
      hint: 'Está donde el estrecho se abre al golfo, justo en el límite actual con Labrador.',
      outcome: [
        '«No vi ni una carretada de tierra» en toda la costa norte, dice el relato, salvo en Blanc-Sablon. «Más bien creo que esta es la tierra que Dios dio a Caín.»',
        'Aquí encuentra a gente venida de tierras más cálidas a cazar focas, en barcas de corteza de abedul. Luego gira hacia el sur, a lo largo de la desconocida costa oeste de Terranova.',
      ],
      place:
        'Seguro: la bahía conserva su nombre. Las palabras duras se refieren a la costa que está al oeste.',
    },
    brion: {
      name: 'Isla Brion, Quebec',
      title: 'La isla Brion',
      source: '25–26 de junio de 1534',
      summary:
        'Tras semanas de roca y niebla aparece una pequeña isla verde, mejor que toda Terranova.',
      story: [
        'Tras tormentas y niebla, las naves cruzan el mar abierto y llegan a unos acantilados rojos, con más aves. Detrás hay una isla pequeña.',
        'Tiene hermosos árboles y prados, trigo silvestre, guisantes en flor «tan espesos como en Bretaña», fresas y rosas. Una fanega de ella, dice el relato, vale más que toda la Tierra Nueva.',
      ],
      quest:
        '**Encuentra la isla de Brion**, sola justo al norte de las islas de la Magdalena, en medio del golfo de San Lorenzo.',
      hint: 'Las islas de la Magdalena son una larga cadena de dunas entre Terranova y la Isla del Príncipe Eduardo. Esta queda 15 km al norte, y mide unos 7 km.',
      outcome: [
        'A su alrededor nadan grandes bestias «como bueyes, con dos dientes como de elefante»: morsas. Los marinos intentan atrapar una dormida en la playa, pero se lanza al mar.',
        'Cartier da a la isla el nombre de Philippe Chabot, señor de Brion, el almirante que lo ha enviado. También observa las mareas, y sospecha que hay otra salida al océano, al sur de Terranova. Tiene razón, y la usará dos años después.',
      ],
      place:
        'Casi seguro: ha conservado el nombre, y encaja con la descripción.',
    },
    'prince-edward': {
      name: 'Isla del Príncipe Eduardo, Canadá',
      title: 'La tierra sin puertos',
      source: '29 de junio – 1 de julio de 1534',
      summary:
        'Cartier halla la tierra más hermosa hasta ahora, no ve que es una isla, y deja un regalo a un hombre que huye.',
      story: [
        'Al suroeste, las naves llegan a una costa baja y roja, «la tierra más hermosa que se pueda ver», con cedros, pinos, olmos y prados. Desembarcan en cuatro lugares. Solo le falta una cosa: un buen puerto.',
        'Un hombre corre por la orilla y les hace señas. Cuando reman hacia él, huye.',
      ],
      quest:
        '**Encuentra la tierra sin puertos**, una isla larga y baja en el sur del golfo de San Lorenzo.',
      hint: 'Tiene forma de media luna, y está muy cerca de Nuevo Brunswick y Nueva Escocia. Es la provincia más pequeña de Canadá.',
      outcome: [
        'Le dejan un cuchillo y un cinturón de lana en un palo, y vuelven a sus naves.',
        'Cartier nunca sabrá que estuvo en una isla. Toma por una bahía el estrecho que la separa del continente, y sigue hacia el norte.',
      ],
      place:
        'Casi seguro en cuanto a la isla. Recorrió su costa noroeste, pero no se sabe en qué cuatro lugares desembarcó.',
    },
    chaleur: {
      name: 'Bahía de Chaleur, Canadá',
      title: 'Bahía de Chaleur',
      source: '3–12 de julio de 1534',
      summary:
        'Una bahía profunda parece el camino a Asia. No lo es, pero en su orilla los franceses comercian con 300 personas.',
      story: [
        'Una ancha abertura lleva hacia el oeste, sin tierra al fondo. ¿Será el paso? Cartier llama a su punta sur cabo de la Esperanza.',
        'Mientras explora con un solo bote, aparecen cuarenta o cincuenta canoas, con gente que muestra pieles en unos palos. Siete canoas lo rodean. Son amistosos, pero él tiene miedo, y manda disparar dos cañones pequeños por encima de sus cabezas.',
      ],
      quest:
        '**Encuentra la Bahía de Chaleur**, la «bahía del calor», en el lado oeste del golfo de San Lorenzo.',
      hint: 'Se adentra entre Nuevo Brunswick y la península de Gaspesia, a lo largo de unos 130 km.',
      outcome: [
        'Al día siguiente vuelven, y comercian: pieles a cambio de cuchillos, cuentas y un sombrero rojo para el jefe. Casi con seguridad eran micmac. Se reúnen unos 300, las mujeres bailan y cantan de pie en el mar, y venden todo lo que llevan puesto.',
        'Luego los botes llegan al fondo de la bahía. No hay paso, y los hombres quedan «dolidos y disgustados». Pero la tierra es más cálida que España, y de ahí el nombre de la bahía.',
      ],
      place: 'Seguro: la bahía conserva el nombre que le dio Cartier.',
    },
    gaspe: {
      name: 'Gaspé, Quebec',
      title: 'Gaspé',
      source: '24 de julio de 1534',
      summary:
        'Cartier levanta una cruz para el rey de Francia. Un jefe protesta, y Cartier se lleva a dos de sus hijos.',
      story: [
        'El mal tiempo empuja las naves a una bahía. Más de 200 personas han venido a pescar caballa. Viven muy lejos, río arriba de un río del que Cartier no ha oído hablar.',
        'El 24 de julio, los franceses levantan una cruz de madera de nueve metros, con tres flores de lis y las palabras «Viva el rey de Francia».',
      ],
      quest:
        '**Encuentra Gaspé**, en una bahía profunda en la punta este de una gran península, al sur de la desembocadura del San Lorenzo.',
      hint: 'Está unos 50 km al norte de la famosa roca horadada de Percé, donde se acaba la tierra.',
      outcome: [
        'Su jefe, Donnacona, llega en canoa, con una vieja piel de oso negro. Señala la cruz y luego todo alrededor: esta tierra es suya, y nadie le ha pedido permiso. Los franceses lo atraen con un hacha, agarran la canoa y lo hacen subir a bordo.',
        'Le dan de comer, y le dicen que la cruz no es más que una señal para navegar. Es mentira. A dos de sus hijos, Domagaya y Taignoagny, los visten con camisas y gorros rojos, y se los llevan a Francia. Cartier promete devolverlos. Son iroqueses del San Lorenzo, y él necesita intérpretes.',
      ],
      place:
        'Casi seguro en cuanto a la bahía. El punto exacto de la cruz no se conoce.',
    },
    anticosti: {
      name: 'Isla de Anticosti, Quebec',
      title: 'Anticosti',
      source: '27 de julio – 5 de agosto de 1534',
      summary:
        'Al norte de una gran isla la corriente es tan fuerte que Cartier da media vuelta, a las puertas del río que busca.',
      story: [
        'La niebla oculta el mar al oeste, y Cartier cree ver tierra de lado a lado. Así que rodea por el este una gran costa boscosa, y sube por su lado norte.',
        'Allí el viento y la marea se vuelven contra él. Trece hombres reman con todas sus fuerzas, y no avanzan ni un tiro de piedra.',
      ],
      quest:
        '**Encuentra Anticosti**, una isla enorme en la desembocadura del San Lorenzo, y con ella el estrecho donde Cartier dio media vuelta.',
      hint: 'Está entre la península de Gaspesia y la costa norte. Mide más de 200 km, y casi nadie vive en ella.',
      outcome: [
        'Cartier reúne a sus capitanes, pilotos y marineros. El verano se acaba, llegan las tormentas, y nadie sabe qué hay más allá. Deciden volver a casa.',
        'El 5 de septiembre están en Saint-Malo. Cartier no trae ni oro ni paso, pero sí a dos jóvenes que saben que detrás de la isla hay un río, y adónde lleva.',
      ],
      place:
        'Seguro en cuanto a la isla. El lugar donde dieron la vuelta, cerca de su extremo oeste, es probable.',
    },
    'saint-laurent': {
      name: 'Bahía Sainte-Geneviève, Quebec',
      title: 'La bahía de San Lorenzo',
      source: '10 de agosto de 1535',
      summary:
        'En el segundo viaje, Cartier da a una pequeña bahía el nombre del santo del día. El nombre pasará a un golfo y a un río.',
      story: [
        'El rey paga un segundo viaje, con víveres para 15 meses. El 19 de mayo de 1535 zarpan tres naves: la Grande Hermine, la Petite Hermine y la Émérillon. Van a bordo unos 110 hombres, y con ellos Domagaya y Taignoagny.',
        'Las tormentas separan las naves, que solo se reencuentran en Blanc-Sablon, a finales de julio. Cuando siguen la costa norte hacia el oeste, un viento contrario las lleva a una bahía llena de islas. Es el 10 de agosto, fiesta de san Lorenzo.',
      ],
      quest:
        '**Encuentra la bahía de San Lorenzo**, en la costa norte del golfo, frente a Anticosti.',
      hint: 'Busca unos 35 km al este del pueblo de Havre-Saint-Pierre, entre las islas bajas del archipiélago de Mingan.',
      outcome: [
        'Más tarde, los cartógrafos escribirán ese nombre sobre todo el golfo, y luego sobre el río. La pequeña bahía lo perderá.',
        'Ahora los dos jóvenes empiezan a reconocer el país. La tierra del sur es una isla, dicen. A dos jornadas empieza el reino de Saguenay, de donde viene el cobre rojo. Y más allá está el «gran río de Hochelaga y camino de Canadá», tan largo que nadie ha visto su final.',
      ],
      place:
        'Probable: los historiadores la sitúan aquí por las islas y una colina «como un montón de trigo». Hoy lleva el nombre de otra santa, Genoveva.',
    },
    saguenay: {
      name: 'Tadoussac, Quebec',
      title: 'La desembocadura del Saguenay',
      source: '1 de septiembre de 1535',
      summary:
        'Un río hondo y oscuro sale entre acantilados desnudos. Dicen que lleva a un reino rico en cobre.',
      story: [
        'El gran río se estrecha. Desde el norte se le une otro, hondo y rápido, entre altas montañas de roca desnuda.',
        'De la misma piedra crecen grandes árboles. Uno serviría de mástil para una nave de 30 toneladas, «tan verde como sea posible», sin nada de tierra.',
      ],
      quest:
        '**Encuentra la desembocadura del Saguenay**, donde este río sale de su fiordo al San Lorenzo.',
      hint: 'Está en la orilla norte, unos 180 km río abajo de la capital de la provincia.',
      outcome: [
        'Cuatro canoas se acercan, llenas de miedo, hasta que uno de los intérpretes de Cartier grita su nombre. Este, dice, es el camino del reino de Saguenay. Cartier no lo toma. Quiere ver antes Hochelaga.',
        'Dos días después, unos animales blancos asoman alrededor de las naves, grandes como marsopas, con cabeza de galgo, «blancos como la nieve»: belugas. Todavía viven aquí.',
      ],
      place:
        'Seguro: el río ha conservado su nombre, y la descripción encaja exactamente.',
    },
    coudres: {
      name: 'L’Isle-aux-Coudres, Quebec',
      title: 'La isla de los avellanos',
      source: '6 de septiembre de 1535',
      summary:
        'Una breve parada en una isla llena de avellanas, en un río donde la marea corre como un torrente.',
      story: [
        'Las mareas son aquí tan rápidas como ante Burdeos. Las naves buscan refugio detrás de una isla, en medio del río.',
        'Está cubierta de árboles, y entre ellos hay muchos avellanos, cargados de fruto.',
      ],
      quest:
        '**Encuentra la isla de los avellanos**, en el San Lorenzo, entre el Saguenay y la capital de la provincia.',
      hint: 'Mide unos 11 km y está muy cerca de la orilla norte, frente a Baie-Saint-Paul.',
      outcome: [
        'Las avellanas son más grandes y saben mejor que las de Francia, solo que un poco más duras. La isla recibe el nombre de estos árboles, «coudres» en francés, y aún lo lleva.',
        'A su alrededor, la gente del río caza belugas. Al día siguiente, las naves siguen hasta un grupo de 14 islas. «Allí empieza la tierra de Canadá.»',
      ],
      place: 'Seguro: ha conservado el nombre que le dio Cartier.',
    },
    orleans: {
      name: 'Isla de Orleans, Quebec',
      title: 'La isla de Baco',
      source: '7 de septiembre de 1535',
      summary:
        'Dos hijos vuelven a casa, la vid silvestre cubre los árboles, y Donnacona recibe a los franceses.',
      story: [
        'En la mayor de las 14 islas hay gente pescando. Huyen de los extraños, hasta que dos voces los llaman: Domagaya y Taignoagny han vuelto.',
        'Entonces hay baile. La gente trae anguilas, maíz y grandes melones. La vid silvestre trepa por todos los árboles, y Cartier da a la isla el nombre de Baco.',
      ],
      quest:
        '**Encuentra la isla de Baco**, una isla grande en el río, justo antes de que se estreche.',
      hint: 'Mide unos 34 km y está justo río abajo de la capital de la provincia, donde el agua salada se vuelve dulce.',
      outcome: [
        'Al día siguiente llega Donnacona con doce canoas. Escucha lo que cuentan sus hijos de Francia, luego besa los brazos de Cartier y se los pone alrededor del cuello. Comparten pan y vino.',
        'Su aldea, Stadacona, está muy cerca. El país que la rodea es «Canadá», la palabra que significa aldea. Pronto Cartier da a la isla otro nombre, el de un hijo del rey, el duque de Orleans.',
      ],
      place: 'Seguro: el relato la describe bien, y el segundo nombre quedó.',
    },
    lake: {
      name: 'Lago Saint-Pierre, Quebec',
      title: 'El lago de Angulema',
      source: '28 de septiembre de 1535',
      summary:
        'De camino a Hochelaga, el río se ensancha en un lago poco profundo, y la nave no puede seguir.',
      story: [
        'Donnacona no quiere que los franceses sigan hasta Hochelaga. Tres hombres disfrazados de diablos, con largos cuernos, bajan por el río: un dios manda decir que todos morirán de frío. Cartier se ríe, y parte en la nave más pequeña, sin intérpretes.',
        'Durante nueve días navegan entre hermosos árboles, viñas y aves. Luego el río se abre en un lago, y ninguna salida parece bastante honda.',
      ],
      quest:
        '**Encuentra el lago**, donde el San Lorenzo se ensancha, más o menos a medio camino entre Stadacona y Montreal.',
      hint: 'Mide unos 30 km y empieza justo río arriba de Trois-Rivières. En su extremo oeste hay muchas islas.',
      outcome: [
        'En una de las islas, cinco cazadores los saludan sin ningún miedo. Uno de ellos toma a Cartier en brazos y lo lleva a tierra «como si fuera un niño de cinco años». ¿Hochelaga? Tres días más.',
        'Dejan la nave y siguen a remo en dos botes. Cartier llamó Angulema al lago. El nombre actual se lo dio Samuel de Champlain, el día de san Pedro de 1603.',
      ],
      place:
        'Casi seguro: solo hay un lago así en el camino, y las islas están donde las pone el relato.',
    },
    hochelaga: {
      name: 'Mont Royal, Montreal',
      title: 'Hochelaga',
      source: '2–3 de octubre de 1535',
      summary:
        'Mil personas reciben a los franceses en una ciudad amurallada, y desde la colina Cartier ve hasta dónde llega el río.',
      story: [
        'Más de mil personas esperan en la orilla. Bailan, y arrojan tanto pan a los botes que parece llover del aire. Toda la noche arden hogueras junto al agua.',
        'Por la mañana, Cartier camina entre robledales y campos de maíz hasta Hochelaga, una ciudad redonda tras tres muros de troncos, con una sola puerta. Dentro hay unas cincuenta casas largas, cada una para varias familias.',
      ],
      quest:
        '**Encuentra Hochelaga**, al pie de una colina, en una gran isla del San Lorenzo.',
      hint: 'La colina dio su nombre a la ciudad que hoy la rodea, la mayor de la provincia.',
      outcome: [
        'El jefe no puede andar. Unos hombres lo traen sobre una piel de ciervo, y pide a Cartier que le toque los brazos y las piernas. Luego traen a los enfermos, los ciegos y los viejos. Cartier les lee el Evangelio, reparte regalos y hace sonar las trompetas.',
        'Desde lo alto de la colina, a la que llama «monte real», ven el río alejarse hacia el oeste, y aguas blancas que ningún bote puede pasar. La gente señala una cadena de plata y un puñal dorado: esos metales vienen de más allá.',
      ],
      place:
        'Casi seguro en cuanto a la isla y la colina. No se sabe dónde estaba exactamente la ciudad.',
    },
    stadacona: {
      name: 'Ciudad de Quebec, Canadá',
      title: 'Stadacona',
      source: 'Octubre de 1535 – mayo de 1536',
      summary:
        'Un invierno terrible: 25 franceses mueren de escorbuto, hasta que Domagaya les muestra un árbol. Cartier paga mal a los suyos.',
      story: [
        'Las naves se quedan en un río pequeño cerca de Stadacona, junto a un fuerte. De mediados de noviembre a mediados de abril están atrapadas en el hielo. La nieve es más alta que sus bordas, y dentro también hay hielo.',
        'Luego llega una enfermedad que nadie conoce. Las piernas se hinchan y ennegrecen, los dientes se caen. Es el escorbuto. En febrero apenas diez de los 110 están sanos. Cartier hace dar fuertes martillazos, para que los de fuera no sepan lo débiles que están los franceses.',
      ],
      quest:
        '**Encuentra Stadacona**, al pie de un alto cabo donde el San Lorenzo se vuelve estrecho.',
      hint: 'Aquí se fundó en 1608 una ciudad francesa. Es la capital de la provincia, y aún conserva sus murallas.',
      outcome: [
        'Domagaya también estaba enfermo, y se ha curado. ¿Cómo? Con las hojas y la corteza de un árbol, el annedda. Hace que unas mujeres traigan ramas, y enseña a hervirlas. En seis días los franceses gastan un gran árbol entero, y se curan. Han muerto veinticinco.',
        'El 3 de mayo de 1536 levantan otra cruz. Cartier ha oído que Donnacona tiene un rival, y que sabe dónde hay oro. Manda apresarlo, con sus dos hijos y otros dos. Toda la noche los suyos aúllan «como lobos» en la orilla. Traen 24 collares de wampum, lo más valioso que tienen. Cartier promete devolver al jefe antes de un año, y zarpa con diez de ellos.',
      ],
      place:
        'Casi seguro: el fuerte estaba en la ciudad actual, donde el río Lairet se unía al Saint-Charles. La aldea nunca se ha encontrado.',
    },
    'saint-pierre': {
      name: 'San Pedro, San Pedro y Miquelón',
      title: 'San Pedro',
      source: '11–16 de junio de 1536',
      summary:
        'El regreso es por una ruta nueva, junto a unas islas donde ya hay fondeados pesqueros franceses.',
      story: [
        'Dejan atrás una nave, porque no hay hombres para tres. Las otras dos bajan por el río, y esta vez pasan al sur de Anticosti.',
        'Cartier tenía razón el primer verano: hay una abertura entre Terranova y Cabo Bretón. Al final hay unas pocas islas desnudas.',
      ],
      quest:
        '**Encuentra San Pedro**, una pequeña isla frente a la costa sur de Terranova.',
      hint: 'Es el último pedazo de Francia en América del Norte, a unos 20 km de la península de Burin.',
      outcome: [
        'No están solos: varias naves de Francia y de Bretaña pescan allí. En julio de 1536 llegan a Saint-Malo.',
        'Donnacona conoce al rey, y habla de minas llenas de oro, de clavo y pimienta, y de hombres que vuelan como murciélagos. Quizá espera que lo lleven a casa. Pero pasa el año prometido, y luego cuatro más. Muere en Francia, probablemente en 1539. De los diez, nadie volverá jamás.',
      ],
      place: 'Seguro: el relato nombra las islas, y conservan ese nombre.',
    },
    quirpon: {
      name: 'Quirpon, Terranova',
      title: 'Quirpon',
      source: 'Verano de 1541',
      summary:
        'En el tercer viaje, Cartier ya no manda, y espera en vano al hombre que sí.',
      story: [
        'Ahora el rey quiere una colonia. Pero pone a un noble por encima de Cartier: Jean-François de La Rocque de Roberval. Los cañones de Roberval no están listos, y Cartier parte sin él, el 23 de mayo de 1541, con cinco naves.',
        'La travesía es terrible. Durante semanas las naves se pierden de vista. Llevan vacas, cabras y cerdos para las nuevas granjas, y cuando falta el agua, les dan sidra.',
      ],
      quest:
        '**Encuentra Quirpon**, un puerto en la punta norte de Terranova, donde las naves se reencuentran.',
      hint: 'Está a la entrada del estrecho, justo al este de L’Anse aux Meadows, donde vivieron vikingos 500 años antes.',
      outcome: [
        'Cartier conoce este puerto: el hielo lo retuvo aquí en su primer viaje. Las naves cargan leña y agua, y esperan. Roberval no llega.',
        'Siguen sin él. Es finales de agosto cuando ven Stadacona, después de tres meses.',
      ],
      place:
        'Casi seguro: el relato lo llama Carpont, una forma antigua del nombre.',
    },
    charlesbourg: {
      name: 'Cap-Rouge, Ciudad de Quebec',
      title: 'Charlesbourg-Royal',
      source: '23 de agosto – 7 de septiembre de 1541',
      summary:
        'La primera colonia de Francia en América: dos fuertes, coles que brotan y piedras que brillan como diamantes.',
      story: [
        'En Stadacona todos preguntan por Donnacona. Ha muerto, dice Cartier, y los demás viven en Francia como grandes señores, y no quieren volver. La mitad es mentira: todos han muerto, salvo una niña.',
        'El nuevo jefe, Agona, pone su propia corona de cuero en la cabeza de Cartier. Aun así, él prefiere vivir más lejos. Elige un lugar 15 km río arriba, donde un riachuelo desemboca al pie de un acantilado.',
      ],
      quest:
        '**Encuentra Charlesbourg-Royal**, junto a un cabo rojo de la orilla norte, justo río arriba de Stadacona.',
      hint: 'Está en el oeste de la actual capital de la provincia, cerca del gran viaducto del ferrocarril y de los dos puentes.',
      outcome: [
        'Construyen un fuerte junto al río y otro sobre el acantilado. Las coles y los nabos brotan en ocho días. Entre las rocas hallan «diamantes» que relucen como chispas de fuego, y hojas de oro gruesas como una uña.',
        'El 2 de septiembre, dos naves llevan la noticia a Francia, al mando del cuñado de Cartier, Macé Jalobert. El cabo sigue ahí. El fuerte quedó olvidado más de 450 años, hasta que en 2005 unos arqueólogos hallaron maderas quemadas y cerámica.',
      ],
      place:
        'Seguro: la excavación halló los restos del fuerte, y trozos de un plato italiano de la época.',
    },
    lachine: {
      name: 'Rápidos de Lachine, Montreal',
      title: 'Los grandes rápidos',
      source: '11 de septiembre de 1541',
      summary:
        'Cartier intenta pasar las aguas blancas camino del reino de Saguenay, y no llega más lejos.',
      story: [
        'Antes del invierno, Cartier quiere ver los rápidos que cierran el camino a Saguenay. El 7 de septiembre parte con dos botes. Por el camino deja a dos muchachos franceses con un jefe amigo, para que aprendan la lengua.',
        'En las primeras aguas blancas doblan los remeros de un bote. Hay demasiadas rocas y demasiada corriente, y siguen a pie.',
      ],
      quest:
        '**Encuentra los grandes rápidos**, donde el San Lorenzo se precipita al sur de la isla de Montreal.',
      hint: 'Están justo río arriba del centro de la ciudad, cerca del distrito de LaSalle.',
      outcome: [
        'Unos jóvenes los guían por un sendero muy pisado. Con palitos dibujan el río en el suelo: hay otro rápido más adelante, y los botes no pueden llegar a Saguenay por aquí.',
        'Así que Cartier da media vuelta. Nunca irá más al oeste. En el siglo siguiente, los franceses seguían buscando China más allá de estos rápidos, y aquí se burlaron por ello de uno de ellos, La Salle: de ahí vendría el nombre de Lachine.',
      ],
      place:
        'Casi seguro en cuanto a los rápidos de los alrededores de Montreal. Algunos creen que solo llegó a uno menor, al norte o al este.',
    },
    'st-johns': {
      name: 'San Juan, Terranova',
      title: 'San Juan',
      source: 'Junio de 1542',
      summary:
        'Cartier abandona la colonia, encuentra a Roberval en el camino de vuelta y se le escapa de noche.',
      story: [
        'En el fuerte se ha instalado el miedo. La gente del río ya no viene a comerciar. Aquí se corta el relato. Por otros sabemos que atacaron durante el invierno, y que decían haber matado a más de 35 franceses.',
        'En junio de 1542, Cartier renuncia y zarpa con los supervivientes y barriles de su oro y sus diamantes. En un puerto lleno de pesqueros se encuentra justamente con Roberval, que llega ahora, con 200 colonos.',
      ],
      quest:
        '**Encuentra San Juan**, un puerto de entrada estrecha en la costa este de Terranova.',
      hint: 'Es la capital de la provincia, muy cerca del punto más oriental de América del Norte.',
      outcome: [
        'Cartier le muestra el oro, que supera la prueba del horno. Canadá, dice, es un país rico, pero con tan pocos hombres no pudo conservarlo. Roberval es su superior, y le ordena dar media vuelta.',
        'La noche siguiente, las naves de Cartier parten sin una palabra, rumbo a Bretaña. Según el relato de Roberval, él y sus hombres querían toda la gloria para ellos.',
      ],
      place:
        'Seguro: el relato del viaje de Roberval nombra el puerto, y cuenta en él 17 naves de pesca.',
    },
  },
}
