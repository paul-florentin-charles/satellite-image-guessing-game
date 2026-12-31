import type { ScenarioTexts } from '../scenario.ts'
import type { MozartStop } from './stops.ts'

export const es: ScenarioTexts<MozartStop> = {
  title: 'Los Mozart de gira',
  dates: '1763–1766',
  summary:
    'Cruza Europa en carruaje con Wolfgang, de siete años, y su hermana Nannerl, de once, de corte en corte, hasta París, Londres y La Haya.',
  intro: [
    'En junio de 1763, un músico de Salzburgo sube a su familia a un carruaje. Leopold Mozart quiere mostrar a Europa a sus dos hijos: Nannerl, de once años, que toca el clavecín como un maestro, y Wolfgang, de siete, que ya compone.',
    'Estarán fuera casi tres años y medio. Viaja con ellos de corte en corte: lee cada parte de la historia, encuentra en el mapa adónde te lleva y mira cómo crece la ruta.',
    'Conocemos el viaje por las cartas de Leopold, los recuerdos de Nannerl y los periódicos de la época. La música que oyes es del propio Wolfgang: piezas breves del cuaderno de música de Nannerl, donde se anotaron sus primeras obras, y pasajes de las sinfonías que compuso por el camino.',
  ],
  ending: [
    'El viaje hizo famoso a Wolfgang, que aprendió de los mejores músicos de Europa. Viajará durante gran parte de su vida, y dejará más de 800 obras al morir en Viena en 1791, con solo 35 años.',
    'Para Nannerl, los viajes terminaron mucho antes. Cuando Leopold lleva a Wolfgang a Italia, en 1769, ella tiene 18 años: demasiado mayor para ser una niña prodigio, debe quedarse en casa. Dará clases de piano, y gracias a sus recuerdos conocemos tan bien esta historia.',
    'También componía. «Me asombra que sepas componer tan bien», le escribe Wolfgang sobre una canción hoy perdida. Durante mucho tiempo se creyó que no quedaba nada suyo. En 2026, una biblioteca de Nueva York mostró el final de una pequeña obra de ella, la única conocida, que se había tomado por una de su hermano.',
  ],
  stops: {
    salzburg: {
      name: 'Salzburgo, Austria',
      title: 'Salzburgo',
      source: '9 de junio de 1763',
      summary:
        'Leopold Mozart parte con su mujer y sus dos hijos, de enorme talento, para presentarlos en las cortes de Europa.',
      story: [
        'Nannerl tenía siete años cuando su padre empezó a darle clases. Su hermano pequeño, de tres, se sentaba al teclado después de ella y buscaba notas que sonaran bien juntas. A los cinco años ya inventaba sus propias piezas.',
        'El otoño pasado, los niños tocaron en Viena para la emperatriz María Teresa. Wolfgang saltó a su regazo y la besó. Ahora Leopold planea algo más audaz: llegar hasta París, pasando por todas las cortes que quieran escuchar.',
      ],
      quest:
        '**Encuentra Salzburgo**, la ciudad de los Mozart, en el borde norte de los Alpes.',
      hint: 'Está en Austria, justo en la frontera con Alemania, a unos 115 km al este de Múnich.',
      outcome: [
        'La familia vive en el tercer piso de una casa de la Getreidegasse, una calle estrecha del casco antiguo. Allí nació Wolfgang. El casero, el comerciante Lorenz Hagenauer, les presta dinero para el camino y recibirá la mayoría de las cartas de Leopold.',
        'El 9 de junio de 1763 se marchan: Leopold, su mujer Anna Maria, Nannerl y Wolfgang. El cuaderno de Nannerl va con ellos. Aún le quedan páginas en blanco.',
      ],
      place:
        'Seguro: la casa donde nació Wolfgang sigue en pie en el número 9 de la Getreidegasse, y es un museo desde 1880.',
    },
    wasserburg: {
      name: 'Wasserburg am Inn, Alemania',
      title: 'Wasserburg',
      source: 'Junio de 1763',
      summary:
        'Se rompe una rueda del carruaje. Para pasar el rato, Wolfgang prueba por primera vez los pedales de un órgano de iglesia.',
      story: [
        'El gran viaje empieza mal. No han llegado lejos cuando se rompe una rueda del carruaje, y la reparación lleva un día entero.',
        '¿Qué hacen unos músicos cuando se aburren? Van a ver el órgano de la iglesia. Leopold explica a Wolfgang para qué sirven los pedales.',
      ],
      quest:
        '**Encuentra Wasserburg**, una ciudad antigua casi rodeada por una curva del río Inn, en el camino a Múnich.',
      hint: 'Está en Baviera, a unos 50 km al este de Múnich, viniendo de Salzburgo.',
      outcome: [
        'Wolfgang aparta el taburete, porque sentado no le llegan las piernas, y toca de pie, pisando los pedales «como si llevara meses practicando». Todos se quedan asombrados, escribe Leopold.',
        'Desde entonces toca el órgano allí donde encuentra uno. Lo admiran por ello, dice su padre, aún más que al clavecín.',
      ],
      place:
        'Seguro: Leopold lo cuenta en una carta. El río sigue rodeando la ciudad antigua, y en la imagen se ve muy bien.',
    },
    nymphenburg: {
      name: 'Palacio de Nymphenburg, Múnich, Alemania',
      title: 'Nymphenburg',
      source: '12 de junio de 1763',
      summary:
        'Los niños tocan para el elector de Baviera en su palacio de verano, y Wolfgang interpreta un concierto para violín.',
      story: [
        'Es verano, y los príncipes no están en sus capitales. Cazan y dan fiestas en sus palacios del campo, así que allí van los Mozart.',
        'El 12 de junio llegan a Múnich y van directos a ver al elector de Baviera. El príncipe de Zweibrücken habla en su favor.',
      ],
      quest:
        '**Encuentra Nymphenburg**, la residencia de verano de los soberanos de Baviera, con sus largos canales, en las afueras de Múnich.',
      hint: 'Está en el oeste de Múnich, la mayor ciudad del sur de Alemania.',
      outcome: [
        'Tocan para el elector una y otra vez. Wolfgang interpreta un concierto al violín e inventa los pasajes solistas «de su propia cabeza». Dos veladas dan la mitad de lo que Leopold gana en un año.',
        'En Augsburgo, la ciudad natal de Leopold, hay tres conciertos. Su propia madre no va a ninguno: están enemistados.',
      ],
      place:
        'Seguro: el palacio sigue allí, con su parque y sus canales, y las cartas de Leopold cuentan la visita.',
    },
    schwetzingen: {
      name: 'Schwetzingen, Alemania',
      title: 'Schwetzingen',
      source: '18 de julio de 1763',
      summary:
        'Cuatro horas de música en el palacio del elector palatino, con la que Leopold llama la mejor orquesta de Alemania.',
      story: [
        'Los días en el carruaje son largos. Para pasar el tiempo, Wolfgang inventa un país: el reino de Rücken, donde solo viven niños y él es el rey. Le da leyes y hace que un criado dibuje el mapa.',
        'Los espera la corte de verano de Karl Theodor, un elector que ama la música más que nada y mantiene una orquesta famosa.',
      ],
      quest:
        '**Encuentra Schwetzingen**, un palacio con un enorme jardín redondo, en la llanura del Rin.',
      hint: 'Está en el suroeste de Alemania, entre Heidelberg y Mannheim, no lejos del Rin.',
      outcome: [
        'El 18 de julio, la corte escucha de cinco a nueve de la noche. Los niños, escribe Leopold, han revolucionado todo Schwetzingen.',
        'Él admira a la orquesta: jóvenes de buenos modales, «ni borrachos ni jugadores». No le hace falta decir con quién los compara. En la cercana Heidelberg, Wolfgang toca tan bien el órgano que inscriben su nombre en él.',
      ],
      place:
        'Seguro: el palacio y su jardín siguen allí. La inscripción del órgano de Heidelberg se ha perdido.',
    },
    frankfurt: {
      name: 'Fráncfort del Meno, Alemania',
      title: 'Fráncfort',
      source: 'Agosto de 1763',
      summary:
        'Un concierto se convierte en cuatro. Entre el público hay un chico de catorce años: Goethe.',
      story: [
        'En Maguncia, el soberano está enfermo, y en la corte no hay nada que ganar. La familia da tres conciertos en la ciudad y toma un barco que remonta el Meno.',
        'Aquí no hay ningún príncipe, sino ricos comerciantes. Leopold alquila una sala y pone un anuncio. Solo está previsto un concierto.',
      ],
      quest:
        '**Encuentra Fráncfort**, la ciudad libre de los comerciantes y las ferias, a orillas del Meno.',
      hint: 'Está en el centro del oeste de Alemania, a unos 30 km al este de donde el Meno desemboca en el Rin.',
      outcome: [
        'Serán cuatro. El niño, promete el periódico, tocará con un paño sobre las teclas tan bien como si las viera, y dirá el nombre de cualquier nota que oiga, aunque sea de una campana, un vaso o un reloj.',
        'Entre el público se sienta un chico de catorce años, Johann Wolfgang von Goethe. Ya anciano, aún recuerda al «hombrecito con su peluca empolvada y su espada».',
      ],
      place:
        'Seguro: se conoce el anuncio del 30 de agosto de 1763, que hasta nombra la sala.',
    },
    aachen: {
      name: 'Aquisgrán, Alemania',
      title: 'Aquisgrán',
      source: 'Septiembre de 1763',
      summary:
        'Una princesa de Prusia besa a los niños, pero no tiene dinero. Leopold rechaza su invitación a Berlín.',
      story: [
        'Bajan por el Rin en barco, por Coblenza y Bonn, hasta Colonia, de la que solo anotan una «catedral mugrienta». Aún faltará más de un siglo para terminarla.',
        'Luego el camino tuerce hacia el oeste, a una ciudad con aguas termales donde los poderosos van a bañarse. Entre los huéspedes está la princesa Amalia de Prusia, hermana de Federico el Grande. Ama la música, y ella misma compone.',
      ],
      quest:
        '**Encuentra Aquisgrán**, la antigua ciudad de Carlomagno, conocida por sus aguas termales.',
      hint: 'Es la ciudad más occidental de Alemania, donde se une con Bélgica y los Países Bajos, a unos 60 km al oeste de Colonia.',
      outcome: [
        'La princesa está encantada y quiere que vayan a Berlín. Leopold dice que no. «No tiene dinero», explica en una carta.',
        'Si los besos que dio a los niños, sobre todo a Wolfgang, hubieran sido monedas de oro, sigue, vivirían bien. Pero ni al posadero ni al maestro de postas se les paga con besos.',
      ],
      place:
        'Seguro: lo cuenta la carta de Leopold. La gente sigue bañándose en las aguas termales.',
    },
    brussels: {
      name: 'Bruselas, Bélgica',
      title: 'Bruselas',
      source: 'Octubre y noviembre de 1763',
      summary:
        'Semanas esperando a un príncipe que prefiere cazar. Wolfgang aprovecha para componer.',
      story: [
        'El 5 de octubre llegan a la capital de los Países Bajos Austríacos. La gobierna el príncipe Carlos de Lorena, cuñado de la emperatriz. Leopold espera tocar ante él y no se atreve a marcharse.',
        'Espera una semana tras otra. La posada no es barata. El príncipe, se queja, no hace más que cazar, comer y beber.',
      ],
      quest:
        '**Encuentra Bruselas**, entonces sede del gobernador austríaco y hoy capital de Bélgica.',
      hint: 'Está en el centro de Bélgica, a unos 45 km al sur de Amberes.',
      outcome: [
        'A Wolfgang no le importa. El 14 de octubre termina una alegre pieza para clavecín, un Allegro en do. Abrirá la primera obra suya que se imprima.',
        'El 7 de noviembre el príncipe acude por fin, y es un gran concierto. Una semana después van camino de París.',
      ],
      place:
        'Seguro: hay cartas de Leopold escritas aquí, y la pieza lleva su fecha.',
    },
    versailles: {
      name: 'Versalles, Francia',
      title: 'Versalles',
      source: 'Noviembre de 1763 – abril de 1764',
      summary:
        'En la cena de Año Nuevo, Wolfgang está de pie junto a la reina, y se imprime su primera música.',
      story: [
        '¡París! Llegan el 18 de noviembre con muchas cartas de recomendación. Solo una sirve de algo, dice Leopold: la dirigida a Melchior Grimm, un escritor alemán que conoce a todo el mundo. Él les abre todas las puertas.',
        'En Nochebuena se van dos semanas a la corte. Madame de Pompadour hace subir a Wolfgang a una mesa delante de ella. Él quiere besarla, y ella se aparta. «¿Quién es esta que no quiere besarme? —pregunta—. ¡La emperatriz sí me besó!».',
      ],
      quest:
        '**Encuentra Versalles**, el palacio del rey Luis XV, con sus jardines sin fin, a las puertas de París.',
      hint: 'Está a unos 17 km al suroeste del centro de París.',
      outcome: [
        'El día de Año Nuevo, llevan a la familia a la cena real. Wolfgang está junto a la reina María, que creció hablando alemán. Ella charla con él, le da dulces y traduce para el rey.',
        'De vuelta en París dan dos conciertos, y se imprimen cuatro sonatas como obra de un niño de siete años. Se cuela un error. Leopold se consuela: al menos demuestra que las escribió Wolfgang.',
      ],
      place:
        'Seguro: lo cuentan muchas cartas y recuerdos. Situamos la parada en Versalles. La familia vivió sobre todo en París, así que un clic allí también vale.',
    },
    calais: {
      name: 'Calais, Francia',
      title: 'Calais',
      source: 'Abril de 1764',
      summary:
        'La familia ve el mar, cruza a Inglaterra en un barco pequeño y se marea muchísimo.',
      story: [
        'Londres no entraba en el plan. Pero en París todos le dicen lo mismo a Leopold: a los ingleses les encantan los músicos extranjeros, y les pagan bien.',
        'El 10 de abril se marchan. Por fin llegan al mar. Nannerl escribe en su diario «cómo el mar se escapa y vuelve otra vez».',
      ],
      quest:
        '**Encuentra Calais**, el puerto donde el mar entre Francia e Inglaterra es más estrecho.',
      hint: 'Está en la punta norte de Francia, frente a Dover, a unos 235 km al norte de París.',
      outcome: [
        'Ha visto la marea: Salzburgo está lejos de cualquier mar. El barco del correo va lleno, así que Leopold alquila uno pequeño para ellos solos.',
        'Para el estómago es mala idea. Todos se marean muchísimo. Desde Dover siguen hacia Londres.',
      ],
      place:
        'Seguro: lo cuentan tanto el diario de Nannerl como las cartas de Leopold.',
    },
    london: {
      name: 'Londres, Inglaterra',
      title: 'Londres',
      source: 'Abril de 1764 – julio de 1765',
      summary:
        'Quince meses con un rey amable, un amigo llamado Bach, el examen de un erudito y la primera sinfonía de Wolfgang.',
      story: [
        'Cuatro días después de llegar tocan para el rey Jorge III y la reina Carlota. Unas semanas más tarde, el carruaje real se los cruza en el parque. El rey se asoma a la ventanilla, sonriendo, y saluda a Wolfgang con la cabeza.',
        'El maestro de música de la reina es Johann Christian Bach, un hijo del gran Bach. Sienta a Wolfgang en sus rodillas y tocan juntos una sonata, un compás cada uno por turnos. Quien no mirara, dice Nannerl, habría creído que tocaba uno solo.',
      ],
      quest:
        '**Encuentra Londres**, la mayor ciudad de Europa en aquella época, a orillas del Támesis.',
      hint: 'Está en el sureste de Inglaterra, a unos 60 km de la desembocadura del Támesis.',
      outcome: [
        'En verano, Leopold enferma de gravedad. Se mudan a una casa tranquila en Chelsea, donde nadie puede tocar un instrumento. Así que Wolfgang, con ocho años, escribe una sinfonía, con Nannerl a su lado. «Recuérdame que le dé algo bueno de verdad a la trompa», le dice.',
        'Un erudito, Daines Barrington, comprueba si es realmente un niño. Wolfgang lee a primera vista una música difícil e inventa un aria de furia. Entonces entra un gato. Deja al instante el clavecín y tarda mucho en volver. Barrington queda convencido.',
      ],
      place:
        'Seguro: la casa donde quizá escribió la sinfonía sigue en pie en el 180 de Ebury Street, y una placa lo recuerda. La imagen está tomada allí. Vale un clic en cualquier parte del centro.',
    },
    hague: {
      name: 'La Haya, Países Bajos',
      title: 'La Haya',
      source: 'Septiembre de 1765 – marzo de 1766',
      summary:
        'Nannerl está a punto de morir de unas fiebres; luego enferma Wolfgang. Sigue componiendo en la cama.',
      story: [
        'Leopold quiere volver a casa. Pero un enviado le ruega que vaya a Holanda, donde una princesa, hermana del joven príncipe de Orange, desea oír a los niños. En Lille, la enfermedad los retiene cuatro semanas.',
        'Llegan el 11 de septiembre. Nannerl tiene un resfriado que se convierte en una fiebre peligrosa. En octubre recibe los últimos sacramentos. Sus padres, junto a la cama, le hablan de la muerte, mientras Wolfgang hace música en la habitación de al lado.',
      ],
      quest:
        '**Encuentra La Haya**, donde está la corte de los príncipes de Orange, cerca de la costa de Holanda.',
      hint: 'Está en el oeste de los Países Bajos, junto al mar del Norte, a unos 50 km al suroeste de Ámsterdam.',
      outcome: [
        'Un médico enviado por la princesa cambia el tratamiento, y Nannerl vive. Apenas se levanta, enferma Wolfgang, durante semanas. Pide que le pongan una tabla sobre la cama para poder escribir. De esos meses es su quinta sinfonía.',
        'En marzo de 1766, el príncipe cumple dieciocho años. Para la fiesta, Wolfgang escribe una alegre mezcla de melodías, con trompas y una gaita imitada. Termina con la canción que silba todo el país, el Wilhelmus, hoy himno nacional.',
      ],
      place:
        'Seguro: las cartas, los periódicos y la música impresa nombran la ciudad.',
    },
    haarlem: {
      name: 'Haarlem, Países Bajos',
      title: 'Haarlem',
      source: 'Primavera de 1766',
      summary:
        'Invitan a Wolfgang, de diez años, a tocar uno de los mayores órganos del mundo.',
      story: [
        'Es Cuaresma, y en Ámsterdam está prohibida toda diversión. Los Mozart pueden tocar igualmente: los dones de estos niños, deciden las autoridades, sirven a la gloria de Dios.',
        'Luego un impresor trae un regalo a Leopold: su propio libro sobre cómo tocar el violín, en neerlandés. El organista que lo acompaña tiene una invitación para Wolfgang.',
      ],
      quest:
        '**Encuentra Haarlem**, cuya gran iglesia tiene uno de los órganos más famosos del mundo, un poco al oeste de Ámsterdam.',
      hint: 'Está en el oeste de los Países Bajos, a unos 18 km al oeste de Ámsterdam, cerca de las dunas.',
      outcome: [
        'Al día siguiente, Wolfgang, que cumplió diez años en enero, toca el órgano de San Bavón. Cuando se terminó, en 1738, era el mayor del mundo.',
        'Händel lo tocó antes que él, y Mendelssohn después. Melville hasta lo cita en «Moby Dick»: los huesos en la boca de una ballena le recuerdan sus mil tubos. Aún se puede oír en conciertos.',
      ],
      place:
        'Seguro: la iglesia está en medio del casco antiguo, en el centro de la imagen. La melodía que oyes es el Wilhelmus.',
    },
    dijon: {
      name: 'Dijon, Francia',
      title: 'Dijon',
      source: 'Julio de 1766',
      summary:
        'De vuelta a casa, los niños tocan con una orquesta local. Leopold tiene una palabra para cada músico.',
      story: [
        'Por Bruselas regresan a París. Grimm ve que ambos han progresado mucho. Nadie, escribe, toca el clavecín con más brillantez que Nannerl, salvo su hermano.',
        'Pero un prodigio visto dos veces ya no lo es tanto. En julio emprenden el regreso, con un rodeo: el príncipe de Condé los ha invitado al lugar donde se reúnen los estados de su provincia.',
      ],
      quest:
        '**Encuentra Dijon**, la antigua capital de los duques de Borgoña.',
      hint: 'Está en el este de Francia, a unos 260 km al sureste de París y 175 km al norte de Lyon.',
      outcome: [
        'El 19 de julio dan un concierto con músicos de la ciudad. Leopold anota lo que piensa de ellos: «muy mediocre», «un miserable italiano, detestable», «todos burros», «un rascador», «podrido».',
        'En Lyon se quedan un mes. Un comerciante tiene allí una broma favorita: Wolfgang debe cantarle una canción italiana con unas gafas en la nariz.',
      ],
      place:
        'Seguro: las notas de Leopold dan la ciudad, el día y los músicos.',
    },
    geneva: {
      name: 'Ginebra, Suiza',
      title: 'Ginebra',
      source: 'Agosto de 1766',
      summary:
        'Un compositor escribe una pieza muy difícil para probar a Wolfgang, y lo pilla inventando lo que no puede tocar.',
      story: [
        'A Leopold le tienta seguir hacia Italia sin más. «Nuestro propio interés y el amor a los viajes» se lo piden. Pero ha prometido volver a casa, y cumple su palabra.',
        'Así que toman el camino más corto, por Suiza, hasta una ciudad al final de un gran lago. Está revuelta, y Leopold lo encuentra todo en desorden.',
      ],
      quest:
        '**Encuentra Ginebra**, donde el Ródano sale del mayor lago de los Alpes.',
      hint: 'Está en el extremo suroeste de Suiza, casi rodeada por Francia, a unos 110 km al noreste de Lyon.',
      outcome: [
        'Los niños dan dos conciertos. Un joven compositor de Lieja, André Grétry, escribe para Wolfgang un Allegro tan difícil como puede. El niño lo toca sin pararse, y todos gritan milagro.',
        'Todos menos Grétry. Muchos años después cuenta por qué: donde era demasiado difícil, Wolfgang simplemente había tocado otra cosa que encajaba.',
      ],
      place:
        'Seguro: Grétry cuenta la visita en sus memorias. Si la buscas en el libro de Jahn, la traducción inglesa dice «Ghent», Gante. Es un error: en alemán, Ginebra se llama «Genf».',
    },
    zurich: {
      name: 'Zúrich, Suiza',
      title: 'Zúrich',
      source: 'Septiembre y octubre de 1766',
      summary:
        'Dos semanas con la familia de un poeta, que les regala sus libros y siente verlos marchar.',
      story: [
        'En Lausana solo quieren pasar de largo. Pero gente distinguida les pide que se queden, y se quedan cinco días. En Berna es una semana.',
        'Luego llegan a una ciudad junto a otro lago, donde los espera un pintor y poeta leído en toda Europa: Salomon Gessner.',
      ],
      quest:
        '**Encuentra Zúrich**, en el extremo norte de un lago largo y estrecho.',
      hint: 'Está en el norte de Suiza, a unos 95 km al noreste de Berna.',
      outcome: [
        'Se quedan dos semanas, y la despedida es dura para todos. Gessner les regala sus obras y escribe al principio: «¡Que sean tan felices como extraordinario es su mérito!».',
        'Se refiere a los dos niños, «honor de su país y admiración del mundo».',
      ],
      place:
        'Seguro: conservamos la dedicatoria de Gessner, aunque la fecha impresa en el libro de Jahn, el 3 de agosto, no puede ser correcta. Entonces estaban en Lyon.',
    },
    donaueschingen: {
      name: 'Donaueschingen, Alemania',
      title: 'Donaueschingen',
      source: 'Octubre de 1766',
      summary:
        'Doce días de música, cada noche de cinco a nueve, para un príncipe que llora cuando se van.',
      story: [
        'Ha llegado el otoño. Por Winterthur y Schaffhausen, más allá del Rin, vuelven a tierras alemanas.',
        'El príncipe Joseph Wenzel de Fürstenberg, que ama la música, los espera en su pequeña ciudad.',
      ],
      quest:
        '**Encuentra Donaueschingen**, la pequeña ciudad de los príncipes de Fürstenberg, donde nace el Danubio.',
      hint: 'Está en el suroeste de Alemania, al borde de la Selva Negra, a unos 30 km al norte de Schaffhausen.',
      outcome: [
        'Se quedan doce días y tocan cada noche de cinco a nueve, siempre algo nuevo. La mezcla de melodías de La Haya está entre ello.',
        'Cuando se van, el príncipe llora. En Biberach, Wolfgang compite al órgano con otro niño, dos años mayor. No gana ninguno, y los dos se hacen más famosos.',
      ],
      place:
        'Seguro: Leopold habla de los doce días. El palacio sigue siendo de los príncipes de Fürstenberg, que viven en él.',
    },
    home: {
      name: 'Salzburgo, Austria',
      title: 'En casa',
      source: '29 de noviembre de 1766',
      summary:
        'Tras casi tres años y medio, la familia vuelve a su pequeño piso, con un baúl lleno de regalos.',
      story: [
        'Una última corte, en Múnich. En la cena, Wolfgang se sienta junto al elector, que le tararea unos compases. Antes de que acabe la comida ha escrito con ellos una pieza a lápiz. Luego vuelve a enfermar.',
        'Hace mucho que echa de menos su casa. Una mañana, durante el viaje, despertó llorando porque le faltaban sus amigos, y los nombró uno por uno.',
      ],
      quest:
        '**Encuentra el camino a casa**, a la ciudad donde empezó el viaje.',
      hint: 'Ya has estado allí: en el borde norte de los Alpes, justo al otro lado de la frontera austríaca, a unos 115 km al este de Múnich.',
      outcome: [
        'El 29 de noviembre de 1766 el carruaje se detiene en la Getreidegasse. Wolfgang tenía siete años al partir y tiene casi once. Nannerl tiene quince. Solo los regalos, calcula un monje, valen 12 000 florines, más de treinta años del sueldo de Leopold. Cree que el viaje ha costado aún más.',
        'Unos días después se toca en la catedral una sinfonía de Wolfgang. El arzobispo no cree que sea suya: no es, dice, lo bastante mala para ser de un niño.',
      ],
      place:
        'Seguro: es la misma casa que al principio. La familia vivió allí hasta 1773.',
    },
  },
}
