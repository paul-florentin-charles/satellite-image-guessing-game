import type { ScenarioTexts } from '../scenario.ts'
import type { TeachStop } from './stops.ts'

export const es: ScenarioTexts<TeachStop> = {
  title: 'Barbanegra, pirata',
  dates: '1716–1718',
  summary:
    'Durante dos años, Edward Teach asalta barcos desde el Caribe hasta Filadelfia, y exige a toda una ciudad un cofre de medicinas como rescate. Sigue al pirata a través de los documentos y mira cómo nace la leyenda.',
  intro: [
    'En 1717 un nombre empieza a aparecer en cartas y periódicos de todo el Caribe y la costa americana: Teach, Thatch o Tach, un pirata con una barba negra larguísima. Poco más de un año después está muerto.',
    'Casi todo lo que se cuenta de él viene de un solo libro, la Historia general de los piratas, impreso en Londres en 1724. Se lee muy bien, y no siempre dice la verdad. Pero también hay testigos: capitanes a los que robó, marineros que sirvieron con él, gobernadores que lo temían.',
    'Síguelo de un lugar a otro. Encuentra en el mapa adónde te lleva cada parte de la historia y mira cómo crece la ruta, con un color para cada capítulo. Cada parada te dice quién lo cuenta y hasta qué punto es seguro. Las fechas son las del calendario inglés de la época, once días por detrás del nuestro.',
  ],
  ending: [
    'Teach fue pirata unos dos años. Ningún documento muestra que matara a nadie antes de su último combate. Sí robó, quemó, amenazó y azotó, y tomó y vendió personas como parte del botín. Su barba negra hacía buena parte del trabajo: las tripulaciones se rendían al verla.',
    'Poco después de su muerte, Benjamin Franklin, un chico de unos trece años, vendió una canción sobre él en las calles de Boston. Luego llegó el libro de 1724, con las mechas encendidas bajo el sombrero, las catorce esposas y el tesoro que solo él y el diablo podían encontrar. Ningún testigo habla de ello, y nadie ha encontrado jamás un tesoro enterrado.',
    'Su barco, en cambio, sí apareció. En 1996 unos buceadores dieron con un montón de cañones y anclas frente a la costa de Carolina del Norte. Desde entonces se han sacado cientos de miles de objetos: cañones todavía cargados, instrumentos médicos, granos de oro y trozos de un libro de viajes por mar que alguien había metido en un cañón.',
  ],
  travellers: [
    'Con otros piratas, 1716–1717',
    'Un barco propio, invierno de 1717',
    'La flota, primavera de 1718',
    'El perdón y la muerte, 1718',
  ],
  stops: {
    'port-royal': {
      name: 'Port Royal, Jamaica',
      title: 'Port Royal',
      source: 'Antes de 1716',
      summary:
        'Nadie sabe de dónde viene. El rastro empieza en un puerto de corsarios.',
      story: [
        '¿Quién era? El libro de 1724 dice que nació en Bristol, en Inglaterra. Un periódico dice que antes navegaba como segundo de a bordo desde Filadelfia. En nuestros días, un historiador encontró entre la gente acomodada de Jamaica una familia Thache, con un hijo llamado Edward. Nada de esto está demostrado. Hasta su nombre se escribe de una docena de maneras.',
        'El libro dice también que sirvió en barcos corsarios de Jamaica durante la guerra de Sucesión española. Robaban barcos españoles y franceses con la bendición de la Corona. En 1713 llegó la paz, y miles de marineros que sabían tomar un barco se quedaron sin trabajo.',
      ],
      quest:
        '**Encuentra Port Royal**, el viejo puerto de los corsarios, en la punta de una larga lengua de arena al sur de Jamaica.',
      hint: 'La lengua de arena cierra el puerto de Kingston, la capital. El aeropuerto también está en ella.',
      outcome: [
        'Port Royal había sido la ciudad más rica y salvaje del Caribe inglés, hasta que en 1692 un terremoto mandó la mayor parte al fondo del mar en pocos minutos.',
        'Lo que los marineros habían hecho en la guerra bajo una bandera, muchos siguieron haciéndolo sin ella.',
      ],
      place:
        'Incierto: solo el libro de 1724 dice que salía de Jamaica, y no nombra ningún puerto. Port Royal era el habitual de los corsarios.',
    },
    nassau: {
      name: 'Nasáu, Bahamas',
      title: 'Nasáu',
      source: 'Finales de 1716 – primavera de 1717',
      summary:
        'Un puerto sin gobernador se convierte en la capital de los piratas.',
      story: [
        'Las Bahamas pertenecen a Inglaterra, pero nadie las gobierna. El puerto es demasiado poco profundo para los grandes barcos de guerra, y la ruta más transitada de los españoles pasa cerca. Cientos de piratas se han instalado aquí en tiendas y chozas.',
        'Uno de sus jefes es Benjamin Hornigold. A finales de 1716, dice el libro, toma a Teach bajo su protección y le da una balandra capturada.',
      ],
      quest:
        '**Encuentra Nasáu**, el nido de los piratas, en la costa norte de una pequeña isla de las Bahamas.',
      hint: 'La isla se llama Nueva Providencia. Está entre la larga Andros, al oeste, y la delgada Eleuthera, al este. Hoy la ciudad es la capital del país.',
      outcome: [
        'En julio de 1717, un capitán que había naufragado en estas islas escribe a Londres que cinco piratas han hecho de este puerto su lugar de reunión. Uno de ellos es «Thatch, una balandra, 6 cañones y unos 70 hombres». Es la primera vez que su nombre aparece por escrito.',
        'Un año después llega un gobernador con barcos de guerra y un perdón del rey. Se llama Woodes Rogers. Para entonces Teach hace tiempo que se ha ido.',
      ],
      place:
        'Seguro: la carta de 1717 lo nombra a él y al puerto. Lo que hizo antes solo se conoce por el libro.',
    },
    'cape-charles': {
      name: 'Cabo Charles, Virginia',
      title: 'Cabo Charles',
      source: 'Hacia el 29 de septiembre de 1717',
      summary: 'Los piratas buscan el vino. El resto se va al fondo.',
      story: [
        'En verano los piratas van al norte, donde el mar es más fresco y abundan los mercaderes. Teach sube por la costa americana con su contramaestre, William Howard. Es el segundo hombre de a bordo: reparte la comida y el botín.',
        'Cerca de la entrada de la gran bahía de Virginia se topan con una balandra llamada Betty.',
      ],
      quest:
        '**Encuentra el cabo Charles**, a la entrada de una gran bahía de la costa este de Estados Unidos.',
      hint: 'Es la punta sur de la larga península entre la bahía de Chesapeake y el Atlántico. Norfolk queda al otro lado del agua.',
      outcome: [
        'Se llevan unos toneles de vino de Madeira y algunas mercancías más. Luego hunden la Betty con todo lo que queda dentro.',
        'Lo sabemos por la acusación contra Howard, un año después. Se había instalado en Virginia como si nada, con dos personas esclavizadas que había tomado de otros barcos.',
      ],
      place:
        'Casi seguro: la acusación dice «cerca del cabo Charles», el 29 de septiembre o por esas fechas.',
    },
    delaware: {
      name: 'Bahía de Delaware, Estados Unidos',
      title: 'Bahía de Delaware',
      source: 'Octubre de 1717',
      summary:
        'Un caballero en bata pasea por la cubierta, y Teach manda en su barco.',
      story: [
        'En octubre los barcos que van a Filadelfia llegan uno tras otro, y casi todos cuentan la misma historia. Frente a la bahía los detuvo una balandra, la Revenge, con 12 cañones y 150 hombres. Su capitán se llama Teach.',
        'Su dueño también está a bordo. Stede Bonnet, un rico hacendado de Barbados, se compró un barco para hacerse pirata. No sabe nada del mar. Malherido en un combate con un barco de guerra español, ahora pasea en bata, dice el periódico, «y luego vuelve a sus libros, de los que tiene una buena biblioteca a bordo».',
      ],
      quest:
        '**Encuentra la entrada de la bahía de Delaware**, el camino del océano a Filadelfia.',
      hint: 'Está en la costa este de Estados Unidos, entre el cabo May, en Nueva Jersey, al norte, y el cabo Henlopen, al sur.',
      outcome: [
        'Un barco lleva 150 pasajeros, muchos de ellos gente pobre que ha vendido años de su trabajo a cambio del viaje. A otro, Teach le quita el mástil, las anclas, los cables y el dinero. El 22 de octubre roba al Robert y al Good Intent.',
        'Los barcos del rey están lejos. Cuando llega el frío, los piratas ponen rumbo al sur.',
      ],
      place:
        'Seguro: el periódico de Boston publicó las noticias de Filadelfia a las pocas semanas, y la acusación contra Howard nombra esta bahía.',
    },
    martinique: {
      name: 'Martinica',
      title: 'Martinica',
      source: '17 de noviembre de 1717 (28 de noviembre en Francia)',
      summary:
        'Un barco francés con 455 cautivos a bordo casi ha llegado cuando aparecen dos balandras.',
      story: [
        'La Concorde, de Nantes, es un barco negrero. En Ouidah, en la costa de África occidental, su capitán, Pierre Dosset, compró a 516 personas. En las ocho semanas de travesía han muerto 61 de ellas, y 16 tripulantes. Otros 36 marineros están en cama, enfermos de escorbuto y disentería.',
        'El barco está a menos de doscientos kilómetros de la isla francesa donde van a vender a los cautivos. Entonces se le acercan dos balandras llenas de hombres armados.',
      ],
      quest:
        '**Encuentra Martinica**, la isla francesa a la que iba La Concorde.',
      hint: 'Está en las Antillas Menores, la cadena de islas del borde oriental del Caribe, entre Dominica, al norte, y Santa Lucía, al sur. Sigue siendo francesa.',
      outcome: [
        'Los piratas disparan dos veces, con cañones y mosquetes. A Dosset casi no le queda nadie que pueda pelear, y se rinde.',
        'La administración de la isla escribe a París que las dos balandras las mandaba «Edouard Titche, inglés». A Hornigold, al que el libro de 1724 sitúa aquí, no se le menciona. Teach tiene ahora un barco de verdad.',
      ],
      place:
        'Casi seguro: la carta francesa da la latitud y 60 millas desde Martinica. Ocurrió, pues, en alta mar, al este, y el mapa muestra la tierra más cercana.',
    },
    bequia: {
      name: 'Bequia, San Vicente y las Granadinas',
      title: 'Bequia',
      source: 'Finales de noviembre de 1717',
      summary:
        'En una isla pequeña los piratas cambian de barco, y 455 personas son solo una parte de la carga.',
      story: [
        'Los piratas llevan La Concorde a una isla pequeña con una bahía resguardada. Dejan en tierra a la tripulación, y también a los cautivos.',
        'El grumete, Louis Arot, les dice que los oficiales han escondido polvo de oro. Registran a todos y lo encuentran. El chico y tres marineros se unen a ellos por voluntad propia. Otros diez tienen que ir a la fuerza, entre ellos los tres cirujanos, los carpinteros y el cocinero.',
      ],
      quest: '**Encuentra Bequia**, una isla pequeña del sudeste del Caribe.',
      hint: 'Es la primera y la mayor de las Granadinas, a solo 15 km al sur de San Vicente.',
      outcome: [
        'Teach se queda con el barco grande y lo llama Queen Anne’s Revenge, la Venganza de la Reina Ana. Nadie sabe por qué. La reina Ana llevaba tres años muerta, y algunos a quienes no les gustaba el nuevo rey Jorge brindaban por la familia de ella. A los franceses les deja su balandra más pequeña. Ellos la llaman Mauvaise Rencontre, Mal Encuentro.',
        'En dos viajes, Dosset lleva a los africanos a Martinica de todos modos, y allí los venden. Algunos se quedaron probablemente con los piratas. Siete meses después, un testigo cuenta sesenta hombres negros en la balandra de Teach. Si eran sus marineros o sus esclavos, no lo dice.',
      ],
      place:
        'Seguro: Dosset y su teniente nombraron la isla cuando volvieron a Francia.',
    },
    'saint-vincent': {
      name: 'San Vicente, San Vicente y las Granadinas',
      title: 'San Vicente',
      source: 'Finales de noviembre de 1717',
      summary:
        'Azotan a un capitán para que diga dónde está su dinero. Luego arde su barco.',
      story: [
        'El primero en toparse con el nuevo buque insignia es el Great Allen, un barco grande que va de Barbados a Jamaica. Su capitán es Christopher Taylor.',
        'Los piratas están seguros de que esconde dinero. Lo encadenan durante un día y lo azotan para que hable.',
      ],
      quest:
        '**Encuentra San Vicente**, una isla montañosa con un volcán, en el sudeste del Caribe.',
      hint: 'Está entre Santa Lucía, al norte, y las pequeñas Granadinas, al sur, al oeste de Barbados.',
      outcome: [
        'Se llevan la plata y una copa finísima que después irán enseñando. Luego prenden fuego al barco y dejan a la tripulación en tierra.',
        'El libro de 1724 añade que un barco de guerra británico, el Scarborough, lo atacó pocos días después y tuvo que desistir tras horas de combate. En los papeles de la marina no se ha encontrado nada parecido, y probablemente nunca ocurrió.',
      ],
      place:
        'Probable: el periódico dice «en Santa Lucía o San Vicente, o cerca», y el libro dice San Vicente.',
    },
    'saint-kitts': {
      name: 'San Cristóbal, San Cristóbal y Nieves',
      title: 'San Cristóbal',
      source: 'Hacia el 30 de noviembre de 1717',
      summary:
        'Un barco lleno de azúcar se hunde delante de una fortaleza inglesa.',
      story: [
        'Los piratas suben hacia el norte de isla en isla. En la costa de Guadalupe se apoderan de un barco cargado de azúcar blanco.',
        'En alta mar, un bote rema hacia dos barcos grandes para pedir cartas de casa. Justo a tiempo, los marineros ven una calavera en la popa.',
      ],
      quest:
        '**Encuentra San Cristóbal**, una isla con forma de renacuajo en el nordeste del Caribe.',
      hint: 'En inglés se llama Saint Kitts. Está al noroeste de la redonda Nieves, con la que hoy forma un país, y al oeste de Antigua.',
      outcome: [
        'Bajo Brimstone Hill, la fortaleza de la isla, hunden el barco del azúcar. El gobernador de las islas inglesas se entera poco después. Manda «un tal capitán Teatch», escribe, y «se dice que tiene mujer e hijos en Londres». Han «cometido muchísimas barbaridades».',
        'Es la única vez que alguien de su tiempo menciona una familia. Nadie ha encontrado nunca rastro de ella.',
      ],
      place:
        'Casi seguro: el gobernador escribió que hundieron el barco «justo bajo Brimstone Hill».',
    },
    vieques: {
      name: 'Vieques, Puerto Rico',
      title: 'Isla de los Cangrejos',
      source: '5 de diciembre de 1717',
      summary:
        'Un capitán que pierde su ganado nos da la única descripción de alguien que lo conoció.',
      story: [
        'Henry Bostock lleva vacas y cerdos en su balandra Margaret cuando un barco grande y una balandra lo detienen. Tiene que subir a bordo.',
        'Durante unas ocho horas lo ve todo: 36 cañones, unos 300 hombres, muchísima plata. Los piratas le quitan los animales, las armas, los libros y los instrumentos, pero no le hacen daño.',
      ],
      quest:
        '**Encuentra la isla de los Cangrejos**, como llamaban los ingleses a una isla larga y estrecha al este de Puerto Rico.',
      hint: 'Mide unos 30 km de largo y pertenece a Puerto Rico. La isla principal está a unos 15 km al oeste, y las islas Vírgenes empiezan al este.',
      outcome: [
        'Dos semanas después, Bostock cuenta su historia bajo juramento. El capitán, dice, es «un hombre alto y flaco con una barba muy negra que llevaba muy larga». Eso es todo. No vio mechas encendidas ni cintas.',
        'También les dijo a los piratas que se esperaba un perdón del rey para ellos. «Parecieron hacer poco caso». Uno de sus propios marineros, Robert Bibby, se quedó con ellos por voluntad propia.',
      ],
      place:
        'Casi seguro: Bostock dijo «frente a Crab Island», y que los piratas preguntaban por los mercaderes de la costa de Puerto Rico. Así llamaban los ingleses a Vieques.',
    },
    samana: {
      name: 'Bahía de Samaná, República Dominicana',
      title: 'Bahía de Samaná',
      source: 'Invierno de 1717–1718',
      summary: 'Habla de un tesoro español y desaparece durante tres meses.',
      story: [
        'Los piratas le contaron a Bostock lo que planeaban. Primero quieren ir a La Española, la gran isla, para carenar su barco.',
        'Después piensan acechar a los barcos españoles que vienen de La Habana pasada la Navidad, con la paga de todos los soldados de las islas.',
      ],
      quest:
        '**Encuentra la bahía de Samaná**, una bahía larga y resguardada en el este de La Española.',
      hint: 'Está en la costa nordeste de la República Dominicana, al sur de una península estrecha y montañosa. En invierno vienen aquí las ballenas jorobadas.',
      outcome: [
        'Si estuvo aquí, no dejó rastro. Unos barcos de guerra británicos lo buscaron, y solo oyeron que dos piratas habían «bajado por el lado norte de La Española». El dinero español parece que llegó sin problemas.',
        'Ningún documento vuelve a mencionarlo hasta finales de marzo. ¿Visitó Jamaica? ¿Pasó el invierno reparando el barco? Nadie lo sabe.',
      ],
      place:
        'Incierto: esto es solo adonde se decía que iba. El camino de aquí a la parada siguiente también es una suposición.',
    },
    turneffe: {
      name: 'Islas Turneffe, Belice',
      title: 'Turneffe',
      source: '4 o 5 de abril de 1718',
      summary:
        'Una balandra toma a los piratas por amigos, y se une a la flota.',
      story: [
        'David Herriot ha salido de Jamaica con su balandra Adventure a buscar madera. Cerca de un anillo de islas bajas ve un barco fondeado y cree que es un capitán al que conoce. Luego ve también dos balandras, las toma por españolas y da media vuelta.',
        'Demasiado tarde. Suena un cañonazo, y la Revenge sale tras él con la bandera negra al viento.',
      ],
      quest:
        '**Encuentra Turneffe**, un gran atolón frente a la costa de Centroamérica, cubierto de manglares.',
      hint: 'Está en el Caribe, a unos 40 km al este de la Ciudad de Belice, delante del segundo arrecife de coral más grande del mundo.',
      outcome: [
        'Teach se queda con la Adventure, y con Herriot. Israel Hands pasa a ser su capitán.',
        'En el barco grande Herriot conoce a Stede Bonnet, que ya no manda nada. Seis meses después cuenta todo esto ante un tribunal, con la esperanza de salvar la vida. Mucho de lo que sabemos de esta primavera viene de él.',
      ],
      place:
        'Seguro: Herriot nombró las islas bajo juramento, «a unas diez leguas de la bahía de Honduras».',
    },
    honduras: {
      name: 'Costa de Belice',
      title: 'Bahía de Honduras',
      source: '8–12 de abril de 1718',
      summary:
        'Un barco se atrevió a responder a los disparos. Teach viene a quemarlo, y explica por qué.',
      story: [
        'En marzo, la Revenge había atacado de noche un barco grande de Boston, el Protestant Caesar. El capitán William Wyer devolvió el fuego durante tres horas, y los piratas tuvieron que dejarlo ir.',
        'Ahora está fondeado ante una costa calurosa y pantanosa, y sus hombres cargan palo de tinte. La mañana del 8 de abril aparecen cinco barcos. Dos llevan banderas negras con calaveras, y tres, banderas rojas.',
      ],
      quest:
        '**Encuentra la costa donde los ingleses cortaban palo de tinte**, en el oeste de la bahía de Honduras.',
      hint: 'Está en Centroamérica, en el Caribe, donde termina la costa de México. El pequeño país que hay hoy allí es el único de la región cuya lengua oficial es el inglés.',
      outcome: [
        'Cuando los hombres de Wyer saben quién es, reman todos a tierra. Tres días después Teach manda llamar al capitán y promete no hacerle daño. Cumple su palabra. Hicieron bien en huir, dice, porque sus hombres se lo habrían hecho pagar caro.',
        'Pero tiene que quemar el barco. En Boston ahorcaron a seis piratas, así que quema todo lo que venga de allí. Al día siguiente el Protestant Caesar arde. También quema una de las balandras, y deja ir a tres.',
      ],
      place:
        'Incierto dentro de esta costa: Herriot y Wyer nombran la bahía, pero no el fondeadero. Los cortadores de palo trabajaban en los ríos del Belice actual.',
    },
    'grand-cayman': {
      name: 'Gran Caimán, Islas Caimán',
      title: 'Gran Caimán',
      source: 'Abril de 1718',
      summary: 'Hasta un barco de tortugas merece una parada.',
      story: [
        'Más de trescientos hombres tienen que comer. La flota navega hacia el este y pasa junto a una isla llana donde casi no vive nadie.',
        'Pero sus playas son famosas. Miles de tortugas vienen a poner sus huevos. Los barcos se las llevan vivas, tumbadas boca arriba: carne que se conserva durante semanas.',
      ],
      quest:
        '**Encuentra Gran Caimán**, una isla llana en medio del Caribe occidental.',
      hint: 'Está al sur de Cuba y a unos 300 km al noroeste de Jamaica. Una laguna ancha y poco profunda ocupa su lado norte.',
      outcome: [
        'Aquí roban «un pequeño barco de tortugas», dice Herriot. No gasta ni una palabra más en ello.',
        'La vida de un pirata era sobre todo eso. Pocos barcos llevaban oro. Lo que querían las tripulaciones era comida, cabos, velas, ron, herramientas y un médico.',
      ],
      place:
        'Seguro: tanto Herriot como el libro de 1724 nombran la isla. Qué fue del barco de tortugas, no se sabe.',
    },
    havana: {
      name: 'La Habana, Cuba',
      title: 'La Habana',
      source: 'Finales de abril de 1718',
      summary:
        'Cerca del puerto más fuerte de los españoles recoge una balandra pequeña, su último barco.',
      story: [
        'Toda la plata de México y Perú pasa por este puerto antes de cruzar el océano. Tres castillos lo guardan, y hasta una flota de piratas mantiene la distancia.',
        'Teach pasa de largo. Pero no se va con las manos vacías.',
      ],
      quest:
        '**Encuentra La Habana**, el puerto donde se reunían los barcos del tesoro españoles.',
      hint: 'Es la capital de Cuba, en la costa noroeste de la isla. La entrada de su puerto redondo es larga y estrecha.',
      outcome: [
        'Cerca de la ciudad la flota gana una pequeña balandra española. «La encontraron vacía», dice Herriot. La tomaron por la fuerza, dice la acusación contra Howard. No es gran cosa, y lleva unos ocho cañones.',
        'Teach manda ahora cuatro barcos. En ocho semanas perderá los dos más grandes. En la pequeña balandra española es donde morirá.',
      ],
      place:
        'Casi seguro: Herriot dice «cerca de La Habana», y la acusación, «cerca de la isla de Cuba».',
    },
    wrecks: {
      name: 'Vero Beach, Florida',
      title: 'Los pecios españoles',
      source: 'Mayo de 1718',
      summary:
        'Aquí la plata está bajo muy poca agua. Ella atrajo a los piratas a estos mares.',
      story: [
        'Una noche de julio de 1715, un huracán arrojó contra la costa toda una flota española cargada de tesoros. Se perdieron once barcos, y se ahogaron unas mil personas. Cofres llenos de monedas de plata quedaron esparcidos entre las olas.',
        'Los españoles mandaron buzos. Luego llegaron aventureros de todas partes, robaron a los buzos y bucearon ellos mismos. Muchos de los piratas de Nasáu empezaron así.',
      ],
      quest:
        '**Encuentra los pecios españoles**, en la larga y recta costa este de Florida.',
      hint: 'Están a unos 200 km al norte de Miami, al sur del cabo Cañaveral. Todavía hoy este tramo se llama la Costa del Tesoro.',
      outcome: [
        'Los piratas paran aquí de camino al norte. Si aún encontraron algo después de tres años, nadie lo dice.',
        'Las monedas siguen apareciendo en la playa tras las tormentas. Y de camino a Carolina la flota toma tres barcos más.',
      ],
      place:
        'Probable: Herriot habla de los «pecios de Bahama». La mayoría de los historiadores cree que son los barcos de 1715. Están repartidos a lo largo de unos 50 km de costa.',
    },
    charleston: {
      name: 'Charleston, Carolina del Sur',
      title: 'Charles Town',
      source: 'Finales de mayo de 1718',
      summary:
        'Con cuatro barcos cierra el puerto de toda una ciudad. Su precio: un cofre de medicinas.',
      story: [
        'La ciudad más grande al sur de Filadelfia acaba de pasar una guerra terrible contra los yamasee. No tiene ningún barco de guerra. A finales de mayo, cuatro barcos piratas echan el ancla frente al puerto. Primero toman el bote del práctico, y luego cada barco que entra o sale, ocho o nueve en una semana.',
        'Uno de ellos es el Crowley, que va a Londres con algunas de las personas más conocidas de la ciudad. Teach manda a tierra a un pasajero con un mensaje. Si no llega un cofre de medicinas, enviará al gobernador las cabezas de sus prisioneros.',
      ],
      quest:
        '**Encuentra Charles Town**, como se llamaba entonces, un puerto de la costa de Carolina del Sur.',
      hint: 'Está en una punta de tierra donde se juntan dos ríos, más o menos a medio camino entre Savannah y el cabo Fear. Más tarde, en su puerto se hicieron los primeros disparos de la guerra de Secesión.',
      outcome: [
        'Mientras el consejo delibera, los piratas que trajeron el mensaje se pasean por las calles, y nadie se atreve a tocarlos. El cofre se envía. Teach deja ir a todos, sin dinero y «casi desnudos», como se queja el gobernador.',
        'A todos no. De un barco que viene de Angola se lleva a catorce de las personas esclavizadas que iban a bordo. ¿Y por qué medicinas? Quizá por la sífilis. En los restos de su barco se encontró una jeringa con rastros de mercurio, el remedio de la época.',
      ],
      place:
        'Seguro: el gobernador lo contó a Londres a las pocas semanas, y otros también.',
    },
    beaufort: {
      name: 'Ensenada de Beaufort, Carolina del Norte',
      title: 'Topsail Inlet',
      source: 'Hacia el 10 de junio de 1718',
      summary:
        'El gran barco encalla. ¿Un accidente, o el mejor truco de su vida?',
      story: [
        'Una semana después la flota llega a un paso entre las islas de arena de Carolina del Norte. Las tres balandras se cuelan. El Queen Anne’s Revenge, de mucho más calado, se clava en un banco de arena. Hands acude a sacarlo con la Adventure, y encalla también. Los dos barcos se pierden.',
        'Teach le dice a Bonnet que vaya a ver al gobernador y recoja su perdón. Cuando Bonnet vuelve, Teach se ha ido, con la pequeña balandra española, el botín y los hombres que más le gustan.',
      ],
      quest:
        '**Encuentra Topsail Inlet**, como se llamaba este paso entre las islas en 1718.',
      hint: 'Está en la costa de Carolina del Norte, justo al oeste del cabo Lookout, junto a la ciudad de Morehead City.',
      outcome: [
        'Herriot había pedido que le devolvieran su balandra. En vez de eso lo dejaron en un banco de arena pelado con unos dieciséis más, sin comida y sin bote. Esperaron la muerte dos noches y un día, hasta que Bonnet los rescató.',
        'Todos creían que había encallado el barco a propósito, dice Herriot, para no tener que repartir. El contramaestre de la Revenge también lo juró. Pero ambos hablaban para salvar el cuello. Bonnet volvió a la piratería, lo atraparon y en diciembre lo ahorcaron en Charles Town.',
      ],
      place:
        'Seguro: un capitán de la marina lo comunicó antes de un mes. El pecio hallado aquí en 1996 es casi con certeza ese barco.',
    },
    bath: {
      name: 'Bath, Carolina del Norte',
      title: 'Bath',
      source: 'Junio de 1718',
      summary:
        'El hombre más buscado de la costa se hace ciudadano honrado, por unas semanas.',
      story: [
        'El rey Jorge ha prometido perdonar a todo pirata que se entregue. En rigor, solo vale para los delitos anteriores al 5 de enero. Lo de Charles Town fue en mayo.',
        'Pero Charles Eden, el gobernador de la pobre Carolina del Norte, no mira demasiado de cerca. Teach llega con unos veinte hombres a la ciudad más antigua de la colonia, y consigue su papel.',
      ],
      quest:
        '**Encuentra el pueblo de Bath**, en una ría detrás de la costa de Carolina del Norte.',
      hint: 'Está en la orilla norte del ancho río Pamlico, a unos 80 km de la larga cadena de islas de arena.',
      outcome: [
        'Un tribunal declara incluso que la balandra española robada es suya. La llama Adventure, como la que perdió, y vende su azúcar y sus telas más baratos que los mercaderes.',
        'El libro de 1724 lo casa aquí con una chica de dieciséis años, su decimocuarta esposa, en una boda celebrada por el gobernador. No hay ningún registro de ello. Tampoco de una casa, aunque te enseñen dónde estaba.',
      ],
      place:
        'Casi seguro: muchas cartas dicen que se entregó al gobernador de Carolina del Norte, que vivía cerca de aquí. El día no se conoce.',
    },
    bermuda: {
      name: 'Bermudas',
      title: 'Bermudas',
      source: '22 de agosto de 1718',
      summary: 'La vida honrada se acaba cuando pasan dos barcos franceses.',
      story: [
        'Teach consigue permiso para ir a la isla danesa de Santo Tomás, a pedir una licencia para robar barcos españoles. Así volvería a ser un corsario legal.',
        'Nunca llega. En pleno océano se encuentra con dos barcos franceses que vuelven a casa desde Martinica. Uno va lleno de azúcar y cacao, y el otro, casi vacío.',
      ],
      quest:
        '**Encuentra las Bermudas**, un grupo diminuto de islas solas en el Atlántico. Los barcos franceses estaban al este.',
      hint: 'Están a unos 1000 km al este de la costa de Carolina del Norte, la tierra más cercana, y tienen forma de anzuelo.',
      outcome: [
        'Mete a las dos tripulaciones en el barco vacío y las deja marchar. El lleno se lo lleva a casa. Allí jura que lo encontró a la deriva, sin un alma a bordo y sin papeles.',
        'El tribunal le cree. El libro de 1724 cuenta lo bien que se pagó: sesenta barriles de azúcar para el gobernador, y veinte para su secretario, Tobias Knight.',
      ],
      place:
        'Seguro que fue al este de las Bermudas, el 22 de agosto: se supo en el juicio de su tripulación. A qué distancia, no se dice.',
    },
    ocracoke: {
      name: 'Ocracoke, Carolina del Norte',
      title: 'Ocracoke',
      source: 'Septiembre – noviembre de 1718',
      summary:
        'Azúcar en una tienda, un barco en llamas y un robo nocturno. «Vengo del infierno.»',
      story: [
        'Detrás de una larga isla de arena de los Outer Banks monta su campamento. Los barcos de guerra no pueden seguirlo por aguas tan poco profundas. Una tienda guarda el azúcar y el cacao. El barco francés arde hasta la línea de flotación, para que nadie lo reconozca.',
        'La noche del 14 de septiembre sube remando por el río a visitar a Tobias Knight, con cuatro de sus hombres y regalos: chocolate, azúcar y dulces. A la vuelta ve una barca junto a la orilla.',
      ],
      quest:
        '**Encuentra Ocracoke**, una isla larga y delgada frente a la costa de Carolina del Norte.',
      hint: 'Forma parte de la cadena de islas de arena que hay delante del Pamlico Sound, al sudoeste del cabo Hatteras. El pueblo rodea un pequeño puerto redondo en su extremo sur.',
      outcome: [
        'En la barca van un mercader, William Bell, su hijo y un indígena. Teach pide de beber, luego reclama su espada y exige el dinero. ¿Quién eres?, pregunta Bell. Viene del infierno, dice Teach, y allí se lo va a llevar. Le pega tan fuerte que la espada se rompe. Después se va con el dinero y una copa de plata.',
        'En otoño lo visita otro pirata, Charles Vane, y beben durante días. En Virginia, el gobernador Alexander Spotswood oye que los piratas quieren construir aquí un fuerte. Decide acabar con ello, aunque esta no es su colonia.',
      ],
      place:
        'Seguro: sus propios hombres hablaron del campamento ante el tribunal. Ellos y Bell contaron el robo, que ocurrió río arriba, cerca de Bath.',
    },
    'last-fight': {
      name: 'Teach’s Hole, isla de Ocracoke',
      title: 'El último combate',
      source: '22 de noviembre de 1718',
      summary:
        'Dos balandras sin cañones llegan al amanecer. La mayoría de sus hombres están escondidos bajo cubierta.',
      story: [
        'Spotswood paga dos balandras pequeñas, y la marina pone unos sesenta hombres. Los manda el teniente Robert Maynard. Al anochecer encuentra la Adventure fondeada detrás de la isla. Hay unos veinte hombres a bordo; tienen invitados y beben toda la noche.',
        'Por la mañana las balandras se acercan a remo, pues no hay viento. Teach levanta un vaso. «Condenado sea quien dé o pida clemencia.» Luego dispara todos sus cañones a la vez, cargados de perdigones y hierro viejo. Caen unos veinte marineros.',
      ],
      quest:
        '**Encuentra el lugar del último combate.** Ya conoces la isla. Fue en el canal estrecho de su lado interior, cerca del paso del extremo sur.',
      hint: 'La isla es Ocracoke, en los Outer Banks de Carolina del Norte. Mira justo al sudoeste del pueblo.',
      outcome: [
        'Maynard manda a sus hombres bajo cubierta. Teach ve una cubierta casi vacía y salta a bordo con los suyos. Entonces se abren las escotillas. Luchan cuerpo a cuerpo unos seis minutos, hasta que Teach cae, con cinco balazos y unos veinte cortes en el cuerpo.',
        'En la Adventure, un pirata negro llamado Caesar espera en el pañol de la pólvora con una mecha encendida, con órdenes de hacer volar a todos. Dos prisioneros lo sujetan. Han muerto diez piratas, y más o menos otros tantos hombres del rey. Maynard manda cortar la cabeza de Teach.',
      ],
      place:
        'Seguro: cartas y papeles de la marina nombran este paso. El canal todavía se llama Teach’s Hole, el hoyo de Teach.',
    },
    hampton: {
      name: 'Hampton, Virginia',
      title: 'Hampton',
      source: 'Enero – marzo de 1719',
      summary:
        'Una cabeza en un poste, y un juicio en el que la palabra de cuatro testigos no cuenta.',
      story: [
        'Maynard vuelve a casa con la cabeza colgada del bauprés. Hay por ella una recompensa de cien libras. La ponen en un poste en la desembocadura de un río, como aviso para todo barco que pase.',
        'En marzo juzgan a sus hombres en la capital, Williamsburg. Cuatro de ellos, James Blake, Richard Stiles, James White y Thomas Gates, son negros. Cuentan al tribunal lo del azúcar, el chocolate y la visita nocturna a Tobias Knight.',
      ],
      quest:
        '**Encuentra Hampton**, el puerto de Virginia al que volvió Maynard.',
      hint: 'Está donde el río James desemboca en la bahía de Chesapeake, frente a Norfolk. Es una de las ciudades inglesas más antiguas de América, y al principio se llamaba Kecoughtan.',
      outcome: [
        'Knight se defiende en Carolina del Norte. Esos cuatro «no son más que esclavos negros», dice, y según las leyes y costumbres de América su palabra no vale nada contra un blanco. El consejo lo declara inocente. Para entonces, a los cuatro ya los han ahorcado.',
        'Cuántos murieron con ellos se discute: trece en el libro de 1724, seis según un historiador que leyó los papeles de la marina. A Israel Hands lo indultaron. Tampoco a Spotswood le dieron las gracias. Carolina del Norte lo acusó de entrar por la fuerza en su territorio.',
      ],
      place:
        'Casi seguro en cuanto al regreso. Que la cabeza estuviera en el lugar hoy llamado Blackbeard’s Point es una tradición.',
    },
  },
}
