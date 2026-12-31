import type { ScenarioTexts } from '../scenario.ts'
import type { ColumbusStop } from './stops.ts'

export const es: ScenarioTexts<ColumbusStop> = {
  title: 'Los viajes de Cristóbal Colón',
  dates: '1492–1506',
  summary:
    'Navega hacia el oeste para llegar a Asia y tropieza con un continente del que nadie en Europa ha oído hablar. Cuatro travesías, de tres barcos pequeños a una playa de Jamaica, y lo que hicieron a quienes vivían allí.',
  intro: [
    'En 1492 Cristóbal Colón, un marino de Génova, quiere llegar a las riquezas de Asia navegando hacia el oeste. Cree que la Tierra es mucho más pequeña de lo que es. Los sabios se lo dicen, y tienen razón. Pero la reina Isabel de Castilla y el rey Fernando de Aragón le dejan intentarlo.',
    'Síguelo en cuatro viajes. Lee cada parte de la historia, encuentra en el mapa adónde te lleva y mira cómo crecen las rutas, un color para cada viaje.',
    'Su propio diario se ha perdido. Nos queda un largo resumen del fraile Bartolomé de las Casas, además de cartas de Colón y de gente que navegó con él. Todos son españoles o están al servicio de España. Los habitantes de las islas no dejaron ningún relato escrito, así que solo los vemos con los ojos de quienes tomaron su tierra. Cada parada te dice hasta qué punto es seguro el lugar.',
  ],
  ending: [
    'Colón nunca renunció claramente a la idea de que había llegado a Asia. Por eso el nuevo continente no lleva su nombre. En 1507 un cartógrafo lo llamó América, por Américo Vespucio, que había escrito que era un mundo nuevo.',
    'Para la gente de las islas fue el fin de su mundo. Las enfermedades de Europa, el trabajo forzado, el hambre y la guerra los mataron tan deprisa que, al cabo de unas décadas, solo quedaban cientos de taínos en La Española, donde había habido decenas o cientos de miles. Después, los barcos llevaron africanos esclavizados para que trabajaran en su lugar.',
    'Los taínos no desaparecieron del todo. Mucha gente del Caribe desciende de ellos, y algunos se llaman taínos hoy. También tú usas sus palabras: hamaca, canoa, huracán, tabaco y barbacoa.',
  ],
  travellers: [
    'Primer viaje, 1492–1493',
    'Segundo viaje, 1493–1496',
    'Tercer viaje, 1498–1500',
    'Cuarto viaje, 1502–1504',
  ],
  stops: {
    palos: {
      name: 'Palos de la Frontera, España',
      title: 'Palos',
      source: '3 de agosto de 1492',
      summary:
        'Tres barcos pequeños y unos 90 hombres salen de un modesto puerto de río para buscar Asia por el oeste.',
      story: [
        'Colón lleva años esperando esto. Portugal lo rechazó, y al principio España también. Ahora el rey y la reina le prometen el título de almirante, el gobierno de todas las tierras que encuentre y una décima parte de sus riquezas.',
        'Un puerto pequeño tiene que aportar dos de los barcos, como castigo por una vieja falta. Los marineros no se fían del extranjero. Martín Alonso Pinzón, un capitán al que aquí conoce todo el mundo, los convence para que vayan.',
      ],
      quest:
        '**Encuentra Palos**, un pueblo junto a un río en el suroeste de España, cerca de la frontera con Portugal.',
      hint: 'Está en Andalucía, al otro lado del agua desde Huelva, donde el Tinto y el Odiel llegan al Atlántico.',
      outcome: [
        'El viernes 3 de agosto, a las ocho de la mañana, la Santa María, la Pinta y la Niña cruzan la barra de la desembocadura.',
        'No navega enseguida hacia el oeste. Baja al sur, a las islas Canarias, la última tierra que España posee en el océano.',
      ],
      place:
        'Seguro: el diario da el puerto y la hora. Desde entonces el río se ha llenado de lodo, y el antiguo puerto está seco.',
    },
    gomera: {
      name: 'La Gomera, islas Canarias',
      title: 'La Gomera',
      source: 'Agosto – 6 de septiembre de 1492',
      summary:
        'Reparaciones, agua, leña y carne al borde del mundo conocido. Después, nada más que océano.',
      story: [
        'A los tres días se suelta el timón de la Pinta. Colón sospecha de su dueño, que no quería ir. Hacen falta semanas para arreglarlo, en Canarias. Por el camino, las tripulaciones ven salir fuego de la gran montaña de Tenerife.',
        'Luego los barcos se reúnen en una isla redonda, más pequeña, para cargar agua, leña y carne. Allí hay gente que jura que todos los años ve tierra, muy lejos al oeste.',
      ],
      quest:
        '**Encuentra La Gomera**, una pequeña isla redonda en el oeste de las Canarias.',
      hint: 'Está justo al oeste de Tenerife y mide unos 25 km de ancho, con valles profundos que van del centro al mar.',
      outcome: [
        'El 6 de septiembre se hacen a la vela. Pronto no queda tierra a la vista. Colón anota cada día dos distancias: la verdadera, y una más corta para la tripulación, para que «no se espantase».',
        'Pasan las semanas. Las agujas de las brújulas ya no señalan donde deberían. El 10 de octubre los hombres no aguantan más, y él les responde que es inútil quejarse: seguirá hasta encontrar las Indias.',
      ],
      place: 'Seguro: el diario nombra la isla y el día en que salió.',
    },
    guanahani: {
      name: 'San Salvador, Bahamas',
      title: 'Guanahani',
      source: '12 de octubre de 1492',
      summary:
        'Dos horas después de medianoche, un marinero ve tierra. Esa misma noche Colón ya piensa en sirvientes.',
      story: [
        'El 11 de octubre pasan flotando un palo labrado y una rama cargada de bayas. Esa noche los marineros cantan la Salve Regina, como todos los días. A las diez Colón cree ver una luz, «como una candelilla de cera que se alzaba y levantaba».',
        'Dos horas después de medianoche Rodrigo de Triana, en la Pinta, ve tierra. Por la mañana baja gente a la playa. Son lucayos, y llaman a su isla Guanahani.',
      ],
      quest:
        '**Encuentra Guanahani**, una isla baja con lagunas en el centro, en el borde exterior de las Bahamas.',
      hint: 'Lo más probable es que sea la isla que mira al Atlántico abierto a unos 600 km al sureste de Miami. Mide unos 20 km de largo.',
      outcome: [
        'Colón desembarca con la bandera real y declara que la isla es de España. Reparte gorros rojos y cuentas de vidrio. La gente nada hasta las barcas con papagayos, algodón y lanzas. Él llama a la isla San Salvador, y a ellos «indios».',
        '«Deben ser buenos servidores», escribe ya ese primer día. Dos días después toma a siete por la fuerza para que le sirvan de intérpretes, y anota que con cincuenta hombres podría obligar a los demás a hacer cuanto quisiera.',
      ],
      place:
        'Incierto: el diario describe una isla llana y verde, con una gran laguna y un arrecife alrededor. La mayoría piensa en esta, que por eso recibió el nombre de San Salvador en 1925. Se han propuesto varias más.',
    },
    bariay: {
      name: 'Bariay, Cuba',
      title: 'Bariay',
      source: '28 de octubre de 1492',
      summary:
        'Toma Cuba por Asia y envía a un hombre que sabe hebreo y árabe a buscar a su rey.',
      story: [
        'La gente que se ha llevado le habla de una gran isla llamada Colba. Tiene que ser Cipango, piensa, el Japón de Marco Polo, y más allá la tierra del Gran Kan.',
        'Entra en un río entre árboles y palmeras. Es «la más hermosa que ojos hayan visto». Los pescadores han huido y solo queda un perro, que nunca ladra. Una montaña lleva otra pequeña encima, «a manera de una hermosa mezquita».',
      ],
      quest: '**Encuentra la bahía de Bariay**, en la costa noreste de Cuba.',
      hint: 'Está en la provincia de Holguín, a unos 35 km al noreste de la ciudad de ese nombre, entre Gibara y las playas de Guardalavaca.',
      outcome: [
        'Más adelante en la costa envía a dos hombres tierra adentro, hacia el rey. Uno es Luis de Torres, que sabe hebreo y algo de árabe, lenguas útiles en la corte del Kan. Encuentran una aldea de unas cincuenta casas, donde los reciben con grandes honores.',
        'A la vuelta se cruzan con gente que aspira el humo de un rollo de hojas encendido. Es la primera vez que unos europeos ven el tabaco.',
      ],
      place:
        'Casi seguro: la montaña que parece una mezquita se alza detrás de esta bahía. Algunas otras de la costa también lo reclaman.',
    },
    navidad: {
      name: 'Caracol, Haití',
      title: 'La Navidad',
      source: '25 de diciembre de 1492',
      summary:
        'En Nochebuena lleva el timón un muchacho, y la Santa María encalla.',
      story: [
        'De Cuba pasa a una isla grande a la que llama La Española. Los taínos que viven allí llevan oro. Uno de sus reyes, Guacanagarí, lo invita a visitarlo.',
        'En Nochebuena el mar está quieto como el agua en una escudilla. Todos duermen, y el marinero del timón se lo deja a un muchacho, cosa que está prohibida. Hacia medianoche la Santa María se desliza sobre un banco de arena, tan suavemente que casi nadie lo nota.',
      ],
      quest:
        '**Encuentra La Navidad**, en una amplia bahía de la costa norte de Haití.',
      hint: 'Está a unos 15 km al este de la ciudad de Cabo Haitiano, cerca de la frontera con la República Dominicana.',
      outcome: [
        'El barco está perdido. Guacanagarí llora al saberlo, y su gente lo lleva todo a tierra. No falta ni una aguja. «Aman a sus prójimos como a sí mismos», escribe Colón.',
        'Él lo toma como una señal de Dios de que debe dejar hombres aquí. Con la madera del barco construyen un fuerte y le dan el nombre de la fiesta, Navidad. Se quedan 39, para buscar oro hasta que él vuelva.',
      ],
      place:
        'Probable: la bahía encaja con el diario, y en 1977 se desenterraron aquí cosas que quizá sean del fuerte. No hay una prueba definitiva, y el barco no se ha encontrado nunca.',
    },
    samana: {
      name: 'Bahía de Samaná, República Dominicana',
      title: 'El golfo de las Flechas',
      source: '13 de enero de 1493',
      summary:
        'Unos hombres de arcos largos no quieren vender todas sus armas. Llega el primer combate.',
      story: [
        'De camino al este, en busca de un viento que lo lleve a casa, fondea en una gran bahía. La gente de aquí es distinta. Llevan la cara tiznada de carbón y el pelo largo atado por detrás, y tienen arcos tan grandes como los de los ingleses. Probablemente son ciguayos.',
        'Siete marineros bajan a tierra a comprar arcos. Los hombres venden dos. Luego más de cincuenta corren a buscar sus armas y unas cuerdas.',
      ],
      quest:
        '**Encuentra el golfo de las Flechas**, una bahía larga y estrecha en el este de La Española.',
      hint: 'Está en la costa noreste de la República Dominicana, al sur de una península montañosa. En invierno vienen aquí las ballenas jorobadas.',
      outcome: [
        'Los marineros atacan primero. Hieren a dos hombres, y los demás huyen dejando atrás sus flechas. Es la primera sangre entre españoles y habitantes de estas islas que recoge el diario.',
        'Al día siguiente su jefe viene al barco en son de paz, y Colón le da bizcocho y miel. El 16 de enero pone rumbo a España.',
      ],
      place:
        'Casi seguro que fue en esta bahía o junto a ella. En qué playa, nadie lo sabe.',
    },
    'santa-maria': {
      name: 'Santa Maria, Azores',
      title: 'Santa Maria',
      source: '14–24 de febrero de 1493',
      summary:
        'Sobreviven a una tormenta terrible, van en camisa a dar gracias y acaban detenidos.',
      story: [
        'Pinzón ha vuelto con la Pinta. A mediados de febrero una tormenta golpea los dos barcos pequeños, que se pierden de vista. En la Niña los hombres sacan garbanzos de un bonete para elegir quién irá en peregrinación. Colón saca el que lleva una cruz.',
        'Teme que nadie llegue a saber lo que ha encontrado. Lo escribe en un pergamino, lo envuelve en un paño encerado, lo encierra en un barril y lo arroja al mar.',
      ],
      quest:
        '**Encuentra la primera isla** a la que llegan, en el sureste de las Azores.',
      hint: 'Es pequeña, de unos 15 km de largo, y está al sur de São Miguel, muy adentro del Atlántico, a la latitud del sur de España.',
      outcome: [
        'La mitad de la tripulación va en camisa hasta una capilla, como había prometido. Mientras rezan, los portugueses los detienen. El capitán quiere también a Colón.',
        'Él amenaza y negocia, y el viento le rompe los cables. Al cabo de varios días un notario y dos curas leen sus papeles, y los hombres quedan libres. El barril no se encontró nunca.',
      ],
      place:
        'Seguro: el diario da su nombre. Se dice que la capilla es la de Anjos, en la costa norte.',
    },
    lisbon: {
      name: 'Lisboa, Portugal',
      title: 'Lisboa',
      source: '4–13 de marzo de 1493',
      summary: 'Otra tormenta lo empuja hacia el rey que un día lo despachó.',
      story: [
        'Quiere llegar a España, pero una nueva tormenta le rasga todas las velas y lo empuja hacia las rocas. El 4 de marzo se salva en la desembocadura de un gran río, precisamente en Portugal.',
        'A su lado hay un gran barco de guerra. Su patrón es Bartolomeu Dias, que ha doblado el extremo sur de África. Luego llegan multitudes en barca a ver a los «indios», tantas que cubren el agua.',
      ],
      quest:
        '**Encuentra Lisboa**, el puerto desde el que Portugal envía sus barcos a África.',
      hint: 'Está en el Tajo, cerca de donde el río llega al Atlántico.',
      outcome: [
        'El rey Juan II lo recibe con honores. Años atrás se negó a pagar este viaje. Ahora comenta que, según un viejo tratado, las nuevas tierras le pertenecen.',
        'Los dos reinos discuten hasta el Tratado de Tordesillas de 1494, que corta el océano en dos: el oeste para España, el este para Portugal. Nadie pregunta a quienes viven allí.',
      ],
      place:
        'Seguro: fondeó en Restelo, el Belém de hoy. Vio al rey en un monasterio a unos 50 km.',
    },
    barcelona: {
      name: 'Barcelona, España',
      title: 'Barcelona',
      source: 'Abril de 1493',
      summary:
        'Con papagayos, oro y seis cautivos se presenta ante el rey y la reina, y puede sentarse.',
      story: [
        'El 15 de marzo está de vuelta en el río que dejó siete meses antes. También Pinzón ha vuelto, enfermo, y muere poco después. La corte está en la otra punta del país.',
        'Colón cruza España con papagayos, máscaras de oro y la gente que se ha llevado de las islas. Una carta a la corte ha ido por delante. Impresa esa primavera, pronto lleva la noticia por toda Europa.',
      ],
      quest: '**Encuentra Barcelona**, donde se alojan el rey y la reina.',
      hint: 'Es el gran puerto mediterráneo de Cataluña, entre dos ríos y una sierra.',
      outcome: [
        'Fernando e Isabel se levantan para saludarlo y lo dejan sentarse junto a ellos, un raro honor. Ahora es almirante de la mar Océana y virrey de las Indias.',
        'En la carta les promete oro, algodón, especias y «esclavos, cuantos mandaran cargar». Quieren que vuelva enseguida, con muchos más barcos.',
      ],
      place:
        'Seguro: la corte estaba aquí esa primavera. No se sabe en qué edificio lo recibieron. Algunos dicen que en el palacio real, en la Plaça del Rei.',
    },
    cadiz: {
      name: 'Cádiz, España',
      title: 'Cádiz',
      source: '25 de septiembre de 1493',
      summary:
        'Esta vez son 17 barcos y más de mil hombres, que vienen a quedarse.',
      story: [
        'Seis meses después ya no hay que convencer a nadie. Soldados, campesinos, artesanos, curas y jóvenes nobles quieren ir. Cargan caballos, cerdos, trigo, caña de azúcar y armas de fuego.',
        'También va un médico de la corte. El doctor Chanca contará el viaje en una larga carta a su ciudad, Sevilla.',
      ],
      quest:
        '**Encuentra Cádiz**, un viejo puerto en una estrecha lengua de tierra del sur de España.',
      hint: 'Está en el Atlántico, al noroeste del estrecho de Gibraltar, casi del todo rodeado de agua.',
      outcome: [
        'El 25 de septiembre salen 17 barcos con unos 1200 hombres. Ya no es una exploración. Van a fundar una colonia.',
        'Navega más al sur que la primera vez. Pasadas las Canarias, los alisios los llevan al otro lado del océano en solo tres semanas.',
      ],
      place: 'Seguro: el doctor Chanca nombra el puerto y el día.',
    },
    dominica: {
      name: 'Dominica',
      title: 'La isla del Domingo',
      source: '3 de noviembre de 1493',
      summary:
        'Al amanecer de un domingo el piloto grita, y ante ellos se alza una montaña verde.',
      story: [
        'Los hombres están hartos de la mala comida y de achicar el agua de los barcos. Según el doctor Chanca, todos suspiraban por ver tierra.',
        'Al amanecer del domingo 3 de noviembre un piloto grita: «¡Albricias, que tenemos tierra!». Ante ellos se alza una isla alta y montañosa, verde hasta el borde del agua. Ese mismo día aparecen cinco más.',
      ],
      quest:
        '**Encuentra la isla que lleva el nombre del domingo**, en medio del arco de las Antillas Menores.',
      hint: 'Es una de las islas más montañosas del Caribe, entre Guadalupe y Martinica, y un país por sí sola.',
      outcome: [
        'Recorren su costa más de una legua en busca de un puerto y no lo encuentran, así que fondean en una isla llana cercana. Allí unos marineros prueban una fruta desconocida. Se les hincha la cara y casi enloquecen de dolor.',
        'Su pueblo, los kalinagos, la llamaba Wai’tu kubuli. Siguen viviendo allí, y tienen un territorio propio en la costa este.',
      ],
      place:
        'Casi seguro: la isla ha conservado el nombre, y está donde la sitúa el doctor Chanca.',
    },
    guadeloupe: {
      name: 'Guadalupe, Francia',
      title: 'Guadalupe',
      source: '4–10 de noviembre de 1493',
      summary:
        'Una cascada parece caer del cielo, siete hombres se pierden en el bosque y un rumor se vuelve pretexto.',
      story: [
        'La isla siguiente tiene una montaña «que parecía que quería llegar al cielo». Desde tres leguas ven en ella algo blanco y hacen apuestas: ¿roca o agua? Es una cascada.',
        'Las aldeas están vacías, porque la gente ha huido. En las casas los españoles encuentran buenas telas de algodón, y huesos humanos. Ahora están convencidos de que son los caribes, de los que se dice que comen gente.',
      ],
      quest:
        '**Encuentra Guadalupe**, dos islas que casi se tocan, como las alas de una mariposa.',
      hint: 'Está al norte de Dominica. Desembarcaron en el ala oeste, que es alta y tiene un volcán.',
      outcome: [
        'Un capitán se pierde en el bosque con seis hombres. Es tan espeso que no ven las estrellas, y tardan cuatro días en volver. Unas mujeres cautivas en la isla acuden a los barcos y piden que las lleven.',
        'Hoy muchos historiadores dudan de lo que se dice aquí sobre comer gente. Los huesos quizá eran de antepasados, guardados con respeto. Para España la palabra «caribe» pronto tuvo su utilidad: a quienes llamaban así se los podía esclavizar por ley.',
      ],
      place:
        'Seguro: ha conservado el nombre que él le dio, el de un monasterio de España. La cascada es probablemente una de las de Carbet.',
    },
    'saint-croix': {
      name: 'Saint Croix, Islas Vírgenes de los Estados Unidos',
      title: 'Santa Cruz',
      source: '14 de noviembre de 1493',
      summary:
        'Cuatro hombres y dos mujeres en una canoa se defienden de veinticinco españoles.',
      story: [
        'A mediodía llegan a una isla cultivada de punta a punta. Una barca va a tierra y se lleva mujeres y muchachos de una aldea.',
        'Cuando regresa, una canoa dobla la punta: cuatro hombres, dos mujeres y un muchacho. Ven la flota y durante una hora no se mueven, de tan asombrados.',
      ],
      quest:
        '**Encuentra Santa Cruz**, una isla alargada y solitaria al sur de las demás islas Vírgenes.',
      hint: 'Está a unos 100 km al sureste de Puerto Rico. La bahía se encuentra en medio de su costa norte.',
      outcome: [
        'Los españoles les cortan el paso. Entonces los seis toman sus arcos, tanto las mujeres como los hombres, «con mucha osadía», escribe el doctor Chanca. Incluso con la canoa volcada siguen disparando en el agua. Alcanzan a dos españoles, y uno de ellos muere.',
        'Los capturan a todos, uno herido de muerte. Un noble que va a bordo, Michele da Cuneo, presumirá en una carta de que Colón le dio a una de las mujeres, y de que la golpeó y la violó. Es uno de los pocos relatos que dicen abiertamente lo que significaba la conquista.',
      ],
      place:
        'Casi seguro: la bahía de Salt River encaja con los relatos. Es el único lugar de los Estados Unidos de hoy donde se sabe que desembarcaron hombres de Colón.',
    },
    'navidad-burned': {
      name: 'Caracol, Haití',
      title: 'La Navidad, once meses después',
      source: '27–28 de noviembre de 1493',
      summary:
        'Dispara dos cañones para saludar a los 39 hombres que dejó. Nadie responde.',
      story: [
        'Se apresura a volver con los hombres del fuerte. Por el camino, a la orilla de un río, su gente encuentra cuatro cadáveres, dos de ellos con sogas. Uno de los cuatro tiene barba. La gente de las islas no la tiene.',
        'De noche fondean ante el lugar donde se perdió la Santa María. Colón manda disparar dos cañones. No llega respuesta, y no hay ni una luz en la orilla.',
      ],
      quest:
        '**Vuelve a La Navidad**, el fuerte hecho con la madera de la Santa María. Esta vez ya conoces el camino.',
      hint: 'Está en la costa norte de Haití, al este de Cabo Haitiano, donde pasó su primera Navidad en las islas.',
      outcome: [
        'El fuerte está quemado hasta el suelo, y los 39 hombres han muerto. Se habían peleado entre ellos por el oro y las mujeres, y algunos habían tomado tres o cuatro cada uno. Luego el cacique Caonabo bajó de las montañas y mató a los demás.',
        'Guacanagarí dice que luchó a su lado y que lo hirieron. El doctor Chanca le mira la pierna y no encuentra nada. Colón lo deja pasar, pero la amistad se ha acabado.',
      ],
      place:
        'Probable, como la primera vez: el fuerte no se ha encontrado nunca con certeza.',
    },
    isabela: {
      name: 'La Isabela, República Dominicana',
      title: 'La Isabela',
      source: 'Enero de 1494 – marzo de 1496',
      summary:
        'La primera ciudad española de América: hambre, fiebre y un tributo de oro que nadie puede pagar.',
      story: [
        'Tienen el viento tan en contra que volver atrás por la costa les cuesta más que todo el océano. Agotados, desembarcan en el primer sitio bueno, y Colón funda allí una ciudad. Le pone el nombre de la reina.',
        'Tiene una iglesia, un almacén y una casa de piedra para él. Pero a los pocos días un tercio de los hombres está enfermo, y se acaba la comida. Muchos son jóvenes hidalgos que nunca pensaron en trabajar. Ahora tienen que hacerlo, y lo odian por ello.',
      ],
      quest:
        '**Encuentra La Isabela**, la primera ciudad que España fundó en América, en la costa norte de La Española.',
      hint: 'Está en la República Dominicana, al oeste de Puerto Plata, en una pequeña punta junto a un río.',
      outcome: [
        'Hay oro en los montes del Cibao, pero demasiado poco. En 1495 Colón envía a unas 500 personas a España para venderlas como esclavas, y hace la guerra con caballos y perros a quienes se resisten.',
        'Luego exige un tributo. En la tierra del oro, todos los mayores de 14 años tienen que llenar de oro en polvo un cascabel cada tres meses. Es más de lo que dan los ríos. A los que no pueden pagar los castigan. Muchos huyen, muchos mueren de hambre. En 1500 la ciudad está desierta.',
      ],
      place: 'Seguro: se han excavado sus cimientos, y se pueden visitar.',
    },
    juventud: {
      name: 'Isla de la Juventud, Cuba',
      title: 'La Evangelista',
      source: 'Junio de 1494',
      summary:
        'Todos los hombres a bordo tienen que jurar que Cuba no es una isla.',
      story: [
        'En abril deja la colonia a su hermano Diego y se va a buscar China. Durante semanas sigue la costa sur de Cuba, por un laberinto de islotes, en un agua que a veces es blanca como la leche.',
        'Tiene que ser tierra firme. Una isla no puede ser tan larga. Pero los barcos hacen agua, la comida se pudre y las tripulaciones quieren volver a casa.',
      ],
      quest:
        '**Encuentra La Evangelista**, la gran isla donde da la vuelta, al sur del oeste de Cuba.',
      hint: 'Es casi redonda, de unos 60 km de ancho, y desde entonces ha tenido muchos nombres, entre ellos el de Isla de Pinos.',
      outcome: [
        'El 12 de junio envía a un notario de barco en barco. Todos deben jurar que Cuba es la tierra firme de Asia. Quien después diga otra cosa pagará una multa y le cortarán la lengua.',
        'El final de la isla ya no queda lejos, pero él no lo sabe. Llena aquí sus barriles de agua y da la vuelta. Llega a La Isabela tan enfermo que apenas ve.',
      ],
      place:
        'Casi seguro: es la única isla grande ante esa costa. El juramento se hizo justo antes, a lo largo de la costa de Cuba.',
    },
    sanlucar: {
      name: 'Sanlúcar de Barrameda, España',
      title: 'Sanlúcar',
      source: '30 de mayo de 1498',
      summary:
        'Su fama se ha apagado, y tarda dos años en reunir seis barcos y hombres suficientes.',
      story: [
        'Volvió en 1496, y con él las quejas de los colonos. El oro no ha pagado los barcos. Ya casi nadie quiere ir a las Indias, así que a los condenados se les ofrece el perdón si van.',
        'Hasta 1498 no consigue equipar seis barcos. El rey de Portugal, según dicen, creía que había una gran tierra en el sur. Colón quiere ver si tenía razón.',
      ],
      quest:
        '**Encuentra Sanlúcar**, en la desembocadura del río que lleva a Sevilla.',
      hint: 'Es donde el Guadalquivir llega al Atlántico, a unos 35 km al norte de Cádiz, frente a las marismas de Doñana.',
      outcome: [
        'Sale el 30 de mayo «en nombre de la Santísima Trinidad». Lo esperan barcos de guerra franceses, así que da un rodeo por Madeira.',
        'En Canarias envía tres barcos directos a La Española con provisiones. Con los otros tres pone rumbo al sur, más lejos que nunca.',
      ],
      place: 'Seguro: Las Casas nombra el puerto y el día.',
    },
    'boa-vista': {
      name: 'Boa Vista, Cabo Verde',
      title: 'Boa Vista',
      source: '27 de junio de 1498',
      summary:
        'Una isla llamada «buena vista», donde nada es verde y los enfermos comen tortugas.',
      story: [
        'Frente a África hay unas islas que pertenecen a Portugal. Su nombre es falso, comenta: se llaman como un cabo verde, pero son tan secas que no ve en ellas nada verde.',
        'Fondea en la segunda. Aquí vienen leprosos a curarse. Comen tortugas y se lavan con su sangre.',
      ],
      quest:
        '**Encuentra Boa Vista**, una isla seca de dunas en el este de Cabo Verde.',
      hint: 'Es la isla de Cabo Verde más cercana a África, al sur de Sal, y casi redonda.',
      outcome: [
        'Aquí solo hay seis o siete casas, y muchísimas cabras. Carga sal y carne. En la isla siguiente espera ocho días a que le den ganado para su colonia, en vano.',
        'En julio el viento cesa del todo. Durante ocho días los barcos están quietos en tal calor que los hombres creen que van a arder. Revientan los toneles de vino, y la carne se pudre. Cuando vuelve el viento, corre con él derecho al oeste.',
      ],
      place: 'Seguro: Las Casas da el nombre que aún conserva.',
    },
    trinidad: {
      name: 'Trinidad, Trinidad y Tobago',
      title: 'Trinidad',
      source: '31 de julio de 1498',
      summary:
        'Cuando casi no queda agua, un marinero ve tres montañas. El baile de bienvenida sale mal.',
      story: [
        'Tras semanas en el mar les falta el agua. Colón renuncia al oeste y vira al norte, hacia las islas que conoce. Ese mediodía su criado Alonso Pérez sube a lo alto del mástil y ve tres montañas, unidas por el pie.',
        'Había decidido dar a la primera tierra que encontrara el nombre del Dios que es tres y uno. Le parece un milagro.',
      ],
      quest:
        '**Encuentra Trinidad**, una isla grande y cuadrada muy cerca de la costa de América del Sur.',
      hint: 'Es la isla más meridional del Caribe, a solo unos 11 km de Venezuela en el punto más cercano.',
      outcome: [
        'Llega una canoa con 25 jóvenes. Para agradarles, Colón manda tocar un tamboril y que bailen unos muchachos en cubierta. Ellos lo toman por una danza de guerra, sueltan los remos y disparan una nube de flechas.',
        'Al sur ve otra costa. La toma por una isla más. Es América del Sur.',
      ],
      place:
        'Seguro: ha conservado su nombre. Las tres montañas son probablemente las Trinity Hills, en el sureste.',
    },
    paria: {
      name: 'Golfo de Paria, Venezuela',
      title: 'Paria',
      source: 'Agosto de 1498',
      summary:
        'Aquí corre tanta agua dulce que solo puede venir de un continente.',
      story: [
        'De noche, en el estrecho, oye un rugido terrible. Una ola tan alta como el barco llega, lo levanta y lo deja caer. Escribe que todavía siente el miedo en el cuerpo. Llama al estrecho Boca de la Sierpe.',
        'Detrás hay un golfo en calma. Cuanto más se adentra, menos salada es el agua. Al final es tan dulce que se puede beber.',
      ],
      quest:
        '**Encuentra el golfo de Paria**, un mar casi cerrado entre Trinidad y el continente.',
      hint: 'Está en el extremo noreste de Venezuela. Una larga península montañosa lo cierra por el norte, y el delta del Orinoco queda al sur.',
      outcome: [
        'Hacia el 5 de agosto sus hombres desembarcan en la península. Que se sepa, ningún europeo había pisado antes América del Sur. La gente es amable, vive en buenas casas y lleva oro y perlas. Él se lleva a seis.',
        'Tanta agua necesita una tierra inmensa. Escribe al rey y a la reina sobre «estas tierras tan grandes, que son otro mundo». Luego se le ocurre otra cosa. La Biblia dice que del Paraíso terrenal sale un gran río, y todos dicen que está al final de Oriente. Quizá esté cerca de él.',
      ],
      place:
        'Seguro que fue este golfo. Se discute dónde exactamente desembarcaron los primeros hombres en la península.',
    },
    'santo-domingo': {
      name: 'Santo Domingo, República Dominicana',
      title: 'Santo Domingo',
      source: 'Agosto de 1498 – octubre de 1500',
      summary: 'Al virrey de las Indias le ponen cadenas y lo mandan a casa.',
      story: [
        'Su hermano Bartolomé ha trasladado la colonia a la costa sur de La Española. Cuando llega Colón, medio ciego por el mal de ojos, buena parte de los colonos se ha rebelado.',
        'No consigue poner orden. Da tierras a los rebeldes, y a los taínos que viven en ellas para que se las trabajen. A otros los manda ahorcar. Con cada barco llegan quejas a España, y la corte envía a un juez, Francisco de Bobadilla.',
      ],
      quest:
        '**Encuentra Santo Domingo**, la nueva capital de la colonia, en la desembocadura de un río.',
      hint: 'Está en la costa sur de La Española, y hoy es la capital de la República Dominicana.',
      outcome: [
        'Cuando Bobadilla entra en el puerto, en agosto de 1500, hay cuerpos colgados en la horca. Se instala en la casa del almirante y manda encadenar a los tres hermanos. No cuesta encontrar testigos.',
        'En el mar, el capitán se ofrece a quitarle las cadenas. Según su hijo, Colón se niega: solo el rey y la reina pueden hacerlo. Lo hacen, y se avergüenzan. Pero nunca volverá a gobernar.',
      ],
      place:
        'Seguro: la ciudad nunca se ha movido mucho. Al principio estaba en la otra orilla del río.',
    },
    hurricane: {
      name: 'Santo Domingo, República Dominicana',
      title: 'El puerto cerrado',
      source: '29 de junio de 1502',
      summary:
        'Avisa de un huracán y nadie le cree. Una flota de unos treinta barcos se hace a la mar.',
      story: [
        'Tiene más de 50 años y está enfermo. Con cuatro barcos viejos puede salir una vez más, a buscar un paso hacia la India. Su hijo Hernando, de 13 años, va a bordo. Hay una orden estricta: no debe desembarcar en su propia colonia.',
        'Pero uno de los barcos apenas puede navegar, y él ve las señales de una gran tormenta. Así que fondea ante el mismo puerto donde lo encadenaron, pide refugio y avisa al gobernador de que no deje salir su flota.',
      ],
      quest: '**Encuentra el puerto que tiene cerrado**. Ya has estado aquí.',
      hint: 'Es la capital que fundó su hermano, en la costa sur de La Española.',
      outcome: [
        'El gobernador Ovando se niega, y la gente se ríe del profeta. La flota sale hacia España, cargada de oro. A los dos días golpea el huracán. Se hunden unos veinte barcos con cerca de 500 personas. Entre ellas, Bobadilla y un cacique cautivo, Guarionex.',
        'Colón se ha refugiado junto a la costa, y sus cuatro barcos sobreviven. De la gran flota solo uno llega a España, según cuentan: el que lleva su propio oro. Sus enemigos dicen que la tormenta la llamó él.',
      ],
      place:
        'Seguro: lo cuenta en su carta desde Jamaica. Aguantó la tormenta un poco más al oeste.',
    },
    guanaja: {
      name: 'Guanaja, Honduras',
      title: 'La isla de Pinos',
      source: '30 de julio de 1502',
      summary:
        'Pasa una canoa larga como una galera, llena de cosas que nadie tiene en las islas.',
      story: [
        'Las corrientes lo llevan por el mar hasta una pequeña isla con bosque, no lejos de una costa alta. Le pone el nombre de sus pinos.',
        'Entonces llega una canoa, hecha de un solo tronco y larga como una galera. Reman veinticinco hombres. En medio, bajo un techo de hojas de palma, va sentado un hombre con sus mujeres e hijos.',
      ],
      quest:
        '**Encuentra la isla de Pinos**, una de las islas de la Bahía, frente a la costa norte de Honduras.',
      hint: 'Es la más oriental de las tres grandes, más allá de Roatán, de unos 15 km de largo.',
      outcome: [
        'Va cargada de telas de algodón de colores, hachas y cascabeles de cobre, espadas de madera con filo de piedra, cerveza de maíz y unas almendras pardas que deben de ser valiosas, porque todos se agachan cuando se cae una. Son granos de cacao, que sirven de moneda. Que se sepa, ningún europeo los había visto antes.',
        'Los mercaderes eran quizá mayas, y hablan de un país rico en el oeste. Si los hubiera seguido, tal vez habría encontrado las ciudades de México. Pero él busca un estrecho. Toma lo que le gusta, se queda con un anciano como guía y vira al este.',
      ],
      place:
        'Casi seguro: su hijo describe la isla, y los mapas pronto la sitúan aquí.',
    },
    gracias: {
      name: 'Cabo Gracias a Dios, Nicaragua y Honduras',
      title: 'El cabo que da gracias',
      source: '12 de septiembre de 1502',
      summary:
        'Tras semanas de lluvia y truenos la costa gira por fin al sur, y el viento también.',
      story: [
        'A lo largo del continente navega contra el viento, la corriente y la lluvia. «No vi el sol ni estrellas», escribe. Las velas están rasgadas, los hombres se confiesan unos a otros y esperan el fin del mundo.',
        'Está tan enfermo que manda desde una pequeña cabina construida en cubierta. Lo que más le duele es ver a su hijo en todo esto. Pero el muchacho anima a los demás, «como si hubiera navegado ochenta años».',
      ],
      quest:
        '**Encuentra el cabo por el que dio gracias a Dios**, donde la costa de América Central gira bruscamente al sur.',
      hint: 'Está en la desembocadura del río Coco, en la frontera entre Honduras y Nicaragua.',
      outcome: [
        'El 12 de septiembre doblan un cabo bajo, y de pronto tienen el viento a favor. Él da gracias a Dios, y le pone ese nombre al cabo.',
        'Ahora sigue la costa hacia el sur, por las actuales Nicaragua y Costa Rica. La gente lleva discos de oro al cuello. Le hablan de una tierra rica junto al mar, a nueve días de camino por las montañas. Desde allí, calcula, solo hay diez días hasta el Ganges. Ese mar era probablemente el Pacífico.',
      ],
      place: 'Seguro: el cabo aún tiene ese nombre.',
    },
    portobelo: {
      name: 'Portobelo, Panamá',
      title: 'Portobelo',
      source: 'Noviembre de 1502',
      summary: 'Un puerto hermoso, a 70 km del Pacífico. Nunca lo sabrá.',
      story: [
        'El 2 de noviembre entra en una bahía tan buena, con campos y casas alrededor, que la llama «puerto bello». La lluvia lo retiene allí una semana.',
        'Avanza un poco más al este y da la vuelta. Entonces empieza la peor tormenta de su vida. «Ojos nunca vieron la mar tan alta, fea y hecha espuma.» El cielo arde como un horno día y noche.',
      ],
      quest:
        '**Encuentra Portobelo**, una bahía profunda en la costa caribeña de Panamá.',
      hint: 'Está a unos 30 km al noreste de Colón, donde hoy empieza el canal de Panamá.',
      outcome: [
        'Durante un mes el viento lo lleva de un lado a otro de esta costa, hasta después de Navidad.',
        'Aquí no hay ningún estrecho. Pero el otro océano está a solo 70 km. En 1513 Vasco Núñez de Balboa cruzará las montañas y lo verá. Más tarde saldrá de esta bahía el oro del Perú.',
      ],
      place: 'Seguro: el pueblo ha conservado el nombre que él dio a la bahía.',
    },
    belen: {
      name: 'Río Belén, Panamá',
      title: 'Belén',
      source: 'Enero – abril de 1503',
      summary:
        'Construye un pueblo junto a un río lleno de oro, y captura al rey de quien es la tierra.',
      story: [
        'El 6 de enero, día de Reyes, encuentra refugio en un río y lo llama Belén. Esto es Veragua, la tierra del oro. En dos horas sus hombres recogen oro entre las raíces de los árboles.',
        'Decide dejar aquí a su hermano con 80 hombres y manda construir casas. El rey de la tierra, a quien los españoles llaman el Quibián, los observa. «Bien sabía que no había de durar la concordia», escribe Colón. Al fin y al cabo, le había tomado la tierra.',
      ],
      quest:
        '**Encuentra Belén**, un río pequeño en la salvaje costa caribeña de Panamá.',
      hint: 'Desemboca al oeste de Colón, a unos 110 km, donde aún hoy apenas hay carreteras.',
      outcome: [
        'Su capitán Diego Méndez descubre que se están reuniendo guerreros. Así que los españoles apresan al Quibián en su propia casa, con su familia. Esa noche salta de la barca, atado como está, y escapa. Algunos de los otros cautivos se quitan la vida en la bodega de un barco.',
        'Luego ataca. Matan a una docena de hombres en una barca, y el pueblo no se puede defender. Colón está mar adentro, con fiebre, y oye una voz del cielo. En Pascua embarca a los demás y deja atrás un barco, comido por los gusanos.',
      ],
      place:
        'Casi seguro: el río ha conservado el nombre. No se han encontrado los restos del pueblo.',
    },
    jamaica: {
      name: 'Saint Ann’s Bay, Jamaica',
      title: 'Santa Gloria',
      source: 'Junio de 1503 – junio de 1504',
      summary:
        'Varado un año con barcos podridos, se vale de un eclipse de luna para conseguir comida.',
      story: [
        'La broma, un molusco que come madera, ha agujereado los cascos hasta dejarlos como panales. Los hombres achican día y noche, también con ollas y calderos. El 25 de junio de 1503 vara sus dos últimos barcos en la playa de una bahía de Jamaica, uno junto al otro.',
        'Por aquí no pasa nunca ningún barco. Diego Méndez sale hacia La Española en canoa, por 200 km de mar abierto. En la playa se amotina la mitad de los hombres. Los taínos llevan meses alimentándolos, y ya están hartos.',
      ],
      quest:
        '**Encuentra la bahía de Santa Gloria**, en medio de la costa norte de Jamaica.',
      hint: 'Está al oeste de Ocho Ríos, en la parroquia que lleva el nombre de santa Ana.',
      outcome: [
        'Colón tiene un almanaque que anuncia un eclipse de luna para el 29 de febrero de 1504. Reúne a los jefes: su Dios está enojado y les quitará la luna. Cuando se vuelve oscura y roja, llegan corriendo con comida y le suplican que rece por ellos.',
        'Méndez ha llegado a La Española, pero el gobernador Ovando lo hace esperar meses. Hasta pasado un año no los rescatan. De los 147 hombres que salieron de España, 110 siguen vivos.',
      ],
      place:
        'Casi seguro: España fundó aquí su primera ciudad de Jamaica en 1509. Se han buscado los dos barcos, sin encontrarlos.',
    },
    valladolid: {
      name: 'Valladolid, España',
      title: 'Valladolid',
      source: '20 de mayo de 1506',
      summary:
        'Muere en España, reclamando todavía todo lo que le prometieron.',
      story: [
        'Volvió en noviembre de 1504. Tres semanas después murió la reina Isabel, que había creído en él. Ahora sigue al rey Fernando de ciudad en ciudad en una mula, enfermo de dolores en las articulaciones, pidiendo los títulos que le prometieron.',
        'El rey es amable y no le da nada. España ya no lo necesita.',
      ],
      quest:
        '**Encuentra Valladolid**, donde se aloja la corte, en el corazón de Castilla la Vieja.',
      hint: 'Está junto al río Pisuerga, a unos 160 km al noroeste de Madrid.',
      outcome: [
        'Muere aquí el 20 de mayo de 1506, a los 54 años más o menos. Que se sepa, seguía creyendo que había estado en Asia.',
        'Su cuerpo siguió viajando: a Sevilla, a Santo Domingo, a La Habana y otra vez a Sevilla. Las pruebas de ADN apoyan que unos huesos de su catedral son los suyos. Santo Domingo dice que también lo tiene.',
      ],
      place:
        'Seguro: su último testamento se firmó aquí la víspera. No se sabe en qué casa murió.',
    },
  },
}
