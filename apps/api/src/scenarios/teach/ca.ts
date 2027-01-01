import type { ScenarioTexts } from '../scenario.ts'
import type { TeachStop } from './stops.ts'

export const ca: ScenarioTexts<TeachStop> = {
  title: 'Barbanegra, pirata',
  dates: '1716–1718',
  summary:
    'Durant dos anys, Edward Teach assalta vaixells des del Carib fins a Filadèlfia, i exigeix a tota una ciutat un cofre de medicines com a rescat. Segueix el pirata a través dels documents i mira com neix la llegenda.',
  intro: [
    'El 1717 un nom comença a aparèixer en cartes i diaris de tot el Carib i la costa americana: Teach, Thatch o Tach, un pirata amb una barba negra llarguíssima. Poc més d’un any després és mort.',
    'Gairebé tot el que se n’explica ve d’un sol llibre, la Història general dels pirates, imprès a Londres el 1724. Es llegeix molt bé, i no sempre diu la veritat. Però també hi ha testimonis: capitans que va robar, mariners que van servir amb ell, governadors que el temien.',
    'Segueix-lo d’un lloc a l’altre. Troba al mapa on et porta cada part de la història i mira com creix la ruta, amb un color per a cada capítol. Cada parada et diu qui ho explica i fins a quin punt és segur. Les dates són les del calendari anglès de l’època, onze dies per darrere del nostre.',
  ],
  ending: [
    'Teach va ser pirata uns dos anys. Cap document no mostra que matés ningú abans del seu últim combat. Sí que va robar, cremar, amenaçar i fuetejar, i va prendre i vendre persones com a part del botí. La seva barba negra feia bona part de la feina: les tripulacions es rendien quan la veien.',
    'Poc després de la seva mort, Benjamin Franklin, un noi d’uns tretze anys, va vendre una cançó sobre ell pels carrers de Boston. Després va arribar el llibre de 1724, amb les metxes enceses sota el barret, les catorze esposes i el tresor que només ell i el diable podien trobar. Cap testimoni no en parla, i ningú no ha trobat mai cap tresor enterrat.',
    'El seu vaixell, en canvi, sí que va aparèixer. El 1996 uns bussejadors van trobar un munt de canons i àncores davant la costa de Carolina del Nord. Des de llavors se n’han tret centenars de milers d’objectes: canons encara carregats, instruments mèdics, grans d’or i trossos d’un llibre de viatges per mar que algú havia ficat dins d’un canó.',
  ],
  travellers: [
    'Amb altres pirates, 1716–1717',
    'Un vaixell propi, hivern de 1717',
    'La flota, primavera de 1718',
    'El perdó i la mort, 1718',
  ],
  stops: {
    'port-royal': {
      name: 'Port Royal, Jamaica',
      title: 'Port Royal',
      source: 'Abans de 1716',
      summary:
        'Ningú no sap d’on ve. El rastre comença en un port de corsaris.',
      story: [
        'Qui era? El llibre de 1724 diu que va néixer a Bristol, a Anglaterra. Un diari diu que abans navegava com a segon de bord des de Filadèlfia. Avui dia, un historiador ha trobat entre la gent benestant de Jamaica una família Thache, amb un fill que es deia Edward. Res de tot això no està demostrat. Fins i tot el seu nom s’escriu d’una dotzena de maneres.',
        'El llibre diu també que va servir en vaixells corsaris de Jamaica durant la guerra de Successió espanyola. Robaven vaixells espanyols i francesos amb la benedicció de la Corona. El 1713 va arribar la pau, i milers de mariners que sabien prendre un vaixell es van quedar sense feina.',
      ],
      quest:
        '**Troba Port Royal**, el vell port dels corsaris, a la punta d’una llarga llengua de sorra al sud de Jamaica.',
      hint: 'La llengua de sorra tanca el port de Kingston, la capital. L’aeroport també hi és.',
      outcome: [
        'Port Royal havia estat la ciutat més rica i salvatge del Carib anglès, fins que el 1692 un terratrèmol en va enviar la major part al fons del mar en pocs minuts.',
        'El que els mariners havien fet a la guerra sota una bandera, molts ho van continuar fent sense.',
      ],
      place:
        'Incert: només el llibre de 1724 diu que sortia de Jamaica, i no anomena cap port. Port Royal era l’habitual dels corsaris.',
    },
    nassau: {
      name: 'Nassau, Bahames',
      title: 'Nassau',
      source: 'Finals de 1716 – primavera de 1717',
      summary:
        'Un port sense governador es converteix en la capital dels pirates.',
      story: [
        'Les Bahames pertanyen a Anglaterra, però ningú no les governa. El port és massa poc fondo per als grans vaixells de guerra, i la ruta més transitada dels espanyols passa a prop. Centenars de pirates s’hi han instal·lat en tendes i barraques.',
        'Un dels seus caps és Benjamin Hornigold. A finals de 1716, diu el llibre, pren Teach sota la seva protecció i li dona una balandra capturada.',
      ],
      quest:
        '**Troba Nassau**, el niu dels pirates, a la costa nord d’una petita illa de les Bahames.',
      hint: 'L’illa es diu New Providence. És entre la llarga Andros, a l’oest, i la prima Eleuthera, a l’est. Avui la ciutat és la capital del país.',
      outcome: [
        'El juliol de 1717, un capità que havia naufragat en aquestes illes escriu a Londres que cinc pirates han fet d’aquest port el seu lloc de trobada. Un d’ells és «Thatch, una balandra, 6 canons i uns 70 homes». És la primera vegada que el seu nom apareix per escrit.',
        'Un any després arriba un governador amb vaixells de guerra i un perdó del rei. Es diu Woodes Rogers. Aleshores ja fa temps que Teach se n’ha anat.',
      ],
      place:
        'Segur: la carta de 1717 l’anomena a ell i el port. El que va fer abans només se sap pel llibre.',
    },
    'cape-charles': {
      name: 'Cap Charles, Virgínia',
      title: 'Cap Charles',
      source: 'Cap al 29 de setembre de 1717',
      summary: 'Els pirates busquen el vi. La resta se’n va al fons.',
      story: [
        'A l’estiu els pirates van cap al nord, on el mar és més fresc i hi ha molts mercaders. Teach puja per la costa americana amb el seu contramestre, William Howard. És el segon home de bord: reparteix el menjar i el botí.',
        'Prop de l’entrada de la gran badia de Virgínia es troben una balandra que es diu Betty.',
      ],
      quest:
        '**Troba el cap Charles**, a l’entrada d’una gran badia de la costa est dels Estats Units.',
      hint: 'És la punta sud de la llarga península entre la badia de Chesapeake i l’Atlàntic. Norfolk és a l’altra banda de l’aigua.',
      outcome: [
        'S’emporten unes bótes de vi de Madeira i alguna mercaderia més. Després enfonsen la Betty amb tot el que hi queda.',
        'Ho sabem per l’acusació contra Howard, un any després. S’havia instal·lat a Virgínia com si res, amb dues persones esclavitzades que havia pres d’altres vaixells.',
      ],
      place:
        'Gairebé segur: l’acusació diu «prop del cap Charles», el 29 de setembre o per aquelles dates.',
    },
    delaware: {
      name: 'Badia de Delaware, Estats Units',
      title: 'Badia de Delaware',
      source: 'Octubre de 1717',
      summary:
        'Un cavaller en bata es passeja per la coberta, i Teach mana al seu vaixell.',
      story: [
        'A l’octubre els vaixells que van a Filadèlfia arriben l’un rere l’altre, i gairebé tots expliquen la mateixa història. Davant la badia els va aturar una balandra, la Revenge, amb 12 canons i 150 homes. El seu capità es diu Teach.',
        'El propietari també és a bord. Stede Bonnet, un ric hisendat de Barbados, es va comprar un vaixell per fer-se pirata. No sap res del mar. Malferit en un combat amb un vaixell de guerra espanyol, ara es passeja en bata, diu el diari, «i després torna als seus llibres, dels quals té una bona biblioteca a bord».',
      ],
      quest:
        '**Troba l’entrada de la badia de Delaware**, el camí de l’oceà a Filadèlfia.',
      hint: 'És a la costa est dels Estats Units, entre el cap May, a Nova Jersey, al nord, i el cap Henlopen, al sud.',
      outcome: [
        'Un vaixell porta 150 passatgers, molts d’ells gent pobra que ha venut anys de la seva feina a canvi del viatge. A un altre, Teach li pren el pal, les àncores, els cables i els diners. El 22 d’octubre roba el Robert i el Good Intent.',
        'Els vaixells del rei són lluny. Quan arriba el fred, els pirates se’n van cap al sud.',
      ],
      place:
        'Segur: el diari de Boston va publicar les notícies de Filadèlfia al cap de poques setmanes, i l’acusació contra Howard anomena aquesta badia.',
    },
    martinique: {
      name: 'Martinica',
      title: 'Martinica',
      source: '17 de novembre de 1717 (28 de novembre a França)',
      summary:
        'Un vaixell francès amb 455 captius a bord gairebé ha arribat quan apareixen dues balandres.',
      story: [
        'La Concorde, de Nantes, és un vaixell negrer. A Ouidah, a la costa de l’Àfrica occidental, el seu capità, Pierre Dosset, va comprar 516 persones. En les vuit setmanes de travessia n’han mort 61, i 16 tripulants. Uns altres 36 mariners són al llit, malalts d’escorbut i disenteria.',
        'El vaixell és a menys de dos-cents quilòmetres de l’illa francesa on han de vendre els captius. Llavors se li acosten dues balandres plenes d’homes armats.',
      ],
      quest: '**Troba la Martinica**, l’illa francesa on anava La Concorde.',
      hint: 'És a les Petites Antilles, la cadena d’illes de la vora oriental del Carib, entre Dominica, al nord, i Saint Lucia, al sud. Encara és francesa.',
      outcome: [
        'Els pirates disparen dues vegades, amb canons i mosquets. A Dosset gairebé no li queda ningú que pugui lluitar, i es rendeix.',
        'L’administració de l’illa escriu a París que les dues balandres les manava «Edouard Titche, anglès». Hornigold, que el llibre de 1724 situa aquí, no hi surt. Ara Teach té un vaixell de debò.',
      ],
      place:
        'Gairebé segur: la carta francesa dona la latitud i 60 milles des de la Martinica. Va passar, doncs, a alta mar, a l’est, i el mapa mostra la terra més propera.',
    },
    bequia: {
      name: 'Bequia, Saint Vincent i les Grenadines',
      title: 'Bequia',
      source: 'Finals de novembre de 1717',
      summary:
        'En una illa petita els pirates canvien de vaixell, i 455 persones només són una part de la càrrega.',
      story: [
        'Els pirates porten La Concorde a una illa petita amb una badia arrecerada. Deixen a terra la tripulació, i també els captius.',
        'El grumet, Louis Arot, els diu que els oficials han amagat pols d’or. Escorcollen tothom i la troben. El noi i tres mariners s’hi uneixen per voluntat pròpia. Uns altres deu hi han d’anar per força, entre ells els tres cirurgians, els fusters i el cuiner.',
      ],
      quest: '**Troba Bequia**, una illa petita del sud-est del Carib.',
      hint: 'És la primera i la més gran de les Grenadines, només 15 km al sud de Saint Vincent.',
      outcome: [
        'Teach es queda el vaixell gran i l’anomena Queen Anne’s Revenge, la Venjança de la Reina Anna. Ningú no sap per què. La reina Anna feia tres anys que era morta, i alguns a qui no agradava el nou rei Jordi brindaven per la família d’ella. Als francesos els deixa la seva balandra més petita. Ells en diuen Mauvaise Rencontre, Mala Trobada.',
        'En dos viatges, Dosset porta els africans a la Martinica igualment, i allà els venen. Alguns es van quedar probablement amb els pirates. Set mesos després, un testimoni compta seixanta homes negres a la balandra de Teach. Si eren els seus mariners o els seus esclaus, no ho diu.',
      ],
      place:
        'Segur: Dosset i el seu tinent van anomenar l’illa quan van tornar a França.',
    },
    'saint-vincent': {
      name: 'Saint Vincent, Saint Vincent i les Grenadines',
      title: 'Saint Vincent',
      source: 'Finals de novembre de 1717',
      summary:
        'Fuetegen un capità perquè digui on té els diners. Després crema el seu vaixell.',
      story: [
        'El primer que es troba la nova nau capitana és el Great Allen, un vaixell gran que va de Barbados a Jamaica. El seu capità és Christopher Taylor.',
        'Els pirates estan segurs que amaga diners. L’encadenen durant un dia i el fuetegen perquè parli.',
      ],
      quest:
        '**Troba Saint Vincent**, una illa muntanyosa amb un volcà, al sud-est del Carib.',
      hint: 'És entre Saint Lucia, al nord, i les petites Grenadines, al sud, a l’oest de Barbados.',
      outcome: [
        'S’emporten la plata i una copa finíssima que després aniran ensenyant. Llavors calen foc al vaixell i deixen la tripulació a terra.',
        'El llibre de 1724 afegeix que un vaixell de guerra britànic, el Scarborough, el va atacar pocs dies després i va haver de desistir després d’hores de combat. Als papers de la marina no s’hi ha trobat res de semblant, i probablement no va passar mai.',
      ],
      place:
        'Probable: el diari diu «a Saint Lucia o Saint Vincent, o a prop», i el llibre diu Saint Vincent.',
    },
    'saint-kitts': {
      name: 'Saint Kitts, Saint Kitts i Nevis',
      title: 'Saint Kitts',
      source: 'Cap al 30 de novembre de 1717',
      summary:
        'Un vaixell ple de sucre s’enfonsa davant d’una fortalesa anglesa.',
      story: [
        'Els pirates pugen cap al nord d’illa en illa. A la costa de Guadalupe s’apoderen d’un vaixell carregat de sucre blanc.',
        'A alta mar, un bot rema cap a dos vaixells grans per demanar cartes de casa. Just a temps, els mariners veuen una calavera a la popa.',
      ],
      quest:
        '**Troba Saint Kitts**, una illa en forma de capgròs al nord-est del Carib.',
      hint: 'És al nord-oest de la rodona Nevis, amb la qual avui forma un país, i a l’oest d’Antigua.',
      outcome: [
        'Sota Brimstone Hill, la fortalesa de l’illa, enfonsen el vaixell del sucre. El governador de les illes angleses se n’assabenta poc després. Mana «un tal capità Teatch», escriu, i «es diu que té dona i fills a Londres». Han «comès moltíssimes barbaritats».',
        'És l’única vegada que algú del seu temps parla d’una família. Ningú no n’ha trobat mai cap rastre.',
      ],
      place:
        'Gairebé segur: el governador va escriure que el vaixell va ser enfonsat «just sota Brimstone Hill».',
    },
    vieques: {
      name: 'Vieques, Puerto Rico',
      title: 'Illa dels Crancs',
      source: '5 de desembre de 1717',
      summary:
        'Un capità que perd el bestiar ens dona l’única descripció d’algú que el va conèixer.',
      story: [
        'Henry Bostock porta vaques i porcs a la seva balandra Margaret quan un vaixell gran i una balandra l’aturen. Ha de pujar a bord.',
        'Durant unes vuit hores ho veu tot: 36 canons, uns 300 homes, moltíssima plata. Els pirates li prenen els animals, les armes, els llibres i els instruments, però no li fan mal.',
      ],
      quest:
        '**Troba l’illa dels Crancs**, com en deien els anglesos d’una illa llarga i estreta a l’est de Puerto Rico.',
      hint: 'Fa uns 30 km de llarg i pertany a Puerto Rico. L’illa principal és uns 15 km a l’oest, i les illes Verges comencen a l’est.',
      outcome: [
        'Dues setmanes després, Bostock explica la seva història sota jurament. El capità, diu, és «un home alt i prim amb una barba molt negra que duia molt llarga». Això és tot. No va veure metxes enceses ni cintes.',
        'També va dir als pirates que s’esperava un perdó del rei per a ells. «Van semblar fer-ne poc cas». Un dels seus propis mariners, Robert Bibby, s’hi va quedar per voluntat pròpia.',
      ],
      place:
        'Gairebé segur: Bostock va dir «davant de Crab Island», i que els pirates preguntaven pels mercaders de la costa de Puerto Rico. Així anomenaven els anglesos Vieques.',
    },
    samana: {
      name: 'Badia de Samaná, República Dominicana',
      title: 'Badia de Samaná',
      source: 'Hivern de 1717–1718',
      summary: 'Parla d’un tresor espanyol i desapareix durant tres mesos.',
      story: [
        'Els pirates van explicar a Bostock què planejaven. Primer volen anar a la Hispaniola, la gran illa espanyola, per carenar el vaixell.',
        'Després pensen esperar amagats els vaixells espanyols que venen de l’Havana passat Nadal, amb la paga de tots els soldats de les illes.',
      ],
      quest:
        '**Troba la badia de Samaná**, una badia llarga i arrecerada a l’est de la Hispaniola.',
      hint: 'És a la costa nord-est de la República Dominicana, al sud d’una península estreta i muntanyosa. A l’hivern hi venen les balenes geperudes.',
      outcome: [
        'Si va ser aquí, no va deixar cap rastre. Uns vaixells de guerra britànics el van buscar, i només van sentir que dos pirates havien «baixat pel costat nord de la Hispaniola». Els diners espanyols sembla que van arribar sense problemes.',
        'Cap document no en torna a parlar fins a finals de març. Va visitar Jamaica? Va passar l’hivern reparant el vaixell? Ningú no ho sap.',
      ],
      place:
        'Incert: això només és on es deia que anava. El camí d’aquí a la parada següent també és una suposició.',
    },
    turneffe: {
      name: 'Atol de Turneffe, Belize',
      title: 'Turneffe',
      source: '4 o 5 d’abril de 1718',
      summary: 'Una balandra pren els pirates per amics, i s’uneix a la flota.',
      story: [
        'David Herriot ha sortit de Jamaica amb la seva balandra Adventure a buscar fusta. Prop d’un anell d’illes baixes veu un vaixell ancorat i es pensa que és un capità que coneix. Després veu també dues balandres, les pren per espanyoles i fa mitja volta.',
        'Massa tard. Se sent una canonada, i la Revenge el persegueix amb la bandera negra al vent.',
      ],
      quest:
        '**Troba Turneffe**, un gran atol davant la costa de l’Amèrica Central, cobert de manglars.',
      hint: 'És al Carib, uns 40 km a l’est de la ciutat de Belize, davant del segon escull de corall més gran del món.',
      outcome: [
        'Teach es queda l’Adventure, i Herriot també. Israel Hands en passa a ser el capità.',
        'Al vaixell gran Herriot coneix Stede Bonnet, que ja no mana res. Sis mesos després explica tot això davant d’un tribunal, amb l’esperança de salvar la vida. Molt del que sabem d’aquesta primavera ve d’ell.',
      ],
      place:
        'Segur: Herriot va anomenar les illes sota jurament, «a unes deu llegües de la badia d’Hondures».',
    },
    honduras: {
      name: 'Costa de Belize',
      title: 'Badia d’Hondures',
      source: '8–12 d’abril de 1718',
      summary:
        'Un vaixell es va atrevir a tornar els trets. Teach ve a cremar-lo, i explica per què.',
      story: [
        'Al març, la Revenge havia atacat de nit un vaixell gran de Boston, el Protestant Caesar. El capità William Wyer va tornar el foc durant tres hores, i els pirates el van haver de deixar anar.',
        'Ara és ancorat davant d’una costa calorosa i pantanosa, i els seus homes carreguen pal de Campetx. El matí del 8 d’abril apareixen cinc vaixells. Dos porten banderes negres amb calaveres, i tres, banderes vermelles.',
      ],
      quest:
        '**Troba la costa on els anglesos tallaven pal de Campetx**, a l’oest de la badia d’Hondures.',
      hint: 'És a l’Amèrica Central, al Carib, on s’acaba la costa de Mèxic. El petit país que hi ha avui és l’únic de la regió que té l’anglès com a llengua oficial.',
      outcome: [
        'Quan els homes de Wyer saben qui és, remen tots cap a terra. Tres dies després Teach fa cridar el capità i promet que no li farà mal. Compleix la paraula. Van fer bé de fugir, diu, perquè els seus homes els ho haurien fet pagar car.',
        'Però ha de cremar el vaixell. A Boston van penjar sis pirates, i per això crema tot el que ve d’allà. L’endemà el Protestant Caesar s’encén. També crema una de les balandres, i en deixa anar tres.',
      ],
      place:
        'Incert dins d’aquesta costa: Herriot i Wyer anomenen la badia, però no el fondejador. Els talladors de fusta treballaven als rius del Belize actual.',
    },
    'grand-cayman': {
      name: 'Grand Cayman, Illes Caiman',
      title: 'Grand Cayman',
      source: 'Abril de 1718',
      summary: 'Fins i tot una barca de tortugues mereix una parada.',
      story: [
        'Més de tres-cents homes han de menjar. La flota navega cap a l’est i passa al costat d’una illa plana on gairebé no viu ningú.',
        'Però les seves platges són famoses. Milers de tortugues hi venen a pondre els ous. Els vaixells se les emporten vives, girades panxa enlaire: carn que es conserva durant setmanes.',
      ],
      quest:
        '**Troba Grand Cayman**, una illa plana al mig del Carib occidental.',
      hint: 'És al sud de Cuba i uns 300 km al nord-oest de Jamaica. Una llacuna ampla i poc fonda n’ocupa el costat nord.',
      outcome: [
        'Aquí roben «una petita barca de tortugues», diu Herriot. No hi gasta ni una paraula més.',
        'La vida d’un pirata era sobretot això. Pocs vaixells portaven or. El que volien les tripulacions era menjar, cordes, veles, rom, eines i un metge.',
      ],
      place:
        'Segur: tant Herriot com el llibre de 1724 anomenen l’illa. Què se’n va fer, de la barca de tortugues, no se sap.',
    },
    havana: {
      name: 'L’Havana, Cuba',
      title: 'L’Havana',
      source: 'Finals d’abril de 1718',
      summary:
        'Prop del port més fort dels espanyols recull una balandra petita, el seu últim vaixell.',
      story: [
        'Tota la plata de Mèxic i el Perú passa per aquest port abans de travessar l’oceà. Tres castells el guarden, i fins i tot una flota de pirates es manté a distància.',
        'Teach passa de llarg. Però no se’n va amb les mans buides.',
      ],
      quest:
        '**Troba l’Havana**, el port on es reunien els vaixells del tresor espanyols.',
      hint: 'És la capital de Cuba, a la costa nord-oest de l’illa. L’entrada del seu port rodó és llarga i estreta.',
      outcome: [
        'Prop de la ciutat la flota guanya una petita balandra espanyola. «La van trobar buida», diu Herriot. La van prendre per la força, diu l’acusació contra Howard. No és gran cosa, i porta uns vuit canons.',
        'Ara Teach mana quatre vaixells. En vuit setmanes perdrà els dos més grans. És a la petita balandra espanyola on morirà.',
      ],
      place:
        'Gairebé segur: Herriot diu «prop de l’Havana», i l’acusació, «prop de l’illa de Cuba».',
    },
    wrecks: {
      name: 'Vero Beach, Florida',
      title: 'Els derelictes espanyols',
      source: 'Maig de 1718',
      summary:
        'Aquí la plata és sota molt poca aigua. Va ser ella qui va atreure els pirates a aquests mars.',
      story: [
        'Una nit de juliol de 1715, un huracà va llançar contra la costa tota una flota espanyola carregada de tresors. Es van perdre onze vaixells, i es van ofegar unes mil persones. Cofres plens de monedes de plata van quedar escampats entre les onades.',
        'Els espanyols van enviar bussos. Després van venir aventurers de tot arreu, van robar els bussos i es van capbussar ells mateixos. Molts dels pirates de Nassau van començar així.',
      ],
      quest:
        '**Troba els derelictes espanyols**, a la llarga i recta costa est de Florida.',
      hint: 'Són uns 200 km al nord de Miami, al sud del cap Canaveral. Encara avui aquest tram es diu la Costa del Tresor.',
      outcome: [
        'Els pirates s’aturen aquí de camí cap al nord. Si encara hi van trobar res després de tres anys, ningú no ho diu.',
        'Les monedes encara apareixen a la platja després de les tempestes. I de camí a Carolina la flota pren tres vaixells més.',
      ],
      place:
        'Probable: Herriot parla dels «derelictes de Bahama». La majoria dels historiadors creuen que són els vaixells de 1715. Estan escampats al llarg d’uns 50 km de costa.',
    },
    charleston: {
      name: 'Charleston, Carolina del Sud',
      title: 'Charles Town',
      source: 'Finals de maig de 1718',
      summary:
        'Amb quatre vaixells tanca el port de tota una ciutat. El seu preu: un cofre de medicines.',
      story: [
        'La ciutat més gran al sud de Filadèlfia acaba de passar una guerra terrible contra els yamasee. No té cap vaixell de guerra. A finals de maig, quatre vaixells pirates tiren l’àncora davant del port. Primer prenen la barca del pràctic, i després cada vaixell que entra o surt, vuit o nou en una setmana.',
        'Un d’ells és el Crowley, que va a Londres amb algunes de les persones més conegudes de la ciutat. Teach envia un passatger a terra amb un missatge. Si no arriba un cofre de medicines, enviarà al governador els caps dels seus presoners.',
      ],
      quest:
        '**Troba Charles Town**, com es deia llavors, un port de la costa de Carolina del Sud.',
      hint: 'És en una punta de terra on s’ajunten dos rius, més o menys a mig camí entre Savannah i el cap Fear. Més tard, al seu port es van fer els primers trets de la guerra de Secessió.',
      outcome: [
        'Mentre el consell delibera, els pirates que han portat el missatge es passegen pels carrers, i ningú no gosa tocar-los. El cofre s’envia. Teach deixa anar tothom, sense diners i «gairebé nus», com es queixa el governador.',
        'Tothom no. D’un vaixell que ve d’Angola s’emporta catorze de les persones esclavitzades que hi anaven. I per què medicines? Potser per la sífilis. A les restes del seu vaixell es va trobar una xeringa amb rastres de mercuri, el remei de l’època.',
      ],
      place:
        'Segur: el governador ho va escriure a Londres al cap de poques setmanes, i d’altres també.',
    },
    beaufort: {
      name: 'Pas de Beaufort, Carolina del Nord',
      title: 'Topsail Inlet',
      source: 'Cap al 10 de juny de 1718',
      summary:
        'El gran vaixell encalla. Un accident, o el millor truc de la seva vida?',
      story: [
        'Una setmana després la flota arriba a un pas entre les illes de sorra de Carolina del Nord. Les tres balandres s’hi esmunyen. El Queen Anne’s Revenge, de molt més calat, es clava en un banc de sorra. Hands hi va a treure’l amb l’Adventure, i encalla també. Els dos vaixells es perden.',
        'Teach diu a Bonnet que vagi a veure el governador i reculli el seu perdó. Quan Bonnet torna, Teach ja no hi és, i tampoc la petita balandra espanyola, el botí ni els homes que més li agraden.',
      ],
      quest:
        '**Troba Topsail Inlet**, com es deia aquest pas entre les illes el 1718.',
      hint: 'És a la costa de Carolina del Nord, just a l’oest del cap Lookout, al costat de la ciutat de Morehead City.',
      outcome: [
        'Herriot havia demanat que li tornessin la balandra. En comptes d’això el van deixar en un banc de sorra pelat amb uns setze més, sense menjar i sense bot. Van esperar la mort dues nits i un dia, fins que Bonnet els va rescatar.',
        'Tothom creia que havia encallat el vaixell expressament, diu Herriot, per no haver de repartir. El contramestre de la Revenge també ho va jurar. Però tots dos parlaven per salvar el coll. Bonnet va tornar a la pirateria, el van atrapar i al desembre el van penjar a Charles Town.',
      ],
      place:
        'Segur: un capità de la marina ho va comunicar abans d’un mes. El derelicte trobat aquí el 1996 és gairebé amb certesa aquest vaixell.',
    },
    bath: {
      name: 'Bath, Carolina del Nord',
      title: 'Bath',
      source: 'Juny de 1718',
      summary:
        'L’home més buscat de la costa es fa ciutadà honrat, per unes setmanes.',
      story: [
        'El rei Jordi ha promès perdonar tot pirata que es lliuri. En rigor, només val per als delictes anteriors al 5 de gener. Charles Town va ser al maig.',
        'Però Charles Eden, el governador de la pobra Carolina del Nord, no s’hi mira gaire. Teach arriba amb una vintena d’homes a la ciutat més antiga de la colònia, i aconsegueix el seu paper.',
      ],
      quest:
        '**Troba el poble de Bath**, en una riera darrere la costa de Carolina del Nord.',
      hint: 'És a la riba nord de l’ample riu Pamlico, a uns 80 km de la llarga cadena d’illes de sorra.',
      outcome: [
        'Un tribunal fins i tot declara que la balandra espanyola robada és seva. L’anomena Adventure, com la que va perdre, i ven el seu sucre i les seves teles més barats que els mercaders.',
        'El llibre de 1724 el casa aquí amb una noia de setze anys, la seva catorzena esposa, en un casament fet pel governador. No n’hi ha cap registre. Tampoc de cap casa, encara que t’ensenyin on era.',
      ],
      place:
        'Gairebé segur: moltes cartes diuen que es va lliurar al governador de Carolina del Nord, que vivia a prop d’aquí. El dia no se sap.',
    },
    bermuda: {
      name: 'Bermudes',
      title: 'Bermudes',
      source: '22 d’agost de 1718',
      summary: 'La vida honrada s’acaba quan passen dos vaixells francesos.',
      story: [
        'Teach aconsegueix permís per anar a l’illa danesa de Saint Thomas, a demanar una llicència per robar vaixells espanyols. Així tornaria a ser un corsari legal.',
        'No hi arriba mai. En ple oceà es troba dos vaixells francesos que tornen a casa des de la Martinica. L’un va ple de sucre i cacau, i l’altre, gairebé buit.',
      ],
      quest:
        '**Troba les Bermudes**, un grup minúscul d’illes soles a l’Atlàntic. Els vaixells francesos eren a l’est.',
      hint: 'Són uns 1.000 km a l’est de la costa de Carolina del Nord, la terra més propera, i tenen forma d’ham.',
      outcome: [
        'Fica les dues tripulacions al vaixell buit i les deixa marxar. El ple se l’emporta a casa. Allà jura que el va trobar a la deriva, sense ni una ànima a bord i sense papers.',
        'El tribunal se’l creu. El llibre de 1724 explica com de bé es va pagar: seixanta bótes de sucre per al governador, i vint per al seu secretari, Tobias Knight.',
      ],
      place:
        'Segur que va ser a l’est de les Bermudes, el 22 d’agost: es va saber al judici de la seva tripulació. A quina distància, no es diu.',
    },
    ocracoke: {
      name: 'Ocracoke, Carolina del Nord',
      title: 'Ocracoke',
      source: 'Setembre – novembre de 1718',
      summary:
        'Sucre en una tenda, un vaixell en flames i un robatori de nit. «Vinc de l’infern.»',
      story: [
        'Darrere d’una llarga illa de sorra dels Outer Banks munta el campament. Els vaixells de guerra no el poden seguir per aigües tan poc fondes. Una tenda guarda el sucre i el cacau. El vaixell francès crema fins a la línia de flotació, perquè ningú no el reconegui.',
        'La nit del 14 de setembre remunta el riu a rem per visitar Tobias Knight, amb quatre dels seus homes i regals: xocolata, sucre i dolços. Tornant, veu una barca a la riba.',
      ],
      quest:
        '**Troba Ocracoke**, una illa llarga i prima davant la costa de Carolina del Nord.',
      hint: 'Forma part de la cadena d’illes de sorra que hi ha davant del Pamlico Sound, al sud-oest del cap Hatteras. El poble envolta un petit port rodó a l’extrem sud.',
      outcome: [
        'A la barca hi ha un mercader, William Bell, el seu fill i un indígena. Teach demana beure, després reclama la seva espasa i exigeix els diners. Qui ets?, pregunta Bell. Ve de l’infern, diu Teach, i l’hi portarà. El colpeja tan fort que l’espasa es trenca. Després se’n va amb els diners i una copa de plata.',
        'A la tardor el visita un altre pirata, Charles Vane, i beuen durant dies. A Virgínia, el governador Alexander Spotswood sent que els pirates volen construir aquí un fort. Decideix acabar-hi, encara que aquesta no és la seva colònia.',
      ],
      place:
        'Segur: els seus propis homes van parlar del campament davant del tribunal. Ells i Bell van explicar el robatori, que va passar riu amunt, prop de Bath.',
    },
    'last-fight': {
      name: 'Teach’s Hole, illa d’Ocracoke',
      title: 'L’últim combat',
      source: '22 de novembre de 1718',
      summary:
        'Dues balandres sense canons arriben a trenc d’alba. La majoria dels seus homes estan amagats sota coberta.',
      story: [
        'Spotswood paga dues balandres petites, i la marina hi posa uns seixanta homes. Els mana el tinent Robert Maynard. Al vespre troba l’Adventure ancorada darrere l’illa. Hi ha una vintena d’homes a bord; tenen convidats i beuen tota la nit.',
        'Al matí les balandres s’acosten a rem, perquè no fa vent. Teach aixeca un got. «Maleït sigui qui doni o demani clemència.» Després dispara tots els canons alhora, carregats de perdigons i ferro vell. Cauen una vintena de mariners.',
      ],
      quest:
        '**Troba el lloc de l’últim combat.** Ja coneixes l’illa. Va ser al canal estret del seu costat interior, prop del pas de l’extrem sud.',
      hint: 'L’illa és Ocracoke, als Outer Banks de Carolina del Nord. Mira just al sud-oest del poble.',
      outcome: [
        'Maynard envia els seus homes sota coberta. Teach veu una coberta gairebé buida i hi salta amb els seus. Llavors s’obren les escotilles. Lluiten cos a cos uns sis minuts, fins que Teach cau, amb cinc trets i una vintena de talls al cos.',
        'A l’Adventure, un pirata negre que es diu Caesar espera al dipòsit de la pólvora amb una metxa encesa, amb ordres de fer volar tothom. Dos presoners l’aturen. Han mort deu pirates, i més o menys uns altres tants homes del rei. Maynard fa tallar el cap de Teach.',
      ],
      place:
        'Segur: cartes i papers de la marina anomenen aquest pas. El canal encara es diu Teach’s Hole, el forat de Teach.',
    },
    hampton: {
      name: 'Hampton, Virgínia',
      title: 'Hampton',
      source: 'Gener – març de 1719',
      summary:
        'Un cap en un pal, i un judici en què la paraula de quatre testimonis no compta.',
      story: [
        'Maynard torna a casa amb el cap penjat del bauprès. Hi ha una recompensa de cent lliures. El posen en un pal a la desembocadura d’un riu, com a avís per a tot vaixell que passi.',
        'Al març jutgen els seus homes a la capital, Williamsburg. Quatre d’ells, James Blake, Richard Stiles, James White i Thomas Gates, són negres. Expliquen al tribunal el sucre, la xocolata i la visita nocturna a Tobias Knight.',
      ],
      quest: '**Troba Hampton**, el port de Virgínia on va tornar Maynard.',
      hint: 'És on el riu James desemboca a la badia de Chesapeake, davant de Norfolk. És una de les ciutats angleses més antigues d’Amèrica, i al principi es deia Kecoughtan.',
      outcome: [
        'Knight es defensa a Carolina del Nord. Aquests quatre «no són més que esclaus negres», diu, i segons les lleis i els costums d’Amèrica la seva paraula no val res contra un blanc. El consell el declara innocent. Aleshores, als quatre homes ja els han penjat.',
        'Quants van morir amb ells es discuteix: tretze al llibre de 1724, sis segons un historiador que va llegir els papers de la marina. Israel Hands va ser indultat. Tampoc a Spotswood no li van donar les gràcies. Carolina del Nord el va acusar d’entrar per força al seu territori.',
      ],
      place:
        'Gairebé segur pel que fa a la tornada. Que el cap fos al lloc que avui es diu Blackbeard’s Point és una tradició.',
    },
  },
}
