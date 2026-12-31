import type { ScenarioTexts } from '../scenario.ts'
import type { PoloStop } from './stops.ts'

export const ca: ScenarioTexts<PoloStop> = {
  title: 'Els viatges de Marco Polo',
  dates: '1271–1298',
  summary:
    'Surt de Venècia amb 17 anys i torna 24 anys després: per la Ruta de la Seda fins a la cort de Khublai Kan, per la Xina com a enviat seu, i de tornada pels mars de l’Índia.',
  intro: [
    'El 1271 tres mercaders surten de Venècia: Niccolò Polo, el seu germà Maffeo i el seu fill Marco, que té uns 17 anys. Van a l’altre extrem del món conegut, a la cort de Khublai Kan, sobirà dels mongols i senyor d’una part cada cop més gran de la Xina.',
    'Segueix Marco fins allà, en dos viatges per la Xina, i de tornada a casa per mar. Llegeix cada part de la història, troba al mapa on et porta i mira com creixen les rutes, un color per a cada viatge.',
    'Tot això ho sabem per un sol llibre, que Marco va dictar a un escriptor, Rustichello de Pisa. L’original es va perdre, i unes 150 còpies són diferents entre elles. Barreja el que va veure amb el que va sentir, i poques vegades diu què és què. Alguns historiadors dubten que arribés mai a la Xina. La majoria creu que sí, perquè sabia coses que cap altre viatger no va anotar. Cada parada et diu fins a quin punt és segura.',
  ],
  ending: [
    'Marco va quedar lliure el 1299 i va tornar a casa. Es va casar amb Donata Badoer, va tenir tres filles amb ella i va comerciar a Venècia la resta de la vida. En morir, el gener de 1324, va deixar diners a un criat que anomenava Pere el Tàrtar, i li va donar la llibertat.',
    'Molts no se’l creien. Poc després de la seva mort s’explicava que els amics li van demanar, al llit de mort, que tragués del llibre el que no fos veritat. Ell va respondre que no havia explicat ni la meitat del que havia vist de debò.',
    'El llibre es va copiar per tot Europa. El 1375 els seus noms van omplir l’est de l’Atles català, i Cristòfor Colom el va llegir i hi va escriure notes als marges. Buscava la terra del Gran Kan quan va trobar Amèrica.',
  ],
  travellers: [
    'Cap al Gran Kan, 1271–1275',
    'Enviat al sud-oest',
    'El sud ric',
    'El viatge de tornada, cap al 1291–1298',
  ],
  stops: {
    venice: {
      name: 'Venècia, Itàlia',
      title: 'Venècia',
      source: '1271',
      summary:
        'Marco, d’uns 17 anys, marxa amb un pare i un oncle que coneix des de fa només dos anys.',
      story: [
        'Marco tenia 15 anys quan va veure el seu pare per primera vegada. Niccolò i Maffeo Polo havien marxat per negocis abans que ell nasqués, i havien estat fora molts anys. Mentrestant, la seva mare havia mort.',
        'Els germans van tornar amb una història increïble. Havien estat a la cort del Gran Kan. Els havia donat una tauleta d’or, que obria tots els camins del seu imperi, i una carta per al papa: demanava cent homes savis que defensessin la fe cristiana.',
      ],
      quest:
        '**Troba Venècia**, una ciutat construïda sobre les illes d’una llacuna.',
      hint: 'És a l’extrem nord del mar Adriàtic, prop de les desembocadures del Po i del Piave.',
      outcome: [
        'No hi ha papa a qui donar la carta: l’últim és mort, i fa més de dos anys que els cardenals discuteixen sobre el següent. Els germans no volen fer esperar més el Kan.',
        'Així que es fan a la mar sense resposta. Aquesta vegada s’enduen Marco.',
      ],
      place:
        'Segur: era ciutadà de Venècia, com mostra el seu testament. La casa de la família era prop de Rialto.',
    },
    acre: {
      name: 'Acre, Israel',
      title: 'Acre',
      source: '1271',
      summary:
        'A l’últim gran port dels croats, un amic dels Polo està a punt de ser papa sense saber-ho.',
      story: [
        'El primer port d’Orient és la ciutat principal que encara conserven els croats. Hi viu un clergue que els germans coneixen de l’últim viatge, Teobald de Piacenza.',
        'El Kan també ha demanat oli de la llàntia que crema al Sant Sepulcre. Els Polo en van a buscar a Jerusalem i tornen. Teobald escriu cartes per explicar per què arriben sense resposta del papa.',
      ],
      quest:
        '**Troba Acre**, un vell port emmurallat a la costa de Terra Santa.',
      hint: 'És a l’extrem nord d’una badia ampla, davant de Haifa.',
      outcome: [
        'Tot just han marxat quan els cardenals per fi trien. El nou papa és el mateix Teobald, que pren el nom de Gregori X.',
        'Vint anys més tard, el 1291, els mamelucs d’Egipte prenen aquesta ciutat, i els croats perden Terra Santa.',
      ],
      place:
        'Segur: el llibre anomena la ciutat diverses vegades, i Teobald hi era quan el van elegir.',
    },
    ayas: {
      name: 'Yumurtalık, Turquia',
      title: 'Ayas',
      source: 'Finals de 1271',
      summary:
        'Dos frares els han d’acompanyar a la Xina. No passen del primer port.',
      story: [
        'Al regne cristià de la Petita Armènia hi ha un port on arriben totes les espècies i sedes d’Orient. Qui vulgui viatjar cap a l’interior surt d’aquí, diu el llibre.',
        'Aquí els Polo s’assabenten de la notícia sobre el seu amic. El rei d’Armènia els deixa una galera per tornar-lo a veure. El nou papa no pot enviar cent savis. Envia dos frares.',
      ],
      quest:
        '**Troba Ayas**, avui un poble turc de platja amb les ruïnes d’un castell dins l’aigua.',
      hint: 'És a l’angle nord-est de la Mediterrània, al costat oest del golf d’Alexandreta, a uns 40 km d’Adana.',
      outcome: [
        'Acaben de tornar quan el soldà d’Egipte envaeix Armènia. Els frares tenen tanta por que donen totes les cartes i els regals als Polo i fan mitja volta.',
        'Els tres venecians continuen sols. El viatge els portarà tres anys i mig.',
      ],
      place:
        'Gairebé segur: Ayas, o Laiazzo per als italians, és un antic nom d’aquest poble.',
    },
    tabriz: {
      name: 'Tabriz, Iran',
      title: 'Tabriz',
      source: 'Cap al 1272',
      summary:
        'Al gran mercat de Pèrsia, mercaders de l’Índia, Bagdad i Gènova comercien amb seda, or i perles.',
      story: [
        'El camí porta a Pèrsia per les muntanyes d’Armènia. La terra és de l’Ilkanat, l’imperi de la família del Kan a l’oest.',
        'El mercat més gran és una ciutat envoltada de jardins plens de fruita. S’hi teixeixen seda i or, i s’hi compren pedres precioses. Marco es fixa en qui hi conviu: musulmans, armenis, georgians i cristians d’Orient que anomena nestorians.',
      ],
      quest:
        '**Troba la ciutat de Tauris**, com l’anomenaven a Europa, al nord-oest de Pèrsia.',
      hint: 'És en una vall entre línies de muntanyes vermelloses, a l’est del gran llac salat d’Urmia.',
      outcome: [
        '«És una ciutat on els mercaders fan grans guanys», diu el llibre. Per a un venecià no hi ha millor elogi. Els genovesos, els grans rivals de Venècia, ja hi són.',
        'Marco tornarà a passar per Pèrsia més de vint anys després, amb una princesa.',
      ],
      place:
        'Gairebé segur: la ciutat està ben descrita i és fàcil de reconèixer. No se sap si la va veure a l’anada o només a la tornada.',
    },
    hormuz: {
      name: 'Antiga Ormuz, prop de Minab, Iran',
      title: 'Ormuz',
      source: 'Cap al 1272',
      summary:
        'Els Polo arriben a l’oceà, miren els vaixells i sembla que prefereixen el desert i les muntanyes més altes del món.',
      story: [
        'Des de Pèrsia es pot anar a la Xina per mar. Els Polo cavalquen setmanes cap al sud, per deserts, i després baixen a una plana ardent plena de palmeres datileres, ocells i bandits.',
        'A la costa troben un port on els vaixells de l’Índia descarreguen espècies, perles i ullals d’elefant. El sol és terrible. Quan un mercader estranger mor aquí, el rei es queda tot el que té.',
      ],
      quest:
        '**Troba l’antic port del regne**, a terra ferma, on un riu arriba al mar.',
      hint: 'És a l’entrada estreta del golf Pèrsic, al costat nord, prop de la ciutat de Minab. La famosa illa queda una mica a l’oest.',
      outcome: [
        'Els vaixells són «una cosa miserable, i molts es perden». Les taules estan cosides amb corda de fibra de coco, perquè no hi ha claus de ferro. Damunt la càrrega viatgen drets cavalls cap a l’Índia.',
        'El llibre no diu per què van fer mitja volta. Potser van ser aquests vaixells. Tornen cap al nord i agafen el camí per terra.',
      ],
      place:
        'Gairebé segur pel que fa a la ciutat. Avui les ruïnes són terra endins, perquè el riu ha omplert el canal. Cap al 1300 la gent es va traslladar a l’illa que ara porta el nom.',
    },
    balkh: {
      name: 'Balkh, Afganistan',
      title: 'Balkh',
      source: 'Cap al 1273',
      summary:
        'Una noble ciutat és en ruïnes, cinquanta anys després del pas dels mongols.',
      story: [
        'Durant setmanes travessen els deserts de l’est de Pèrsia. Després arriben a una ciutat que havia estat de les més grans d’Àsia. Els grecs l’anomenaven Bactra, i s’explica que Alexandre el Gran s’hi va casar amb la filla de Darios.',
        'El 1220 va arribar Genguis Kan, l’avi de l’home que van a veure.',
      ],
      quest:
        '**Troba Bactra**, una vella ciutat de muralles rodones a la plana del nord de l’Afganistan.',
      hint: 'És a uns 20 km al nord-oest de Mazar-i-Sharif, on acaben les muntanyes i comença la plana de l’Amudarià.',
      outcome: [
        'Els palaus de marbre encara hi són, en ruïnes. Més enllà de la ciutat cavalquen dotze dies sense veure cap casa: la gent ha fugit a les muntanyes per culpa dels bandits i dels exèrcits.',
        'El llibre ho explica sense ni una paraula contra els mongols. Marco treballaria per a ells durant disset anys.',
      ],
      place:
        'Gairebé segur: el nom, les ruïnes i el camí que segueix hi encaixen. El casament és una llegenda: Alexandre es va casar amb Roxana prop d’aquí, i amb la filla de Darios a Susa.',
    },
    pamir: {
      name: 'Serralada del Pamir, Tadjikistan i Afganistan',
      title: 'El sostre del món',
      source: 'Cap al 1273–1274',
      summary:
        'A la plana més alta de què ha sentit parlar, el foc crema malament i no vola cap ocell.',
      story: [
        'El camí puja pel riu Oxus, per la terra estreta de Wakhan. Després s’enfila tres dies més, «a tanta altura que diuen que és el lloc més alt del món».',
        'Entre dues muntanyes hi ha un llac, i en surt un riu per les millors pastures que existeixen. Un animal prim s’hi engreixa en deu dies. Hi viuen ovelles salvatges, amb banyes de sis pams de llarg.',
      ],
      quest: '**Troba el llac a la plana alta** on neix un braç del riu Oxus.',
      hint: 'Mira l’angle nord-est de l’Afganistan, a la frontera amb el Tadjikistan. El llac és a més de 4.000 m d’altitud.',
      outcome: [
        'Durant dotze dies no veuen cap casa ni res de verd. Fa tant fred que no vola cap ocell. El foc no brilla com sempre, diu Marco, i cou malament el menjar.',
        'Ell en dona la culpa al fred. En realitat és l’altitud: aquí dalt l’aigua bull a una temperatura més baixa. Les ovelles de banyes llargues porten avui el seu nom en la ciència, Ovis ammon polii.',
      ],
      place:
        'Gairebé segur pel que fa a la regió. No se sap quina de les dues valls va agafar, ni per tant quin llac va veure. El llac Zorkul, que es mostra aquí, hi encaixa bé.',
    },
    kashgar: {
      name: 'Kaixgar, Xina',
      title: 'Kaixgar',
      source: 'Cap al 1274',
      summary:
        'Baixant de les muntanyes arriba al primer gran oasi de les terres del Gran Kan.',
      story: [
        'A l’altra banda de les muntanyes hi ha un desert tan gran com Alemanya. La Ruta de la Seda l’envolta, d’un oasi a l’altre.',
        'El primer i més bonic té jardins, vinyes i camps de cotó. Els seus mercaders viatgen per tot el món. A Marco no li agraden: els diu garrepes, i que mengen i beuen malament.',
      ],
      quest:
        '**Troba la porta occidental de la Xina**, un oasi al peu de les muntanyes.',
      hint: 'És la ciutat més occidental de la Xina, on les muntanyes del Kirguizistan i del Tadjikistan es troben amb el desert de Taklamakan.',
      outcome: [
        'Des d’aquí la terra és del Gran Kan. La gent és musulmana, diu el llibre, i hi ha cristians que tenen les seves pròpies esglésies.',
        'Els Polo agafen el camí del sud. Passa per Yarkand i Khotan, on es busca jade als rius.',
      ],
      place:
        'Gairebé segur: el nom amb prou feines ha canviat, i és a l’únic camí que hi encaixa.',
    },
    lop: {
      name: 'Desert de Lop, Xina',
      title: 'El desert de Lop',
      source: 'Cap al 1274',
      summary:
        'Durant un mes travessen un desert on els esperits criden els viatgers pel seu nom.',
      story: [
        'A l’última ciutat abans del desert tothom descansa una setmana i compra menjar per a un mes. Allà no hi ha res per menjar, ni tan sols animals salvatges. Hi ha aigua en uns 28 llocs, per a cinquanta o cent persones alhora.',
        'Qui es queda enrere de nit sent veus. Sonen com les dels seus amics, el criden pel nom i se l’enduen fins que ningú no el troba mai més. Fins i tot de dia se senten tambors i música a l’aire.',
      ],
      quest:
        '**Troba el gran desert** entre els oasis de l’oest i les primeres ciutats de la Xina.',
      hint: 'És a l’est del Taklamakan. Busca el llit sec d’un enorme llac salat, que des del cel sembla una orella per les seves antigues ribes.',
      outcome: [
        'Per això els viatgers van ben junts. Lliguen campanetes als animals, i abans de dormir posen un senyal que indica el camí per a l’endemà.',
        'Al cap de trenta dies l’han travessat. Els sons, per cert, són reals: quan la sorra seca rellisca per les dunes pot brunzir, i fins i tot retrunyir com un tambor.',
      ],
      place:
        'Gairebé segur pel que fa al desert. El llac es va assecar al segle XX. No es coneix el seu camí exacte. Probablement passava pel sud del llac.',
    },
    dunhuang: {
      name: 'Dunhuang, Xina',
      title: 'La ciutat de la sorra',
      source: 'Cap al 1274',
      summary:
        'Al final del desert coneix el budisme, amb més temples i estàtues dels que pot comptar.',
      story: [
        'Després de trenta dies de desert apareix una illa verda. Aquí es troben els camins que envolten el desert, i aquí comença la Xina.',
        'La ciutat és plena de monestirs i d’«ídols de moltes menes». Per Any Nou els pares porten una ovella davant l’estàtua, per protegir els seus fills. La cuinen, la hi posen al davant i preguen. Després se l’enduen a casa i se la mengen en família.',
      ],
      quest:
        '**Troba Sachiu, la ciutat de la sorra**, un oasi al costat de dunes altes.',
      hint: 'És a l’extrem oest de la província de Gansu. Les dunes comencen just al sud de la ciutat.',
      outcome: [
        'Ben a prop, els monjos van excavar centenars de coves en un penya-segat i les van pintar durant gairebé mil anys: les coves de Mogao. El llibre no en parla.',
        'Marco explica més coses dels funerals. Els morts esperen mesos a casa, fins que un astròleg troba el dia adequat. Llavors els cremen amb figures de paper de criats, camells i cavalls, que seran reals a l’altre món.',
      ],
      place:
        'Gairebé segur: Sachiu és Shazhou, «districte de sorra», el nom de la ciutat en aquell temps.',
    },
    zhangye: {
      name: 'Zhangye, Xina',
      title: 'Campichu',
      source: 'Cap al 1274',
      summary:
        'En una ciutat de budes gegants i daurats, els Polo s’hi queden un any sencer.',
      story: [
        'El camí passa entre muntanyes nevades i el desert, per un corredor de només unes desenes de quilòmetres d’ample. Al mig hi ha la capital de la província.',
        'Els cristians hi tenen tres esglésies molt boniques. Els budistes hi tenen molts temples, amb estàtues enormes cobertes d’or. Les més grans jeuen de costat, amb figures més petites al voltant que sembla que les adorin.',
      ],
      quest:
        '**Troba Campichu**, l’antiga capital al mig del corredor de Gansu.',
      hint: 'És un oasi verd a uns 500 km al sud-est de la ciutat de la sorra, amb les muntanyes Qilian al sud.',
      outcome: [
        'El llibre diu que Maffeo i Marco hi van viure un any sencer, en una missió. No diu quina ni quan.',
        'Un buda dormint de cap a l’any 1100 encara és aquí. Fa més de 30 metres, i pot ser un dels que va veure Marco.',
      ],
      place:
        'Gairebé segur: Campichu és Ganzhou, l’antic nom de la ciutat, i l’estàtua ajaguda encara hi és. L’any que hi va passar també podria ser d’un viatge posterior.',
    },
    shangdu: {
      name: 'Shangdu (Xanadú), Mongòlia Interior, Xina',
      title: 'El palau d’estiu',
      source: 'Estiu de 1275',
      summary:
        'Després de tres anys i mig s’agenollen davant del Gran Kan, que pregunta qui és aquell jove.',
      story: [
        'El Kan s’assabenta que venen i envia gent a rebre’ls a quaranta dies de camí. Passa els mesos de calor als prats de Mongòlia, en un palau de marbre amb sales daurades.',
        'Al voltant, un mur protegeix un parc amb rierols, prats i cérvols. S’hi alça un segon palau, fet de bambú i lligat amb dues-centes cordes de seda. Es pot desmuntar com una tenda.',
      ],
      quest:
        '**Troba la capital d’estiu de Khublai Kan**, unes muralles quadrades al prat buit.',
      hint: 'És a uns 270 km al nord de Pequín, a la Mongòlia Interior. Des del cel encara es veuen les línies de les muralles.',
      outcome: [
        'S’agenollen i lliuren les cartes i l’oli sant. «Qui ve amb vosaltres?», pregunta el Kan. «El meu fill, i el vostre servidor», diu Niccolò. «Que ell també sigui benvingut.»',
        'Un dia de 1797 el poeta anglès Coleridge va llegir sobre aquest lloc, es va adormir i va somiar un poema: «A Xanadú, Kubla Kan va manar alçar un majestuós palau de plaer».',
      ],
      place:
        'Gairebé segur: les ruïnes encaixen amb la seva descripció i avui són patrimoni mundial. El llibre anomena Kemenfu el lloc de la primera trobada, un nom més antic del mateix indret.',
    },
    khanbaliq: {
      name: 'Pequín, Xina',
      title: 'Cambaluc',
      source: 'Des del 1275',
      summary:
        'A la nova capital del Kan tot és més gran que a Venècia, i es paga amb paper.',
      story: [
        'A l’hivern el Kan viu a la seva nova capital, «la ciutat del Kan». Els carrers són tan rectes que es veu d’una porta a l’altra, i les illes de cases estan disposades com les caselles d’un tauler d’escacs.',
        'El que més sorprèn el mercader són els diners. El Kan els fa amb l’escorça de les moreres i els mana marcar amb un segell vermell. No li costen res, i amb ells compra or, plata i perles. Qui els rebutja, o els copia, s’hi juga la vida.',
      ],
      quest:
        '**Troba la capital d’hivern del Kan**, avui la capital d’un país molt més gran.',
      hint: 'És a la vora nord de la gran plana de la Xina, amb muntanyes al nord i a l’oest, a uns 150 km del mar.',
      outcome: [
        'Marco aprèn els costums i les llengües de la cort. S’adona d’una altra cosa: els altres enviats tornen i només informen del seu encàrrec, i el Kan els diu ximples. S’estimaria més sentir parlar de països estranys.',
        'Així que a cada viatge Marco recorda tot el que és nou o curiós. Això el converteix en el narrador preferit del Kan, i més tard omple el seu llibre.',
      ],
      place:
        'Segur pel que fa a la ciutat: el seu traçat encara es veu als carrers de Pequín. El palau era on després es va construir la Ciutat Prohibida.',
    },
    xian: {
      name: 'Xi’an, Xina',
      title: 'Kenjanfu',
      source: 'Cap al 1277–1280',
      summary:
        'En la primera missió travessa un pont famós i arriba a una ciutat de seda que un dia va governar la Xina.',
      story: [
        'El Kan envia el jove en missió a un país a sis mesos de camí. Al sud de la capital travessa un pont de marbre amb fileres de lleons de pedra, i pensa que no té igual al món.',
        'Després de setmanes entre moreres i cucs de seda arriba a una gran ciutat que havia estat seu de reis poderosos. Ara hi governa un fill del Kan, Mangalai.',
      ],
      quest:
        '**Troba Kenjanfu**, una antiga capital d’emperadors a la vall del riu Wei.',
      hint: 'És a la província de Shaanxi, just al nord de les muntanyes Qinling. La seva muralla encara forma un rectangle perfecte.',
      outcome: [
        'Aquí es teixeixen seda i or, i es fabrica l’equip de l’exèrcit. Fora de la ciutat hi ha el palau del príncep, amb sales pintades d’or. Governa bé i l’estimen, diu el llibre.',
        'El que no diu: 1.500 anys abans, el primer emperador de la Xina va ser enterrat prop d’aquí amb un exèrcit de fang. Ningú no sabia res d’aquells soldats. Els van trobar el 1974.',
      ],
      place:
        'Gairebé segur: Kenjanfu és Jingzhao, el nom de la ciutat en aquell temps, i el príncep també surt als llibres xinesos. Les dates d’aquest viatge són una suposició.',
    },
    chengdu: {
      name: 'Chengdu, Xina',
      title: 'Sindafu',
      source: 'Cap al 1277–1280',
      summary:
        'Darrere les muntanyes hi ha una ciutat de canals, amb un pont cobert ple de botigues.',
      story: [
        'Durant vint dies cavalca per muntanyes boscoses. Llavors la terra s’obre i davant seu apareix una plana rica.',
        'Un rei va dividir un dia la capital entre els seus tres fills, cadascun amb la seva pròpia muralla. Pel mig hi passa un riu tan ample, diu el llibre, que sembla un mar, amb més vaixells dels que ningú no creuria a casa seva.',
      ],
      quest:
        '**Troba Sindafu**, la capital de Sichuan, en una plana envoltada de muntanyes.',
      hint: 'És a uns 600 km al sud-oest de l’última parada. A l’oest la terra puja directament cap al Tibet.',
      outcome: [
        'Damunt del riu hi ha un pont amb el sostre pintat sobre columnes de marbre. Al matí hi munten botigues de fusta, i al vespre les desmunten. El peatge del Kan dona mil peces d’or al dia.',
        'Més enllà, la guerra ha buidat la terra i hi ronden els tigres. De nit els viatgers tiren bambú verd al foc: esclata amb tant de soroll que cap animal no s’acosta, i cal tapar les orelles als cavalls.',
      ],
      place:
        'Gairebé segur: el nom i la plana hi encaixen. Els rius de la ciutat avui són molt més petits, però encara hi ha ponts amb botigues.',
    },
    kunming: {
      name: 'Kunming, Xina',
      title: 'Yachi',
      source: 'Cap al 1277–1280',
      summary:
        'En una província conquerida pocs anys abans es paga amb petxines i es menja carn crua amb all.',
      story: [
        'Ara arriba a l’extrem sud-oest, que el mateix Khublai va conquerir abans de ser emperador. Hi governa un net del Kan.',
        'La gent té bons cavalls i sal de pous profunds. A la capital hi viuen musulmans, budistes i uns quants cristians. A prop hi ha un gran llac, ple dels millors peixos del món.',
      ],
      quest:
        '**Troba Yachi**, una ciutat a l’extrem nord d’un llac llarg, a les terres altes de Yunnan.',
      hint: 'Avui és la capital de Yunnan, a gairebé 1.900 m d’altitud. El llac que té al sud es diu Dian.',
      outcome: [
        'Aquí ni tan sols el paper moneda serveix de gaire. Es paga amb cauris, petites petxines blanques que venen del mar llunyà: vuitanta per una mica de plata.',
        'És una de les millors proves que Marco va ser de debò a la Xina. Documents i troballes d’aquell temps li donen la raó, i cap altre autor estranger no ho explica amb tanta exactitud.',
      ],
      place:
        'Gairebé segur: els estudiosos coincideixen que Yachi és Kunming, pel llac i pel camí que hi porta.',
    },
    dali: {
      name: 'Dali, Xina',
      title: 'Carajan',
      source: 'Cap al 1277–1280',
      summary:
        'Als rius d’un antic regne hi ha or, i hi ha serps capaces d’empassar-se un home.',
      story: [
        'Deu dies més a l’oest hi ha una altra capital, entre un llac i un mur de muntanyes. Fins al 1253 hi regnaven reis propis. Llavors l’exèrcit de Khublai va travessar les muntanyes.',
        'Hi ha tant d’or als rius que el donen per només sis vegades el seu pes en plata.',
      ],
      quest:
        '**Troba l’antiga capital del regne**, a la riba oest d’un llac amb forma d’orella.',
      hint: 'És a l’oest de Yunnan, a uns 250 km de l’última parada. Sovint hi ha neu a les muntanyes que té al darrere.',
      outcome: [
        'Llavors el llibre descriu un monstre: deu passes de llarg i gruixut com una bota, amb dues potes curtes, urpes de lleó i una boca que es pot empassar un home sencer. De dia s’amaga de la calor, de nit va a beure. Els caçadors enterren ganivets al seu rastre.',
        'El més probable és que fos un cocodril. Li va posar dues potes de menys, així que potser només n’havia sentit a parlar. El caçaven pel fel, una medicina que valia molt.',
      ],
      place:
        'Gairebé segur: Carajan era el nom de tota la província, i aquesta la seva antiga capital. Després parla de Birmània, però no és clar que hi anés.',
    },
    yangzhou: {
      name: 'Yangzhou, Xina',
      title: 'Yanju',
      source: 'Cap al 1282–1285',
      summary:
        'Marco va governar aquesta ciutat rica durant tres anys, diu el llibre. La majoria dels historiadors ho dubten.',
      story: [
        'El 1279 Khublai derrota l’última flota de la dinastia Song, i tota la Xina és seva. El sud és més ric que res del nord. S’hi arriba pel Gran Canal, on milers de barques porten arròs i sal.',
        'Prop del Iang-Tsé hi ha una ciutat que en té 27 més sota seu. La gent viu del comerç, i de fer armadures i selles per a l’exèrcit.',
      ],
      quest: '**Troba Yanju**, on el Gran Canal arriba al gran riu Iang-Tsé.',
      hint: 'És al costat nord del Iang-Tsé, a uns 70 km al nord-est de Nanquín.',
      outcome: [
        '«Micer Marco Polo en persona va governar aquesta ciutat tres anys sencers, per ordre del Gran Kan.» És la frase més agosarada del llibre.',
        'Es conserven les llistes de governadors, i ell no hi surt. Potser va tenir un càrrec més petit, o algú va copiar malament una paraula. Sap molt de la sal i dels seus impostos, així que podria haver treballat per a l’oficina de la sal.',
      ],
      place:
        'Gairebé segur pel que fa a la ciutat. Que hi visqués és possible, que la governés és poc probable. No es coneix cap font xinesa que l’anomeni.',
    },
    hangzhou: {
      name: 'Hangzhou, Xina',
      title: 'Kinsay, la ciutat del cel',
      source: 'Cap al 1285',
      summary:
        'Entre un llac i un riu hi ha «la ciutat més bella del món», amb dotze mil ponts.',
      story: [
        'Fins al 1276 hi vivien els emperadors Song. Quan es va acostar l’exèrcit del Kan, l’emperadriu va descriure la ciutat en una carta al general perquè la respectés. I així ho va fer.',
        'Els carrers i els canals són amples, i barques i carros porten tot el que es pugui desitjar. Els dies de mercat van 40.000 o 50.000 persones a cadascuna de les deu places.',
      ],
      quest:
        '**Troba la ciutat del cel**, entre un petit llac i l’ampla desembocadura d’un riu.',
      hint: 'És a l’extrem sud del Gran Canal, a uns 170 km al sud-oest de Xangai.',
      outcome: [
        'Marco diu que hi va ser sovint. Parla de barques pintades per a les festes al llac, de roba de seda i banys calents, i d’un guàrdia en una torre que pica una taula quan hi ha foc. Hi ha dotze mil ponts, diu. Fins i tot un amic dels números devia somriure.',
        'Tot i així, no anava tan errat: potser hi vivia un milió de persones. Probablement era la ciutat més gran del món, i Venècia en tenia més o menys la desena part.',
      ],
      place:
        'Gairebé segur: Kinsay ve del xinès per a «residència provisional» de l’emperador. «Ciutat del cel» és un error, o el record d’una vella dita que comparava la ciutat amb el paradís.',
    },
    quanzhou: {
      name: 'Quanzhou, Xina',
      title: 'Zayton',
      source: 'Cap al 1291',
      summary:
        'El Kan no els vol deixar marxar. Una princesa de 17 anys els obre el camí a casa.',
      story: [
        'Després de disset anys els Polo volen tornar a casa. Són rics, i el Kan és vell. I si mor i al successor no li agraden els estrangers? Però cada vegada que ho demanen, ell diu que no.',
        'Llavors arriben enviats d’Arghun, que governa Pèrsia. La seva dona ha mort, i en vol una altra de la mateixa família. El Kan tria Kököchin, de 17 anys. El camí és tancat per la guerra, així que ha d’anar per mar. I qui coneix el mar? Els tres venecians.',
      ],
      quest:
        '**Troba el port de Zayton**, a la província que és davant de Taiwan.',
      hint: 'És a la costa de Fujian, entre Fuzhou i Xiamen, a la desembocadura del riu Jin.',
      outcome: [
        'Per cada vaixell de pebre que va a Alexandria, aquí n’arriben cent, diu Marco: és un dels dos ports més grans del món. La porcellana és tan barata que per una monedeta de Venècia es compren tres bons bols.',
        'Khublai els dona dues tauletes d’or i cartes per als reis d’Europa. Amb tretze vaixells de quatre pals i 600 persones, sense comptar els mariners, es fan a la mar.',
      ],
      place:
        'Gairebé segur pel que fa a Zayton, un dels grans ports d’aquell temps. El llibre no diu on van embarcar, però hi fa començar la ruta del mar.',
    },
    champa: {
      name: 'Vijaya, prop de Quy Nhon, Vietnam',
      title: 'Txampa',
      source: 'Cap al 1285 o 1291',
      summary: 'Un vell rei ha salvat el seu país enviant elefants al Kan.',
      story: [
        'Més enllà del mar de la Xina hi ha el regne de Txampa. Als anys 1280 el Kan hi va enviar un exèrcit. Va destruir molt, però no va poder conservar la terra.',
        'El llibre ho explica així: el rei era molt vell i li feia pena la seva gent. Va oferir al Kan tants elefants l’any com volgués, mentre l’exèrcit marxés. El Kan es va compadir i va acceptar: vint dels més grans i més bonics.',
      ],
      quest:
        '**Troba la costa de l’antic regne**, al mig del Vietnam actual. La capital era prop de la ciutat de Quy Nhon.',
      hint: 'Mira al sud de Da Nang i al nord de Nha Trang, on el país és estret i les muntanyes s’acosten al mar.',
      outcome: [
        'Marco hi va ser en persona, diu el llibre, l’any 1285: així que ja abans havia navegat per al Kan. El rei tenia 326 fills.',
        'Els boscos són plens d’elefants, de banús per a peces d’escacs i d’una fusta perfumada que es crema com a encens.',
      ],
      place:
        'Gairebé segur pel que fa al regne, probable pel que fa al lloc: el llibre no anomena cap ciutat. Les torres de maó vermell dels txams encara s’alcen als turons de Quy Nhon.',
    },
    sumatra: {
      name: 'Pasai, Sumatra, Indonèsia',
      title: 'Java la Menor',
      source: 'Cap al 1292',
      summary:
        'Durant cinc mesos el vent els reté en una illa on Marco veu unicorns, i té una decepció.',
      story: [
        'Per un estret entre costes baixes els vaixells arriben a una gran illa. Aquí han d’esperar que canviï el vent. Triga cinc mesos.',
        'Unes 2.000 persones baixen a terra. Caven un fossat al voltant del campament i alcen torres de fusta, perquè han sentit que hi ha menjadors d’homes. Però la gent de l’illa ve a comerciar i els porta menjar.',
      ],
      quest:
        '**Troba el port de Samara**, a la costa nord de l’illa que avui es diu Sumatra.',
      hint: 'És a la província d’Aceh, prop de l’extrem nord de l’illa, a tocar de la ciutat de Lhokseumawe.',
      outcome: [
        'Hi ha unicorns! Però són «molt lletjos»: gairebé tan grans com elefants, amb pèl de búfal i una banya negra i gruixuda. Els encanta el fang, i mai no posarien el cap a la falda d’una noia. És la primera notícia europea del rinoceront de Sumatra.',
        'Marco tasta el vi de palma i els cocos, i menja pa fet d’un arbre. S’endú llavors d’una fusta per tenyir. A Venècia no en surt res: massa fred, pensa.',
      ],
      place:
        'Gairebé segur pel que fa al nord de Sumatra. Samara és probablement Samudra, la ciutat que més tard va donar nom a tota l’illa.',
    },
    ceylon: {
      name: 'Sri Lanka',
      title: 'Seilan',
      source: 'Cap al 1292–1293',
      summary:
        '«La millor illa del món per la seva mida» té el robí més gran de la terra, i la tomba del primer home en una muntanya.',
      story: [
        'Per mar obert arriben a una illa que és, diu el llibre, la millor del món per la seva mida. El seu rei té un robí llarg com una mà i gruixut com un braç, «vermell com el foc». El Kan va oferir-hi una ciutat a canvi. El rei va dir que no: era dels seus avantpassats.',
        'Al mig s’alça una muntanya escarpada. De la roca pengen cadenes perquè s’hi pugui pujar. Els musulmans diuen que Adam és enterrat al cim. Els budistes, que és el primer dels seus sants.',
      ],
      quest:
        '**Troba l’illa de Seilan**, amb forma de gota, molt a prop del sud de l’Índia.',
      hint: 'Colombo n’és la ciutat més gran. Una cadena de bancs de sorra gairebé la uneix amb l’Índia.',
      outcome: [
        'Marco explica la vida de Buda, un príncep que va veure per primer cop un vell i un mort, i va deixar el palau. Cap europeu no l’havia explicada tan bé abans que ell. «Si hagués estat cristià, hauria estat un gran sant.»',
        'La gent encara puja la muntanya, de nit, per veure sortir el sol. Es diu Pic d’Adam, i al cim s’hi veu una petjada: de Buda, de Xiva o d’Adam.',
      ],
      place:
        'Gairebé segur: Seilan és Ceilan, el nom de Sri Lanka fins al 1972. La imatge mostra la muntanya. No se sap si hi va pujar.',
    },
    mylapore: {
      name: 'Mylapore, Chennai, Índia',
      title: 'La tomba de sant Tomàs',
      source: 'Cap al 1293',
      summary:
        'En un petit poble de l’Índia, cristians i musulmans preguen davant la tomba d’un apòstol.',
      story: [
        'A la costa de l’Índia es busseja per buscar perles, i el rei no porta sinó un drap, i més joies de les que val una ciutat.',
        'En un poblet on gairebé mai no van mercaders hi ha el cos de sant Tomàs, l’apòstol que no volia creure. Cristians i musulmans hi van en pelegrinatge. S’enduen una mica de la terra vermella i la donen a qui té febre.',
      ],
      quest:
        '**Troba la tomba de sant Tomàs**, vora el mar al sud-est de l’Índia.',
      hint: 'És a la ciutat més gran de Tamil Nadu, que durant molt de temps es va dir Madràs, uns quilòmetres al sud del seu port.',
      outcome: [
        'Marco sent parlar d’un miracle de pocs anys abans. Un senyor havia omplert amb el seu arròs les cases dels pelegrins. De nit se li va aparèixer el sant, li va posar una forca al coll i li va ordenar que les buidés. L’endemà al matí les cases eren buides.',
        'I li expliquen com va morir Tomàs: pregava al bosc entre els seus paons quan un caçador va apuntar a un dels ocells i va tocar el sant.',
      ],
      place:
        'Gairebé segur pel que fa al lloc de la tomba, sobre la qual avui s’alça una església. Que Marco hi anés en persona és probable, no segur. Que Tomàs morís aquí és una antiga tradició.',
    },
    kollam: {
      name: 'Kollam, Índia',
      title: 'Coilum',
      source: 'Cap al 1293',
      summary:
        'A la costa del pebre tot és diferent de casa, «i més bonic i millor».',
      story: [
        'Després de la punta sud de l’Índia, els vaixells arriben a la costa d’on ve el pebre d’Europa. Pocs a casa seva han vist mai com creix.',
        'No creix salvatge, explica Marco. El planten i el reguen, i el cullen de maig a juliol. Hi venen vaixells de la Xina i d’Aràbia. Al regne hi viuen hindús, cristians i jueus.',
      ],
      quest: '**Troba Coilum**, un vell port del pebre al sud-oest de l’Índia.',
      hint: 'És a Kerala, a uns 60 km al nord-oest de Thiruvananthapuram, entre el mar i un llac de molts braços.',
      outcome: [
        'Fa tanta calor que es podria coure un ou al riu, diu. Hi ha lleons negres, lloros blancs i paons més grans que els nostres. «Tot el que tenen és diferent del nostre, i més bonic i millor.»',
        'Per a un home de Venècia era més que una història bonica. Cada sac de pebre passava per moltes mans abans d’arribar-hi, i cadascuna se’n quedava una part. Dos-cents anys després els portuguesos van venir a buscar-lo ells mateixos.',
      ],
      place:
        'Gairebé segur: Coilum és Kollam, també anomenada Quilon, un dels grans ports de l’Índia durant mil anys.',
    },
    trebizond: {
      name: 'Trabzon, Turquia',
      title: 'Trebisonda',
      source: 'Cap al 1294–1295',
      summary:
        'De 600 persones gairebé ningú no és viu. La princesa sí, i plora quan se’n van.',
      story: [
        'El viatge de la Xina a Pèrsia dura uns dos anys. Dels 600 viatgers gairebé tots moren, diu el llibre, i no diu com. Els tres venecians i la princesa sobreviuen.',
        'Arghun, amb qui s’havia de casar, també és mort. Així que es casa amb el seu fill Ghazan. Quan els Polo s’acomiaden, ella plora: l’havien cuidada com una filla.',
      ],
      quest:
        '**Troba el port de la mar Negra** on acaba el seu llarg camí per terra.',
      hint: 'És al nord-est de Turquia, al peu de muntanyes verdes. Era la capital d’un petit imperi grec.',
      outcome: [
        'Viatgen amb tauletes d’or, que ordenen a tothom que els doni cavalls, menjar i guàrdies, de vegades dos-cents genets. Pel camí s’assabenten que Khublai Kan és mort.',
        'Així que ja no hi ha camí de tornada a Orient. En aquesta ciutat acaben les terres dels mongols, i amb elles el poder de les tauletes. Des d’aquí els Polo naveguen com tots els altres mercaders d’Itàlia.',
      ],
      place:
        'Gairebé segur: el llibre anomena la ciutat, i és al camí habitual de Tabriz a Constantinoble.',
    },
    homecoming: {
      name: 'Venècia, la casa dels Polo',
      title: 'A casa',
      source: '1295',
      summary:
        'Tres estranys amb parracs truquen a la seva pròpia porta, i ningú no els deixa entrar.',
      story: [
        'Per Constantinoble i les illes gregues naveguen cap a casa. És el 1295. Han estat fora 24 anys, i tothom creu que van morir fa molt.',
        'Dos-cents cinquanta anys després, a la ciutat encara s’explicava com van arribar a la seva porta: tres homes amb abrics mongols estripats, que gairebé havien oblidat la seva pròpia llengua. A la casa hi vivien parents, que no els volien deixar entrar.',
      ],
      quest:
        '**Troba la casa dels Polo**, prop de Rialto, a la ciutat on va començar tot.',
      hint: 'És d’on va sortir el primer viatge, dalt de tot de l’Adriàtic.',
      outcome: [
        'Llavors van fer un gran banquet, segueix la història. Al final Marco va portar els tres vells abrics i en va obrir les costures. En van caure robins, safirs, diamants i maragdes. Llavors tothom els va reconèixer.',
        'El pati on era la casa encara es diu Corte del Milion, pel malnom de Marco, «Milione». Potser se’l va guanyar per tots els milions de les seves històries.',
      ],
      place:
        'Segur pel que fa a la ciutat i gairebé segur pel que fa a la casa. El banquet és una llegenda, escrita per Ramusio al segle XVI.',
    },
    genoa: {
      name: 'Gènova, Itàlia',
      title: 'La presó',
      source: '1298',
      summary:
        'Un presoner de guerra explica la seva vida a un escriptor pres amb ell, i neix un dels llibres més famosos del món.',
      story: [
        'Venècia està en guerra amb la seva gran rival. Marco surt al mar contra ella i el capturen. Ara és a la ciutat de l’enemic i té temps.',
        'Amb ell hi ha Rustichello de Pisa, pres des de fa anys, que escriu novel·les sobre els cavallers del rei Artús. Marco parla. Rustichello escriu, en francès, la llengua de les bones històries.',
      ],
      quest:
        '**Troba la ciutat de la presó**, la gran rival de Venècia a l’altre mar d’Itàlia.',
      hint: 'És un port del nord-oest, entre el mar i muntanyes dretes, al mig de la costa de Ligúria.',
      outcome: [
        '«Emperadors i reis, ducs i marquesos, comtes, cavallers i burgesos, preneu aquest llibre i feu que us el llegeixin», comença. Cap home, diu, no ha vist tant del món des que Déu va crear Adam.',
        'Sense la guerra, Marco potser només hauria estat un mercader amb bones històries de sobretaula. El 1299 les dues ciutats fan les paus, i ell torna a casa.',
      ],
      place:
        'Segur pel que fa a la ciutat: ho diu el mateix llibre. Es diu que la presó va ser el palau San Giorgio. Es discuteix en quina batalla el van capturar.',
    },
  },
}
