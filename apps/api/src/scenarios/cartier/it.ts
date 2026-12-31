import type { ScenarioTexts } from '../scenario.ts'
import type { CartierStop } from './stops.ts'

export const it: ScenarioTexts<CartierStop> = {
  title: 'I viaggi di Jacques Cartier',
  dates: '1534–1542',
  summary:
    'Attraversa tre volte l’Atlantico con il capitano di Saint-Malo, dal 1534 al 1542, e risali un grande fiume fino al paese che lui chiama Canada.',
  intro: [
    'Nel 1534 il re Francesco I di Francia manda un marinaio bretone, Jacques Cartier, dall’altra parte dell’Atlantico. I pescatori europei conoscono già la costa esterna di Terranova. Quello che c’è dietro non lo mostra nessuna mappa. Il re spera di trovare oro, e un passaggio verso l’Asia.',
    'Segui Cartier nei suoi tre viaggi. Leggi ogni parte della storia, trova sulla mappa dove ti porta e guarda crescere le rotte, ognuna di un colore.',
    'Li conosciamo da resoconti scritti da Cartier stesso o da qualcuno a bordo. I primi due ci sono arrivati in francese. Il terzo esiste solo nell’inglese di Richard Hakluyt, e si interrompe a metà. Tutti danno la versione dei francesi: che cosa ne pensasse la gente che viveva lì, possiamo solo immaginarlo. Ogni tappa ti dice quanto è sicuro il luogo.',
  ],
  ending: [
    'Il tesoro non valeva nulla. L’oro era probabilmente pirite e i diamanti erano quarzo, e in Francia nacque un detto: «falso come un diamante del Canada». I coloni di Roberval passarono un inverno nel forte abbandonato da Cartier. Una cinquantina morì di scorbuto, e nel 1543 gli altri tornarono a casa.',
    'Per quanto ne sappiamo, Cartier non attraversò mai più l’oceano. Visse a Saint-Malo e nella sua fattoria lì vicino, e morì il 1º settembre 1557. Non si conosce nessun ritratto fatto quando era in vita.',
    'Quando i francesi tornarono per restare, nel 1608, Stadacona e Hochelaga erano scomparse, e la loro gente anche. La guerra, forse anche le malattie venute dall’Europa: nessuno sa con certezza perché. La loro parola «kanata», villaggio, è oggi il nome del secondo paese più grande del mondo.',
  ],
  travellers: [
    'Primo viaggio, 1534',
    'Secondo viaggio, 1535–1536',
    'Terzo viaggio, 1541–1542',
  ],
  stops: {
    'saint-malo': {
      name: 'Saint-Malo, Francia',
      title: 'Saint-Malo',
      source: '20 aprile 1534',
      summary:
        'Cartier salpa dalla sua città natale con due navi e 61 uomini, in cerca di terre nuove e di una via per l’Asia.',
      story: [
        'Jacques Cartier è un marinaio, figlio di questo porto, e ha circa 42 anni. Sembra che conosca già la rotta per Terranova, e forse il Brasile.',
        'Il vescovo della città lo ha raccomandato al re. Ha l’ordine di trovare isole e terre dove si dice che ci sia molto oro.',
      ],
      quest:
        '**Trova Saint-Malo**, un porto cinto di mura sulla costa nord della Bretagna.',
      hint: 'È alla foce del fiume Rance, di fronte alla Manica, circa 40 km a ovest di Mont-Saint-Michel.',
      outcome: [
        'Il 20 aprile partono due navi di circa 60 tonnellate ciascuna, con 61 uomini. Tutti giurano di servire bene il re.',
        'Il vento è buono. Attraversano l’oceano in venti giorni.',
      ],
      place:
        'Certo: il resoconto nomina il porto, e Cartier viveva qui. Tutti e tre i viaggi cominciano da qui.',
    },
    bonavista: {
      name: 'Capo Bonavista, Terranova',
      title: 'Bonavista',
      source: '10 maggio 1534',
      summary:
        'La prima terra che vedono è un capo di Terranova, con tanto ghiaccio che devono aspettare dieci giorni.',
      story: [
        'Il 10 maggio vedono terra: un capo roccioso a cui altri marinai hanno già dato il nome di «buona vista».',
        'Ma qui l’inverno non è finito. Lungo tutta la riva va alla deriva il ghiaccio, ed è meglio che due navi di legno non lo tocchino.',
      ],
      quest:
        '**Trova il capo di Bonavista**, sulla punta di una lunga penisola della costa est di Terranova.',
      hint: 'È sul lato dell’isola che guarda l’Europa, circa 140 km a nord di Saint John’s, tra due grandi baie.',
      outcome: [
        'Si riparano in un porto circa 25 km a sud, e preparano le barche mentre il ghiaccio si allontana.',
        'Ci vogliono dieci giorni. Poi un vento da ovest permette loro di navigare verso nord.',
      ],
      place:
        'Quasi certo: il resoconto dà questo nome al capo, e una latitudine che si scosta di soli 25 km.',
    },
    'funk-island': {
      name: 'Isola Funk, Terranova',
      title: 'L’isola degli Uccelli',
      source: '21 maggio 1534',
      summary:
        'Su uno scoglio nudo nell’oceano i marinai uccidono centinaia di alche giganti, uccelli che non volano.',
      story: [
        'Lontano dalla costa c’è uno scoglio circondato da un anello di ghiaccio rotto. L’aria è piena di uccelli, e a terra ce ne sono cento volte di più.',
        'Alcuni sono grandi come oche, bianchi e neri, e così grassi che è una meraviglia. Le loro ali sono lunghe mezza mano, e non possono volare.',
      ],
      quest:
        '**Trova l’isola degli Uccelli**, un minuscolo scoglio piatto in pieno oceano, al largo della costa nord-est di Terranova.',
      hint: 'È lunga meno di un chilometro, e sta a circa 60 km dalla costa, a nord del capo dove Cartier ha visto terra per la prima volta.',
      outcome: [
        'In meno di mezz’ora gli uomini riempiono due barche di alche giganti. Ogni nave ne mette sotto sale quattro o cinque botti. Altri uccelli, bianchi, «mordono come cani».',
        'Anche un orso polare è venuto a mangiare, a nuoto, «grande come una mucca e bianco come un cigno». Si getta in mare davanti a loro. Il giorno dopo lo prendono in acqua, e lo mangiano. Qui questi uccelli furono uccisi ancora per tre secoli, finché non ne restò nessuno.',
      ],
      place:
        'Quasi certo: nessun’altra isola corrisponde per distanza, grandezza e uccelli. Nel suo suolo ci sono ancora ossa di alche giganti.',
    },
    'blanc-sablon': {
      name: 'Blanc-Sablon, Québec',
      title: 'Blanc-Sablon',
      source: 'Giugno 1534',
      summary:
        'Oltre uno stretto pieno di ghiaccio, Cartier trova buoni porti e una terra così povera che pensa che Dio l’abbia data a Caino.',
      story: [
        'Tra Terranova e il continente corre uno stretto. Per due settimane il ghiaccio e il vento trattengono le navi all’ingresso. Il 9 giugno riescono a passare.',
        'I pescatori conoscono questi porti: Cartier incontra persino una grande nave di La Rochelle che si è persa. Esplora in barca la costa verso ovest. Nient’altro che «pietre e rocce spaventose».',
      ],
      quest:
        '**Trova Blanc-Sablon**, «sabbia bianca», una baia sul lato continentale dello stretto.',
      hint: 'È dove lo stretto si apre sul golfo, proprio sul confine attuale con il Labrador.',
      outcome: [
        '«Non vidi una sola carrettata di terra» su tutta la costa nord, dice il resoconto, tranne che a Blanc-Sablon. «Credo piuttosto che questa sia la terra che Dio diede a Caino.»',
        'Qui incontra gente venuta da terre più calde a cacciare le foche, su barche di corteccia di betulla. Poi volge a sud, lungo la sconosciuta costa ovest di Terranova.',
      ],
      place:
        'Certo: la baia porta ancora il suo nome. Le parole dure riguardano la costa a ovest di essa.',
    },
    brion: {
      name: 'Isola Brion, Québec',
      title: 'L’isola Brion',
      source: '25–26 giugno 1534',
      summary:
        'Dopo settimane di roccia e nebbia appare una piccola isola verde, migliore di tutta Terranova.',
      story: [
        'Dopo tempeste e nebbia le navi attraversano il mare aperto e arrivano a scogliere rosse, con altri uccelli. Dietro c’è una piccola isola.',
        'Ha begli alberi e prati, grano selvatico, piselli in fiore «fitti come in Bretagna», fragole e rose. Un arpento di questa terra, dice il resoconto, vale più di tutta la Terra Nuova.',
      ],
      quest:
        '**Trova l’isola di Brion**, da sola appena a nord delle isole della Maddalena, in mezzo al golfo di San Lorenzo.',
      hint: 'Le isole della Maddalena sono una lunga catena di dune tra Terranova e l’Isola del Principe Edoardo. Questa è 15 km più a nord, ed è lunga circa 7 km.',
      outcome: [
        'Intorno nuotano grandi bestie «come buoi, con due denti come un elefante»: trichechi. I marinai cercano di prenderne uno addormentato sulla spiaggia, ma si getta in mare.',
        'Cartier dà all’isola il nome di Philippe Chabot, signore di Brion, l’ammiraglio che lo ha mandato. Osserva anche le maree, e sospetta che ci sia un’altra uscita sull’oceano, a sud di Terranova. Ha ragione, e la userà due anni dopo.',
      ],
      place:
        'Quasi certo: ha conservato il nome, e corrisponde alla descrizione.',
    },
    'prince-edward': {
      name: 'Isola del Principe Edoardo, Canada',
      title: 'La terra senza porti',
      source: '29 giugno – 1º luglio 1534',
      summary:
        'Cartier trova la terra più bella finora, non si accorge che è un’isola, e lascia un regalo a un uomo che fugge.',
      story: [
        'A sud-ovest le navi raggiungono una costa bassa e rossa, «la terra più bella che si possa vedere», con cedri, pini, olmi e prati. Sbarcano in quattro punti. Le manca una cosa sola: un buon porto.',
        'Un uomo corre lungo la riva e fa loro dei segni. Quando remano verso di lui, fugge.',
      ],
      quest:
        '**Trova la terra senza porti**, un’isola lunga e bassa nel sud del golfo di San Lorenzo.',
      hint: 'Ha la forma di una mezzaluna, vicinissima al Nuovo Brunswick e alla Nuova Scozia. È la provincia più piccola del Canada.',
      outcome: [
        'Gli lasciano un coltello e una cintura di lana su un bastone, e tornano alle navi.',
        'Cartier non saprà mai di essere stato su un’isola. Prende per una baia lo stretto che la separa dal continente, e prosegue verso nord.',
      ],
      place:
        'Quasi certo per l’isola. Ne seguì la costa nord-ovest, ma non si sa in quali quattro punti sbarcò.',
    },
    chaleur: {
      name: 'Baia di Chaleur, Canada',
      title: 'Baia di Chaleur',
      source: '3–12 luglio 1534',
      summary:
        'Una baia profonda sembra la via per l’Asia. Non lo è, ma sulla sua riva i francesi commerciano con 300 persone.',
      story: [
        'Un’ampia apertura porta verso ovest, senza terra in fondo. Sarà il passaggio? Cartier chiama la sua punta sud capo della Speranza.',
        'Mentre esplora con una sola barca, compaiono quaranta o cinquanta canoe, con gente che mostra pelli su dei bastoni. Sette canoe lo circondano. Sono amichevoli, ma lui ha paura, e fa sparare due piccoli cannoni sopra le loro teste.',
      ],
      quest:
        '**Trova la Baia di Chaleur**, la «baia del calore», sul lato ovest del golfo di San Lorenzo.',
      hint: 'Si insinua tra il Nuovo Brunswick e la penisola di Gaspé, per circa 130 km.',
      outcome: [
        'Il giorno dopo tornano, e si commercia: pellicce in cambio di coltelli, perline e un cappello rosso per il capo. Erano quasi certamente Mi’kmaq. Se ne radunano circa 300, le donne ballano e cantano in piedi nel mare, e vendono tutto quello che hanno addosso.',
        'Poi le barche arrivano in fondo alla baia. Non c’è nessun passaggio, e gli uomini sono «addolorati e scontenti». Ma la terra è più calda della Spagna, e da qui viene il nome della baia.',
      ],
      place: 'Certo: la baia porta ancora il nome che le diede Cartier.',
    },
    gaspe: {
      name: 'Gaspé, Québec',
      title: 'Gaspé',
      source: '24 luglio 1534',
      summary:
        'Cartier innalza una croce per il re di Francia. Un capo protesta, e Cartier porta via due dei suoi figli.',
      story: [
        'Il maltempo spinge le navi in una baia. Più di 200 persone sono venute a pescare sgombri. Abitano molto lontano, a monte di un fiume di cui Cartier non ha mai sentito parlare.',
        'Il 24 luglio i francesi innalzano una croce di legno alta nove metri, con tre gigli e le parole «Viva il re di Francia».',
      ],
      quest:
        '**Trova Gaspé**, su una baia profonda all’estremità est di una grande penisola, a sud della foce del San Lorenzo.',
      hint: 'È circa 50 km a nord della famosa roccia forata di Percé, dove finisce la terra.',
      outcome: [
        'Il loro capo, Donnacona, arriva in canoa, con una vecchia pelle d’orso nero. Indica la croce e poi tutto intorno: questa terra è sua, e nessuno gli ha chiesto il permesso. I francesi lo attirano con un’ascia, afferrano la canoa e lo fanno salire a bordo.',
        'Gli danno da mangiare, e gli dicono che la croce è solo un segnale per i naviganti. È una bugia. Due dei suoi figli, Domagaya e Taignoagny, vengono vestiti con camicie e berretti rossi, e portati in Francia. Cartier promette di riportarli. Sono Irochesi del San Lorenzo, e a lui servono interpreti.',
      ],
      place:
        'Quasi certo per la baia. Il punto esatto della croce non si conosce.',
    },
    anticosti: {
      name: 'Isola d’Anticosti, Québec',
      title: 'Anticosti',
      source: '27 luglio – 5 agosto 1534',
      summary:
        'A nord di una grande isola la corrente è così forte che Cartier torna indietro, alle porte del fiume che cerca.',
      story: [
        'La nebbia nasconde il mare a ovest, e Cartier crede di vedere terra da una parte all’altra. Così aggira da est una grande costa boscosa, e ne risale il lato nord.',
        'Lì il vento e la marea gli si rivoltano contro. Tredici uomini remano con tutte le forze, e non avanzano di un tiro di sasso.',
      ],
      quest:
        '**Trova Anticosti**, un’isola enorme nella foce del San Lorenzo, e con essa lo stretto dove Cartier tornò indietro.',
      hint: 'È tra la penisola di Gaspé e la costa nord. È lunga più di 200 km, e non ci vive quasi nessuno.',
      outcome: [
        'Cartier riunisce capitani, piloti e marinai. L’estate finisce, arrivano le tempeste, e nessuno sa che cosa ci sia più avanti. Decidono di tornare a casa.',
        'Il 5 settembre sono a Saint-Malo. Cartier non porta né oro né un passaggio, ma due giovani che sanno che dietro l’isola c’è un fiume, e dove conduce.',
      ],
      place:
        'Certo per l’isola. Il punto in cui tornarono indietro, vicino all’estremità ovest, è probabile.',
    },
    'saint-laurent': {
      name: 'Baia Sainte-Geneviève, Québec',
      title: 'La baia di San Lorenzo',
      source: '10 agosto 1535',
      summary:
        'Nel secondo viaggio Cartier dà a una piccola baia il nome del santo del giorno. Il nome passerà a un golfo e a un fiume.',
      story: [
        'Il re paga un secondo viaggio, con viveri per 15 mesi. Il 19 maggio 1535 partono tre navi: la Grande Hermine, la Petite Hermine e l’Émérillon. A bordo ci sono circa 110 uomini, e con loro Domagaya e Taignoagny.',
        'Le tempeste separano le navi, che si ritrovano solo a Blanc-Sablon, a fine luglio. Mentre seguono la costa nord verso ovest, un vento contrario le spinge in una baia piena di isole. È il 10 agosto, festa di san Lorenzo.',
      ],
      quest:
        '**Trova la baia di San Lorenzo**, sulla costa nord del golfo, di fronte ad Anticosti.',
      hint: 'Cerca circa 35 km a est del villaggio di Havre-Saint-Pierre, tra le isole basse dell’arcipelago di Mingan.',
      outcome: [
        'Più tardi i cartografi scriveranno quel nome su tutto il golfo, e poi sul fiume. La piccola baia lo perderà.',
        'Ora i due giovani cominciano a riconoscere il paese. La terra a sud è un’isola, dicono. A due giornate comincia il regno di Saguenay, da dove viene il rame rosso. E oltre c’è il «grande fiume di Hochelaga e via per il Canada», così lungo che nessuno ne ha visto la fine.',
      ],
      place:
        'Probabile: gli storici la collocano qui per le isole e una collina «come un mucchio di grano». Oggi porta il nome di un’altra santa, Genoveffa.',
    },
    saguenay: {
      name: 'Tadoussac, Québec',
      title: 'La foce del Saguenay',
      source: '1º settembre 1535',
      summary:
        'Un fiume profondo e scuro esce tra scogliere nude. Si dice che porti a un regno ricco di rame.',
      story: [
        'Il grande fiume si restringe. Da nord se ne unisce un altro, profondo e rapido, tra alte montagne di roccia nuda.',
        'Dalla pietra stessa crescono grandi alberi. Uno basterebbe come albero di una nave da 30 tonnellate, «verde quanto è possibile», senza un po’ di terra.',
      ],
      quest:
        '**Trova la foce del Saguenay**, dove questo fiume esce dal suo fiordo nel San Lorenzo.',
      hint: 'È sulla riva nord, circa 180 km a valle della capitale della provincia.',
      outcome: [
        'Quattro canoe si avvicinano, piene di paura, finché uno degli interpreti di Cartier grida il proprio nome. Questa, dice, è la via per il regno di Saguenay. Cartier non la prende. Vuole vedere prima Hochelaga.',
        'Due giorni dopo, animali bianchi affiorano intorno alle navi, grandi come focene, con la testa di un levriero, «bianchi come la neve»: beluga. Vivono ancora qui.',
      ],
      place:
        'Certo: il fiume ha conservato il nome, e la descrizione corrisponde esattamente.',
    },
    coudres: {
      name: 'L’Isle-aux-Coudres, Québec',
      title: 'L’isola dei noccioli',
      source: '6 settembre 1535',
      summary:
        'Una breve sosta su un’isola piena di nocciole, in un fiume dove la marea corre come un torrente.',
      story: [
        'Le maree qui sono rapide come davanti a Bordeaux. Le navi cercano riparo dietro un’isola, in mezzo al fiume.',
        'È coperta di alberi, e tra questi ci sono molti noccioli, carichi di frutti.',
      ],
      quest:
        '**Trova l’isola dei noccioli**, nel San Lorenzo, tra il Saguenay e la capitale della provincia.',
      hint: 'È lunga circa 11 km e sta vicinissima alla riva nord, di fronte a Baie-Saint-Paul.',
      outcome: [
        'Le nocciole sono più grandi e più buone di quelle di Francia, solo un po’ più dure. L’isola prende il nome da questi alberi, «coudres» in francese, e lo porta ancora.',
        'Tutt’intorno la gente del fiume caccia i beluga. Il giorno dopo le navi proseguono fino a un gruppo di 14 isole. «Là comincia la terra del Canada.»',
      ],
      place: 'Certo: ha conservato il nome che le diede Cartier.',
    },
    orleans: {
      name: 'Isola di Orléans, Québec',
      title: 'L’isola di Bacco',
      source: '7 settembre 1535',
      summary:
        'Due figli tornano a casa, la vite selvatica copre gli alberi, e Donnacona accoglie i francesi.',
      story: [
        'Sulla più grande delle 14 isole c’è gente che pesca. Fuggono dagli stranieri, finché due voci li chiamano: Domagaya e Taignoagny sono tornati.',
        'Allora si balla. La gente porta anguille, mais e grossi meloni. La vite selvatica si arrampica su tutti gli alberi, e Cartier dà all’isola il nome di Bacco.',
      ],
      quest:
        '**Trova l’isola di Bacco**, una grande isola nel fiume, poco prima che si restringa.',
      hint: 'È lunga circa 34 km e sta subito a valle della capitale della provincia, dove l’acqua salata diventa dolce.',
      outcome: [
        'Il giorno dopo arriva Donnacona con dodici canoe. Ascolta quello che i figli raccontano della Francia, poi bacia le braccia di Cartier e se le mette intorno al collo. Dividono pane e vino.',
        'Il suo villaggio, Stadacona, è vicinissimo. Il paese intorno è «Canada», la parola che significa villaggio. Presto Cartier dà all’isola un altro nome, quello di un figlio del re, il duca d’Orléans.',
      ],
      place:
        'Certo: il resoconto la descrive bene, e il secondo nome è rimasto.',
    },
    lake: {
      name: 'Lago Saint-Pierre, Québec',
      title: 'Il lago di Angoulême',
      source: '28 settembre 1535',
      summary:
        'Sulla via di Hochelaga il fiume si allarga in un lago poco profondo, e la nave non può proseguire.',
      story: [
        'Donnacona non vuole che i francesi vadano fino a Hochelaga. Tre uomini travestiti da diavoli, con lunghe corna, scendono il fiume: un dio manda a dire che tutti moriranno di freddo. Cartier ride, e parte con la nave più piccola, senza interpreti.',
        'Per nove giorni navigano tra begli alberi, viti e uccelli. Poi il fiume si apre in un lago, e nessuna uscita sembra abbastanza profonda.',
      ],
      quest:
        '**Trova il lago**, dove il San Lorenzo si allarga, più o meno a metà strada tra Stadacona e Montréal.',
      hint: 'È lungo circa 30 km e comincia subito a monte di Trois-Rivières. All’estremità ovest ci sono molte isole.',
      outcome: [
        'Su una delle isole cinque cacciatori li salutano senza alcun timore. Uno di loro prende Cartier in braccio e lo porta a terra «come se fosse un bambino di cinque anni». Hochelaga? Ancora tre giorni.',
        'Lasciano la nave e proseguono a remi su due barche. Cartier chiamò il lago Angoulême. Il nome di oggi glielo diede Samuel de Champlain, il giorno di san Pietro del 1603.',
      ],
      place:
        'Quasi certo: c’è un solo lago del genere lungo la via, e le isole sono dove le mette il resoconto.',
    },
    hochelaga: {
      name: 'Mont Royal, Montréal',
      title: 'Hochelaga',
      source: '2–3 ottobre 1535',
      summary:
        'Mille persone accolgono i francesi in una città fortificata, e dalla collina Cartier vede fin dove va il fiume.',
      story: [
        'Più di mille persone aspettano sulla riva. Ballano, e gettano tanto pane nelle barche che sembra piovere dall’aria. Per tutta la notte ardono fuochi vicino all’acqua.',
        'Al mattino Cartier cammina tra boschi di querce e campi di mais fino a Hochelaga, una città rotonda dietro tre muri di tronchi, con una sola porta. Dentro ci sono una cinquantina di case lunghe, ognuna per più famiglie.',
      ],
      quest:
        '**Trova Hochelaga**, ai piedi di una collina, su una grande isola del San Lorenzo.',
      hint: 'La collina ha dato il nome alla città che oggi la circonda, la più grande della provincia.',
      outcome: [
        'Il capo non può camminare. Degli uomini lo portano su una pelle di cervo, e chiede a Cartier di toccargli le braccia e le gambe. Poi portano i malati, i ciechi e i vecchi. Cartier legge loro il Vangelo, distribuisce doni e fa suonare le trombe.',
        'Dalla cima della collina, che chiama «monte reale», vedono il fiume allontanarsi verso ovest, e acque bianche che nessuna barca può passare. La gente indica una catena d’argento e un pugnale dorato: quei metalli vengono da oltre.',
      ],
      place:
        'Quasi certo per l’isola e la collina. Non si sa dove fosse esattamente la città.',
    },
    stadacona: {
      name: 'Città di Québec, Canada',
      title: 'Stadacona',
      source: 'Ottobre 1535 – maggio 1536',
      summary:
        'Un inverno terribile: 25 francesi muoiono di scorbuto, finché Domagaya mostra loro un albero. Cartier ripaga male la sua gente.',
      story: [
        'Le navi restano in un piccolo fiume vicino a Stadacona, accanto a un forte. Da metà novembre a metà aprile sono prese nel ghiaccio. La neve è più alta dei loro fianchi, e c’è ghiaccio anche dentro.',
        'Poi arriva una malattia che nessuno conosce. Le gambe si gonfiano e anneriscono, i denti cadono. È lo scorbuto. A febbraio appena dieci dei 110 stanno bene. Cartier fa martellare forte, perché quelli fuori non sappiano quanto sono deboli i francesi.',
      ],
      quest:
        '**Trova Stadacona**, ai piedi di un alto capo dove il San Lorenzo diventa stretto.',
      hint: 'Qui nel 1608 fu fondata una città francese. È la capitale della provincia, e ha ancora le sue mura.',
      outcome: [
        'Anche Domagaya era malato, ed è guarito. Come? Con le foglie e la corteccia di un albero, l’annedda. Fa portare i rami da alcune donne, e mostra come bollirli. In sei giorni i francesi consumano un grande albero intero, e guariscono. Ne sono morti venticinque.',
        'Il 3 maggio 1536 innalzano un’altra croce. Cartier ha saputo che Donnacona ha un rivale, e che sa dove si trova l’oro. Lo fa catturare, con i due figli e altri due. Per tutta la notte la sua gente ulula «come lupi» sulla riva. Portano 24 collane di wampum, la cosa più preziosa che hanno. Cartier promette di riportare il capo entro un anno, e salpa con dieci di loro.',
      ],
      place:
        'Quasi certo: il forte era nella città di oggi, dove il fiume Lairet si univa al Saint-Charles. Il villaggio non è mai stato ritrovato.',
    },
    'saint-pierre': {
      name: 'Saint-Pierre, Saint-Pierre e Miquelon',
      title: 'Saint-Pierre',
      source: '11–16 giugno 1536',
      summary:
        'Il ritorno segue una rotta nuova, davanti a isole dove sono già all’ancora pescherecci francesi.',
      story: [
        'Lasciano indietro una nave, perché non ci sono uomini per tre. Le altre due scendono il fiume, e stavolta passano a sud di Anticosti.',
        'Cartier aveva ragione la prima estate: c’è un’apertura tra Terranova e Capo Bretone. In fondo ci sono poche isole nude.',
      ],
      quest:
        '**Trova Saint-Pierre**, una piccola isola al largo della costa sud di Terranova.',
      hint: 'È l’ultimo pezzo di Francia in America del Nord, a circa 20 km dalla penisola di Burin.',
      outcome: [
        'Non sono soli: diverse navi di Francia e di Bretagna pescano lì. Nel luglio 1536 arrivano a Saint-Malo.',
        'Donnacona incontra il re, e parla di miniere piene d’oro, di chiodi di garofano e pepe, e di uomini che volano come pipistrelli. Forse spera di essere riportato a casa. Ma passa l’anno promesso, e poi altri quattro. Muore in Francia, probabilmente nel 1539. Dei dieci, nessuno tornerà mai.',
      ],
      place: 'Certo: il resoconto nomina le isole, e portano ancora quel nome.',
    },
    quirpon: {
      name: 'Quirpon, Terranova',
      title: 'Quirpon',
      source: 'Estate 1541',
      summary:
        'Nel terzo viaggio Cartier non comanda più, e aspetta invano l’uomo che comanda.',
      story: [
        'Ora il re vuole una colonia. Ma mette un nobile al di sopra di Cartier: Jean-François de La Rocque de Roberval. I cannoni di Roberval non sono pronti, e Cartier parte senza di lui, il 23 maggio 1541, con cinque navi.',
        'La traversata è terribile. Per settimane le navi si perdono di vista. A bordo ci sono mucche, capre e maiali per le nuove fattorie, e quando manca l’acqua si dà loro del sidro.',
      ],
      quest:
        '**Trova Quirpon**, un porto sulla punta nord di Terranova, dove le navi si ritrovano.',
      hint: 'È all’ingresso dello stretto, appena a est di L’Anse aux Meadows, dove 500 anni prima vissero dei vichinghi.',
      outcome: [
        'Cartier conosce questo porto: il ghiaccio lo trattenne qui nel primo viaggio. Le navi caricano legna e acqua, e aspettano. Roberval non arriva.',
        'Proseguono senza di lui. È la fine di agosto quando vedono Stadacona, dopo tre mesi.',
      ],
      place:
        'Quasi certo: il resoconto lo chiama Carpont, una forma antica del nome.',
    },
    charlesbourg: {
      name: 'Cap-Rouge, Città di Québec',
      title: 'Charlesbourg-Royal',
      source: '23 agosto – 7 settembre 1541',
      summary:
        'La prima colonia della Francia in America: due forti, cavoli che spuntano e pietre che brillano come diamanti.',
      story: [
        'A Stadacona tutti chiedono di Donnacona. È morto, dice Cartier, e gli altri vivono in Francia da gran signori, e non vogliono tornare. Per metà è una bugia: sono tutti morti, tranne una bambina.',
        'Il nuovo capo, Agona, posa la propria corona di cuoio sulla testa di Cartier. Lui preferisce comunque stare più lontano. Sceglie un posto 15 km a monte, dove un piccolo fiume sbocca sotto una rupe.',
      ],
      quest:
        '**Trova Charlesbourg-Royal**, presso un capo rosso sulla riva nord, poco a monte di Stadacona.',
      hint: 'È nell’ovest dell’attuale capitale della provincia, vicino al grande viadotto ferroviario e ai due ponti.',
      outcome: [
        'Costruiscono un forte vicino al fiume e un altro sulla rupe. Cavoli e rape spuntano in otto giorni. Tra le rocce trovano «diamanti» che luccicano come scintille di fuoco, e foglie d’oro spesse come un’unghia.',
        'Il 2 settembre due navi portano la notizia in Francia, al comando del cognato di Cartier, Macé Jalobert. Il capo c’è ancora. Il forte rimase dimenticato per più di 450 anni, finché nel 2005 degli archeologi trovarono legni bruciati e ceramiche.',
      ],
      place:
        'Certo: lo scavo ha trovato i resti del forte, e pezzi di un piatto italiano dell’epoca.',
    },
    lachine: {
      name: 'Rapide di Lachine, Montréal',
      title: 'Le grandi rapide',
      source: '11 settembre 1541',
      summary:
        'Cartier cerca di superare le acque bianche sulla via del regno di Saguenay, e non va oltre.',
      story: [
        'Prima dell’inverno Cartier vuole vedere le rapide che chiudono la via per Saguenay. Il 7 settembre parte con due barche. Strada facendo lascia due ragazzi francesi presso un capo amico, perché imparino la lingua.',
        'Alle prime acque bianche raddoppiano i rematori di una barca. Ci sono troppe rocce e troppa corrente, e proseguono a piedi.',
      ],
      quest:
        '**Trova le grandi rapide**, dove il San Lorenzo si precipita a sud dell’isola di Montréal.',
      hint: 'Sono poco a monte del centro della città, vicino al quartiere di LaSalle.',
      outcome: [
        'Alcuni giovani li guidano su un sentiero ben battuto. Con dei bastoncini disegnano il fiume per terra: c’è un’altra rapida più avanti, e le barche non possono arrivare a Saguenay da questa parte.',
        'Così Cartier torna indietro. Non andrà mai più a ovest di qui. Nel secolo seguente i francesi cercavano ancora la Cina oltre queste rapide, e qui uno di loro, La Salle, fu preso in giro per questo: da qui verrebbe il nome di Lachine.',
      ],
      place:
        'Quasi certo per le rapide intorno a Montréal. Alcuni pensano che ne abbia raggiunta solo una più piccola, a nord o a est.',
    },
    'st-johns': {
      name: 'Saint John’s, Terranova',
      title: 'Saint John’s',
      source: 'Giugno 1542',
      summary:
        'Cartier abbandona la colonia, incontra Roberval sulla via del ritorno e gli sfugge di notte.',
      story: [
        'Al forte è arrivata la paura. La gente del fiume non viene più a commerciare. Qui il resoconto si interrompe. Da altri sappiamo che attaccarono durante l’inverno, e dicevano di aver ucciso più di 35 francesi.',
        'Nel giugno 1542 Cartier rinuncia e salpa con i superstiti e barili del suo oro e dei suoi diamanti. In un porto pieno di pescherecci incontra proprio Roberval, che arriva solo ora, con 200 coloni.',
      ],
      quest:
        '**Trova Saint John’s**, un porto dall’ingresso stretto sulla costa est di Terranova.',
      hint: 'È la capitale della provincia, vicinissima al punto più orientale dell’America del Nord.',
      outcome: [
        'Cartier gli mostra l’oro, che supera la prova del forno. Il Canada, dice, è un paese ricco, ma con così pochi uomini non poteva tenerlo. Roberval è il suo superiore, e gli ordina di tornare indietro.',
        'La notte seguente le navi di Cartier partono senza una parola, dirette in Bretagna. Secondo il resoconto di Roberval, lui e i suoi uomini volevano tutta la gloria per sé.',
      ],
      place:
        'Certo: il resoconto del viaggio di Roberval nomina il porto, e vi conta 17 navi da pesca.',
    },
  },
}
