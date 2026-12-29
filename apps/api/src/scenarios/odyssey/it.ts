import type { ScenarioTexts } from '../scenario.ts'
import type { OdysseyStop } from './stops.ts'

export const it: ScenarioTexts<OdysseyStop> = {
  title: 'L’Odissea',
  summary:
    'Segui Ulisse dalle rovine di Troia fino a casa sua, a Itaca, tra giganti, maghe e mostri.',
  intro: [
    'Troia è caduta. Dopo dieci anni di guerra, i re greci caricano le navi e tornano a casa. Per Ulisse, re della piccola isola di Itaca, il viaggio dovrebbe durare poche settimane. Gli ci vorranno altri dieci anni.',
    'Il suo viaggio è narrato nell’Odissea, un poema attribuito a Omero e composto intorno all’VIII secolo a.C. Leggi ogni parte della storia, trova sulla mappa dove ti porta e guarda crescere la sua rotta.',
    'L’Odissea è un mito. Troia e Itaca sono sulla mappa, ma fin dall’antichità si discute su dove sia avvenuto il resto, o se sia avvenuto da qualche parte. Questa rotta segue luoghi che la tradizione ha legato alla storia, e ti dice quanto ciascuno sia sicuro.',
  ],
  ending: [
    'Vent’anni dopo essere partito per la guerra, Ulisse è a casa. Delle dodici navi salpate con lui da Troia non ne è tornata nessuna, e dei loro equipaggi, lui solo.',
    'Lo studioso greco Eratostene non credeva a mappe come questa. Troverai dove ha vagato Ulisse, diceva, quando troverai il calzolaio che ha cucito l’otre dei venti.',
  ],
  stops: {
    troy: {
      name: 'Troia, Turchia',
      title: 'Troia',
      source: 'Odissea, libro VIII',
      summary:
        'Grazie al cavallo di legno, i Greci prendono la città. Ulisse salpa verso casa con dodici navi.',
      story: [
        'Da dieci anni i Greci assediano Troia, e le sue mura sono ancora in piedi. Allora Ulisse ha un’idea. I Greci costruiscono un enorme cavallo di legno, vi nascondono i loro migliori guerrieri e fingono di andarsene.',
        'I Troiani trascinano il cavallo in città e festeggiano. Di notte i guerrieri escono e aprono le porte.',
      ],
      quest:
        '**Trova Troia**, la città vicina allo stretto che porta dall’Egeo verso il Mar Nero.',
      hint: 'Si trova nell’angolo nord-occidentale della Turchia, all’ingresso dei Dardanelli.',
      outcome: [
        'La città brucia e la guerra è finita. Ulisse parte per Itaca con dodici navi, piene di uomini che non vedono la famiglia da dieci anni.',
      ],
      place:
        'Un luogo ampiamente accettato. Le rovine sulla collina di Hisarlık vengono scavate dal XIX secolo e sono Patrimonio dell’umanità. Se la guerra dei poemi sia avvenuta davvero è un’altra questione.',
    },
    ismaros: {
      name: 'Maronia, Grecia',
      title: 'I Ciconi',
      source: 'Odissea, libro IX',
      summary:
        'I Greci saccheggiano Ismaro e si trattengono troppo. Muoiono sei uomini per nave, ma Ulisse riparte con un vino fortissimo.',
      story: [
        'Il vento porta dapprima le navi a Ismaro, la città dei Ciconi, che erano stati alleati di Troia. Ulisse e i suoi uomini la assaltano e si dividono il bottino.',
        'Lui vuole ripartire subito. I suoi uomini preferiscono restare sulla spiaggia, con il vino e le pecore.',
      ],
      quest:
        '**Trova Ismaro**, sulla costa della Tracia, a una breve traversata da Troia nel nord dell’Egeo.',
      hint: 'Guarda sulla costa della Grecia nord-orientale, a nord dell’isola di Samotracia.',
      outcome: [
        'All’alba i Ciconi tornano con i loro vicini. Sei uomini di ogni nave muoiono prima che i Greci riescano a fuggire.',
        'Ne viene una cosa buona: Marone, un sacerdote risparmiato da Ulisse, gli ha dato un vino fortissimo. Quel vino gli salverà la vita.',
      ],
      place:
        'Abbastanza sicuro: Strabone cita Ismaro come città dei Ciconi, vicino a Maronea, che dovrebbe il suo nome a Marone. Il punto esatto non è noto.',
    },
    'lotus-eaters': {
      name: 'Gerba, Tunisia',
      title: 'I Lotofagi',
      source: 'Odissea, libro IX',
      summary:
        'Chi assaggia il loto dimentica la propria casa. Ulisse deve riportare a forza i suoi esploratori sulle navi.',
      story: [
        'Le navi stanno per doppiare Capo Malea, all’estremità sud della Grecia. Itaca è a pochi giorni. Poi un vento del nord le trascina in mare aperto per nove giorni.',
        'Il decimo raggiungono una terra sconosciuta. La gente è cordiale e offre agli esploratori il suo cibo: il dolce frutto del loto.',
      ],
      quest:
        '**Trova la terra dei Lotofagi**, un’isola grande e piatta al largo del Nord Africa.',
      hint: 'Si trova nel golfo di Gabès, nel sud della Tunisia, e quasi tocca la terraferma.',
      outcome: [
        'Chi assaggia il loto dimentica la propria casa e vuole solo restare e mangiarne ancora. Ulisse riporta a forza i suoi esploratori in lacrime e li lega sotto i banchi dei rematori.',
      ],
      place:
        'Una tradizione antica: lo storico Polibio scelse Gerba nel II secolo a.C. Prima di lui, Erodoto aveva posto i Lotofagi su un promontorio della stessa costa. Da qui in poi, nessuno può essere sicuro.',
    },
    cyclops: {
      name: 'Isole Ciclopi, Italia',
      title: 'Il Ciclope',
      source: 'Odissea, libro IX',
      summary:
        'Prigioniero di Polifemo, il gigante con un occhio solo, Ulisse lo acceca e fugge sotto le sue pecore. Poseidone vendicherà il figlio.',
      story: [
        'Ulisse e dodici uomini esplorano una grotta piena di formaggi e agnelli. La sera torna il padrone: Polifemo, un gigante con un occhio solo, figlio di Poseidone, il dio del mare. Fa rotolare un masso davanti all’ingresso e divora due degli uomini.',
        'La sera dopo ne mancano sei. Ulisse gli versa il forte vino di Marone e dice di chiamarsi «Nessuno».',
      ],
      quest:
        '**Trova la costa dei Ciclopi**, ai piedi del vulcano più alto d’Italia.',
      hint: 'Il vulcano è l’Etna. Guarda sulla costa sottostante, nell’est della Sicilia, vicino a Catania.',
      outcome: [
        'Quando il gigante si addormenta, i Greci lo accecano con un palo rovente. «Nessuno mi fa del male!» urla, e i vicini tornano a dormire. Al mattino gli uomini scappano, aggrappati al ventre delle sue pecore.',
        'Dalla nave, Ulisse non resiste e grida il suo vero nome. Polifemo gli scaglia contro dei massi e chiede vendetta al padre, Poseidone.',
      ],
      place:
        'Una tradizione antica: Tucidide e Strabone riferiscono che i Ciclopi vivevano in Sicilia, anche se Omero non lo dice mai. Si racconta che gli scogli scuri davanti ad Aci Trezza siano quelli lanciati da Polifemo.',
    },
    aeolus: {
      name: 'Lipari, Italia',
      title: 'Il custode dei venti',
      source: 'Odissea, libro X',
      summary:
        'Eolo chiude i venti in un otre. In vista di Itaca, l’equipaggio lo apre e la tempesta li riporta al punto di partenza.',
      story: [
        'Eolo, il custode dei venti, vive su un’isola galleggiante con i suoi sei figli e le sue sei figlie. Per un mese festeggia i suoi ospiti e chiede loro della guerra.',
        'Come dono d’addio, chiude tutti i venti pericolosi in un otre di cuoio. Solo il dolce vento dell’ovest resta libero: soffia da ovest e spinge le navi verso est, fino a Itaca.',
      ],
      quest:
        '**Trova l’isola di Eolo**, in un gruppo di isole vulcaniche che porta il suo nome.',
      hint: 'Le isole Eolie sono appena a nord della Sicilia. Cerca la più grande.',
      outcome: [
        'Il decimo giorno vedono i fuochi di Itaca. Ulisse, che ha tenuto il timone per tutto il viaggio, si addormenta. I suoi uomini credono che l’otre sia pieno d’oro e d’argento, e lo aprono.',
        'La tempesta li riporta al punto di partenza. Questa volta Eolo li caccia: gli dèi devono odiare un uomo simile.',
      ],
      place:
        'Una tradizione antica: Strabone scrive che Eolo fu re delle isole intorno a Lipari, chiamate ancora oggi Eolie. Alcuni dicevano che vivesse a Stromboli, una delle isole vicine.',
    },
    laestrygonians: {
      name: 'Bonifacio, Francia',
      title: 'I Lestrigoni',
      source: 'Odissea, libro X',
      summary:
        'In un porto perfetto, giganti mangiatori di uomini distruggono le navi a colpi di massi. Di dodici, ne resta una.',
      story: [
        'Senza vento, gli uomini remano per sei giorni. Il settimo trovano un porto perfetto: un ingresso stretto fra due promontori, alte scogliere tutt’intorno, acqua senza un’onda.',
        'Undici navi ormeggiano dentro, fianco a fianco. Ulisse lega la sua a uno scoglio, fuori.',
      ],
      quest:
        '**Trova il porto dei Lestrigoni**, sotto bianche scogliere, sullo stretto fra due grandi isole.',
      hint: 'Le isole sono la Corsica e la Sardegna. Il porto è all’estremità sud della Corsica.',
      outcome: [
        'Gli abitanti di questa terra sono giganti, e mangiano gli uomini. Dalle scogliere lanciano massi, distruggono le navi e infilzano i marinai come pesci.',
        'Ulisse taglia l’ormeggio e fugge. Di dodici navi, ne resta una.',
      ],
      place:
        'Un’idea moderna. Tucidide e Strabone ponevano questi giganti in Sicilia, ma nel XX secolo il navigatore e scrittore Ernle Bradford riconobbe a Bonifacio il porto descritto da Omero.',
    },
    circe: {
      name: 'Monte Circeo, Italia',
      title: 'Circe',
      source: 'Odissea, libro X',
      summary:
        'Circe trasforma gli esploratori in porci. Con l’aiuto di Ermes, Ulisse li libera e resta un anno.',
      story: [
        'L’ultima nave approda a Eea, dove vive la dea Circe. Lupi e leoni mansueti si aggirano intorno alla sua casa. Invita gli esploratori a entrare, offre loro formaggio, miele e vino, e li tocca con la sua bacchetta.',
        'Diventano porci. Solo un uomo, rimasto fuori, torna a raccontarlo.',
      ],
      quest:
        '**Trova la dimora di Circe**, un monte solitario che si alza dal mare sulla costa ovest dell’Italia.',
      hint: 'È più o meno a metà strada fra Roma e Napoli.',
      outcome: [
        'Il dio Ermes dà a Ulisse un’erba, il moly, che lo protegge dalla magia. Circe si arrende, ridà ai porci la forma umana e diventa la sua amante.',
        'Restano un anno. Poi i suoi uomini gli ricordano la casa. Circe lo lascia partire, ma prima, gli dice, deve chiedere la strada ai morti.',
      ],
      place:
        'Una tradizione antica, viva nel nome del monte. Omero parla di un’isola, e Strabone spiega che il monte lo sembra, fra il mare e le paludi. Ai suoi tempi vi sorgeva un tempio di Circe.',
    },
    underworld: {
      name: 'Lago d’Averno, Italia',
      title: 'Il regno dei morti',
      source: 'Odissea, libro XI',
      summary:
        'L’indovino morto Tiresia avverte Ulisse: nessuno deve toccare le vacche del dio del sole.',
      story: [
        'Nessun vivo ha mai navigato fin là. Ai confini del mondo, Ulisse scava una fossa e la riempie con il sangue di un montone e di una pecora nera.',
        'I morti accorrono in massa, attirati dal sangue. Lui li tiene lontani con la spada e ne aspetta uno solo: Tiresia, l’indovino cieco.',
      ],
      quest:
        '**Trova l’ingresso degli inferi**, un lago in un antico cratere, vicino a una grande città del sud Italia.',
      hint: 'La città è Napoli. Il lago è appena a ovest, vicino alla costa.',
      outcome: [
        'Tiresia lo avverte: può ancora tornare a casa, ma solo se nessuno tocca le vacche del dio del sole. Ulisse incontra anche Achille, e la propria madre, morta di nostalgia per lui. Tre volte cerca di abbracciarla, e tre volte lei gli sfugge come un’ombra.',
      ],
      place:
        'Una tradizione antica. Omero pone il regno dei morti ai confini dell’oceano, ma Strabone riferisce che prima di lui la scena veniva ambientata in questo lago vulcanico, dove si diceva che i morti dessero oracoli.',
    },
    sirens: {
      name: 'Li Galli, Italia',
      title: 'Le Sirene',
      source: 'Odissea, libro XII',
      summary:
        'Legato all’albero, Ulisse ascolta il canto mortale delle Sirene, mentre i suoi uomini remano con la cera nelle orecchie.',
      story: [
        'Dopo una sosta da Circe, la nave fa rotta verso sud. Lei ha avvertito Ulisse: chi sente cantare le Sirene va verso di loro e non riparte mai più. Intorno a loro giacciono le ossa di chi le ha ascoltate.',
        'Lui tappa con la cera le orecchie dei suoi uomini. Ma vuole sentire il canto.',
      ],
      quest:
        '**Trova gli scogli delle Sirene**, isolette minuscole davanti a una famosa costa a picco a sud di Napoli.',
      hint: 'Sono al largo della Costiera amalfitana, fra Capri e Positano.',
      outcome: [
        'I suoi uomini lo legano all’albero. Le Sirene gli promettono tutto il sapere del mondo, e lui implora di essere slegato. Come aveva ordinato, i suoi uomini lo legano ancora più stretto e remano finché il canto si spegne.',
      ],
      place:
        'Una tradizione antica: Strabone chiama già «le Sirene» questi isolotti deserti e rocciosi, ma sa che altri le pongono vicino allo stretto di Messina. Il nome attuale, «i galli», ricorda che i Greci raffiguravano le Sirene come uccelli con la testa di donna.',
    },
    'scylla-charybdis': {
      name: 'Stretto di Messina, Italia',
      title: 'Scilla e Cariddi',
      source: 'Odissea, libro XII',
      summary:
        'Scilla afferra sei uomini. Poi gli altri mangiano le vacche sacre e Zeus distrugge l’ultima nave.',
      story: [
        'Poi viene uno stretto con un mostro per lato. Cariddi inghiotte il mare e lo risputa, tre volte al giorno. Di fronte, in una grotta in alto sulla scogliera, vive Scilla, con sei teste su sei lunghi colli.',
        'Passare vicino a Cariddi significa perdere la nave. Passare vicino a Scilla significa perdere sei uomini. Il consiglio di Circe è chiaro: scegliere Scilla.',
      ],
      quest:
        '**Trova lo stretto di Scilla e Cariddi**, largo solo circa 3 km nel punto più stretto.',
      hint: 'Separa la Sicilia dalla punta dello stivale.',
      outcome: [
        'Mentre tutti fissano il gorgo, Scilla afferra sei uomini. È la cosa più pietosa che Ulisse abbia mai visto in mare.',
        'Poi, sull’isola del dio del sole, i suoi uomini affamati finiscono per uccidere le vacche sacre. Zeus colpisce la nave con un fulmine. Sopravvive solo Ulisse, alla deriva sui rottami per nove giorni.',
      ],
      place:
        'Una tradizione antica, fra le più popolari: Tucidide la cita già e la spiega con le forti correnti dello stretto. Sul lato continentale, la cittadina di Scilla porta il nome del mostro.',
    },
    calypso: {
      name: 'Gozo, Malta',
      title: 'Calipso',
      source: 'Odissea, libri V e XII',
      summary:
        'La ninfa Calipso trattiene Ulisse per sette anni sulla sua isola, finché gli dèi le ordinano di lasciarlo andare.',
      story: [
        'Le onde lo portano a Ogigia, un’isola lontana da tutto, dove la ninfa Calipso vive in una grotta fra viti e sorgenti. Lei lo salva, si innamora e non lo lascia andare.',
        'Gli offre l’immortalità. Ogni giorno lui siede sulla riva e guarda il mare.',
      ],
      quest:
        '**Trova l’isola di Calipso**, la piccola vicina dell’isola principale di un paese a sud della Sicilia.',
      hint: 'Il paese è Malta. L’isola è appena a nord-ovest di quella principale.',
      outcome: [
        'Resta sette anni. Alla fine gli dèi hanno pietà e mandano Ermes a dire a Calipso di lasciarlo andare. Lei gli dà attrezzi, pane e vino, e lui si costruisce una zattera.',
      ],
      place:
        'Una tradizione antica: il poeta Callimaco indicava già quest’isola, e Strabone racconta che altri glielo rimproverarono. Sopra la baia di Ramla si mostra la grotta di Calipso. Altri pongono Ogigia lontano, nell’Atlantico.',
    },
    phaeacians: {
      name: 'Corfù, Grecia',
      title: 'I Feaci',
      source: 'Odissea, libri V–VIII',
      summary:
        'Di nuovo naufrago, Ulisse viene soccorso da Nausicaa. Ai suoi genitori racconta tutta la sua storia.',
      story: [
        'Il diciottesimo giorno sulla zattera, Ulisse vede delle montagne. Anche Poseidone vede lui, e non ha dimenticato suo figlio, il Ciclope. Una tempesta fa a pezzi la zattera.',
        'Nuota per due giorni e due notti e si trascina sulla riva di Scheria. Lì Nausicaa, la figlia del re, gioca a palla con le amiche mentre il bucato si asciuga.',
      ],
      quest:
        '**Trova l’isola dei Feaci**, un’isola verde dove l’Adriatico incontra il mar Ionio.',
      hint: 'È un’isola greca, vicinissima alla costa dell’Albania.',
      outcome: [
        'Nausicaa manda lo straniero al palazzo dei suoi genitori. A cena un cantore narra del cavallo di legno, e Ulisse piange. Il re gli chiede chi sia, e lui racconta tutta la storia che hai appena seguito.',
      ],
      place:
        'Una tradizione antica: nel V secolo a.C. Tucidide scriveva già che i Feaci avevano abitato Corfù. Omero li pone lontano dagli altri uomini.',
    },
    ithaca: {
      name: 'Itaca, Grecia',
      title: 'Itaca',
      source: 'Odissea, libri XIII–XXIII',
      summary:
        'Travestito da mendicante, Ulisse sconfigge i 108 pretendenti di Penelope. Solo il loro letto la convince che è lui.',
      story: [
        'I Feaci lo riportano a casa in una notte, addormentato sul ponte di una nave veloce. Quando si sveglia sulla spiaggia, non riconosce la sua isola.',
        'Le cose vanno male. Da anni 108 uomini occupano il suo palazzo, mangiano le sue greggi e insistono perché sua moglie Penelope sposi uno di loro. La dea Atena gli dà l’aspetto di un vecchio mendicante.',
      ],
      quest:
        '**Trova Itaca**, un’isola piccola e rocciosa al largo della costa ovest della Grecia.',
      hint: 'È una delle isole Ionie, proprio accanto a Cefalonia, molto più grande.',
      outcome: [
        'Solo il suo vecchio cane, Argo, lo riconosce, e muore. Penelope promette di sposare chi saprà tendere l’arco di Ulisse e tirare attraverso dodici scuri. Il mendicante ci riesce, poi rivolge l’arco contro i pretendenti.',
        'Penelope lo mette ancora alla prova: spostate il nostro letto, dice. Non si può spostare, risponde lui. Lo ha costruito lui stesso, intorno a un ulivo vivo. Ora lei lo sa.',
      ],
      place:
        'Ampiamente accettato: l’isola porta questo nome da molto tempo. Ma la descrizione di Omero non le si adatta bene, e alcuni cercano la sua Itaca nella vicina Leucade o nell’ovest di Cefalonia.',
    },
  },
}
