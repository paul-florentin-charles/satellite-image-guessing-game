import type { ScenarioTexts } from '../scenario.ts'
import type { TeachStop } from './stops.ts'

export const it: ScenarioTexts<TeachStop> = {
  title: 'Barbanera, pirata',
  dates: '1716–1718',
  summary:
    'Per due anni Edward Teach assalta navi dai Caraibi fino a Filadelfia, e chiede a un’intera città una cassa di medicine come riscatto. Segui il pirata attraverso i documenti e guarda come nasce la leggenda.',
  intro: [
    'Nel 1717 un nome comincia a comparire in lettere e giornali di tutti i Caraibi e della costa americana: Teach, Thatch o Tach, un pirata dalla lunghissima barba nera. Poco più di un anno dopo è morto.',
    'Quasi tutto quello che si racconta di lui viene da un solo libro, la Storia generale dei pirati, stampato a Londra nel 1724. Si legge benissimo, e non sempre dice la verità. Ma ci sono anche testimoni: capitani che ha derubato, marinai che hanno servito con lui, governatori che lo temevano.',
    'Seguilo da un luogo all’altro. Trova sulla mappa dove ti porta ogni parte della storia e guarda crescere la rotta, con un colore per ogni capitolo. Ogni tappa ti dice chi lo racconta e quanto è sicuro. Le date sono quelle del calendario inglese del tempo, undici giorni indietro rispetto al nostro.',
  ],
  ending: [
    'Teach fu pirata per circa due anni. Nessun documento mostra che abbia ucciso qualcuno prima del suo ultimo combattimento. Però rubò, bruciò, minacciò e frustò, e prese e vendette esseri umani come parte del bottino. La barba nera faceva buona parte del lavoro: gli equipaggi si arrendevano al solo vederla.',
    'Poco dopo la sua morte Benjamin Franklin, un ragazzo di circa tredici anni, vendette una canzone su di lui per le strade di Boston. Poi venne il libro del 1724, con le micce accese sotto il cappello, le quattordici mogli e il tesoro che solo lui e il diavolo potevano trovare. Nessun testimone ne parla, e nessuno ha mai trovato un tesoro sepolto.',
    'La sua nave, invece, è stata ritrovata. Nel 1996 dei subacquei scoprirono un mucchio di cannoni e ancore al largo della Carolina del Nord. Da allora sono stati recuperati centinaia di migliaia di oggetti: cannoni ancora carichi, strumenti medici, grani d’oro e pezzetti di un libro di viaggi per mare che qualcuno aveva infilato in un cannone.',
  ],
  travellers: [
    'Con altri pirati, 1716–1717',
    'Una nave tutta sua, inverno 1717',
    'La flotta, primavera 1718',
    'Il perdono e la morte, 1718',
  ],
  stops: {
    'port-royal': {
      name: 'Port Royal, Giamaica',
      title: 'Port Royal',
      source: 'Prima del 1716',
      summary:
        'Nessuno sa da dove venga. La pista comincia in un porto di corsari.',
      story: [
        'Chi era? Il libro del 1724 dice che nacque a Bristol, in Inghilterra. Un giornale dice che prima navigava come secondo da Filadelfia. Ai nostri giorni uno storico ha trovato tra la gente agiata della Giamaica una famiglia Thache, con un figlio di nome Edward. Niente di tutto questo è provato. Perfino il suo nome si scrive in una dozzina di modi.',
        'Il libro dice anche che servì su navi corsare della Giamaica durante la guerra di successione spagnola. Derubavano navi spagnole e francesi con la benedizione della Corona. Nel 1713 arrivò la pace, e migliaia di marinai che sapevano prendere una nave restarono senza lavoro.',
      ],
      quest:
        '**Trova Port Royal**, il vecchio porto dei corsari, in punta a una lunga lingua di sabbia nel sud della Giamaica.',
      hint: 'La lingua di sabbia chiude il porto di Kingston, la capitale. Ci si trova anche l’aeroporto.',
      outcome: [
        'Port Royal era stata la città più ricca e sfrenata dei Caraibi inglesi, finché nel 1692 un terremoto ne mandò la maggior parte in fondo al mare in pochi minuti.',
        'Quello che i marinai avevano fatto in guerra sotto una bandiera, molti continuarono a farlo senza.',
      ],
      place:
        'Incerto: solo il libro del 1724 dice che partiva dalla Giamaica, e non nomina nessun porto. Port Royal era quello abituale dei corsari.',
    },
    nassau: {
      name: 'Nassau, Bahamas',
      title: 'Nassau',
      source: 'Fine 1716 – primavera 1717',
      summary: 'Un porto senza governatore diventa la capitale dei pirati.',
      story: [
        'Le Bahamas appartengono all’Inghilterra, ma nessuno le governa. Il porto è troppo poco profondo per le grandi navi da guerra, e la rotta più battuta degli spagnoli passa vicino. Centinaia di pirati si sono sistemati qui in tende e capanne.',
        'Uno dei loro capi è Benjamin Hornigold. Alla fine del 1716, dice il libro, prende Teach sotto la sua ala e gli dà uno sloop catturato.',
      ],
      quest:
        '**Trova Nassau**, il covo dei pirati, sulla costa nord di una piccola isola delle Bahamas.',
      hint: 'L’isola si chiama New Providence. È tra la lunga Andros, a ovest, e la sottile Eleuthera, a est. Oggi la città è la capitale del paese.',
      outcome: [
        'Nel luglio 1717 un capitano naufragato in queste isole scrive a Londra che cinque pirati hanno fatto di questo porto il loro ritrovo. Uno è «Thatch, uno sloop, 6 cannoni e circa 70 uomini». È la prima volta che il suo nome compare per iscritto.',
        'Un anno dopo arriva un governatore con navi da guerra e un perdono del re. Si chiama Woodes Rogers. A quel punto Teach se n’è andato da un pezzo.',
      ],
      place:
        'Certo: la lettera del 1717 nomina lui e il porto. Quello che fece prima si sa solo dal libro.',
    },
    'cape-charles': {
      name: 'Capo Charles, Virginia',
      title: 'Capo Charles',
      source: 'Verso il 29 settembre 1717',
      summary: 'I pirati vogliono il vino. Il resto va a fondo.',
      story: [
        'D’estate i pirati vanno a nord, dove il mare è più fresco e i mercanti sono tanti. Teach risale la costa americana con il suo quartiermastro, William Howard. Il quartiermastro è il secondo uomo a bordo: divide il cibo e il bottino.',
        'Vicino all’ingresso della grande baia della Virginia incontrano uno sloop di nome Betty.',
      ],
      quest:
        '**Trova capo Charles**, all’ingresso di una grande baia sulla costa est degli Stati Uniti.',
      hint: 'È la punta sud della lunga penisola tra la baia di Chesapeake e l’Atlantico. Norfolk è dall’altra parte dell’acqua.',
      outcome: [
        'Prendono qualche botte di Madeira e poche altre merci. Poi affondano la Betty con tutto quello che c’è ancora dentro.',
        'Lo sappiamo dall’accusa contro Howard, un anno dopo. Si era sistemato in Virginia come se niente fosse, con due persone schiavizzate prese da altre navi.',
      ],
      place:
        'Quasi certo: l’accusa dice «vicino a capo Charles», il 29 settembre o in quei giorni.',
    },
    delaware: {
      name: 'Baia del Delaware, Stati Uniti',
      title: 'Baia del Delaware',
      source: 'Ottobre 1717',
      summary:
        'Un gentiluomo in vestaglia passeggia sul ponte, e Teach comanda la sua nave.',
      story: [
        'In ottobre le navi dirette a Filadelfia arrivano una dopo l’altra, e quasi tutte raccontano la stessa storia. Davanti alla baia le ha fermate uno sloop, il Revenge, con 12 cannoni e 150 uomini. Il suo capitano si chiama Teach.',
        'A bordo c’è anche il proprietario. Stede Bonnet, ricco piantatore di Barbados, si è comprato una nave per fare il pirata. Di mare non sa nulla. Ferito gravemente in uno scontro con una nave da guerra spagnola, ora passeggia in vestaglia, dice il giornale, «e poi torna ai suoi libri, di cui ha una buona biblioteca a bordo».',
      ],
      quest:
        '**Trova l’ingresso della baia del Delaware**, la via dall’oceano a Filadelfia.',
      hint: 'È sulla costa est degli Stati Uniti, tra capo May, nel New Jersey, a nord, e capo Henlopen a sud.',
      outcome: [
        'Una nave porta 150 passeggeri, molti dei quali povera gente che ha venduto anni del proprio lavoro in cambio del viaggio. A un’altra Teach prende l’albero, le ancore, i cavi e il denaro. Il 22 ottobre deruba il Robert e il Good Intent.',
        'Le navi del re sono lontane. Quando arriva il freddo, i pirati fanno rotta verso sud.',
      ],
      place:
        'Certo: il giornale di Boston stampò le notizie da Filadelfia nel giro di poche settimane, e l’accusa contro Howard nomina questa baia.',
    },
    martinique: {
      name: 'Martinica',
      title: 'Martinica',
      source: '17 novembre 1717 (28 novembre in Francia)',
      summary:
        'Una nave francese con 455 prigionieri a bordo è quasi arrivata quando compaiono due sloop.',
      story: [
        'La Concorde di Nantes è una nave negriera. A Ouidah, sulla costa dell’Africa occidentale, il suo capitano Pierre Dosset ha comprato 516 persone. Nelle otto settimane della traversata ne sono morte 61, e 16 uomini dell’equipaggio. Altri 36 marinai sono a letto, malati di scorbuto e dissenteria.',
        'La nave è a meno di duecento chilometri dall’isola francese dove i prigionieri saranno venduti. Allora due sloop pieni di uomini armati le vengono incontro.',
      ],
      quest:
        '**Trova la Martinica**, l’isola francese a cui era diretta La Concorde.',
      hint: 'È nelle Piccole Antille, la catena di isole al margine orientale dei Caraibi, tra Dominica a nord e Saint Lucia a sud. È ancora francese.',
      outcome: [
        'I pirati sparano due volte, con cannoni e moschetti. A Dosset non resta quasi nessuno in grado di combattere, e si arrende.',
        'L’amministrazione dell’isola scrive a Parigi che i due sloop erano comandati da «Edouard Titche, inglese». Hornigold, che il libro del 1724 mette qui, non è nominato. Ora Teach ha una vera nave.',
      ],
      place:
        'Quasi certo: la lettera francese dà la latitudine e 60 miglia dalla Martinica. Accadde quindi in mare aperto, a est, e la mappa mostra la terra più vicina.',
    },
    bequia: {
      name: 'Bequia, Saint Vincent e Grenadine',
      title: 'Bequia',
      source: 'Fine novembre 1717',
      summary:
        'Su una piccola isola i pirati cambiano nave, e 455 persone sono solo una parte del carico.',
      story: [
        'I pirati portano La Concorde a una piccola isola con una baia riparata. Sbarcano l’equipaggio, e anche i prigionieri.',
        'Il mozzo, Louis Arot, dice loro che gli ufficiali hanno nascosto della polvere d’oro. Perquisiscono tutti e la trovano. Il ragazzo e tre marinai si uniscono a loro di propria volontà. Altri dieci devono seguirli per forza, tra cui tutti e tre i chirurghi, i carpentieri e il cuoco.',
      ],
      quest: '**Trova Bequia**, una piccola isola nel sud-est dei Caraibi.',
      hint: 'È la prima e la più grande delle Grenadine, appena 15 km a sud di Saint Vincent.',
      outcome: [
        'Teach tiene la nave grande e la chiama Queen Anne’s Revenge, la Vendetta della regina Anna. Perché, nessuno lo sa. La regina Anna era morta da tre anni, e alcuni che non amavano il nuovo re Giorgio brindavano alla famiglia di lei. Ai francesi lascia il suo sloop più piccolo. Loro lo chiamano Mauvaise Rencontre, Cattivo Incontro.',
        'In due viaggi Dosset porta comunque gli africani alla Martinica, dove vengono venduti. Alcuni rimasero probabilmente con i pirati. Sette mesi dopo un testimone conta sessanta uomini neri sullo sloop di Teach. Se fossero suoi marinai o suoi schiavi, non lo dice.',
      ],
      place:
        'Certo: Dosset e il suo luogotenente nominarono entrambi l’isola quando tornarono in Francia.',
    },
    'saint-vincent': {
      name: 'Saint Vincent, Saint Vincent e Grenadine',
      title: 'Saint Vincent',
      source: 'Fine novembre 1717',
      summary:
        'Un capitano viene frustato perché dica dov’è il suo denaro. Poi la sua nave brucia.',
      story: [
        'La prima a incontrare la nuova ammiraglia è la Great Allen, una grande nave in viaggio da Barbados alla Giamaica. Il suo capitano è Christopher Taylor.',
        'I pirati sono sicuri che nasconda del denaro. Lo tengono ai ferri per un giorno e lo frustano per farlo parlare.',
      ],
      quest:
        '**Trova Saint Vincent**, un’isola montuosa con un vulcano, nel sud-est dei Caraibi.',
      hint: 'È tra Saint Lucia a nord e le piccole Grenadine a sud, a ovest di Barbados.',
      outcome: [
        'Prendono l’argento e una coppa finissima che poi mostreranno in giro. Quindi danno fuoco alla nave e sbarcano l’equipaggio.',
        'Il libro del 1724 aggiunge che una nave da guerra britannica, la Scarborough, lo attaccò pochi giorni dopo e dovette rinunciare dopo ore di combattimento. Nelle carte della marina non si è trovato niente di simile, e probabilmente non è mai successo.',
      ],
      place:
        'Probabile: il giornale dice «a Saint Lucia o Saint Vincent, o lì vicino», e il libro dice Saint Vincent.',
    },
    'saint-kitts': {
      name: 'Saint Kitts, Saint Kitts e Nevis',
      title: 'Saint Kitts',
      source: 'Verso il 30 novembre 1717',
      summary:
        'Una nave piena di zucchero va a fondo davanti a una fortezza inglese.',
      story: [
        'I pirati risalgono verso nord di isola in isola. Sulla costa di Guadalupa si impadroniscono di una nave carica di zucchero bianco.',
        'In mare una scialuppa rema verso due grandi navi per chiedere lettere da casa. Appena in tempo i marinai vedono un teschio sulla poppa.',
      ],
      quest:
        '**Trova Saint Kitts**, un’isola a forma di girino nel nord-est dei Caraibi.',
      hint: 'È a nord-ovest della rotonda Nevis, con cui oggi forma un paese, e a ovest di Antigua.',
      outcome: [
        'Sotto Brimstone Hill, la fortezza dell’isola, affondano la nave dello zucchero. Il governatore delle isole inglesi lo viene a sapere poco dopo. Comanda «un certo capitano Teatch», scrive, e «si dice che abbia moglie e figli a Londra». Hanno «commesso moltissime barbarie».',
        'È l’unica volta che qualcuno del suo tempo accenna a una famiglia. Nessuno ne ha mai trovato traccia.',
      ],
      place:
        'Quasi certo: il governatore scrisse che la nave fu affondata «proprio sotto Brimstone Hill».',
    },
    vieques: {
      name: 'Vieques, Porto Rico',
      title: 'Isola dei Granchi',
      source: '5 dicembre 1717',
      summary:
        'Un capitano che perde il bestiame ci dà l’unica descrizione di chi lo ha incontrato.',
      story: [
        'Henry Bostock trasporta bovini e maiali sul suo sloop Margaret quando una grande nave e uno sloop lo fermano. Deve salire a bordo.',
        'Per circa otto ore vede tutto: 36 cannoni, circa 300 uomini, moltissimo argento. I pirati gli prendono gli animali, le armi, i libri e gli strumenti, ma non gli fanno del male.',
      ],
      quest:
        '**Trova l’isola dei Granchi**, come gli inglesi chiamavano un’isola lunga e stretta a est di Porto Rico.',
      hint: 'È lunga circa 30 km e appartiene a Porto Rico. L’isola principale è una quindicina di chilometri a ovest, e a est cominciano le Isole Vergini.',
      outcome: [
        'Due settimane dopo Bostock racconta la sua storia sotto giuramento. Il capitano, dice, è «un uomo alto e magro con una barba molto nera che portava molto lunga». Tutto qui. Non vide micce accese né nastri.',
        'Disse anche ai pirati che si aspettava un perdono del re per loro. «Sembrarono farne poco conto». Uno dei suoi stessi marinai, Robert Bibby, rimase con loro di propria volontà.',
      ],
      place:
        'Quasi certo: Bostock disse «al largo di Crab Island», e che i pirati chiedevano dei mercanti sulla costa di Porto Rico. Era il nome inglese di Vieques.',
    },
    samana: {
      name: 'Baia di Samaná, Repubblica Dominicana',
      title: 'Baia di Samaná',
      source: 'Inverno 1717–1718',
      summary: 'Parla di un tesoro spagnolo, e sparisce per tre mesi.',
      story: [
        'I pirati hanno detto a Bostock che cosa progettano. Prima vogliono andare a Hispaniola, la grande isola spagnola, per carenare la nave.',
        'Poi pensano di aspettare al varco le navi spagnole che vengono dall’Avana dopo Natale, con la paga di tutti i soldati delle isole.',
      ],
      quest:
        '**Trova la baia di Samaná**, una baia lunga e riparata nell’est di Hispaniola.',
      hint: 'È sulla costa nord-est della Repubblica Dominicana, a sud di una penisola stretta e montuosa. D’inverno ci vengono le megattere.',
      outcome: [
        'Se fu qui, non lasciò tracce. Alcune navi da guerra britanniche lo cercarono, e sentirono soltanto che due pirati erano «scesi lungo il lato nord di Hispaniola». Il denaro spagnolo sembra sia arrivato sano e salvo.',
        'Nessun documento parla più di lui fino alla fine di marzo. Passò dalla Giamaica? Trascorse l’inverno a riparare la nave? Nessuno lo sa.',
      ],
      place:
        'Incerto: è solo il luogo dove si diceva che andasse. Anche la via da qui alla tappa seguente è una supposizione.',
    },
    turneffe: {
      name: 'Atollo di Turneffe, Belize',
      title: 'Turneffe',
      source: '4 o 5 aprile 1718',
      summary: 'Uno sloop scambia i pirati per amici, e si unisce alla flotta.',
      story: [
        'David Herriot ha lasciato la Giamaica con il suo sloop Adventure per andare a prendere legname. Vicino a un anello di isole basse vede una nave all’ancora e crede sia un capitano che conosce. Poi vede anche due sloop, li prende per spagnoli e torna indietro.',
        'Troppo tardi. Parte un colpo di cannone, e il Revenge lo insegue con la bandiera nera al vento.',
      ],
      quest:
        '**Trova Turneffe**, un grande atollo al largo dell’America Centrale, coperto di mangrovie.',
      hint: 'È nel mar dei Caraibi, circa 40 km a est di Belize City, davanti alla seconda barriera corallina più grande del mondo.',
      outcome: [
        'Teach si tiene l’Adventure, e con lei Herriot. Israel Hands ne diventa il capitano.',
        'Sulla nave grande Herriot incontra Stede Bonnet, che non comanda più niente. Sei mesi dopo racconta tutto questo a un tribunale, nella speranza di salvarsi la vita. Molto di ciò che sappiamo di questa primavera viene da lui.',
      ],
      place:
        'Certo: Herriot nominò le isole sotto giuramento, «a circa dieci leghe dalla baia dell’Honduras».',
    },
    honduras: {
      name: 'Costa del Belize',
      title: 'Baia dell’Honduras',
      source: '8–12 aprile 1718',
      summary:
        'Una nave ha osato rispondere al fuoco. Teach viene a bruciarla, e spiega perché.',
      story: [
        'In marzo il Revenge aveva attaccato di notte una grande nave di Boston, la Protestant Caesar. Il capitano William Wyer rispose al fuoco per tre ore, e i pirati dovettero lasciarlo andare.',
        'Ora è all’ancora davanti a una costa calda e paludosa, e i suoi uomini caricano legno di campeggio. La mattina dell’8 aprile compaiono cinque navi. Due portano bandiere nere con teschi, e tre bandiere rosse.',
      ],
      quest:
        '**Trova la costa dove gli inglesi tagliavano il legno di campeggio**, nell’ovest della baia dell’Honduras.',
      hint: 'È in America Centrale, sul mar dei Caraibi, dove finisce la costa del Messico. Il piccolo paese che c’è oggi è l’unico della regione che ha l’inglese come lingua ufficiale.',
      outcome: [
        'Quando gli uomini di Wyer sanno chi è, remano tutti a riva. Tre giorni dopo Teach manda a chiamare il capitano e promette di non fargli del male. Mantiene la parola. Hanno fatto bene a scappare, dice, perché i suoi uomini gliel’avrebbero fatta pagare cara.',
        'Ma la nave deve bruciarla. A Boston hanno impiccato sei pirati, e così brucia tutto quello che viene da lì. Il giorno dopo la Protestant Caesar va in fiamme. Brucia anche uno degli sloop, e ne lascia andare tre.',
      ],
      place:
        'Incerto lungo questa costa: Herriot e Wyer nominano la baia, ma non l’ancoraggio. I tagliatori di legno lavoravano lungo i fiumi dell’attuale Belize.',
    },
    'grand-cayman': {
      name: 'Grand Cayman, Isole Cayman',
      title: 'Grand Cayman',
      source: 'Aprile 1718',
      summary: 'Anche una barca di tartarughe merita una sosta.',
      story: [
        'Più di trecento uomini devono mangiare. La flotta naviga verso est e passa accanto a un’isola piatta dove non abita quasi nessuno.',
        'Ma le sue spiagge sono famose. Migliaia di tartarughe vengono a deporvi le uova. Le navi le portano via vive, rovesciate sul dorso: carne che si conserva per settimane.',
      ],
      quest:
        '**Trova Grand Cayman**, un’isola piatta in mezzo ai Caraibi occidentali.',
      hint: 'È a sud di Cuba e circa 300 km a nord-ovest della Giamaica. Una laguna ampia e poco profonda ne occupa il lato nord.',
      outcome: [
        'Qui derubano «una piccola barca di tartarughe», dice Herriot. Non ci spende una parola di più.',
        'La vita di un pirata era soprattutto questo. Poche navi portavano oro. Gli equipaggi volevano cibo, cime, vele, rum, attrezzi e un medico.',
      ],
      place:
        'Certo: sia Herriot sia il libro del 1724 nominano l’isola. Che fine fece la barca di tartarughe, non si sa.',
    },
    havana: {
      name: 'L’Avana, Cuba',
      title: 'L’Avana',
      source: 'Fine aprile 1718',
      summary:
        'Vicino al porto più forte degli spagnoli raccoglie un piccolo sloop, la sua ultima nave.',
      story: [
        'Tutto l’argento del Messico e del Perù passa per questo porto prima di attraversare l’oceano. Tre castelli lo sorvegliano, e perfino una flotta di pirati si tiene alla larga.',
        'Teach tira dritto. Ma non se ne va a mani vuote.',
      ],
      quest:
        '**Trova L’Avana**, il porto dove si radunavano le navi del tesoro spagnole.',
      hint: 'È la capitale di Cuba, sulla costa nord-ovest dell’isola. L’ingresso del suo porto rotondo è lungo e stretto.',
      outcome: [
        'Vicino alla città la flotta guadagna un piccolo sloop spagnolo. «Lo trovarono vuoto», dice Herriot. Lo presero con la forza, dice l’accusa contro Howard. Non è un granché, e porta circa otto cannoni.',
        'Ora Teach comanda quattro navi. In otto settimane perderà le due più grandi. È sul piccolo sloop spagnolo che morirà.',
      ],
      place:
        'Quasi certo: Herriot dice «vicino all’Avana», e l’accusa «vicino all’isola di Cuba».',
    },
    wrecks: {
      name: 'Vero Beach, Florida',
      title: 'I relitti spagnoli',
      source: 'Maggio 1718',
      summary:
        'Qui l’argento giace sotto poca acqua. È stato lui ad attirare i pirati in questi mari.',
      story: [
        'Una notte di luglio del 1715 un uragano gettò sulla costa un’intera flotta spagnola carica di tesori. Undici navi andarono perdute, e circa mille persone annegarono. Casse piene di monete d’argento restarono sparse tra le onde.',
        'Gli spagnoli mandarono dei palombari. Poi arrivarono avventurieri da ogni parte, derubarono i palombari e si tuffarono loro stessi. Molti dei pirati di Nassau cominciarono così.',
      ],
      quest:
        '**Trova i relitti spagnoli**, sulla lunga e diritta costa est della Florida.',
      hint: 'Sono circa 200 km a nord di Miami, a sud di Cape Canaveral. Ancora oggi questo tratto si chiama la Costa del Tesoro.',
      outcome: [
        'I pirati si fermano qui andando verso nord. Se dopo tre anni trovarono ancora qualcosa, nessuno lo dice.',
        'Dopo le tempeste le monete arrivano ancora sulla spiaggia. E lungo la via per la Carolina la flotta prende altre tre navi.',
      ],
      place:
        'Probabile: Herriot parla dei «relitti di Bahama». La maggior parte degli storici crede che siano le navi del 1715. Sono sparsi lungo una cinquantina di chilometri di costa.',
    },
    charleston: {
      name: 'Charleston, Carolina del Sud',
      title: 'Charles Town',
      source: 'Fine maggio 1718',
      summary:
        'Con quattro navi chiude il porto di un’intera città. Il suo prezzo: una cassa di medicine.',
      story: [
        'La più grande città a sud di Filadelfia è appena uscita da una guerra terribile contro gli yamasee. Non ha navi da guerra. Alla fine di maggio quattro navi pirata gettano l’ancora davanti al porto. Prima prendono la barca del pilota, poi ogni nave che entra o esce, otto o nove in una settimana.',
        'Una è la Crowley, diretta a Londra con alcune delle persone più in vista della città. Teach manda a terra un passeggero con un messaggio. Se non arriva una cassa di medicine, spedirà al governatore le teste dei suoi prigionieri.',
      ],
      quest:
        '**Trova Charles Town**, come si chiamava allora, un porto sulla costa della Carolina del Sud.',
      hint: 'È su una punta di terra dove si incontrano due fiumi, più o meno a metà strada tra Savannah e Cape Fear. Più tardi nel suo porto furono sparati i primi colpi della guerra di secessione.',
      outcome: [
        'Mentre il consiglio discute, i pirati venuti con il messaggio passeggiano per le strade, e nessuno osa toccarli. La cassa viene mandata. Teach lascia andare tutti, senza denaro e «quasi nudi», come si lamenta il governatore.',
        'Non proprio tutti. Da una nave che viene dall’Angola prende quattordici delle persone schiavizzate a bordo. E perché le medicine? Forse per la sifilide. Nel relitto della sua nave si è trovata una siringa con tracce di mercurio, la cura del tempo.',
      ],
      place:
        'Certo: il governatore lo scrisse a Londra nel giro di poche settimane, e altri con lui.',
    },
    beaufort: {
      name: 'Passo di Beaufort, Carolina del Nord',
      title: 'Topsail Inlet',
      source: 'Verso il 10 giugno 1718',
      summary:
        'La grande nave si arena. Un incidente, o il miglior trucco della sua vita?',
      story: [
        'Una settimana dopo la flotta raggiunge un varco tra le isole di sabbia della Carolina del Nord. I tre sloop ci si infilano. La Queen Anne’s Revenge, che pesca molto di più, finisce su un banco di sabbia. Hands viene a tirarla fuori con l’Adventure, e si arena anche lui. Le due navi sono perdute.',
        'Teach dice a Bonnet di andare dal governatore a prendersi il perdono. Quando Bonnet torna, Teach è sparito, con il piccolo sloop spagnolo, il bottino e gli uomini che preferisce.',
      ],
      quest:
        '**Trova Topsail Inlet**, come si chiamava questo varco tra le isole nel 1718.',
      hint: 'È sulla costa della Carolina del Nord, appena a ovest di Cape Lookout, accanto alla città di Morehead City.',
      outcome: [
        'Herriot aveva chiesto indietro il suo sloop. Invece fu lasciato su un nudo banco di sabbia con circa altri sedici, senza cibo e senza barca. Aspettarono la morte per due notti e un giorno, finché Bonnet li salvò.',
        'Tutti credevano che avesse arenato la nave apposta, dice Herriot, per non dover dividere. Lo giurò anche il nostromo. Ma entrambi parlavano per salvarsi il collo. Bonnet tornò a fare il pirata, fu preso e impiccato a Charles Town in dicembre.',
      ],
      place:
        'Certo: un capitano della marina lo riferì entro un mese. Il relitto trovato qui nel 1996 è quasi sicuramente quella nave.',
    },
    bath: {
      name: 'Bath, Carolina del Nord',
      title: 'Bath',
      source: 'Giugno 1718',
      summary:
        'L’uomo più ricercato della costa diventa un cittadino onesto, per qualche settimana.',
      story: [
        'Re Giorgio ha promesso di perdonare ogni pirata che si consegna. A rigore vale solo per i delitti commessi prima del 5 gennaio. Charles Town è stata in maggio.',
        'Ma Charles Eden, il governatore della povera Carolina del Nord, non guarda troppo per il sottile. Teach arriva con una ventina di uomini nella città più antica della colonia, e ottiene la sua carta.',
      ],
      quest:
        '**Trova la cittadina di Bath**, su un’insenatura dietro la costa della Carolina del Nord.',
      hint: 'È sulla riva nord del largo fiume Pamlico, a circa 80 km dalla lunga catena di isole di sabbia.',
      outcome: [
        'Un tribunale dichiara perfino che lo sloop spagnolo rubato è suo. Lo chiama Adventure, come quello perduto, e vende il suo zucchero e le sue stoffe a meno dei mercanti.',
        'Il libro del 1724 gli fa sposare qui una ragazza di sedici anni, la sua quattordicesima moglie, in un matrimonio celebrato dal governatore. Non ce n’è alcun registro. E nemmeno di una casa, anche se ti mostrano dov’era.',
      ],
      place:
        'Quasi certo: molte lettere dicono che si consegnò al governatore della Carolina del Nord, che abitava qui vicino. Il giorno non si conosce.',
    },
    bermuda: {
      name: 'Bermuda',
      title: 'Bermuda',
      source: '22 agosto 1718',
      summary: 'La vita onesta finisce quando passano due navi francesi.',
      story: [
        'Teach ottiene il permesso di andare all’isola danese di Saint Thomas, a chiedere una licenza per derubare navi spagnole. Così tornerebbe a essere un corsaro in regola.',
        'Non ci arriva mai. In pieno oceano incontra due navi francesi che tornano a casa dalla Martinica. Una è piena di zucchero e cacao, l’altra è quasi vuota.',
      ],
      quest:
        '**Trova le Bermuda**, un minuscolo gruppo di isole solo nell’Atlantico. Le navi francesi erano a est.',
      hint: 'Sono circa 1000 km a est della costa della Carolina del Nord, la terra più vicina, e hanno la forma di un amo.',
      outcome: [
        'Mette i due equipaggi sulla nave vuota e li lascia andare. Quella piena se la porta a casa. Lì giura di averla trovata alla deriva, senza anima viva a bordo e senza carte.',
        'Il tribunale gli crede. Il libro del 1724 racconta quanto fu ben pagato: sessanta botti di zucchero al governatore, e venti al suo segretario, Tobias Knight.',
      ],
      place:
        'Certo che fu a est delle Bermuda, il 22 agosto: venne fuori al processo del suo equipaggio. A quale distanza, non si dice.',
    },
    ocracoke: {
      name: 'Ocracoke, Carolina del Nord',
      title: 'Ocracoke',
      source: 'Settembre – novembre 1718',
      summary:
        'Zucchero in una tenda, una nave in fiamme e una rapina di notte. «Vengo dall’inferno.»',
      story: [
        'Dietro una lunga isola di sabbia degli Outer Banks pianta il suo campo. Le navi da guerra non possono seguirlo in acque così basse. Una tenda custodisce lo zucchero e il cacao. La nave francese viene bruciata fino alla linea di galleggiamento, perché nessuno la riconosca.',
        'La notte del 14 settembre risale il fiume a remi per far visita a Tobias Knight, con quattro dei suoi uomini e dei regali: cioccolato, zucchero e dolci. Al ritorno vede una barca vicino alla riva.',
      ],
      quest:
        '**Trova Ocracoke**, un’isola lunga e sottile davanti alla costa della Carolina del Nord.',
      hint: 'Fa parte della catena di isole di sabbia davanti al Pamlico Sound, a sud-ovest di Cape Hatteras. Il villaggio sta intorno a un piccolo porto rotondo all’estremità sud.',
      outcome: [
        'Nella barca ci sono un mercante, William Bell, suo figlio e un nativo americano. Teach chiede da bere, poi si fa dare la spada e pretende il denaro. Chi sei, chiede Bell. Viene dall’inferno, dice Teach, e ce lo porterà. Lo colpisce così forte che la spada si spezza. Poi se ne va con il denaro e una coppa d’argento.',
        'In autunno viene a trovarlo un altro pirata, Charles Vane, e bevono per giorni. In Virginia il governatore Alexander Spotswood sente che i pirati vogliono costruire qui un forte. Decide di farla finita, anche se questa non è la sua colonia.',
      ],
      place:
        'Certo: i suoi stessi uomini parlarono del campo in tribunale. Loro e Bell raccontarono la rapina, che avvenne più a monte sul fiume, vicino a Bath.',
    },
    'last-fight': {
      name: 'Teach’s Hole, isola di Ocracoke',
      title: 'L’ultimo combattimento',
      source: '22 novembre 1718',
      summary:
        'Due sloop senza cannoni arrivano all’alba. La maggior parte dei loro uomini è nascosta sottocoperta.',
      story: [
        'Spotswood paga due piccoli sloop, e la marina ci mette una sessantina di uomini. Li comanda il tenente Robert Maynard. La sera trova l’Adventure all’ancora dietro l’isola. A bordo ci sono una ventina di uomini; hanno ospiti e bevono tutta la notte.',
        'Al mattino gli sloop si avvicinano a remi, perché non c’è vento. Teach alza un bicchiere. «Dannato sia chi dà o chiede pietà.» Poi spara tutti i cannoni insieme, carichi di pallini e ferraglia. Cadono una ventina di marinai.',
      ],
      quest:
        '**Trova il luogo dell’ultimo combattimento.** L’isola la conosci già. Fu nello stretto canale sul suo lato interno, vicino al varco dell’estremità sud.',
      hint: 'L’isola è Ocracoke, negli Outer Banks della Carolina del Nord. Guarda appena a sud-ovest del villaggio.',
      outcome: [
        'Maynard manda i suoi uomini sottocoperta. Teach vede un ponte quasi vuoto e ci salta sopra con i suoi. Allora i boccaporti si aprono. Si combatte corpo a corpo per circa sei minuti, finché Teach cade, con cinque pallottole e una ventina di tagli nel corpo.',
        'Sull’Adventure un pirata nero di nome Caesar aspetta nella santabarbara con una miccia accesa, con l’ordine di far saltare tutti in aria. Due prigionieri lo trattengono. Sono morti dieci pirati, e più o meno altrettanti uomini del re. Maynard fa tagliare la testa di Teach.',
      ],
      place:
        'Certo: lettere e carte della marina nominano questo varco. Il canale si chiama ancora Teach’s Hole, la buca di Teach.',
    },
    hampton: {
      name: 'Hampton, Virginia',
      title: 'Hampton',
      source: 'Gennaio – marzo 1719',
      summary:
        'Una testa su un palo, e un processo in cui la parola di quattro testimoni non conta.',
      story: [
        'Maynard torna a casa con la testa appesa al bompresso. Vale una ricompensa di cento sterline. La mettono su un palo alla foce di un fiume, come avvertimento per ogni nave che passa.',
        'In marzo i suoi uomini sono processati nella capitale, Williamsburg. Quattro di loro, James Blake, Richard Stiles, James White e Thomas Gates, sono neri. Raccontano al tribunale dello zucchero, del cioccolato e della visita notturna a Tobias Knight.',
      ],
      quest: '**Trova Hampton**, il porto della Virginia in cui tornò Maynard.',
      hint: 'È dove il fiume James sfocia nella baia di Chesapeake, di fronte a Norfolk. È una delle più antiche città inglesi d’America, e all’inizio si chiamava Kecoughtan.',
      outcome: [
        'Knight si difende nella Carolina del Nord. Quei quattro «non sono altro che schiavi negri», dice, e secondo le leggi e le usanze d’America la loro parola non vale nulla contro un bianco. Il consiglio lo dichiara innocente. A quel punto i quattro sono già stati impiccati.',
        'Quanti morirono con loro è discusso: tredici nel libro del 1724, sei secondo uno storico che ha letto le carte della marina. Israel Hands fu graziato. Nemmeno Spotswood fu ringraziato. La Carolina del Nord lo accusò di essere entrato con la forza nel suo territorio.',
      ],
      place:
        'Quasi certo per il ritorno. Che la testa stesse nel luogo oggi chiamato Blackbeard’s Point è una tradizione.',
    },
  },
}
