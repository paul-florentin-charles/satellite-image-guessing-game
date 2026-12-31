import type { ScenarioTexts } from '../scenario.ts'
import type { VinlandStop } from './stops.ts'

export const es: ScenarioTexts<VinlandStop> = {
  title: 'El camino a Vinland',
  dates: 'Hacia 960–1000',
  summary:
    'Navega hacia el oeste con Erik el Rojo, Bjarni Herjólfsson y Leif Erikson, de Noruega a Groenlandia y a América, 500 años antes de Colón.',
  intro: [
    'Hacia el año 1000, gente de Islandia y Groenlandia llega a América en barcos abiertos, con una sola vela y sin brújula. Tres marinos abren el camino: un proscrito, un mercader que se pierde y el hijo del proscrito.',
    'Sigue a Erik el Rojo, Bjarni Herjólfsson y Leif Erikson por el Atlántico Norte. Lee cada parte de la historia, encuentra en el mapa adónde te lleva y mira cómo crece la ruta.',
    'Dos sagas islandesas cuentan estos viajes, la Saga de los groenlandeses y la Saga de Erik el Rojo. Se escribieron en el siglo XIII, al menos 200 años después de los hechos, y se contradicen: en la segunda, Leif encuentra América por casualidad, y Bjarni no aparece. Seguimos sobre todo la primera. Cada etapa te dice si su lugar es seguro.',
  ],
  ending: [
    'El recuerdo no se perdió del todo. Hacia 1340 un fraile de Milán, Galvano Fiamma, escribió sobre una tierra al oeste de Groenlandia, con gigantes, árboles y animales. La llamó Marckalada: Markland. Un siglo y medio después zarpó Colón.',
    'Durante mucho tiempo solo existían las sagas, y muchos creían que Vinland era una leyenda. Entonces, en 1960, un vecino, George Decker, enseñó los montículos de hierba que había cerca de su casa al explorador noruego Helge Ingstad. Junto a su esposa, la arqueóloga Anne Stine Ingstad, desenterró las casas que has encontrado.',
    'Siguen siendo los únicos restos seguros de casas vikingas en América, fuera de Groenlandia. Todo lo demás, de las uvas a las tumbas, aún se está buscando.',
  ],
  travellers: [
    'Erik el Rojo',
    'Bjarni Herjólfsson',
    'Leif Erikson',
    'Los que vinieron después',
  ],
  stops: {
    jaeren: {
      name: 'Jæren, Noruega',
      title: 'Jæren',
      source: 'Hacia 960',
      summary:
        'Erik el Rojo crece aquí, hasta que destierran a su padre por unas muertes y la familia se marcha a Islandia.',
      story: [
        'Erik Thorvaldsson es un niño, al que llaman «el Rojo» probablemente por su pelo. Su padre Thorvald tiene una granja en la costa de Noruega.',
        'Entonces Thorvald se ve envuelto en unas muertes. Las sagas no dicen quién murió, ni por qué, pero la familia tiene que dejar el país.',
      ],
      quest:
        '**Encuentra Jæren**, una costa llana de largas playas en el suroeste de la montañosa Noruega.',
      hint: 'Está justo al sur de la ciudad de Stavanger, en la esquina suroeste de Noruega.',
      outcome: [
        'Cargan un barco y navegan hacia el oeste, a Islandia. Hace alrededor de un siglo que llegan noruegos, y las buenas tierras están ocupadas. La familia tiene que conformarse con la costa fría y escarpada del extremo noroeste.',
        'Allí muere Thorvald. Erik se casa con Thjodhild y se muda con ella más al sur, al valle de su familia.',
      ],
      place:
        'Seguro como región: las dos sagas nombran Jæren. Nadie sabe qué granja era.',
    },
    haukadalur: {
      name: 'Eiríksstaðir, Islandia',
      title: 'Haukadalur',
      source: 'Hacia 970–982',
      summary:
        'Erik construye una granja y probablemente nace Leif, pero dos disputas acaban en muertes, y Erik queda proscrito durante tres años.',
      story: [
        'En Haukadalur, el «valle de los halcones», Erik limpia un terreno y construye una casa de turba. Probablemente en ella nace Leif.',
        'Un día, los esclavos de Erik provocan un desprendimiento que alcanza la granja de un vecino. Un pariente del vecino los mata. Erik lo mata a él, y también a otro hombre, un duelista famoso.',
      ],
      quest:
        '**Encuentra Haukadalur**, un valle verde del oeste de Islandia, tierra adentro desde la ancha bahía de Breiðafjörður.',
      hint: 'Está a unos 100 km al norte de Reikiavik, cerca del fondo de la bahía, justo al sur de los Fiordos del Oeste.',
      outcome: [
        'Desterrado del valle, Erik se muda a las islas de la bahía. Allí presta unas tablas talladas de su casa a un tal Thorgest, que no quiere devolverlas. Erik se las lleva, Thorgest lo persigue y mueren dos hijos de Thorgest.',
        'La asamblea declara proscrito a Erik durante tres años: cualquiera puede matarlo. Sus amigos lo esconden entre las islas mientras sus enemigos lo buscan.',
      ],
      place:
        'Casi seguro: donde las sagas sitúan la granja, los arqueólogos desenterraron una casa de turba de aquella época, con un largo hogar en el centro. Al lado hay una copia.',
    },
    snaefellsjokull: {
      name: 'Snæfellsjökull, Islandia',
      title: 'Snæfellsjökull',
      source: '982',
      summary:
        'Erik deja Islandia al pie de este glaciar, en busca de una tierra que un marino vio una vez en el oeste.',
      story: [
        '¿Adónde puede ir un proscrito? Erik recuerda una historia. Décadas atrás, el viento arrastró muy al oeste a un marino llamado Gunnbjörn, que vio allí unas rocas, y tierra.',
        'Erik dice a sus amigos que irá a buscarla, y que volverá si la encuentra. Lo acompañan por mar hasta más allá de las últimas islas, y se despiden como amigos.',
      ],
      quest:
        '**Encuentra el Snæfellsjökull**, el glaciar sobre un volcán que es lo último que ven de Islandia los marinos que van al oeste.',
      hint: 'Está en la misma punta de la larga península del oeste de Islandia, al noroeste de Reikiavik, al otro lado de la bahía.',
      outcome: [
        'Con el glaciar a la espalda, Erik pone rumbo al oeste. Con tiempo claro se ve desde muy lejos en el mar, lo que ayuda a mantener el rumbo.',
        'Siglos después, Julio Verne hará bajar a sus héroes por este volcán, camino del centro de la Tierra.',
      ],
      place:
        'Seguro: las dos sagas dicen que partió de este glaciar, que aún conserva su nombre.',
    },
    gunnbjorn: {
      name: 'Tasiilaq, Groenlandia',
      title: 'El muro de hielo',
      source: '982',
      summary:
        'Erik llega a la costa este de Groenlandia, toda montañas y hielo, y gira al sur en busca de una tierra mejor.',
      story: [
        'Tras días en el mar, unas montañas surgen del agua, roca negra con hielo detrás. Es la tierra de la que hablaba Gunnbjörn.',
        'No es lugar para vivir. El hielo va a la deriva junto a la costa, y los glaciares bajan hasta el mar. Las sagas llaman «Camisa negra» a la primera montaña que ve Erik.',
      ],
      quest:
        '**Encuentra la costa donde Erik vio Groenlandia por primera vez**, al otro lado del mar desde Islandia, un poco al norte del oeste.',
      hint: 'Busca en la costa este de Groenlandia, más o menos a la altura del norte de Islandia, justo al sur del círculo polar ártico.',
      outcome: [
        'Erik no se queda. Sigue la costa hacia el sur, buscando un lugar donde pueda vivir gente, y rodea la punta sur de Groenlandia.',
        'Otros lo habían intentado antes: unos años atrás, un grupo dirigido por Snæbjörn galti había pasado un invierno terrible en este país, y fracasó.',
      ],
      place:
        'Desconocido: nadie puede decir qué montaña era. Las rocas de Gunnbjörn quizá estaban cerca de la actual Tasiilaq, donde se tomó esta imagen. Puede que incluso fueran un espejismo. Un clic a menos de 180 km de allí es correcto.',
    },
    brattahlid: {
      name: 'Qassiarsuk, Groenlandia',
      title: 'Brattahlíð',
      source: '982–985',
      summary:
        'Erik explora durante tres años, elige la mejor tierra al fondo de un fiordo y llama al país Groenlandia, «tierra verde».',
      story: [
        'Al oeste de la punta, todo cambia. Largos fiordos se adentran en la tierra y, al fondo, al abrigo del mar, hay hierba.',
        'Erik pasa tres inviernos explorando y pone nombre a los lugares. El mejor se lo queda él: Brattahlíð, «la ladera empinada», en el fiordo que llama Eriksfjord.',
      ],
      quest:
        '**Encuentra Brattahlíð**, la granja de Erik, a casi 100 km del mar abierto, al fondo de un fiordo del sur de Groenlandia.',
      hint: 'Está en el extremo suroeste de Groenlandia, a unos 180 km al noroeste de su punta sur. Sigue el largo fiordo que hay detrás de Qaqortoq.',
      outcome: [
        'Pasados sus tres años, Erik vuelve para contarlo. Llama al país Groenlandia, «tierra verde», porque, dice, la gente querrá ir allí si tiene un buen nombre.',
        'Mandará aquí hasta el final de su vida. Cuando su mujer se hace cristiana, manda construir una iglesia, pero no demasiado cerca de la casa: Erik sigue fiel a los viejos dioses. Ella se niega a seguir viviendo con él y eso, dice la saga, le molesta mucho.',
      ],
      place:
        'Casi seguro: aquí están las ruinas de una gran granja vikinga, y en 1961 se encontró una minúscula iglesia de turba, muy parecida a la de la saga.',
    },
    eyrarbakki: {
      name: 'Eyrarbakki, Islandia',
      title: 'Eyrar',
      source: '985 o 986',
      summary:
        'Bjarni vuelve de Noruega para pasar el invierno con su padre, y descubre que se ha ido a Groenlandia.',
      story: [
        'El buen nombre de Erik funciona. Unos 25 barcos salen de Islandia con él, llenos de familias, ganado y herramientas. Solo llegan 14; los demás dan media vuelta o se pierden.',
        'Ese mismo verano, Bjarni Herjólfsson, un joven mercader, llega de Noruega con el barco lleno. Pasa uno de cada dos inviernos con su padre. Esta vez la casa está vacía: su padre se ha ido con Erik.',
      ],
      quest:
        '**Encuentra Eyrar**, el puerto donde desembarca Bjarni, en la llana costa sur de Islandia.',
      hint: 'Está a unos 50 km al sureste de Reikiavik, cerca de la desembocadura del río Ölfusá.',
      outcome: [
        'Bjarni ni siquiera descarga. Piensa pasar el invierno con su padre, como siempre, y pregunta a su tripulación si quiere acompañarlo a Groenlandia.',
        '«Nos tomarán por insensatos —dice—, porque ninguno de nosotros ha estado nunca en el mar de Groenlandia». Todos dicen que sí.',
      ],
      place:
        'Casi seguro: Eyrar es el antiguo nombre de este puerto. Durante siglos fue el principal del sur.',
    },
    newfoundland: {
      name: 'Terranova, Canadá',
      title: 'La costa desconocida',
      source: '985 o 986',
      summary:
        'Perdido en la niebla, Bjarni ve una costa de bosques y colinas bajas: quizá el primer europeo que ve América. No desembarca.',
      story: [
        'Durante tres días todo va bien. Luego el viento gira al norte y cae la niebla. Van a la deriva muchos días, sin saber dónde.',
        'Por fin vuelve el sol, y navegan un día más. Aparece tierra: no montañas y hielo, sino colinas bajas cubiertas de bosque. «Esto no puede ser Groenlandia», dice Bjarni.',
      ],
      quest:
        '**Encuentra la tierra que Bjarni probablemente vio primero**, una gran isla con bosques frente a la costa este de Canadá.',
      hint: 'Es la gran isla triangular a la entrada del golfo de San Lorenzo.',
      outcome: [
        'La tripulación quiere desembarcar a por madera y agua. «No os falta ni una cosa ni la otra», dice Bjarni, y pone rumbo al norte. Pasa por una segunda tierra, llana y boscosa, y por una tercera, con montañas y glaciares. Esa no tiene nada que ofrecer, le parece, y tampoco se detiene.',
        'Así que quizá sea el primer europeo que vio América, y nunca puso el pie en ella. Le reprocharán haber sido tan poco curioso.',
      ],
      place:
        'Solo probable: la saga no da más que días de navegación y el aspecto de la costa. Muchos historiadores piensan en Terranova, luego en Labrador y en la isla de Baffin; otros sitúan las tres tierras en otros lugares. Un clic en cualquier punto de la isla es correcto.',
    },
    herjolfsnes: {
      name: 'Ikigaat, Groenlandia',
      title: 'Herjolfsnes',
      source: '985 o 986',
      summary:
        'Tras otros cuatro días en el mar, Bjarni llega justo al pie de la nueva granja de su padre.',
      story: [
        'Con un viento fuerte de popa, dejan la tercera tierra y salen a mar abierto. Bjarni manda reducir la vela, para que nada se rompa.',
        'Cuatro días después aparece una cuarta costa. «Esto es lo que más se parece a lo que me han contado de Groenlandia —dice Bjarni—. Aquí desembarcaremos».',
      ],
      quest:
        '**Encuentra Herjolfsnes**, «el cabo de Herjólf», una granja vikinga cercana a la punta sur de Groenlandia.',
      hint: 'Está en la costa suroeste, a solo unos 50 km al noroeste del cabo Farewell.',
      outcome: [
        'Al anochecer desembarcan al pie de un cabo donde hay una barca. Allí vive Herjólf, el padre de Bjarni. Sin mapa, y tras semanas perdido, ha encontrado la casa correcta.',
        'Bjarni deja de navegar y se queda. Más tarde, Herjolfsnes será un puerto conocido, y sus tumbas han conservado la ropa de quienes fueron enterrados allí: capuchas y vestidos que aún se ven en los museos.',
      ],
      place:
        'Casi seguro: aquí se han excavado una iglesia, granjas y muchas tumbas, aunque el mar se ha llevado una parte.',
    },
    nidaros: {
      name: 'Trondheim, Noruega',
      title: 'Nidaros',
      source: 'Hacia 1000',
      summary:
        'Leif pasa un invierno con el rey Olaf y se bautiza. En Noruega se habla de las tierras que vio Bjarni.',
      story: [
        'Pasan los años. Leif, el hijo de Erik, ya es un hombre: grande, fuerte y sabio, dice la saga. Navega a Noruega, a la corte del rey Olaf Tryggvason.',
        'Por el camino, las tormentas lo retienen en las Hébridas casi todo un verano, y allí se enamora de una mujer noble, Thorgunna. Ella tendrá un hijo suyo.',
      ],
      quest:
        '**Encuentra Nidaros**, la ciudad que el rey Olaf acaba de fundar, junto a un fiordo del centro de Noruega.',
      hint: 'Hoy es la tercera ciudad de Noruega, en la orilla sur de un ancho fiordo, a unos 390 km al norte de Oslo.',
      outcome: [
        'El rey le habla a Leif de su fe, y Leif y su tripulación se bautizan. Según una de las sagas, Olaf lo envía luego a casa para convertir Groenlandia. Algunos historiadores lo dudan.',
        'Bjarni también ha estado en Noruega, y ha hablado de las tierras que vio. A la gente le parece que le faltó curiosidad.',
      ],
      place:
        'Seguro: Nidaros es el antiguo nombre de Trondheim. Su gran catedral se construyó más tarde, sobre la tumba de otro rey Olaf.',
    },
    homecoming: {
      name: 'Qassiarsuk, Groenlandia',
      title: 'De vuelta con su padre',
      source: 'Hacia 1000',
      summary:
        'Leif vuelve a casa, compra el barco de Bjarni y pide a su padre que dirija el viaje. Una caída del caballo deja a Erik en casa.',
      story: [
        'Leif vuelve a casa de su padre y lleva consigo la nueva fe. Según una de las sagas, muchos la adoptan, su madre Thjodhild entre los primeros. Erik no tiene prisa por dejar a sus viejos dioses.',
        'En Groenlandia todos hablan ahora de explorar. Leif va a ver a Bjarni, le compra el barco y reúne una tripulación de 35 hombres.',
      ],
      quest:
        '**Vuelve a encontrar la granja de su padre en Groenlandia**: ya has estado allí, con Erik.',
      hint: 'Es la etapa 5, al fondo de un largo fiordo del suroeste de Groenlandia.',
      outcome: [
        'Leif pide a su padre que dirija el viaje. Erik se siente demasiado viejo, pero cede. Ya cerca del barco, su caballo tropieza, y él se cae y se hiere un pie. «No estoy destinado a encontrar más tierras que esta», dice, y vuelve a casa.',
        'La otra saga sitúa la caída antes de un viaje posterior. Erik acaba de esconder un cofre de oro y plata cuando se cae del caballo y se rompe las costillas. Culpa al tesoro escondido, y manda decir a su mujer que vaya a buscarlo.',
      ],
      place:
        'Casi seguro, como antes: es la misma granja, vista desde más arriba. Desde aquí, el fiordo lleva a mar abierto y a las tierras del oeste.',
    },
    helluland: {
      name: 'Isla de Baffin, Canadá',
      title: 'Helluland',
      source: 'Hacia 1000',
      summary:
        'Leif sigue la ruta de Bjarni al revés. Su primera tierra es toda roca y glaciares: la llama «tierra de las piedras planas».',
      story: [
        'Leif deja la granja de su padre con 35 hombres, en el mismo barco que llevó a Bjarni a lo largo de las costas desconocidas.',
        'Hace la ruta de Bjarni en sentido contrario, y llega primero a la tierra que Bjarni vio la última.',
      ],
      quest:
        '**Encuentra Helluland**, una isla enorme de roca y hielo, al otro lado del mar, al oeste de Groenlandia.',
      hint: 'Es la isla más grande de Canadá, entre Groenlandia y la bahía de Hudson.',
      outcome: [
        'Reman hasta la orilla. No hay hierba: glaciares en el interior y, desde allí hasta el mar, solo roca plana. «Al menos lo hemos hecho mejor que Bjarni: hemos desembarcado», dice Leif.',
        'La llama Helluland, «tierra de las piedras planas», y se marcha. La otra saga añade que estaba llena de zorros árticos.',
      ],
      place:
        'Probable: la mayoría de los especialistas piensa en la isla de Baffin; algunos, en el norte de Labrador. Se discute si los vikingos llegaron a quedarse aquí. El lugar de la imagen es solo un ejemplo, y un clic en cualquier punto de la isla es correcto.',
    },
    markland: {
      name: 'Cape Porcupine, Canadá',
      title: 'Markland',
      source: 'Hacia 1000',
      summary:
        'Bosques y largas playas blancas: Leif la llama «tierra de bosques». Los groenlandeses vendrán a por madera durante siglos.',
      story: [
        'Leif navega hacia el sur y encuentra una segunda tierra. Esta es llana y está cubierta de bosque, con anchas playas de arena blanca que bajan suavemente hasta el mar.',
        'Para gente de Groenlandia, donde apenas crecen árboles, es un tesoro. Barcos, techos y ataúdes necesitan madera.',
      ],
      quest:
        '**Encuentra Markland**, la «tierra de bosques», en la costa de Labrador, donde una playa de arena blanca se extiende decenas de kilómetros.',
      hint: 'Busca en la costa este de Canadá, a unos 280 km al norte de la punta de Terranova, cerca de una gran bahía.',
      outcome: [
        '«Esta tierra se llamará como lo que tiene», dice Leif. No se quedan mucho: sopla viento del nordeste, y siguen adelante.',
        'La otra saga habla de playas tan largas que las llamaron Furðustrandir, «playas maravillosas». Y todavía en 1347 un barco que volvía de Markland llegó a la deriva a Islandia.',
      ],
      place:
        'Probable como región: Markland era casi seguro parte de Labrador. El cabo Porcupine, con las playas más largas de esa costa, es una hipótesis popular, pero allí no se ha encontrado nada vikingo.',
    },
    'leifs-houses': {
      name: 'L’Anse aux Meadows, Canadá',
      title: 'Las casas de Leif',
      source: 'Hacia 1000',
      summary:
        'Leif pasa el invierno en Vinland. Aquí se han encontrado ocho edificios vikingos, y madera cortada en el año 1021.',
      story: [
        'Tras dos días en el mar llegan a una isla y prueban el rocío de su hierba: nunca nada fue tan dulce. Detrás, un cabo apunta al norte. El barco encalla con la marea baja, pero no pueden esperar, y corren a tierra.',
        'Hay un río, un lago y salmones más grandes que los que han visto nunca. Deciden pasar allí el invierno, y construyen casas grandes.',
      ],
      quest:
        '**Encuentra las únicas casas vikingas descubiertas en América**, fuera de Groenlandia, en una bahía con hierba de Terranova.',
      hint: 'Están en la punta norte de la isla de Terranova, junto al estrecho que la separa de Labrador.',
      outcome: [
        'Aquí había ocho edificios de turba, con sitio para decenas de personas. Los vikingos trabajaban el hierro, reparaban sus barcos y dejaron un alfiler de bronce y un huso, señal de que también había mujeres.',
        'Parte de la madera encontrada aquí se cortó con hojas de metal. Una tormenta solar había dejado su marca en los anillos de los árboles en 993; contando los anillos desde ahí, unos investigadores hallaron el año en que se talaron: 1021, exactamente.',
      ],
      place:
        'Es seguro que aquí vivieron vikingos. Que sean las mismas casas de Leif, nadie puede probarlo: la madera es unos veinte años posterior a su viaje, y las uvas no crecen tan al norte.',
    },
    grapes: {
      name: 'Bahía de Miramichi, Canadá',
      title: 'La tierra de las uvas',
      source: 'Hacia 1000',
      summary:
        'Tyrkir encuentra uvas, y Leif llama al país Vinland. Unas nueces halladas junto a las casas venían de esta zona.',
      story: [
        'Cada día, Leif envía a la mitad de sus hombres a explorar. Una noche falta uno: el viejo Tyrkir, un alemán que ayudó a criar a Leif. Leif sale a buscarlo con doce hombres.',
        'Tyrkir viene a su encuentro de muy buen humor, poniendo los ojos en blanco y hablando alemán. Por fin lo dice en nórdico: «¡He encontrado vides y uvas!». ¿Está seguro? «Nací donde no faltan ni unas ni otras».',
      ],
      quest:
        '**Encuentra la región donde quizá recogieron uvas**, en la costa canadiense, en el suroeste del golfo de San Lorenzo.',
      hint: 'Es una bahía de la costa este de Nuevo Brunswick, al noroeste de la isla del Príncipe Eduardo.',
      outcome: [
        'Todo el invierno recogen uvas y talan árboles. En primavera vuelven a casa con el barco lleno, y Leif llama al país por lo que da: Vinland, «tierra del vino».',
        'Cerca de Groenlandia ve gente sobre una roca en el mar, y salva a los quince náufragos. Desde entonces lo llaman Leif el Afortunado.',
      ],
      place:
        'Solo una hipótesis, pero con una pista: junto a las casas vikingas de Terranova se encontraron nueces del nogal blanco americano. Ese árbol no crece más al norte que aquí, y la vid silvestre tampoco. Pero ambos crecen también más al sur, y Vinland quizá llegaba más lejos. Un clic a menos de 170 km es correcto.',
    },
    hvalsey: {
      name: 'Hvalsey, Groenlandia',
      title: 'Hvalsey',
      source: 'Hacia 1000–1408',
      summary:
        'Los que van después a Vinland no se quedan. En Groenlandia los vikingos viven cuatro siglos más, hasta una última boda.',
      story: [
        'Erik muere el invierno siguiente al regreso de Leif, y Leif nunca vuelve. Su hermano Thorvald sí. Sorprende a nueve personas bajo unas canoas de piel, y hace matar a ocho. Llegan muchas más, y una flecha mata a Thorvald.',
        'Después, Gudrid y Thorfinn Karlsefni intentan establecerse allí con unas sesenta personas. Su hijo Snorri nace en Vinland. Comercian con pieles con la gente del país, luego luchan, y ven que nunca vivirán en paz en una tierra ya habitada. Vuelven a casa.',
      ],
      quest:
        '**Encuentra Hvalsey**, «isla de las ballenas», la iglesia vikinga mejor conservada de Groenlandia, junto a un fiordo cercano a la granja de Erik.',
      hint: 'Está en el sur de Groenlandia, a unos 18 km al nordeste de la ciudad de Qaqortoq y 40 km al sur de Brattahlíð.',
      outcome: [
        'Las granjas vikingas de Groenlandia duran más de 400 años. Un día de septiembre de 1408, Thorstein Olafsson y Sigrid Björnsdóttir se casan en esta iglesia. Se van a vivir a Islandia, y las cartas sobre su boda son las últimas noticias escritas de los vikingos de Groenlandia.',
        'Nadie sabe con certeza qué pasó después. Un clima más frío, menos comercio y la marcha de los jóvenes influyeron probablemente. Cuando un misionero fue a buscarlos en 1721, solo quedaban ruinas. Los inuit seguían allí.',
      ],
      place:
        'Seguro: los muros de la iglesia siguen casi tan altos como eran, y la boda se conoce por varias cartas.',
    },
  },
}
