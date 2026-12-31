import type { ScenarioTexts } from '../scenario.ts'
import type { ColumbusStop } from './stops.ts'

export const ca: ScenarioTexts<ColumbusStop> = {
  title: 'Els viatges de Cristòfor Colom',
  dates: '1492–1506',
  summary:
    'Navega cap a l’oest per arribar a Àsia i ensopega amb un continent del qual ningú a Europa ha sentit parlar. Quatre travesses, de tres vaixells petits a una platja de Jamaica, i el que van fer als qui hi vivien.',
  intro: [
    'El 1492 Cristòfor Colom, un mariner de Gènova, vol arribar a les riqueses d’Àsia navegant cap a l’oest. Creu que la Terra és molt més petita del que és. Els savis l’hi diuen, i tenen raó. Però la reina Isabel de Castella i el rei Ferran d’Aragó li ho deixen provar.',
    'Segueix-lo en quatre viatges. Llegeix cada part de la història, troba al mapa on et porta i mira com creixen les rutes, un color per a cada viatge.',
    'El seu propi diari s’ha perdut. Ens en queda un llarg resum del frare Bartolomé de las Casas, a més de cartes de Colom i de gent que va navegar amb ell. Tots són espanyols o estan al servei d’Espanya. Els habitants de les illes no van deixar cap relat escrit, i per això només els veiem amb els ulls dels qui van prendre la seva terra. Cada parada et diu fins a quin punt és segur el lloc.',
  ],
  ending: [
    'Colom no va renunciar mai clarament a la idea que havia arribat a Àsia. Per això el nou continent no porta el seu nom. El 1507 un cartògraf el va anomenar Amèrica, per Amerigo Vespucci, que havia escrit que era un món nou.',
    'Per a la gent de les illes va ser la fi del seu món. Les malalties d’Europa, el treball forçat, la fam i la guerra els van matar tan de pressa que, al cap d’unes dècades, només quedaven centenars de taïnos a La Hispaniola, on n’hi havia hagut desenes o centenars de milers. Després, els vaixells hi van portar africans esclavitzats perquè treballessin al seu lloc.',
    'Els taïnos no van desaparèixer del tot. Molta gent del Carib en descendeix, i alguns es diuen taïnos avui. Tu també fas servir les seves paraules: hamaca, canoa, huracà, tabac i barbacoa.',
  ],
  travellers: [
    'Primer viatge, 1492–1493',
    'Segon viatge, 1493–1496',
    'Tercer viatge, 1498–1500',
    'Quart viatge, 1502–1504',
  ],
  stops: {
    palos: {
      name: 'Palos de la Frontera, Espanya',
      title: 'Palos',
      source: '3 d’agost de 1492',
      summary:
        'Tres vaixells petits i uns 90 homes surten d’un modest port de riu per buscar Àsia per l’oest.',
      story: [
        'Colom fa anys que espera això. Portugal el va rebutjar, i al principi Espanya també. Ara el rei i la reina li prometen el títol d’almirall, el govern de totes les terres que trobi i una desena part de les seves riqueses.',
        'Un port petit ha d’aportar dos dels vaixells, com a càstig per una vella falta. Els mariners no es refien del foraster. Martín Alonso Pinzón, un capità que aquí coneix tothom, els convenç perquè hi vagin.',
      ],
      quest:
        '**Troba Palos**, un poble al costat d’un riu del sud-oest d’Espanya, prop de la frontera amb Portugal.',
      hint: 'És a Andalusia, a l’altra banda de l’aigua des de Huelva, on el Tinto i l’Odiel arriben a l’Atlàntic.',
      outcome: [
        'El divendres 3 d’agost, a les vuit del matí, la Santa María, la Pinta i la Niña travessen la barra de la desembocadura.',
        'No navega de seguida cap a l’oest. Baixa al sud, a les illes Canàries, l’última terra que Espanya té a l’oceà.',
      ],
      place:
        'Segur: el diari dona el port i l’hora. Des d’aleshores el riu s’ha omplert de fang, i l’antic port és sec.',
    },
    gomera: {
      name: 'La Gomera, illes Canàries',
      title: 'La Gomera',
      source: 'Agost – 6 de setembre de 1492',
      summary:
        'Reparacions, aigua, llenya i carn a la vora del món conegut. Després, res més que oceà.',
      story: [
        'Al cap de tres dies es deixa anar el timó de la Pinta. Colom sospita de l’amo, que no volia anar-hi. Calen setmanes per arreglar-lo, a les Canàries. Pel camí, les tripulacions veuen sortir foc de la gran muntanya de Tenerife.',
        'Després els vaixells es reuneixen en una illa rodona, més petita, per carregar aigua, llenya i carn. Allà hi ha gent que jura que cada any veu terra, molt lluny a l’oest.',
      ],
      quest:
        '**Troba La Gomera**, una petita illa rodona a l’oest de les Canàries.',
      hint: 'És just a l’oest de Tenerife i fa uns 25 km d’amplada, amb valls profundes que van del centre al mar.',
      outcome: [
        'El 6 de setembre es fan a la vela. Aviat no queda terra a la vista. Colom anota cada dia dues distàncies: la vertadera, i una de més curta per a la tripulació, perquè «no s’espantés».',
        'Passen les setmanes. Les agulles de les brúixoles ja no assenyalen on haurien. El 10 d’octubre els homes no poden més, i ell els respon que és inútil queixar-se: continuarà fins que trobi les Índies.',
      ],
      place: 'Segur: el diari anomena l’illa i el dia que en va sortir.',
    },
    guanahani: {
      name: 'San Salvador, Bahames',
      title: 'Guanahani',
      source: '12 d’octubre de 1492',
      summary:
        'Dues hores després de mitjanit, un mariner veu terra. Aquell mateix vespre Colom ja pensa en servents.',
      story: [
        'L’11 d’octubre passen surant un bastó treballat i una branca carregada de baies. Aquell vespre els mariners canten la Salve Regina, com cada dia. A les deu Colom creu veure una llum, «com una candeleta de cera que pujava i baixava».',
        'Dues hores després de mitjanit Rodrigo de Triana, a la Pinta, veu terra. Al matí baixa gent a la platja. Són lucaians, i anomenen la seva illa Guanahani.',
      ],
      quest:
        '**Troba Guanahani**, una illa baixa amb llacunes al mig, a la vora exterior de les Bahames.',
      hint: 'El més probable és que sigui l’illa que mira a l’Atlàntic obert a uns 600 km al sud-est de Miami. Fa uns 20 km de llarg.',
      outcome: [
        'Colom desembarca amb la bandera reial i declara que l’illa és d’Espanya. Reparteix gorres vermelles i grans de vidre. La gent neda fins a les barques amb lloros, cotó i llances. Ell anomena l’illa San Salvador, i a ells «indis».',
        '«Deuen ser bons servidors», escriu ja aquell primer dia. Dos dies després en pren set per força perquè li facin d’intèrprets, i anota que amb cinquanta homes podria obligar els altres a fer tot el que volgués.',
      ],
      place:
        'Incert: el diari descriu una illa plana i verda, amb una gran llacuna i un escull al voltant. La majoria pensa en aquesta, que per això va rebre el nom de San Salvador el 1925. Se n’han proposat unes quantes més.',
    },
    bariay: {
      name: 'Bariay, Cuba',
      title: 'Bariay',
      source: '28 d’octubre de 1492',
      summary:
        'Pren Cuba per Àsia i envia un home que sap hebreu i àrab a buscar-ne el rei.',
      story: [
        'La gent que s’ha endut li parla d’una gran illa anomenada Colba. Ha de ser Cipango, pensa, el Japó de Marco Polo, i més enllà la terra del Gran Kan.',
        'Entra en un riu entre arbres i palmeres. És «la més bella que ulls hagin vist». Els pescadors han fugit i només queda un gos, que no borda mai. Una muntanya en porta una altra de petita al damunt, «com una bella mesquita».',
      ],
      quest: '**Troba la badia de Bariay**, a la costa nord-est de Cuba.',
      hint: 'És a la província d’Holguín, uns 35 km al nord-est de la ciutat d’aquest nom, entre Gibara i les platges de Guardalavaca.',
      outcome: [
        'Més endavant a la costa envia dos homes terra endins, cap al rei. Un és Luis de Torres, que sap hebreu i una mica d’àrab, llengües útils a la cort del Kan. Troben un poble d’unes cinquanta cases, on els reben amb grans honors.',
        'De tornada es creuen amb gent que aspira el fum d’un rotlle de fulles encès. És la primera vegada que uns europeus veuen el tabac.',
      ],
      place:
        'Gairebé segur: la muntanya que sembla una mesquita s’alça darrere d’aquesta badia. Algunes altres de la costa també el reclamen.',
    },
    navidad: {
      name: 'Caracol, Haití',
      title: 'La Navidad',
      source: '25 de desembre de 1492',
      summary:
        'La nit de Nadal porta el timó un noi, i la Santa María encalla.',
      story: [
        'De Cuba passa a una illa gran que anomena La Española, La Hispaniola. Els taïnos que hi viuen porten or. Un dels seus reis, Guacanagarí, el convida a visitar-lo.',
        'La nit de Nadal el mar és quiet com l’aigua d’una escudella. Tothom dorm, i el mariner del timó el deixa a un noi, cosa que està prohibida. Cap a mitjanit la Santa María llisca sobre un banc de sorra, tan suaument que gairebé ningú no se n’adona.',
      ],
      quest:
        '**Troba La Navidad**, en una àmplia badia de la costa nord d’Haití.',
      hint: 'És uns 15 km a l’est de la ciutat de Cap Haitià, prop de la frontera amb la República Dominicana.',
      outcome: [
        'El vaixell està perdut. Guacanagarí plora quan ho sap, i la seva gent ho porta tot a terra. No hi falta ni una agulla. «Estimen el proïsme com a si mateixos», escriu Colom.',
        'Ell ho pren com un senyal de Déu que ha de deixar homes aquí. Amb la fusta del vaixell construeixen un fort i li donen el nom de la festa, Navidad. S’hi queden 39 homes, per buscar or fins que ell torni.',
      ],
      place:
        'Probable: la badia encaixa amb el diari, i el 1977 s’hi van desenterrar coses que potser són del fort. No hi ha cap prova definitiva, i el vaixell no s’ha trobat mai.',
    },
    samana: {
      name: 'Badia de Samaná, República Dominicana',
      title: 'El golf de les Fletxes',
      source: '13 de gener de 1493',
      summary:
        'Uns homes d’arcs llargs no volen vendre totes les seves armes. Arriba el primer combat.',
      story: [
        'De camí a l’est, buscant un vent que el porti a casa, fondeja en una gran badia. La gent d’aquí és diferent. Porten la cara emmascarada de carbó i els cabells llargs lligats al darrere, i tenen arcs tan grans com els dels anglesos. Probablement són ciguayos.',
        'Set mariners baixen a terra a comprar arcs. Els homes en venen dos. Després més de cinquanta corren a buscar les armes i unes cordes.',
      ],
      quest:
        '**Troba el golf de les Fletxes**, una badia llarga i estreta a l’est de La Hispaniola.',
      hint: 'És a la costa nord-est de la República Dominicana, al sud d’una península muntanyosa. A l’hivern hi venen les balenes geperudes.',
      outcome: [
        'Els mariners ataquen primer. Fereixen dos homes, i els altres fugen deixant enrere les fletxes. És la primera sang entre espanyols i habitants d’aquestes illes que recull el diari.',
        'L’endemà el seu cap ve al vaixell en so de pau, i Colom li dona galetes i mel. El 16 de gener posa rumb a Espanya.',
      ],
      place:
        'Gairebé segur que va ser en aquesta badia o al seu costat. A quina platja, no ho sap ningú.',
    },
    'santa-maria': {
      name: 'Santa Maria, Açores',
      title: 'Santa Maria',
      source: '14–24 de febrer de 1493',
      summary:
        'Sobreviuen a una tempesta terrible, van en camisa a donar gràcies i acaben detinguts.',
      story: [
        'Pinzón ha tornat amb la Pinta. A mitjan febrer una tempesta colpeja els dos vaixells petits, que es perden de vista. A la Niña els homes treuen cigrons d’una gorra per triar qui anirà en pelegrinatge. Colom treu el que porta una creu.',
        'Tem que ningú no arribi a saber mai què ha trobat. Ho escriu en un pergamí, l’embolica en una tela encerada, el tanca en un barril i el llança al mar.',
      ],
      quest: '**Troba la primera illa** on arriben, al sud-est de les Açores.',
      hint: 'És petita, d’uns 15 km de llarg, i és al sud de São Miguel, molt endins de l’Atlàntic, a la latitud del sud d’Espanya.',
      outcome: [
        'La meitat de la tripulació va en camisa fins a una capella, tal com havia promès. Mentre resen, els portuguesos els detenen. El capità també vol Colom.',
        'Ell amenaça i negocia, i el vent li trenca els cables. Al cap d’uns quants dies un notari i dos capellans llegeixen els seus papers, i els homes queden lliures. El barril no es va trobar mai.',
      ],
      place:
        'Segur: el diari en dona el nom. Es diu que la capella és la d’Anjos, a la costa nord.',
    },
    lisbon: {
      name: 'Lisboa, Portugal',
      title: 'Lisboa',
      source: '4–13 de març de 1493',
      summary:
        'Una altra tempesta l’empeny cap al rei que un dia el va fer fora.',
      story: [
        'Vol arribar a Espanya, però una nova tempesta li esquinça totes les veles i l’empeny cap a les roques. El 4 de març se salva a la desembocadura d’un gran riu, precisament a Portugal.',
        'Al seu costat hi ha un gran vaixell de guerra. El patró és Bartolomeu Dias, que ha doblat l’extrem sud d’Àfrica. Després arriben multituds en barca a veure els «indis», tantes que cobreixen l’aigua.',
      ],
      quest:
        '**Troba Lisboa**, el port des d’on Portugal envia els vaixells a Àfrica.',
      hint: 'És al Tajo, prop d’on el riu arriba a l’Atlàntic.',
      outcome: [
        'El rei Joan II el rep amb honors. Anys enrere es va negar a pagar aquest viatge. Ara comenta que, segons un vell tractat, les noves terres són seves.',
        'Els dos regnes discuteixen fins al Tractat de Tordesillas de 1494, que talla l’oceà en dos: l’oest per a Espanya, l’est per a Portugal. Ningú no ho pregunta als qui hi viuen.',
      ],
      place:
        'Segur: va fondejar a Restelo, el Belém d’avui. Va veure el rei en un monestir a uns 50 km.',
    },
    barcelona: {
      name: 'Barcelona, Espanya',
      title: 'Barcelona',
      source: 'Abril de 1493',
      summary:
        'Amb lloros, or i sis captius es presenta davant el rei i la reina, i pot seure.',
      story: [
        'El 15 de març torna a ser al riu que va deixar set mesos abans. Pinzón també ha tornat, malalt, i mor poc després. La cort és a l’altra punta del país.',
        'Colom travessa Espanya amb lloros, màscares d’or i la gent que s’ha endut de les illes. Una carta a la cort se li ha avançat. Impresa aquella primavera, aviat porta la notícia per tot Europa.',
      ],
      quest: '**Troba Barcelona**, on s’allotgen el rei i la reina.',
      hint: 'És el gran port mediterrani de Catalunya, entre dos rius i una serra.',
      outcome: [
        'Ferran i Isabel s’aixequen per saludar-lo i el deixen seure al seu costat, un honor ben rar. Ara és almirall de la mar Oceana i virrei de les Índies.',
        'A la carta els promet or, cotó, espècies i «esclaus, tants com en manin carregar». Volen que hi torni de seguida, amb molts més vaixells.',
      ],
      place:
        'Segur: la cort era aquí aquella primavera. No se sap en quin edifici el van rebre. Alguns diuen que al palau reial, a la plaça del Rei.',
    },
    cadiz: {
      name: 'Cadis, Espanya',
      title: 'Cadis',
      source: '25 de setembre de 1493',
      summary:
        'Aquesta vegada són 17 vaixells i més de mil homes, que venen a quedar-se.',
      story: [
        'Sis mesos després ja no cal convèncer ningú. Soldats, pagesos, artesans, capellans i joves nobles hi volen anar. Carreguen cavalls, porcs, blat, canya de sucre i armes de foc.',
        'També hi va un metge de la cort. El doctor Chanca explicarà el viatge en una llarga carta a la seva ciutat, Sevilla.',
      ],
      quest:
        '**Troba Cadis**, un vell port en una estreta llengua de terra del sud d’Espanya.',
      hint: 'És a l’Atlàntic, al nord-oest de l’estret de Gibraltar, gairebé tot envoltat d’aigua.',
      outcome: [
        'El 25 de setembre surten 17 vaixells amb uns 1.200 homes. Ja no és una exploració. Van a fundar una colònia.',
        'Navega més al sud que la primera vegada. Passades les Canàries, els alisis els porten a l’altra banda de l’oceà en només tres setmanes.',
      ],
      place: 'Segur: el doctor Chanca anomena el port i el dia.',
    },
    dominica: {
      name: 'Dominica',
      title: 'L’illa del Diumenge',
      source: '3 de novembre de 1493',
      summary:
        'A l’alba d’un diumenge el pilot crida, i davant seu s’alça una muntanya verda.',
      story: [
        'Els homes estan farts del mal menjar i de treure aigua dels vaixells. Segons el doctor Chanca, tots sospiraven per veure terra.',
        'A l’alba del diumenge 3 de novembre un pilot crida: «Albíxeres, que tenim terra!». Davant seu s’alça una illa alta i muntanyosa, verda fins a tocar l’aigua. Aquell mateix dia n’apareixen cinc més.',
      ],
      quest:
        '**Troba l’illa que porta el nom del diumenge**, al mig de l’arc de les Petites Antilles.',
      hint: 'És una de les illes més muntanyoses del Carib, entre Guadalupe i la Martinica, i un país tota sola.',
      outcome: [
        'En recorren la costa més d’una llegua buscant un port i no el troben, de manera que fondegen en una illa plana propera. Uns mariners hi tasten una fruita desconeguda. Se’ls infla la cara i gairebé embogeixen de dolor.',
        'El seu poble, els kalinagos, l’anomenava Wai’tu kubuli. Encara hi viuen avui, i tenen un territori propi a la costa est.',
      ],
      place:
        'Gairebé segur: l’illa ha conservat el nom, i és on la situa el doctor Chanca.',
    },
    guadeloupe: {
      name: 'Guadalupe, França',
      title: 'Guadalupe',
      source: '4–10 de novembre de 1493',
      summary:
        'Una cascada sembla que caigui del cel, set homes es perden al bosc i un rumor es torna pretext.',
      story: [
        'L’illa següent té una muntanya «que semblava que volia arribar al cel». Des de tres llegües hi veuen una cosa blanca i fan apostes: roca o aigua? És una cascada.',
        'Els pobles són buits, perquè la gent ha fugit. A les cases els espanyols troben bones teles de cotó, i ossos humans. Ara estan convençuts que són els caribs, dels quals es diu que mengen gent.',
      ],
      quest:
        '**Troba Guadalupe**, dues illes que gairebé es toquen, com les ales d’una papallona.',
      hint: 'És al nord de Dominica. Van desembarcar a l’ala oest, que és alta i té un volcà.',
      outcome: [
        'Un capità es perd al bosc amb sis homes. És tan espès que no veuen les estrelles, i triguen quatre dies a tornar. Unes dones captives a l’illa van als vaixells i demanen que se les enduguin.',
        'Avui molts historiadors dubten del que es diu aquí sobre menjar gent. Els ossos potser eren d’avantpassats, guardats amb respecte. Per a Espanya la paraula «carib» aviat va tenir la seva utilitat: els qui eren anomenats així es podien esclavitzar per llei.',
      ],
      place:
        'Segur: ha conservat el nom que ell li va donar, el d’un monestir d’Espanya. La cascada és probablement una de les de Carbet.',
    },
    'saint-croix': {
      name: 'Saint Croix, Illes Verges dels Estats Units',
      title: 'Santa Cruz',
      source: '14 de novembre de 1493',
      summary:
        'Quatre homes i dues dones en una canoa es defensen de vint-i-cinc espanyols.',
      story: [
        'Al migdia arriben a una illa conreada de punta a punta. Una barca va a terra i s’endú dones i nois d’un poble.',
        'Quan torna, una canoa dobla la punta: quatre homes, dues dones i un noi. Veuen la flota i durant una hora no es mouen, de tan astorats.',
      ],
      quest:
        '**Troba Santa Cruz**, una illa allargada i solitària al sud de les altres illes Verges.',
      hint: 'És uns 100 km al sud-est de Puerto Rico. La badia es troba al mig de la costa nord.',
      outcome: [
        'Els espanyols els tallen el pas. Aleshores tots sis agafen els arcs, tant les dones com els homes, «amb molta gosadia», escriu el doctor Chanca. Fins i tot amb la canoa bolcada continuen disparant dins l’aigua. Toquen dos espanyols, i un d’ells mor.',
        'Els capturen tots, un de ferit de mort. Un noble que va a bord, Michele da Cuneo, presumirà en una carta que Colom li va donar una de les dones, i que la va colpejar i violar. És un dels pocs relats que diuen obertament què significava la conquesta.',
      ],
      place:
        'Gairebé segur: la badia de Salt River encaixa amb els relats. És l’únic lloc dels Estats Units d’avui on se sap que van desembarcar homes de Colom.',
    },
    'navidad-burned': {
      name: 'Caracol, Haití',
      title: 'La Navidad, onze mesos després',
      source: '27–28 de novembre de 1493',
      summary:
        'Dispara dos canons per saludar els 39 homes que hi va deixar. No respon ningú.',
      story: [
        'S’afanya a tornar amb els homes del fort. Pel camí, a la vora d’un riu, la seva gent troba quatre cadàvers, dos amb cordes. Un dels quatre porta barba. La gent de les illes no en té.',
        'De nit fondegen davant el lloc on es va perdre la Santa María. Colom fa disparar dos canons. No arriba cap resposta, i no hi ha ni una llum a la riba.',
      ],
      quest:
        '**Torna a La Navidad**, el fort fet amb la fusta de la Santa María. Aquesta vegada ja saps el camí.',
      hint: 'És a la costa nord d’Haití, a l’est de Cap Haitià, on va passar el seu primer Nadal a les illes.',
      outcome: [
        'El fort és cremat fins a terra, i els 39 homes són morts. S’havien barallat entre ells per l’or i les dones, i alguns n’havien pres tres o quatre cadascun. Després el cacic Caonabo va baixar de les muntanyes i va matar els altres.',
        'Guacanagarí diu que va lluitar al seu costat i que el van ferir. El doctor Chanca li mira la cama i no hi troba res. Colom ho deixa passar, però l’amistat s’ha acabat.',
      ],
      place:
        'Probable, com la primera vegada: el fort no s’ha trobat mai amb certesa.',
    },
    isabela: {
      name: 'La Isabela, República Dominicana',
      title: 'La Isabela',
      source: 'Gener de 1494 – març de 1496',
      summary:
        'La primera ciutat espanyola d’Amèrica: fam, febre i un tribut d’or que ningú no pot pagar.',
      story: [
        'Tenen el vent tan en contra que tornar enrere per la costa els costa més que tot l’oceà. Esgotats, desembarquen al primer bon lloc, i Colom hi funda una ciutat. Li posa el nom de la reina.',
        'Té una església, un magatzem i una casa de pedra per a ell. Però al cap de pocs dies un terç dels homes està malalt, i s’acaba el menjar. Molts són joves nobles que mai no van pensar a treballar. Ara ho han de fer, i per això l’odien.',
      ],
      quest:
        '**Troba La Isabela**, la primera ciutat que Espanya va fundar a Amèrica, a la costa nord de La Hispaniola.',
      hint: 'És a la República Dominicana, a l’oest de Puerto Plata, en una petita punta al costat d’un riu.',
      outcome: [
        'Hi ha or a les muntanyes del Cibao, però massa poc. El 1495 Colom envia unes 500 persones a Espanya per vendre-les com a esclaves, i fa la guerra amb cavalls i gossos als qui es resisteixen.',
        'Després exigeix un tribut. A la terra de l’or, tots els de 14 anys o més han d’omplir d’or en pols un picarol de falcó cada tres mesos. És més del que donen els rius. Els qui no poden pagar són castigats. Molts fugen, molts moren de fam. El 1500 la ciutat és deserta.',
      ],
      place: 'Segur: se n’han excavat els fonaments, i es poden visitar.',
    },
    juventud: {
      name: 'Illa de la Juventud, Cuba',
      title: 'La Evangelista',
      source: 'Juny de 1494',
      summary: 'Tots els homes a bord han de jurar que Cuba no és una illa.',
      story: [
        'A l’abril deixa la colònia al seu germà Diego i se’n va a buscar la Xina. Durant setmanes segueix la costa sud de Cuba, per un laberint d’illots, en una aigua que de vegades és blanca com la llet.',
        'Ha de ser terra ferma. Una illa no pot ser tan llarga. Però els vaixells fan aigua, el menjar es podreix i les tripulacions volen tornar a casa.',
      ],
      quest:
        '**Troba La Evangelista**, la gran illa on fa mitja volta, al sud de l’oest de Cuba.',
      hint: 'És gairebé rodona, d’uns 60 km d’amplada, i des d’aleshores ha tingut molts noms, entre ells el d’illa de Pins.',
      outcome: [
        'El 12 de juny envia un notari de vaixell en vaixell. Tots han de jurar que Cuba és la terra ferma d’Àsia. Qui després digui una altra cosa pagarà una multa i li tallaran la llengua.',
        'El final de l’illa ja no és gaire lluny, però ell no ho sap. Omple aquí els barrils d’aigua i fa mitja volta. Arriba a La Isabela tan malalt que gairebé no hi veu.',
      ],
      place:
        'Gairebé segur: és l’única illa gran davant d’aquella costa. El jurament es va fer just abans, al llarg de la costa de Cuba.',
    },
    sanlucar: {
      name: 'Sanlúcar de Barrameda, Espanya',
      title: 'Sanlúcar',
      source: '30 de maig de 1498',
      summary:
        'La seva fama s’ha apagat, i triga dos anys a reunir sis vaixells i prou homes.',
      story: [
        'Va tornar el 1496, i amb ell les queixes dels colons. L’or no ha pagat els vaixells. Ja gairebé ningú no vol anar a les Índies, de manera que als condemnats se’ls ofereix el perdó si hi van.',
        'Fins al 1498 no aconsegueix equipar sis vaixells. El rei de Portugal, segons diuen, creia que hi havia una gran terra al sud. Colom vol veure si tenia raó.',
      ],
      quest:
        '**Troba Sanlúcar**, a la desembocadura del riu que porta a Sevilla.',
      hint: 'És on el Guadalquivir arriba a l’Atlàntic, uns 35 km al nord de Cadis, davant els aiguamolls de Doñana.',
      outcome: [
        'Surt el 30 de maig «en nom de la Santíssima Trinitat». L’esperen vaixells de guerra francesos, i per això fa una volta per Madeira.',
        'A les Canàries envia tres vaixells directes a La Hispaniola amb provisions. Amb els altres tres posa rumb al sud, més lluny que mai.',
      ],
      place: 'Segur: Las Casas anomena el port i el dia.',
    },
    'boa-vista': {
      name: 'Boa Vista, Cap Verd',
      title: 'Boa Vista',
      source: '27 de juny de 1498',
      summary:
        'Una illa anomenada «bona vista», on res no és verd i els malalts mengen tortugues.',
      story: [
        'Davant d’Àfrica hi ha unes illes que pertanyen a Portugal. El seu nom és fals, comenta: es diuen com un cap verd, però són tan seques que no hi veu res de verd.',
        'Fondeja a la segona. Aquí hi venen leprosos a curar-se. Mengen tortugues i es renten amb la seva sang.',
      ],
      quest: '**Troba Boa Vista**, una illa seca de dunes a l’est de Cap Verd.',
      hint: 'És l’illa de Cap Verd més propera a Àfrica, al sud de Sal, i gairebé rodona.',
      outcome: [
        'Aquí només hi ha sis o set cases, i moltíssimes cabres. Carrega sal i carn. A l’illa següent espera vuit dies que li donin bestiar per a la colònia, en va.',
        'Al juliol el vent para del tot. Durant vuit dies els vaixells estan quiets amb tanta calor que els homes es pensen que cremaran. Rebenten les bótes de vi, i la carn es podreix. Quan torna el vent, hi corre dret cap a l’oest.',
      ],
      place: 'Segur: Las Casas dona el nom que encara conserva.',
    },
    trinidad: {
      name: 'Trinidad, Trinitat i Tobago',
      title: 'Trinidad',
      source: '31 de juliol de 1498',
      summary:
        'Quan gairebé no queda aigua, un mariner veu tres muntanyes. La dansa de benvinguda surt malament.',
      story: [
        'Després de setmanes al mar els falta l’aigua. Colom renuncia a l’oest i vira al nord, cap a les illes que coneix. Aquell migdia el seu criat Alonso Pérez puja dalt del pal i veu tres muntanyes, unides pel peu.',
        'Havia decidit donar a la primera terra que trobés el nom del Déu que és tres i un. Li sembla un miracle.',
      ],
      quest:
        '**Troba Trinidad**, una illa gran i quadrada molt a prop de la costa de l’Amèrica del Sud.',
      hint: 'És l’illa més meridional del Carib, a només uns 11 km de Veneçuela al punt més proper.',
      outcome: [
        'Arriba una canoa amb 25 joves. Per complaure’ls, Colom fa tocar un tamborí i que ballin uns nois a coberta. Ells ho prenen per una dansa de guerra, deixen anar els rems i disparen un núvol de fletxes.',
        'Al sud veu una altra costa. La pren per una illa més. És l’Amèrica del Sud.',
      ],
      place:
        'Segur: ha conservat el nom. Les tres muntanyes són probablement les Trinity Hills, al sud-est.',
    },
    paria: {
      name: 'Golf de Paria, Veneçuela',
      title: 'Paria',
      source: 'Agost de 1498',
      summary:
        'Aquí corre tanta aigua dolça que només pot venir d’un continent.',
      story: [
        'De nit, a l’estret, sent un bramul terrible. Una onada tan alta com el vaixell arriba, l’aixeca i el deixa caure. Escriu que encara sent la por al cos. Anomena l’estret Boca de la Serp.',
        'Al darrere hi ha un golf en calma. Com més s’hi endinsa, menys salada és l’aigua. Al final és tan dolça que es pot beure.',
      ],
      quest:
        '**Troba el golf de Paria**, un mar gairebé tancat entre Trinidad i el continent.',
      hint: 'És a l’extrem nord-est de Veneçuela. Una llarga península muntanyosa el tanca pel nord, i el delta de l’Orinoco queda al sud.',
      outcome: [
        'Cap al 5 d’agost els seus homes desembarquen a la península. Que se sàpiga, cap europeu no havia trepitjat abans l’Amèrica del Sud. La gent és amable, viu en bones cases i porta or i perles. Ell se n’endú sis.',
        'Tanta aigua necessita una terra immensa. Escriu al rei i a la reina sobre «aquestes terres tan grans, que són un altre món». Després se li acut una altra cosa. La Bíblia diu que del Paradís terrenal surt un gran riu, i tothom diu que és al final d’Orient. Potser hi és a prop.',
      ],
      place:
        'Segur que va ser aquest golf. Es discuteix on exactament van desembarcar els primers homes a la península.',
    },
    'santo-domingo': {
      name: 'Santo Domingo, República Dominicana',
      title: 'Santo Domingo',
      source: 'Agost de 1498 – octubre de 1500',
      summary: 'Al virrei de les Índies li posen cadenes i l’envien a casa.',
      story: [
        'El seu germà Bartomeu ha traslladat la colònia a la costa sud de La Hispaniola. Quan arriba Colom, mig cec pel mal d’ulls, bona part dels colons s’ha revoltat.',
        'No aconsegueix posar-hi ordre. Dona terres als rebels, i els taïnos que hi viuen perquè les hi treballin. D’altres els fa penjar. Amb cada vaixell arriben queixes a Espanya, i la cort envia un jutge, Francisco de Bobadilla.',
      ],
      quest:
        '**Troba Santo Domingo**, la nova capital de la colònia, a la desembocadura d’un riu.',
      hint: 'És a la costa sud de La Hispaniola, i avui és la capital de la República Dominicana.',
      outcome: [
        'Quan Bobadilla entra al port, l’agost de 1500, hi ha cossos penjats a la forca. S’instal·la a la casa de l’almirall i fa encadenar els tres germans. No costa trobar testimonis.',
        'Al mar, el capità s’ofereix a treure-li les cadenes. Segons el seu fill, Colom s’hi nega: només ho poden fer el rei i la reina. Ho fan, i se n’avergonyeixen. Però no tornarà a governar mai.',
      ],
      place:
        'Segur: la ciutat no s’ha mogut mai gaire. Al principi era a l’altra riba del riu.',
    },
    hurricane: {
      name: 'Santo Domingo, República Dominicana',
      title: 'El port tancat',
      source: '29 de juny de 1502',
      summary:
        'Avisa d’un huracà i ningú no se’l creu. Una flota d’una trentena de vaixells es fa a la mar.',
      story: [
        'Té més de 50 anys i està malalt. Amb quatre vaixells vells pot sortir una vegada més, a buscar un pas cap a l’Índia. El seu fill Ferran, de 13 anys, va a bord. Hi ha una ordre estricta: no ha de desembarcar a la seva pròpia colònia.',
        'Però un dels vaixells gairebé no pot navegar, i ell veu els senyals d’una gran tempesta. Així que fondeja davant el mateix port on el van encadenar, demana refugi i avisa el governador que no deixi sortir la seva flota.',
      ],
      quest: '**Troba el port que té tancat**. Ja hi has estat.',
      hint: 'És la capital que va fundar el seu germà, a la costa sud de La Hispaniola.',
      outcome: [
        'El governador Ovando s’hi nega, i la gent se’n riu, del profeta. La flota surt cap a Espanya, carregada d’or. Al cap de dos dies colpeja l’huracà. S’enfonsen una vintena de vaixells amb prop de 500 persones. Entre elles, Bobadilla i un cacic captiu, Guarionex.',
        'Colom s’ha refugiat a prop de la costa, i els seus quatre vaixells sobreviuen. De la gran flota només un arriba a Espanya, segons expliquen: el que porta el seu propi or. Els seus enemics diuen que la tempesta la va cridar ell.',
      ],
      place:
        'Segur: ho explica a la carta des de Jamaica. Va aguantar la tempesta una mica més a l’oest.',
    },
    guanaja: {
      name: 'Guanaja, Hondures',
      title: 'L’illa dels Pins',
      source: '30 de juliol de 1502',
      summary:
        'Passa una canoa llarga com una galera, plena de coses que ningú no té a les illes.',
      story: [
        'Els corrents el porten pel mar fins a una petita illa amb bosc, no lluny d’una costa alta. Li posa el nom dels seus pins.',
        'Aleshores arriba una canoa, feta d’un sol tronc i llarga com una galera. Hi remen vint-i-cinc homes. Al mig, sota un sostre de fulles de palma, seu un home amb les seves dones i fills.',
      ],
      quest:
        '**Troba l’illa dels Pins**, una de les illes de la Badia, davant la costa nord d’Hondures.',
      hint: 'És la més oriental de les tres grans, més enllà de Roatán, d’uns 15 km de llarg.',
      outcome: [
        'Va carregada de teles de cotó de colors, destrals i picarols de coure, espases de fusta amb tall de pedra, cervesa de blat de moro i unes faves brunes que deuen ser valuoses, perquè tothom s’ajup quan en cau una. Són grans de cacau, que serveixen de moneda. Que se sàpiga, cap europeu no els havia vist abans.',
        'Els mercaders eren potser maies, i parlen d’un país ric a l’oest. Si els hagués seguit, potser hauria trobat les ciutats de Mèxic. Però ell busca un estret. Pren el que li agrada, es queda un ancià com a guia i vira a l’est.',
      ],
      place:
        'Gairebé segur: el seu fill descriu l’illa, i els mapes aviat la situen aquí.',
    },
    gracias: {
      name: 'Cap Gracias a Dios, Nicaragua i Hondures',
      title: 'El cap Gràcies a Déu',
      source: '12 de setembre de 1502',
      summary:
        'Després de setmanes de pluja i trons la costa gira per fi al sud, i el vent també.',
      story: [
        'Al llarg del continent navega contra el vent, el corrent i la pluja. «No vaig veure ni el sol ni estrelles», escriu. Les veles són esquinçades, els homes es confessen els uns als altres i esperen la fi del món.',
        'Està tan malalt que mana des d’una petita cabina construïda a coberta. El que li fa més mal és veure el seu fill enmig de tot això. Però el noi anima els altres, «com si hagués navegat vuitanta anys».',
      ],
      quest:
        '**Troba el cap pel qual va donar gràcies a Déu**, on la costa de l’Amèrica Central gira bruscament al sud.',
      hint: 'És a la desembocadura del riu Coco, a la frontera entre Hondures i Nicaragua.',
      outcome: [
        'El 12 de setembre doblen un cap baix, i de sobte tenen el vent a favor. Ell dona gràcies a Déu, i posa aquest nom al cap.',
        'Ara segueix la costa cap al sud, per les actuals Nicaragua i Costa Rica. La gent porta discos d’or al coll. Li parlen d’una terra rica vora el mar, a nou dies de camí per les muntanyes. Des d’allà, calcula, només hi ha deu dies fins al Ganges. Aquell mar era probablement el Pacífic.',
      ],
      place: 'Segur: el cap encara té aquest nom.',
    },
    portobelo: {
      name: 'Portobelo, Panamà',
      title: 'Portobelo',
      source: 'Novembre de 1502',
      summary: 'Un port bonic, a 70 km del Pacífic. No ho sabrà mai.',
      story: [
        'El 2 de novembre entra en una badia tan bona, amb camps i cases al voltant, que l’anomena «port bell». La pluja l’hi reté una setmana.',
        'Avança una mica més a l’est i fa mitja volta. Aleshores comença la pitjor tempesta de la seva vida. «Mai uns ulls no han vist la mar tan alta, tan lletja i feta escuma.» El cel crema com un forn dia i nit.',
      ],
      quest:
        '**Troba Portobelo**, una badia profunda a la costa caribenya de Panamà.',
      hint: 'És uns 30 km al nord-est de Colón, on avui comença el canal de Panamà.',
      outcome: [
        'Durant un mes el vent el porta d’una banda a l’altra d’aquesta costa, fins després de Nadal.',
        'Aquí no hi ha cap estret. Però l’altre oceà és a només 70 km. El 1513 Vasco Núñez de Balboa travessarà les muntanyes i el veurà. Més tard sortirà d’aquesta badia l’or del Perú.',
      ],
      place: 'Segur: el poble ha conservat el nom que ell va donar a la badia.',
    },
    belen: {
      name: 'Río Belén, Panamà',
      title: 'Belén',
      source: 'Gener – abril de 1503',
      summary:
        'Construeix un poble al costat d’un riu ple d’or, i captura el rei de qui és la terra.',
      story: [
        'El 6 de gener, dia de Reis, troba refugi en un riu i l’anomena Belén, Betlem. Això és Veragua, la terra de l’or. En dues hores els seus homes recullen or entre les arrels dels arbres.',
        'Decideix deixar aquí el seu germà amb 80 homes i fa construir cases. El rei de la terra, que els espanyols anomenen el Quibián, els observa. «Bé sabia que no havia de durar la concòrdia», escriu Colom. Al capdavall, li havia pres la terra.',
      ],
      quest:
        '**Troba Belén**, un riu petit a la salvatge costa caribenya de Panamà.',
      hint: 'Desemboca a l’oest de Colón, a uns 110 km, on encara avui gairebé no hi ha carreteres.',
      outcome: [
        'El seu capità Diego Méndez descobreix que s’estan reunint guerrers. Així que els espanyols agafen el Quibián a casa seva, amb la família. Aquella nit salta de la barca, lligat com està, i s’escapa. Alguns dels altres captius es lleven la vida a la bodega d’un vaixell.',
        'Després ataca. Maten una dotzena d’homes en una barca, i el poble no es pot defensar. Colom és mar endins, amb febre, i sent una veu del cel. Per Pasqua embarca els altres i deixa enrere un vaixell, menjat pels cucs.',
      ],
      place:
        'Gairebé segur: el riu ha conservat el nom. No s’han trobat les restes del poble.',
    },
    jamaica: {
      name: 'Saint Ann’s Bay, Jamaica',
      title: 'Santa Gloria',
      source: 'Juny de 1503 – juny de 1504',
      summary:
        'Encallat un any amb vaixells podrits, se serveix d’un eclipsi de Lluna per aconseguir menjar.',
      story: [
        'La broma, un mol·lusc que menja fusta, ha foradat els bucs fins a deixar-los com bresques. Els homes treuen aigua dia i nit, també amb olles i calderes. El 25 de juny de 1503 encalla els seus dos últims vaixells a la platja d’una badia de Jamaica, l’un al costat de l’altre.',
        'Per aquí no passa mai cap vaixell. Diego Méndez surt cap a La Hispaniola en canoa, per 200 km de mar obert. A la platja s’amotina la meitat dels homes. Els taïnos fa mesos que els alimenten, i ja n’estan farts.',
      ],
      quest:
        '**Troba la badia de Santa Gloria**, al mig de la costa nord de Jamaica.',
      hint: 'És a l’oest d’Ocho Rios, a la parròquia que porta el nom de santa Anna.',
      outcome: [
        'Colom té un almanac que anuncia un eclipsi de Lluna per al 29 de febrer de 1504. Reuneix els caps: el seu Déu està enfadat i els prendrà la Lluna. Quan es torna fosca i vermella, arriben corrents amb menjar i li supliquen que resi per ells.',
        'Méndez ha arribat a La Hispaniola, però el governador Ovando el fa esperar mesos. Fins al cap d’un any no els rescaten. Dels 147 homes que van sortir d’Espanya, 110 encara són vius.',
      ],
      place:
        'Gairebé segur: Espanya hi va fundar la seva primera ciutat de Jamaica el 1509. S’han buscat els dos vaixells, sense trobar-los.',
    },
    valladolid: {
      name: 'Valladolid, Espanya',
      title: 'Valladolid',
      source: '20 de maig de 1506',
      summary: 'Mor a Espanya, reclamant encara tot el que li van prometre.',
      story: [
        'Va tornar el novembre de 1504. Tres setmanes després va morir la reina Isabel, que havia cregut en ell. Ara segueix el rei Ferran de ciutat en ciutat en una mula, malalt de dolors a les articulacions, demanant els títols que li van prometre.',
        'El rei és amable i no li dona res. Espanya ja no el necessita.',
      ],
      quest:
        '**Troba Valladolid**, on s’allotja la cort, al cor de Castella la Vella.',
      hint: 'És al costat del riu Pisuerga, uns 160 km al nord-oest de Madrid.',
      outcome: [
        'Mor aquí el 20 de maig de 1506, als 54 anys més o menys. Que se sàpiga, encara creia que havia estat a Àsia.',
        'El seu cos va continuar viatjant: a Sevilla, a Santo Domingo, a l’Havana i altra vegada a Sevilla. Les proves d’ADN donen suport a la idea que uns ossos de la seva catedral són els seus. Santo Domingo diu que també el té.',
      ],
      place:
        'Segur: el seu últim testament es va signar aquí la vigília. No se sap en quina casa va morir.',
    },
  },
}
