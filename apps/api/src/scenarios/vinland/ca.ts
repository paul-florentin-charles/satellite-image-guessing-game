import type { ScenarioTexts } from '../scenario.ts'
import type { VinlandStop } from './stops.ts'

export const ca: ScenarioTexts<VinlandStop> = {
  title: 'El camí de Vinland',
  dates: 'Cap a 960–1000',
  summary:
    'Navega cap a l’oest amb Eric el Roig, Bjarni Herjólfsson i Leif Eriksson, de Noruega a Groenlàndia i a Amèrica, 500 anys abans de Colom.',
  intro: [
    'Cap a l’any 1000, gent d’Islàndia i Groenlàndia arriba a Amèrica en vaixells oberts, amb una sola vela i sense brúixola. Tres mariners obren el camí: un proscrit, un mercader que es perd i el fill del proscrit.',
    'Segueix Eric el Roig, Bjarni Herjólfsson i Leif Eriksson per l’Atlàntic Nord. Llegeix cada part de la història, troba al mapa on et porta i mira com creix la ruta.',
    'Dues sagues islandeses expliquen aquests viatges, la Saga dels groenlandesos i la Saga d’Eric el Roig. Es van escriure al segle XIII, almenys 200 anys després dels fets, i es contradiuen: a la segona, Leif troba Amèrica per casualitat, i Bjarni no hi surt. Nosaltres seguim sobretot la primera. Cada etapa et diu si el seu lloc és segur.',
  ],
  ending: [
    'El record no es va perdre del tot. Cap al 1340 un frare de Milà, Galvano Fiamma, va escriure sobre una terra a l’oest de Groenlàndia, amb gegants, arbres i animals. La va anomenar Marckalada: Markland. Un segle i mig després, Colom va salpar.',
    'Durant molt de temps només hi havia les sagues, i molts creien que Vinland era una llegenda. Aleshores, el 1960, un veí, George Decker, va ensenyar els monticles d’herba que hi havia prop de casa seva a l’explorador noruec Helge Ingstad. Amb la seva dona, l’arqueòloga Anne Stine Ingstad, va desenterrar les cases que has trobat.',
    'Encara són les úniques restes segures de cases víkings a Amèrica, fora de Groenlàndia. Tota la resta, dels raïms a les tombes, encara es busca.',
  ],
  travellers: [
    'Eric el Roig',
    'Bjarni Herjólfsson',
    'Leif Eriksson',
    'Els que van venir després',
  ],
  stops: {
    jaeren: {
      name: 'Jæren, Noruega',
      title: 'Jæren',
      source: 'Cap al 960',
      summary:
        'Eric el Roig creix aquí, fins que el seu pare és desterrat per unes morts i la família se’n va a Islàndia.',
      story: [
        'Eric Thorvaldsson és un nen, a qui anomenen «el Roig» probablement pels cabells. El seu pare Thorvald té una granja a la costa de Noruega.',
        'Llavors Thorvald es veu embolicat en unes morts. Les sagues no diuen qui va morir, ni per què, però la família ha de deixar el país.',
      ],
      quest:
        '**Troba Jæren**, una costa plana de platges llargues al sud-oest de la muntanyosa Noruega.',
      hint: 'És just al sud de la ciutat de Stavanger, a la punta sud-oest de Noruega.',
      outcome: [
        'Carreguen un vaixell i naveguen cap a l’oest, a Islàndia. Fa cosa d’un segle que hi arriben noruecs, i les bones terres ja estan ocupades. La família s’ha de conformar amb la costa freda i escarpada de l’extrem nord-oest.',
        'Thorvald hi mor. Eric es casa amb Thjodhild i se’n va amb ella més al sud, a la vall de la seva família.',
      ],
      place:
        'Segur com a regió: totes dues sagues anomenen Jæren. Ningú no sap quina granja era.',
    },
    haukadalur: {
      name: 'Eiríksstaðir, Islàndia',
      title: 'Haukadalur',
      source: 'Cap al 970–982',
      summary:
        'Eric construeix una granja i probablement hi neix Leif, però dues baralles acaben en morts, i Eric queda proscrit durant tres anys.',
      story: [
        'A Haukadalur, la «vall dels falcons», Eric neteja un terreny i construeix una casa de torba. Probablement hi neix Leif.',
        'Un dia, els esclaus d’Eric provoquen una esllavissada que arriba a la granja d’un veí. Un parent del veí els mata. Eric el mata a ell, i també un altre home, un duelista famós.',
      ],
      quest:
        '**Troba Haukadalur**, una vall verda de l’oest d’Islàndia, terra endins des de l’ampla badia de Breiðafjörður.',
      hint: 'És uns 100 km al nord de Reykjavík, prop del fons de la badia, just al sud dels Fiords de l’Oest.',
      outcome: [
        'Desterrat de la vall, Eric se’n va a les illes de la badia. Allà deixa uns taulons tallats de casa seva a un tal Thorgest, que no els vol tornar. Eric se’ls endú, Thorgest el persegueix i moren dos fills de Thorgest.',
        'L’assemblea declara Eric proscrit durant tres anys: qualsevol el pot matar. Els amics l’amaguen entre les illes mentre els enemics el busquen.',
      ],
      place:
        'Gairebé segur: on les sagues situen la granja, els arqueòlegs hi van desenterrar una casa de torba d’aquella època, amb un foc llarg al mig. Al costat n’hi ha una còpia.',
    },
    snaefellsjokull: {
      name: 'Snæfellsjökull, Islàndia',
      title: 'Snæfellsjökull',
      source: '982',
      summary:
        'Eric deixa Islàndia al peu d’aquesta glacera, a la recerca d’una terra que un mariner va veure un cop a l’oest.',
      story: [
        'On pot anar un proscrit? Eric recorda una història. Dècades enrere, el vent va arrossegar molt a l’oest un mariner que es deia Gunnbjörn, i hi va veure unes roques, i terra.',
        'Eric diu als seus amics que la buscarà, i que tornarà si la troba. L’acompanyen per mar fins més enllà de les últimes illes, i s’acomiaden com a amics.',
      ],
      quest:
        '**Troba l’Snæfellsjökull**, la glacera damunt d’un volcà que és l’última cosa que veuen d’Islàndia els mariners que van a l’oest.',
      hint: 'És a la mateixa punta de la llarga península de l’oest d’Islàndia, al nord-oest de Reykjavík, a l’altra banda de la badia.',
      outcome: [
        'Amb la glacera a l’esquena, Eric posa rumb a l’oest. Amb bon temps es veu de molt lluny des del mar, i això ajuda a mantenir el rumb.',
        'Segles després, Jules Verne farà baixar els seus herois per aquest volcà, camí del centre de la Terra.',
      ],
      place:
        'Segur: totes dues sagues diuen que va sortir d’aquesta glacera, que encara conserva el nom.',
    },
    gunnbjorn: {
      name: 'Tasiilaq, Groenlàndia',
      title: 'El mur de gel',
      source: '982',
      summary:
        'Eric arriba a la costa est de Groenlàndia, tota muntanyes i gel, i gira cap al sud buscant una terra millor.',
      story: [
        'Després de dies al mar, unes muntanyes surten de l’aigua, roca negra amb gel al darrere. És la terra de què parlava Gunnbjörn.',
        'No és lloc per viure-hi. El gel va a la deriva al llarg de la costa, i les glaceres baixen fins al mar. Les sagues anomenen «Camisa negra» la primera muntanya que veu Eric.',
      ],
      quest:
        '**Troba la costa on Eric va veure Groenlàndia per primera vegada**, a l’altra banda del mar des d’Islàndia, una mica al nord de l’oest.',
      hint: 'Busca a la costa est de Groenlàndia, més o menys a l’alçada del nord d’Islàndia, just al sud del cercle polar àrtic.',
      outcome: [
        'Eric no s’hi queda. Segueix la costa cap al sud, buscant un lloc on pugui viure gent, i volta la punta sud de Groenlàndia.',
        'D’altres ho havien provat abans: uns anys enrere, un grup dirigit per Snæbjörn galti havia passat un hivern terrible en aquest país, i va fracassar.',
      ],
      place:
        'Desconegut: ningú no pot dir quina muntanya era. Les roques de Gunnbjörn potser eren prop de l’actual Tasiilaq, on es va fer aquesta imatge. Fins i tot podien ser un miratge. Un clic a menys de 180 km d’allà és correcte.',
    },
    brattahlid: {
      name: 'Qassiarsuk, Groenlàndia',
      title: 'Brattahlíð',
      source: '982–985',
      summary:
        'Eric explora durant tres anys, tria la millor terra al fons d’un fiord i anomena el país Groenlàndia, «terra verda».',
      story: [
        'A l’oest de la punta, tot canvia. Uns fiords llargs entren molt endins i, al fons, a recer del mar, hi ha herba.',
        'Eric passa tres hiverns explorant i posa nom als llocs. El millor se’l queda ell: Brattahlíð, «el vessant costerut», al fiord que anomena Eriksfjord.',
      ],
      quest:
        '**Troba Brattahlíð**, la granja d’Eric, a gairebé 100 km del mar obert, al fons d’un fiord del sud de Groenlàndia.',
      hint: 'És a l’extrem sud-oest de Groenlàndia, uns 180 km al nord-oest de la punta sud. Segueix el llarg fiord de darrere Qaqortoq.',
      outcome: [
        'Passats els tres anys, Eric torna per explicar-ho. Anomena el país Groenlàndia, «terra verda», perquè, diu, la gent hi voldrà anar si té un bon nom.',
        'Hi manarà fins al final de la seva vida. Quan la seva dona es fa cristiana, fa construir una església, però no gaire a prop de la casa: Eric continua fidel als vells déus. Ella es nega a continuar vivint amb ell i això, diu la saga, el molesta molt.',
      ],
      place:
        'Gairebé segur: aquí hi ha les ruïnes d’una gran granja víking, i el 1961 s’hi va trobar una minúscula església de torba, molt semblant a la de la saga.',
    },
    eyrarbakki: {
      name: 'Eyrarbakki, Islàndia',
      title: 'Eyrar',
      source: '985 o 986',
      summary:
        'Bjarni torna de Noruega per passar l’hivern amb el seu pare, i descobreix que se n’ha anat a Groenlàndia.',
      story: [
        'El bon nom d’Eric funciona. Uns 25 vaixells surten d’Islàndia amb ell, plens de famílies, bestiar i eines. Només n’arriben 14; els altres fan mitja volta o es perden.',
        'Aquell mateix estiu, Bjarni Herjólfsson, un jove mercader, arriba de Noruega amb el vaixell ple. Passa un de cada dos hiverns amb el seu pare. Aquest cop la casa és buida: el pare se n’ha anat amb Eric.',
      ],
      quest:
        '**Troba Eyrar**, el port on desembarca Bjarni, a la plana costa sud d’Islàndia.',
      hint: 'És uns 50 km al sud-est de Reykjavík, prop de la desembocadura del riu Ölfusá.',
      outcome: [
        'Bjarni ni tan sols descarrega. Pensa passar l’hivern amb el seu pare, com sempre, i pregunta a la tripulació si el vol acompanyar a Groenlàndia.',
        '«Ens prendran per insensats —diu—, perquè cap de nosaltres no ha estat mai al mar de Groenlàndia». Tots diuen que sí.',
      ],
      place:
        'Gairebé segur: Eyrar és el nom antic d’aquest port. Durant segles va ser el principal del sud.',
    },
    newfoundland: {
      name: 'Terranova, Canadà',
      title: 'La costa desconeguda',
      source: '985 o 986',
      summary:
        'Perdut en la boira, Bjarni veu una costa de boscos i turons baixos: potser el primer europeu que veu Amèrica. No hi desembarca.',
      story: [
        'Durant tres dies tot va bé. Després el vent gira al nord i cau la boira. Van a la deriva molts dies, sense saber on.',
        'Per fi torna el sol, i naveguen un dia més. Apareix terra: no pas muntanyes i gel, sinó turons baixos coberts de bosc. «Això no pot ser Groenlàndia», diu Bjarni.',
      ],
      quest:
        '**Troba la terra que Bjarni probablement va veure primer**, una gran illa amb boscos davant de la costa est del Canadà.',
      hint: 'És la gran illa triangular a l’entrada del golf de Sant Llorenç.',
      outcome: [
        'La tripulació vol desembarcar per agafar fusta i aigua. «No us falta ni una cosa ni l’altra», diu Bjarni, i posa rumb al nord. Passa per una segona terra, plana i boscosa, i per una tercera, amb muntanyes i glaceres. Aquesta no té res a oferir, li sembla, i tampoc no s’hi atura.',
        'Així que potser és el primer europeu que va veure Amèrica, i no hi va posar mai el peu. Li retrauran haver estat tan poc curiós.',
      ],
      place:
        'Només probable: la saga no dona més que dies de navegació i l’aspecte de la costa. Molts historiadors pensen en Terranova, després en el Labrador i en l’illa de Baffin; d’altres situen les tres terres en altres llocs. Un clic en qualsevol punt de l’illa és correcte.',
    },
    herjolfsnes: {
      name: 'Ikigaat, Groenlàndia',
      title: 'Herjolfsnes',
      source: '985 o 986',
      summary:
        'Després de quatre dies més al mar, Bjarni arriba just al peu de la nova granja del seu pare.',
      story: [
        'Amb un vent fort de popa, deixen la tercera terra i surten a mar obert. Bjarni fa reduir la vela, perquè no es trenqui res.',
        'Quatre dies després apareix una quarta costa. «Això és el que més s’assembla al que m’han explicat de Groenlàndia —diu Bjarni—. Aquí desembarcarem».',
      ],
      quest:
        '**Troba Herjolfsnes**, «el cap de Herjólf», una granja víking propera a la punta sud de Groenlàndia.',
      hint: 'És a la costa sud-oest, només uns 50 km al nord-oest del cap Farewell.',
      outcome: [
        'Al vespre desembarquen al peu d’un cap on hi ha una barca. Allà viu Herjólf, el pare de Bjarni. Sense mapa, i després de setmanes perdut, ha trobat la casa correcta.',
        'Bjarni deixa de navegar i s’hi queda. Més tard, Herjolfsnes serà un port conegut, i les seves tombes han conservat la roba dels qui hi van enterrar: caputxes i vestits que encara es veuen als museus.',
      ],
      place:
        'Gairebé segur: aquí s’han excavat una església, granges i moltes tombes, tot i que el mar se n’ha endut una part.',
    },
    nidaros: {
      name: 'Trondheim, Noruega',
      title: 'Nidaros',
      source: 'Cap a l’any 1000',
      summary:
        'Leif passa un hivern amb el rei Olaf i es bateja. A Noruega es parla de les terres que va veure Bjarni.',
      story: [
        'Passen els anys. Leif, el fill d’Eric, ja és un home: gran, fort i savi, diu la saga. Navega a Noruega, a la cort del rei Olaf Tryggvason.',
        'Pel camí, les tempestes el retenen a les Hèbrides gairebé tot un estiu, i allà s’enamora d’una dona noble, Thorgunna. Ella tindrà un fill seu.',
      ],
      quest:
        '**Troba Nidaros**, la ciutat que el rei Olaf acaba de fundar, vora un fiord del centre de Noruega.',
      hint: 'Avui és la tercera ciutat de Noruega, a la riba sud d’un fiord ample, uns 390 km al nord d’Oslo.',
      outcome: [
        'El rei parla a Leif de la seva fe, i Leif i la seva tripulació es bategen. Segons una de les sagues, Olaf l’envia després a casa per convertir Groenlàndia. Alguns historiadors ho dubten.',
        'Bjarni també ha estat a Noruega, i ha parlat de les terres que va veure. La gent troba que li va faltar curiositat.',
      ],
      place:
        'Segur: Nidaros és el nom antic de Trondheim. La seva gran catedral es va construir més tard, sobre la tomba d’un altre rei Olaf.',
    },
    homecoming: {
      name: 'Qassiarsuk, Groenlàndia',
      title: 'De tornada amb el seu pare',
      source: 'Cap a l’any 1000',
      summary:
        'Leif torna a casa, compra el vaixell de Bjarni i demana al seu pare que dirigeixi el viatge. Una caiguda del cavall deixa Eric a casa.',
      story: [
        'Leif torna a casa del seu pare i hi porta la nova fe. Segons una de les sagues, molts l’adopten, la seva mare Thjodhild entre els primers. Eric no té pressa per deixar els seus vells déus.',
        'A Groenlàndia tothom parla ara d’explorar. Leif va a veure Bjarni, li compra el vaixell i reuneix una tripulació de 35 homes.',
      ],
      quest:
        '**Torna a trobar la granja del seu pare a Groenlàndia**: ja hi has estat, amb Eric.',
      hint: 'És l’etapa 5, al fons d’un llarg fiord del sud-oest de Groenlàndia.',
      outcome: [
        'Leif demana al seu pare que dirigeixi el viatge. Eric se sent massa vell, però cedeix. Ja a prop del vaixell, el seu cavall ensopega, i ell cau i es fa mal al peu. «No estic destinat a trobar més terres que aquesta», diu, i torna a casa.',
        'L’altra saga situa la caiguda abans d’un viatge posterior. Eric acaba d’amagar un cofre d’or i plata quan cau del cavall i es trenca les costelles. En dona la culpa al tresor amagat, i fa dir a la seva dona que el vagi a buscar.',
      ],
      place:
        'Gairebé segur, com abans: és la mateixa granja, vista des de més amunt. Des d’aquí, el fiord porta a mar obert i a les terres de l’oest.',
    },
    helluland: {
      name: 'Illa de Baffin, Canadà',
      title: 'Helluland',
      source: 'Cap a l’any 1000',
      summary:
        'Leif segueix la ruta de Bjarni al revés. La seva primera terra és tota roca i glaceres: l’anomena «terra de les pedres planes».',
      story: [
        'Leif deixa la granja del seu pare amb 35 homes, en el mateix vaixell que va portar Bjarni al llarg de les costes desconegudes.',
        'Fa la ruta de Bjarni en sentit contrari, i arriba primer a la terra que Bjarni va veure l’última.',
      ],
      quest:
        '**Troba Helluland**, una illa enorme de roca i gel, a l’altra banda del mar, a l’oest de Groenlàndia.',
      hint: 'És l’illa més gran del Canadà, entre Groenlàndia i la badia de Hudson.',
      outcome: [
        'Remen fins a la riba. No hi ha herba: glaceres a l’interior i, d’allà fins al mar, només roca plana. «Almenys ho hem fet millor que Bjarni: hem desembarcat», diu Leif.',
        'L’anomena Helluland, «terra de les pedres planes», i se’n va. L’altra saga afegeix que era plena de guineus àrtiques.',
      ],
      place:
        'Probable: la majoria dels especialistes pensen en l’illa de Baffin; alguns, en el nord del Labrador. Es discuteix si els víkings s’hi van arribar a quedar. El lloc de la imatge només és un exemple, i un clic en qualsevol punt de l’illa és correcte.',
    },
    markland: {
      name: 'Cape Porcupine, Canadà',
      title: 'Markland',
      source: 'Cap a l’any 1000',
      summary:
        'Boscos i llargues platges blanques: Leif l’anomena «terra de boscos». Els groenlandesos hi vindran a buscar fusta durant segles.',
      story: [
        'Leif navega cap al sud i troba una segona terra. Aquesta és plana i coberta de bosc, amb amples platges de sorra blanca que baixen suaument fins al mar.',
        'Per a gent de Groenlàndia, on gairebé no creixen arbres, és un tresor. Vaixells, sostres i taüts necessiten fusta.',
      ],
      quest:
        '**Troba Markland**, la «terra de boscos», a la costa del Labrador, on una platja de sorra blanca s’estén desenes de quilòmetres.',
      hint: 'Busca a la costa est del Canadà, uns 280 km al nord de la punta de Terranova, prop d’una gran badia.',
      outcome: [
        '«Aquesta terra es dirà com el que té», diu Leif. No s’hi queden gaire: bufa vent del nord-est, i continuen.',
        'L’altra saga parla de platges tan llargues que les van anomenar Furðustrandir, «platges meravelloses». I encara el 1347 un vaixell que tornava de Markland va arribar a la deriva a Islàndia.',
      ],
      place:
        'Probable com a regió: Markland era gairebé segur part del Labrador. El cap Porcupine, amb les platges més llargues d’aquella costa, és una hipòtesi popular, però no s’hi ha trobat res de víking.',
    },
    'leifs-houses': {
      name: 'L’Anse aux Meadows, Canadà',
      title: 'Les cases de Leif',
      source: 'Cap a l’any 1000',
      summary:
        'Leif passa l’hivern a Vinland. Aquí s’han trobat vuit edificis víkings, i fusta tallada l’any 1021.',
      story: [
        'Després de dos dies al mar arriben a una illa i tasten la rosada de l’herba: mai res no havia estat tan dolç. Al darrere, un cap apunta al nord. El vaixell encalla amb la marea baixa, però no poden esperar, i corren a terra.',
        'Hi ha un riu, un llac i salmons més grossos que els que han vist mai. Decideixen passar-hi l’hivern, i construeixen cases grans.',
      ],
      quest:
        '**Troba les úniques cases víkings descobertes a Amèrica**, fora de Groenlàndia, en una badia herbosa de Terranova.',
      hint: 'Són a la punta nord de l’illa de Terranova, vora l’estret que la separa del Labrador.',
      outcome: [
        'Aquí hi havia vuit edificis de torba, amb lloc per a desenes de persones. Els víkings hi treballaven el ferro, reparaven els vaixells i hi van deixar una agulla de bronze i un fus, senyal que també hi havia dones.',
        'Part de la fusta trobada aquí es va tallar amb fulles de metall. Una tempesta solar havia deixat la seva marca als anells dels arbres el 993; comptant els anells des d’allà, uns investigadors van trobar l’any en què els van tallar: 1021, exactament.',
      ],
      place:
        'És segur que aquí hi van viure víkings. Que siguin les mateixes cases de Leif, ningú no ho pot demostrar: la fusta és uns vint anys posterior al seu viatge, i el raïm no creix tan al nord.',
    },
    grapes: {
      name: 'Badia de Miramichi, Canadà',
      title: 'La terra del raïm',
      source: 'Cap a l’any 1000',
      summary:
        'Tyrkir troba raïm, i Leif anomena el país Vinland. Unes nous trobades prop de les cases venien d’aquesta zona.',
      story: [
        'Cada dia, Leif envia la meitat dels seus homes a explorar. Un vespre en falta un: el vell Tyrkir, un alemany que va ajudar a criar Leif. Leif surt a buscar-lo amb dotze homes.',
        'Tyrkir els ve a trobar de molt bon humor, fent rodar els ulls i parlant alemany. Per fi ho diu en nòrdic: «He trobat vinyes i raïm!». N’està segur? «Vaig néixer on no falta ni una cosa ni l’altra».',
      ],
      quest:
        '**Troba la regió on potser van collir raïm**, a la costa canadenca, al sud-oest del golf de Sant Llorenç.',
      hint: 'És una badia de la costa est de Nova Brunsvic, al nord-oest de l’illa del Príncep Eduard.',
      outcome: [
        'Tot l’hivern cullen raïm i tallen arbres. A la primavera tornen a casa amb el vaixell ple, i Leif anomena el país pel que dona: Vinland, «terra del vi».',
        'Prop de Groenlàndia veu gent damunt d’una roca al mar, i salva els quinze nàufrags. Des de llavors li diuen Leif l’Afortunat.',
      ],
      place:
        'Només una hipòtesi, però amb una pista: prop de les cases víkings de Terranova s’hi van trobar nous de noguera cendrosa. Aquest arbre no creix més al nord que aquí, i la vinya silvestre tampoc. Però tots dos creixen també més al sud, i Vinland potser arribava més lluny. Un clic a menys de 170 km és correcte.',
    },
    hvalsey: {
      name: 'Hvalsey, Groenlàndia',
      title: 'Hvalsey',
      source: 'Cap al 1000–1408',
      summary:
        'Els que van després a Vinland no s’hi queden. A Groenlàndia els víkings hi viuen quatre segles més, fins a un últim casament.',
      story: [
        'Eric mor l’hivern següent al retorn de Leif, i Leif no hi torna mai. El seu germà Thorvald, sí. Sorprèn nou persones sota unes canoes de pell, i en fa matar vuit. N’arriben moltes més, i una fletxa mata Thorvald.',
        'Després, Gudrid i Thorfinn Karlsefni proven d’establir-s’hi amb una seixantena de persones. El seu fill Snorri neix a Vinland. Comercien amb pells amb la gent del país, després lluiten, i veuen que mai no viuran en pau en una terra ja habitada. Se’n tornen a casa.',
      ],
      quest:
        '**Troba Hvalsey**, «illa de les balenes», l’església víking més ben conservada de Groenlàndia, vora un fiord proper a la granja d’Eric.',
      hint: 'És al sud de Groenlàndia, uns 18 km al nord-est de la ciutat de Qaqortoq i 40 km al sud de Brattahlíð.',
      outcome: [
        'Les granges víkings de Groenlàndia duren més de 400 anys. Un dia de setembre de 1408, Thorstein Olafsson i Sigrid Björnsdóttir es casen en aquesta església. Se’n van a viure a Islàndia, i les cartes sobre el seu casament són les últimes notícies escrites dels víkings de Groenlàndia.',
        'Ningú no sap del cert què va passar després. Un clima més fred, menys comerç i la marxa dels joves probablement hi van tenir a veure. Quan un missioner els va anar a buscar el 1721, només quedaven ruïnes. Els inuits encara hi eren.',
      ],
      place:
        'Segur: les parets de l’església encara són gairebé tan altes com eren, i el casament es coneix per diverses cartes.',
    },
  },
}
