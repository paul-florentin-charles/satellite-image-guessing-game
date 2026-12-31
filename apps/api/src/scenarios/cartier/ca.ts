import type { ScenarioTexts } from '../scenario.ts'
import type { CartierStop } from './stops.ts'

export const ca: ScenarioTexts<CartierStop> = {
  title: 'Els viatges de Jacques Cartier',
  dates: '1534–1542',
  summary:
    'Travessa tres vegades l’Atlàntic amb el capità de Saint-Malo, de 1534 a 1542, i remunta un gran riu fins al país que ell anomena Canadà.',
  intro: [
    'El 1534, el rei Francesc I de França envia un mariner bretó, Jacques Cartier, a l’altra banda de l’Atlàntic. Els pescadors europeus ja coneixen la costa exterior de Terranova. El que hi ha al darrere no ho mostra cap mapa. El rei espera trobar-hi or, i un pas cap a Àsia.',
    'Segueix Cartier en els seus tres viatges. Llegeix cada part de la història, busca al mapa on et porta i mira com creixen les rutes, cadascuna d’un color.',
    'Els coneixem per relats escrits pel mateix Cartier o per algú de bord. Els dos primers es conserven en francès. El tercer només existeix en l’anglès de Richard Hakluyt, i es talla a la meitat. Tots donen la versió dels francesos: el que en pensava la gent que hi vivia només ho podem imaginar. Cada parada et diu fins a quin punt és segur el lloc.',
  ],
  ending: [
    'El tresor no valia res. L’or era segurament pirita i els diamants eren quars, i a França en va néixer una dita: «fals com un diamant del Canadà». Els colons de Roberval van passar un hivern al fort abandonat per Cartier. Uns cinquanta van morir d’escorbut, i el 1543 els altres van tornar a casa.',
    'Que sapiguem, Cartier no va tornar a travessar l’oceà. Va viure a Saint-Malo i a la seva granja propera, i va morir l’1 de setembre de 1557. No se’n coneix cap retrat fet en vida.',
    'Quan els francesos van tornar per quedar-s’hi, el 1608, Stadacona i Hochelaga havien desaparegut, i la seva gent també. La guerra, potser també les malalties vingudes d’Europa: ningú no en sap la causa amb certesa. La seva paraula «kanata», poble, és avui el nom del segon país més gran del món.',
  ],
  travellers: [
    'Primer viatge, 1534',
    'Segon viatge, 1535–1536',
    'Tercer viatge, 1541–1542',
  ],
  stops: {
    'saint-malo': {
      name: 'Saint-Malo, França',
      title: 'Saint-Malo',
      source: '20 d’abril de 1534',
      summary:
        'Cartier salpa de la seva ciutat natal amb dues naus i 61 homes, a la recerca de terres noves i d’un camí cap a Àsia.',
      story: [
        'Jacques Cartier és mariner, fill d’aquest port, i té uns 42 anys. Sembla que ja coneix la ruta de Terranova, i potser el Brasil.',
        'El bisbe de la ciutat l’ha recomanat al rei. Té ordres de trobar illes i terres on es diu que hi ha molt d’or.',
      ],
      quest:
        '**Troba Saint-Malo**, un port emmurallat a la costa nord de Bretanya.',
      hint: 'És a la desembocadura del riu Rance, davant del canal de la Mànega, uns 40 km a l’oest del Mont Saint-Michel.',
      outcome: [
        'El 20 d’abril salpen dues naus d’unes 60 tones cadascuna, amb 61 homes. Tots juren servir bé el rei.',
        'El vent és favorable. Travessen l’oceà en vint dies.',
      ],
      place:
        'Segur: el relat anomena el port, i Cartier hi vivia. Tots tres viatges hi comencen.',
    },
    bonavista: {
      name: 'Cap Bonavista, Terranova',
      title: 'Bonavista',
      source: '10 de maig de 1534',
      summary:
        'La primera terra que veuen és un cap de Terranova, amb tant de gel que han d’esperar deu dies.',
      story: [
        'El 10 de maig veuen terra: un cap rocós que altres mariners ja havien batejat amb el nom de «bona vista».',
        'Però aquí l’hivern no s’ha acabat. Hi ha gel a la deriva per tota la riba, i més val que dues naus de fusta no el toquin.',
      ],
      quest:
        '**Troba el cap de Bonavista**, a la punta d’una llarga península de la costa est de Terranova.',
      hint: 'És al costat de l’illa que mira cap a Europa, uns 140 km al nord de Saint John’s, entre dues grans badies.',
      outcome: [
        'Es refugien en un port uns 25 km al sud, i preparen les barques mentre el gel s’allunya.',
        'Hi estan deu dies. Després un vent de l’oest els permet navegar cap al nord.',
      ],
      place:
        'Gairebé segur: el relat dona aquest nom al cap, i una latitud que només es desvia 25 km.',
    },
    'funk-island': {
      name: 'Illa Funk, Terranova',
      title: 'L’illa dels Ocells',
      source: '21 de maig de 1534',
      summary:
        'En una roca nua enmig de l’oceà, els mariners maten centenars de gavots gegants, uns ocells que no volen.',
      story: [
        'Lluny de la costa hi ha una roca envoltada d’un anell de gel trencat. L’aire és ple d’ocells, i a terra n’hi ha cent vegades més.',
        'Alguns són grossos com oques, blancs i negres, i tan grassos que és una meravella. Les ales els fan mig pam, i no poden volar.',
      ],
      quest:
        '**Troba l’illa dels Ocells**, una roca plana i diminuta en ple oceà, davant de la costa nord-est de Terranova.',
      hint: 'Fa menys d’un quilòmetre, i és a uns 60 km de la costa, al nord del cap on Cartier va veure terra per primera vegada.',
      outcome: [
        'En menys de mitja hora, els homes omplen dues barques de gavots gegants. Cada nau en sala quatre o cinc bótes. Uns altres ocells, blancs, «mosseguen com gossos».',
        'Un os polar també hi ha vingut a menjar, nedant, «gros com una vaca i blanc com un cigne». Salta al mar davant d’ells. L’endemà l’atrapen a l’aigua, i se’l mengen. Aquí es van continuar matant aquests ocells durant tres segles més, fins que no en va quedar cap.',
      ],
      place:
        'Gairebé segur: cap altra illa no encaixa amb la distància, la mida i els ocells. Al seu sòl encara hi ha ossos de gavots gegants.',
    },
    'blanc-sablon': {
      name: 'Blanc-Sablon, Quebec',
      title: 'Blanc-Sablon',
      source: 'Juny de 1534',
      summary:
        'Més enllà d’un estret ple de gel, Cartier troba bons ports i una terra tan pobra que creu que Déu la va donar a Caín.',
      story: [
        'Entre Terranova i el continent hi ha un estret. Durant dues setmanes, el gel i el vent retenen les naus a l’entrada. El 9 de juny aconsegueixen passar.',
        'Els pescadors coneixen aquests ports: Cartier fins i tot troba una gran nau de La Rochelle que s’ha perdut. Explora amb barca la costa cap a l’oest. Res més que «pedres i roques esfereïdores».',
      ],
      quest:
        '**Troba Blanc-Sablon**, «sorra blanca», una badia al costat continental de l’estret.',
      hint: 'És on l’estret s’obre al golf, just al límit actual amb Labrador.',
      outcome: [
        '«No hi vaig veure ni una carretada de terra» en tota la costa nord, diu el relat, llevat de Blanc-Sablon. «Més aviat crec que aquesta és la terra que Déu va donar a Caín.»',
        'Hi troba gent vinguda de terres més càlides a caçar foques, en barques d’escorça de bedoll. Després gira cap al sud, al llarg de la desconeguda costa oest de Terranova.',
      ],
      place:
        'Segur: la badia conserva el nom. Les paraules dures es refereixen a la costa que té a l’oest.',
    },
    brion: {
      name: 'Illa Brion, Quebec',
      title: 'L’illa Brion',
      source: '25–26 de juny de 1534',
      summary:
        'Després de setmanes de roca i boira apareix una petita illa verda, millor que tota Terranova.',
      story: [
        'Després de tempestes i boira, les naus travessen el mar obert i arriben a uns penya-segats vermells, amb més ocells. Al darrere hi ha una illa petita.',
        'Té arbres bonics i prats, blat salvatge, pèsols en flor «tan espessos com a Bretanya», maduixes i roses. Una jova d’aquesta terra, diu el relat, val més que tota la Terra Nova.',
      ],
      quest:
        '**Troba l’illa de Brion**, sola just al nord de les illes de la Magdalena, enmig del golf de Sant Llorenç.',
      hint: 'Les illes de la Magdalena són una llarga cadena de dunes entre Terranova i l’Illa del Príncep Eduard. Aquesta és 15 km més al nord, i fa uns 7 km.',
      outcome: [
        'Al voltant hi neden grans bèsties «com bous, amb dues dents com d’elefant»: morses. Els mariners intenten atrapar-ne una d’adormida a la platja, però es llança al mar.',
        'Cartier dona a l’illa el nom de Philippe Chabot, senyor de Brion, l’almirall que l’ha enviat. També observa les marees, i sospita que hi ha una altra sortida a l’oceà, al sud de Terranova. Té raó, i la farà servir dos anys després.',
      ],
      place: 'Gairebé segur: ha conservat el nom, i encaixa amb la descripció.',
    },
    'prince-edward': {
      name: 'Illa del Príncep Eduard, Canadà',
      title: 'La terra sense ports',
      source: '29 de juny – 1 de juliol de 1534',
      summary:
        'Cartier troba la terra més bella fins ara, no veu que és una illa, i deixa un regal a un home que fuig.',
      story: [
        'Al sud-oest, les naus arriben a una costa baixa i vermella, «la terra més bella que es pugui veure», amb cedres, pins, oms i prats. Desembarquen en quatre llocs. Només li falta una cosa: un bon port.',
        'Un home corre per la riba i els fa senyals. Quan remen cap a ell, fuig.',
      ],
      quest:
        '**Troba la terra sense ports**, una illa llarga i baixa al sud del golf de Sant Llorenç.',
      hint: 'Té forma de mitja lluna, i és molt a prop de Nova Brunsvic i Nova Escòcia. És la província més petita del Canadà.',
      outcome: [
        'Li deixen un ganivet i un cinturó de llana en un pal, i tornen a les naus.',
        'Cartier no sabrà mai que va ser en una illa. Pren per una badia l’estret que la separa del continent, i continua cap al nord.',
      ],
      place:
        'Gairebé segur pel que fa a l’illa. En va resseguir la costa nord-oest, però no se sap en quins quatre llocs va desembarcar.',
    },
    chaleur: {
      name: 'Badia de Chaleur, Canadà',
      title: 'Badia de Chaleur',
      source: '3–12 de juliol de 1534',
      summary:
        'Una badia profunda sembla el camí cap a Àsia. No ho és, però a la riba els francesos comercien amb 300 persones.',
      story: [
        'Una ampla obertura porta cap a l’oest, sense terra al fons. Serà el pas? Cartier anomena la punta sud cap de l’Esperança.',
        'Mentre explora amb una sola barca, apareixen quaranta o cinquanta canoes, amb gent que mostra pells en uns bastons. Set canoes l’envolten. Són amistosos, però ell té por, i fa disparar dos canons petits per damunt dels seus caps.',
      ],
      quest:
        '**Troba la Badia de Chaleur**, la «badia de la calor», al costat oest del golf de Sant Llorenç.',
      hint: 'S’endinsa entre Nova Brunsvic i la península de Gaspésie, al llarg d’uns 130 km.',
      outcome: [
        'L’endemà tornen, i comercien: pells a canvi de ganivets, granadura i un barret vermell per al cap. Gairebé segur que eren micmacs. S’hi apleguen uns 300, les dones ballen i canten dretes dins del mar, i venen tot el que porten posat.',
        'Després les barques arriben al fons de la badia. No hi ha cap pas, i els homes queden «dolguts i disgustats». Però la terra és més càlida que Espanya, i d’aquí ve el nom de la badia.',
      ],
      place: 'Segur: la badia conserva el nom que li va posar Cartier.',
    },
    gaspe: {
      name: 'Gaspé, Quebec',
      title: 'Gaspé',
      source: '24 de juliol de 1534',
      summary:
        'Cartier aixeca una creu per al rei de França. Un cap protesta, i Cartier s’emporta dos dels seus fills.',
      story: [
        'El mal temps empeny les naus cap a una badia. Més de 200 persones hi han vingut a pescar verats. Viuen molt lluny, riu amunt d’un riu del qual Cartier no ha sentit a parlar.',
        'El 24 de juliol, els francesos aixequen una creu de fusta de nou metres, amb tres flors de lis i les paraules «Visca el rei de França».',
      ],
      quest:
        '**Troba Gaspé**, en una badia profunda a la punta est d’una gran península, al sud de la desembocadura del Sant Llorenç.',
      hint: 'És uns 50 km al nord de la famosa roca foradada de Percé, on s’acaba la terra.',
      outcome: [
        'El seu cap, Donnacona, arriba en canoa, amb una pell vella d’os negre. Assenyala la creu i després tot el voltant: aquesta terra és seva, i ningú no li ha demanat permís. Els francesos l’atreuen amb una destral, agafen la canoa i el fan pujar a bord.',
        'Li donen menjar, i li diuen que la creu només és un senyal per navegar. És mentida. A dos dels seus fills, Domagaya i Taignoagny, els vesteixen amb camises i gorres vermelles, i se’ls enduen a França. Cartier promet tornar-los. Són iroquesos del Sant Llorenç, i ell necessita intèrprets.',
      ],
      place:
        'Gairebé segur pel que fa a la badia. El punt exacte de la creu no es coneix.',
    },
    anticosti: {
      name: 'Illa d’Anticosti, Quebec',
      title: 'Anticosti',
      source: '27 de juliol – 5 d’agost de 1534',
      summary:
        'Al nord d’una gran illa el corrent és tan fort que Cartier fa mitja volta, a les portes del riu que busca.',
      story: [
        'La boira amaga el mar a l’oest, i Cartier creu veure terra de banda a banda. Així que volta per l’est una gran costa boscosa, i puja pel costat nord.',
        'Allà el vent i la marea se li giren en contra. Tretze homes remen amb totes les seves forces, i no avancen ni un tret de pedra.',
      ],
      quest:
        '**Troba Anticosti**, una illa enorme a la desembocadura del Sant Llorenç, i amb ella l’estret on Cartier va fer mitja volta.',
      hint: 'És entre la península de Gaspésie i la costa nord. Fa més de 200 km, i gairebé ningú no hi viu.',
      outcome: [
        'Cartier reuneix els capitans, els pilots i els mariners. L’estiu s’acaba, vénen les tempestes, i ningú no sap què hi ha més enllà. Decideixen tornar a casa.',
        'El 5 de setembre són a Saint-Malo. Cartier no porta ni or ni cap pas, però sí dos joves que saben que darrere de l’illa hi ha un riu, i on porta.',
      ],
      place:
        'Segur pel que fa a l’illa. El lloc on van fer mitja volta, prop de l’extrem oest, és probable.',
    },
    'saint-laurent': {
      name: 'Badia Sainte-Geneviève, Quebec',
      title: 'La badia de Sant Llorenç',
      source: '10 d’agost de 1535',
      summary:
        'En el segon viatge, Cartier dona a una petita badia el nom del sant del dia. El nom passarà a un golf i a un riu.',
      story: [
        'El rei paga un segon viatge, amb queviures per a 15 mesos. El 19 de maig de 1535 salpen tres naus: la Grande Hermine, la Petite Hermine i l’Émérillon. Hi van uns 110 homes, i amb ells Domagaya i Taignoagny.',
        'Les tempestes separen les naus, que només es retroben a Blanc-Sablon, a finals de juliol. Quan segueixen la costa nord cap a l’oest, un vent contrari les porta a una badia plena d’illes. És el 10 d’agost, festa de sant Llorenç.',
      ],
      quest:
        '**Troba la badia de Sant Llorenç**, a la costa nord del golf, davant d’Anticosti.',
      hint: 'Busca uns 35 km a l’est del poble de Havre-Saint-Pierre, entre les illes baixes de l’arxipèlag de Mingan.',
      outcome: [
        'Més tard, els cartògrafs escriuran aquest nom damunt de tot el golf, i després damunt del riu. La petita badia el perdrà.',
        'Ara els dos joves comencen a reconèixer el país. La terra del sud és una illa, diuen. A dues jornades comença el regne de Saguenay, d’on ve el coure vermell. I més enllà hi ha el «gran riu d’Hochelaga i camí del Canadà», tan llarg que ningú no n’ha vist la fi.',
      ],
      place:
        'Probable: els historiadors la situen aquí per les illes i un turó «com un munt de blat». Avui porta el nom d’una altra santa, Genoveva.',
    },
    saguenay: {
      name: 'Tadoussac, Quebec',
      title: 'La desembocadura del Saguenay',
      source: '1 de setembre de 1535',
      summary:
        'Un riu fondo i fosc surt entre penya-segats nus. Diuen que porta a un regne ric en coure.',
      story: [
        'El gran riu s’estreny. Des del nord se n’hi uneix un altre, fondo i ràpid, entre altes muntanyes de roca nua.',
        'De la mateixa pedra creixen grans arbres. Un serviria de pal per a una nau de 30 tones, «tan verd com sigui possible», sense gens de terra.',
      ],
      quest:
        '**Troba la desembocadura del Saguenay**, on aquest riu surt del seu fiord al Sant Llorenç.',
      hint: 'És a la riba nord, uns 180 km riu avall de la capital de la província.',
      outcome: [
        'Quatre canoes s’acosten, plenes de por, fins que un dels intèrprets de Cartier crida el seu nom. Aquest, diu, és el camí del regne de Saguenay. Cartier no el pren. Vol veure abans Hochelaga.',
        'Dos dies després, uns animals blancs apareixen al voltant de les naus, grossos com marsopes, amb cap de llebrer, «blancs com la neu»: belugues. Encara hi viuen.',
      ],
      place:
        'Segur: el riu ha conservat el nom, i la descripció hi encaixa exactament.',
    },
    coudres: {
      name: 'L’Isle-aux-Coudres, Quebec',
      title: 'L’illa dels avellaners',
      source: '6 de setembre de 1535',
      summary:
        'Una breu parada en una illa plena d’avellanes, en un riu on la marea corre com un torrent.',
      story: [
        'Les marees són aquí tan ràpides com davant de Bordeus. Les naus busquen refugi darrere d’una illa, enmig del riu.',
        'És coberta d’arbres, i entre ells hi ha molts avellaners, carregats de fruit.',
      ],
      quest:
        '**Troba l’illa dels avellaners**, al Sant Llorenç, entre el Saguenay i la capital de la província.',
      hint: 'Fa uns 11 km i és molt a prop de la riba nord, davant de Baie-Saint-Paul.',
      outcome: [
        'Les avellanes són més grosses i més bones que les de França, només una mica més dures. L’illa rep el nom d’aquests arbres, «coudres» en francès, i encara el porta.',
        'Al voltant, la gent del riu caça belugues. L’endemà, les naus continuen fins a un grup de 14 illes. «Allà comença la terra del Canadà.»',
      ],
      place: 'Segur: ha conservat el nom que li va posar Cartier.',
    },
    orleans: {
      name: 'Illa d’Orleans, Quebec',
      title: 'L’illa de Bacus',
      source: '7 de setembre de 1535',
      summary:
        'Dos fills tornen a casa, la vinya salvatge cobreix els arbres, i Donnacona rep els francesos.',
      story: [
        'A la més gran de les 14 illes hi ha gent pescant. Fugen dels estranys, fins que dues veus els criden: Domagaya i Taignoagny han tornat.',
        'Llavors hi ha ball. La gent porta anguiles, blat de moro i grans melons. La vinya salvatge s’enfila per tots els arbres, i Cartier dona a l’illa el nom de Bacus.',
      ],
      quest:
        '**Troba l’illa de Bacus**, una illa gran al riu, just abans que s’estrenyi.',
      hint: 'Fa uns 34 km i és just riu avall de la capital de la província, on l’aigua salada es torna dolça.',
      outcome: [
        'L’endemà arriba Donnacona amb dotze canoes. Escolta el que els seus fills expliquen de França, després besa els braços de Cartier i se’ls posa al voltant del coll. Comparteixen pa i vi.',
        'El seu poble, Stadacona, és molt a prop. El país del voltant és «Canadà», la paraula que vol dir poble. Aviat Cartier dona a l’illa un altre nom, el d’un fill del rei, el duc d’Orleans.',
      ],
      place: 'Segur: el relat la descriu bé, i el segon nom s’ha quedat.',
    },
    lake: {
      name: 'Llac Saint-Pierre, Quebec',
      title: 'El llac d’Angulema',
      source: '28 de setembre de 1535',
      summary:
        'De camí a Hochelaga, el riu s’eixampla en un llac poc profund, i la nau no pot continuar.',
      story: [
        'Donnacona no vol que els francesos continuïn fins a Hochelaga. Tres homes disfressats de dimonis, amb llargues banyes, baixen pel riu: un déu fa dir que tots moriran de fred. Cartier se’n riu, i marxa amb la nau més petita, sense intèrprets.',
        'Durant nou dies naveguen entre arbres bonics, vinyes i ocells. Després el riu s’obre en un llac, i cap sortida no sembla prou fonda.',
      ],
      quest:
        '**Troba el llac**, on el Sant Llorenç s’eixampla, més o menys a mig camí entre Stadacona i Mont-real.',
      hint: 'Fa uns 30 km i comença just riu amunt de Trois-Rivières. A l’extrem oest hi ha moltes illes.',
      outcome: [
        'En una de les illes, cinc caçadors els saluden sense cap por. Un d’ells agafa Cartier en braços i el porta a terra «com si fos un nen de cinc anys». Hochelaga? Tres dies més.',
        'Deixen la nau i continuen a rem amb dues barques. Cartier va anomenar el llac Angulema. El nom actual li va posar Samuel de Champlain, el dia de sant Pere de 1603.',
      ],
      place:
        'Gairebé segur: només hi ha un llac així pel camí, i les illes són on les posa el relat.',
    },
    hochelaga: {
      name: 'Mont Royal, Mont-real',
      title: 'Hochelaga',
      source: '2–3 d’octubre de 1535',
      summary:
        'Mil persones reben els francesos en una ciutat emmurallada, i des del turó Cartier veu fins on arriba el riu.',
      story: [
        'Més de mil persones esperen a la riba. Ballen, i llancen tant de pa a les barques que sembla que plogui de l’aire. Tota la nit cremen fogueres vora l’aigua.',
        'Al matí, Cartier camina entre rouredes i camps de blat de moro fins a Hochelaga, una ciutat rodona darrere de tres murs de troncs, amb una sola porta. A dins hi ha una cinquantena de cases llargues, cadascuna per a unes quantes famílies.',
      ],
      quest:
        '**Troba Hochelaga**, al peu d’un turó, en una gran illa del Sant Llorenç.',
      hint: 'El turó va donar nom a la ciutat que avui l’envolta, la més gran de la província.',
      outcome: [
        'El cap no pot caminar. Uns homes el porten damunt d’una pell de cérvol, i demana a Cartier que li toqui els braços i les cames. Després porten els malalts, els cecs i els vells. Cartier els llegeix l’Evangeli, reparteix regals i fa sonar les trompetes.',
        'Des de dalt del turó, que anomena «mont reial», veuen el riu allunyar-se cap a l’oest, i aigües blanques que cap barca no pot passar. La gent assenyala una cadena d’argent i un punyal daurat: aquests metalls vénen de més enllà.',
      ],
      place:
        'Gairebé segur pel que fa a l’illa i el turó. No se sap on era exactament la ciutat.',
    },
    stadacona: {
      name: 'Ciutat de Quebec, Canadà',
      title: 'Stadacona',
      source: 'Octubre de 1535 – maig de 1536',
      summary:
        'Un hivern terrible: 25 francesos moren d’escorbut, fins que Domagaya els ensenya un arbre. Cartier paga malament els seus.',
      story: [
        'Les naus es queden en un riu petit prop de Stadacona, al costat d’un fort. De mitjan novembre a mitjan abril estan atrapades en el gel. La neu és més alta que les bordes, i a dins també hi ha gel.',
        'Després arriba una malaltia que ningú no coneix. Les cames s’inflen i s’ennegreixen, les dents cauen. És l’escorbut. Al febrer amb prou feines deu dels 110 estan sans. Cartier fa picar fort amb martells, perquè els de fora no sàpiguen com són de febles els francesos.',
      ],
      quest:
        '**Troba Stadacona**, al peu d’un alt cap on el Sant Llorenç es torna estret.',
      hint: 'Aquí es va fundar el 1608 una ciutat francesa. És la capital de la província, i encara conserva les muralles.',
      outcome: [
        'Domagaya també estava malalt, i s’ha curat. Com? Amb les fulles i l’escorça d’un arbre, l’annedda. Fa que unes dones en portin branques, i ensenya a bullir-les. En sis dies els francesos gasten un gran arbre sencer, i es curen. N’han mort vint-i-cinc.',
        'El 3 de maig de 1536 aixequen una altra creu. Cartier ha sentit que Donnacona té un rival, i que sap on hi ha or. El fa agafar, amb els seus dos fills i dos més. Tota la nit els seus udolen «com llops» a la riba. Porten 24 collars de wampum, el més valuós que tenen. Cartier promet tornar el cap abans d’un any, i salpa amb deu d’ells.',
      ],
      place:
        'Gairebé segur: el fort era a la ciutat actual, on el riu Lairet s’unia al Saint-Charles. El poble no s’ha trobat mai.',
    },
    'saint-pierre': {
      name: 'Saint-Pierre, Saint-Pierre i Miquelon',
      title: 'Saint-Pierre',
      source: '11–16 de juny de 1536',
      summary:
        'El retorn és per una ruta nova, prop d’unes illes on ja hi ha ancorats pesquers francesos.',
      story: [
        'Deixen enrere una nau, perquè no hi ha homes per a tres. Les altres dues baixen pel riu, i aquesta vegada passen al sud d’Anticosti.',
        'Cartier tenia raó el primer estiu: hi ha una obertura entre Terranova i Cap Bretó. Al final hi ha unes poques illes nues.',
      ],
      quest:
        '**Troba Saint-Pierre**, una petita illa davant de la costa sud de Terranova.',
      hint: 'És l’últim tros de França a l’Amèrica del Nord, a uns 20 km de la península de Burin.',
      outcome: [
        'No hi estan sols: hi pesquen unes quantes naus de França i de Bretanya. El juliol de 1536 arriben a Saint-Malo.',
        'Donnacona coneix el rei, i parla de mines plenes d’or, de clau i pebre, i d’homes que volen com ratpenats. Potser espera que el portin a casa. Però passa l’any promès, i després quatre més. Mor a França, probablement el 1539. Dels deu, ningú no tornarà mai.',
      ],
      place: 'Segur: el relat anomena les illes, i conserven aquest nom.',
    },
    quirpon: {
      name: 'Quirpon, Terranova',
      title: 'Quirpon',
      source: 'Estiu de 1541',
      summary:
        'En el tercer viatge, Cartier ja no mana, i espera en va l’home que sí que mana.',
      story: [
        'Ara el rei vol una colònia. Però posa un noble per damunt de Cartier: Jean-François de La Rocque de Roberval. Els canons de Roberval no estan a punt, i Cartier marxa sense ell, el 23 de maig de 1541, amb cinc naus.',
        'La travessia és terrible. Durant setmanes les naus es perden de vista. Porten vaques, cabres i porcs per a les noves granges, i quan falta l’aigua, els donen sidra.',
      ],
      quest:
        '**Troba Quirpon**, un port a la punta nord de Terranova, on les naus es retroben.',
      hint: 'És a l’entrada de l’estret, just a l’est de L’Anse aux Meadows, on van viure víkings 500 anys abans.',
      outcome: [
        'Cartier coneix aquest port: el gel l’hi va retenir en el primer viatge. Les naus carreguen llenya i aigua, i esperen. Roberval no arriba.',
        'Continuen sense ell. És a finals d’agost quan veuen Stadacona, al cap de tres mesos.',
      ],
      place:
        'Gairebé segur: el relat l’anomena Carpont, una forma antiga del nom.',
    },
    charlesbourg: {
      name: 'Cap-Rouge, Ciutat de Quebec',
      title: 'Charlesbourg-Royal',
      source: '23 d’agost – 7 de setembre de 1541',
      summary:
        'La primera colònia de França a Amèrica: dos forts, cols que broten i pedres que brillen com diamants.',
      story: [
        'A Stadacona tothom pregunta per Donnacona. Ha mort, diu Cartier, i els altres viuen a França com a grans senyors, i no volen tornar. La meitat és mentida: tots són morts, tret d’una nena.',
        'El nou cap, Agona, posa la seva pròpia corona de cuir al cap de Cartier. Tot i això, ell prefereix viure més lluny. Tria un lloc 15 km riu amunt, on un rierol desemboca al peu d’un penya-segat.',
      ],
      quest:
        '**Troba Charlesbourg-Royal**, vora un cap vermell de la riba nord, just riu amunt de Stadacona.',
      hint: 'És a l’oest de l’actual capital de la província, prop del gran viaducte del ferrocarril i dels dos ponts.',
      outcome: [
        'Construeixen un fort vora el riu i un altre dalt del penya-segat. Les cols i els naps broten en vuit dies. Entre les roques troben «diamants» que llueixen com guspires de foc, i fulles d’or gruixudes com una ungla.',
        'El 2 de setembre, dues naus porten la notícia a França, sota el comandament del cunyat de Cartier, Macé Jalobert. El cap encara hi és. El fort va quedar oblidat més de 450 anys, fins que el 2005 uns arqueòlegs hi van trobar fustes cremades i ceràmica.',
      ],
      place:
        'Segur: l’excavació va trobar les restes del fort, i trossos d’un plat italià de l’època.',
    },
    lachine: {
      name: 'Ràpids de Lachine, Mont-real',
      title: 'Els grans ràpids',
      source: '11 de setembre de 1541',
      summary:
        'Cartier intenta passar les aigües blanques camí del regne de Saguenay, i no arriba més lluny.',
      story: [
        'Abans de l’hivern, Cartier vol veure els ràpids que tanquen el camí a Saguenay. El 7 de setembre marxa amb dues barques. Pel camí deixa dos nois francesos amb un cap amic, perquè n’aprenguin la llengua.',
        'A les primeres aigües blanques doblen els remers d’una barca. Hi ha massa roques i massa corrent, i continuen a peu.',
      ],
      quest:
        '**Troba els grans ràpids**, on el Sant Llorenç es precipita al sud de l’illa de Mont-real.',
      hint: 'Són just riu amunt del centre de la ciutat, prop del districte de LaSalle.',
      outcome: [
        'Uns joves els guien per un camí molt trepitjat. Amb bastonets dibuixen el riu a terra: hi ha un altre ràpid més endavant, i les barques no poden arribar a Saguenay per aquí.',
        'Així que Cartier fa mitja volta. No anirà mai més a l’oest. Al segle següent, els francesos encara buscaven la Xina més enllà d’aquests ràpids, i aquí se’n van burlar d’un, La Salle: d’aquí vindria el nom de Lachine.',
      ],
      place:
        'Gairebé segur pel que fa als ràpids dels voltants de Mont-real. Alguns creuen que només va arribar a un de més petit, al nord o a l’est.',
    },
    'st-johns': {
      name: 'Saint John’s, Terranova',
      title: 'Saint John’s',
      source: 'Juny de 1542',
      summary:
        'Cartier abandona la colònia, troba Roberval en el camí de tornada i se li escapa de nit.',
      story: [
        'Al fort s’hi ha instal·lat la por. La gent del riu ja no ve a comerciar. Aquí es talla el relat. Per altres sabem que van atacar durant l’hivern, i que deien haver mort més de 35 francesos.',
        'El juny de 1542, Cartier hi renuncia i salpa amb els supervivents i bótes del seu or i els seus diamants. En un port ple de pesquers es troba justament amb Roberval, que arriba ara, amb 200 colons.',
      ],
      quest:
        '**Troba Saint John’s**, un port d’entrada estreta a la costa est de Terranova.',
      hint: 'És la capital de la província, molt a prop del punt més oriental de l’Amèrica del Nord.',
      outcome: [
        'Cartier li ensenya l’or, que supera la prova del forn. El Canadà, diu, és un país ric, però amb tan pocs homes no el va poder conservar. Roberval és el seu superior, i li ordena de fer mitja volta.',
        'La nit següent, les naus de Cartier marxen sense dir res, rumb a Bretanya. Segons el relat de Roberval, ell i els seus homes volien tota la glòria per a ells.',
      ],
      place:
        'Segur: el relat del viatge de Roberval anomena el port, i hi compta 17 naus de pesca.',
    },
  },
}
