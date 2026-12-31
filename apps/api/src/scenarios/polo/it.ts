import type { ScenarioTexts } from '../scenario.ts'
import type { PoloStop } from './stops.ts'

export const it: ScenarioTexts<PoloStop> = {
  title: 'I viaggi di Marco Polo',
  dates: '1271–1298',
  summary:
    'Parti da Venezia a 17 anni e torna 24 anni dopo: lungo la Via della Seta fino alla corte di Kublai Khan, attraverso la Cina come suo inviato, e di nuovo a casa per i mari dell’India.',
  intro: [
    'Nel 1271 tre mercanti lasciano Venezia: Niccolò Polo, suo fratello Maffeo e suo figlio Marco, che ha circa 17 anni. Vanno all’altro capo del mondo conosciuto, alla corte di Kublai Khan, sovrano dei mongoli e signore di una parte sempre più grande della Cina.',
    'Segui Marco fin là, in due viaggi attraverso la Cina, e verso casa per mare. Leggi ogni parte della storia, trova sulla mappa dove ti porta e guarda crescere le rotte, un colore per ogni viaggio.',
    'Tutto questo lo sappiamo da un solo libro, che Marco dettò a uno scrittore, Rustichello da Pisa. L’originale è perduto, e circa 150 copie differiscono tra loro. Mescola ciò che vide con ciò che sentì dire, e raramente dice quale dei due. Alcuni storici dubitano che sia mai arrivato in Cina. La maggior parte crede di sì, perché sapeva cose che nessun altro viaggiatore annotò. Ogni tappa ti dice quanto è sicura.',
  ],
  ending: [
    'Marco fu liberato nel 1299 e tornò a casa. Sposò Donata Badoer, ebbe con lei tre figlie e commerciò a Venezia per il resto della vita. Quando morì, nel gennaio 1324, lasciò del denaro a un servitore che chiamava Pietro il Tartaro, e gli diede la libertà.',
    'Molti non gli credevano. Poco dopo la sua morte si raccontava che gli amici gli avessero chiesto, sul letto di morte, di togliere dal libro ciò che non era vero. Rispose che non aveva raccontato nemmeno la metà di ciò che aveva visto davvero.',
    'Il libro fu copiato in tutta Europa. Nel 1375 i suoi nomi riempirono l’est dell’Atlante catalano, e Cristoforo Colombo lo lesse e scrisse note sui margini. Cercava la terra del Gran Khan quando trovò l’America.',
  ],
  travellers: [
    'Verso il Gran Khan, 1271–1275',
    'Inviato nel sud-ovest',
    'Il ricco sud',
    'Il viaggio di ritorno, 1291–1298 circa',
  ],
  stops: {
    venice: {
      name: 'Venezia, Italia',
      title: 'Venezia',
      source: '1271',
      summary:
        'Marco, circa 17 anni, parte con un padre e uno zio che conosce da soli due anni.',
      story: [
        'Marco aveva 15 anni quando vide suo padre per la prima volta. Niccolò e Maffeo Polo erano partiti per affari prima che lui nascesse, ed erano stati via molti anni. Nel frattempo sua madre era morta.',
        'I fratelli tornarono con una storia incredibile. Erano stati alla corte del Gran Khan. Aveva dato loro una tavoletta d’oro, che apriva ogni strada del suo impero, e una lettera per il papa: chiedeva cento uomini dotti, per difendere la fede cristiana.',
      ],
      quest:
        '**Trova Venezia**, una città costruita sulle isole di una laguna.',
      hint: 'È all’estremità nord del mare Adriatico, vicino alle foci del Po e del Piave.',
      outcome: [
        'Non c’è un papa a cui dare la lettera: l’ultimo è morto, e da più di due anni i cardinali discutono sul prossimo. I fratelli non vogliono far aspettare ancora il Khan.',
        'Così salpano senza risposta. Questa volta portano Marco con sé.',
      ],
      place:
        'Certo: era cittadino di Venezia, come mostra il suo testamento. La casa della famiglia era vicino a Rialto.',
    },
    acre: {
      name: 'Acri, Israele',
      title: 'Acri',
      source: '1271',
      summary:
        'Nell’ultimo grande porto dei crociati, un amico dei Polo sta per diventare papa senza saperlo.',
      story: [
        'Il primo porto d’Oriente è la città principale che i crociati tengono ancora. Vi abita un uomo di Chiesa che i fratelli conoscono dall’ultimo viaggio, Tedaldo da Piacenza.',
        'Il Khan ha chiesto anche dell’olio della lampada che arde al Santo Sepolcro. I Polo vanno a prenderlo a Gerusalemme e tornano. Tedaldo scrive lettere per spiegare perché arrivano senza risposta del papa.',
      ],
      quest:
        '**Trova Acri**, un vecchio porto fortificato sulla costa della Terra Santa.',
      hint: 'È all’estremità nord di un’ampia baia, di fronte a Haifa.',
      outcome: [
        'Sono appena partiti quando i cardinali finalmente scelgono. Il nuovo papa è proprio Tedaldo, che prende il nome di Gregorio X.',
        'Vent’anni dopo, nel 1291, i mamelucchi d’Egitto prendono questa città, e i crociati perdono la Terra Santa.',
      ],
      place:
        'Certo: il libro nomina la città più volte, e Tedaldo era lì quando fu eletto.',
    },
    ayas: {
      name: 'Yumurtalık, Turchia',
      title: 'Laiazzo',
      source: 'Fine 1271',
      summary:
        'Due frati devono andare con loro in Cina. Non superano il primo porto.',
      story: [
        'Nel regno cristiano della Piccola Armenia c’è un porto dove arrivano tutte le spezie e le sete d’Oriente. Chi vuole viaggiare verso l’interno parte da qui, dice il libro.',
        'Qui i Polo ricevono la notizia sul loro amico. Il re d’Armenia presta loro una galea per tornare da lui. Il nuovo papa non può mandare cento dotti. Manda due frati.',
      ],
      quest:
        '**Trova Laiazzo**, o Ayas, oggi una piccola località balneare turca con le rovine di un castello nell’acqua.',
      hint: 'È nell’angolo nord-est del Mediterraneo, sul lato ovest del golfo di Alessandretta, a circa 40 km da Adana.',
      outcome: [
        'Sono appena tornati quando il sultano d’Egitto invade l’Armenia. I frati hanno tanta paura che consegnano ai Polo tutte le lettere e i doni, e tornano indietro.',
        'I tre veneziani proseguono da soli. Il viaggio durerà tre anni e mezzo.',
      ],
      place:
        'Quasi certo: Ayas, o Laiazzo per gli italiani, è un antico nome di questa cittadina.',
    },
    tabriz: {
      name: 'Tabriz, Iran',
      title: 'Tabriz',
      source: '1272 circa',
      summary:
        'Nel grande mercato di Persia, mercanti dall’India, da Baghdad e da Genova commerciano in seta, oro e perle.',
      story: [
        'La strada porta in Persia attraverso le montagne dell’Armenia. La terra appartiene all’Ilkhanato, l’impero della famiglia del Khan a occidente.',
        'Il suo mercato più grande è una città circondata da giardini pieni di frutta. Qui si tessono seta e oro, e si comprano pietre preziose. Marco nota chi ci vive insieme: musulmani, armeni, georgiani e cristiani d’Oriente che chiama nestoriani.',
      ],
      quest:
        '**Trova la città di Tauris**, come la chiamavano in Italia, nel nord-ovest della Persia.',
      hint: 'È in una valle tra file di montagne rossastre, a est del grande lago salato di Urmia.',
      outcome: [
        '«È una città dove i mercanti fanno grandi guadagni», dice il libro. Per un veneziano non c’è lode più alta. I genovesi, i grandi rivali di Venezia, sono già qui.',
        'Marco ripasserà per la Persia più di vent’anni dopo, con una principessa.',
      ],
      place:
        'Quasi certo: la città è ben descritta e facile da riconoscere. Non si sa se la vide all’andata o solo al ritorno.',
    },
    hormuz: {
      name: 'Antica Hormuz, presso Minab, Iran',
      title: 'Hormuz',
      source: '1272 circa',
      summary:
        'I Polo raggiungono l’oceano, guardano le navi, e sembrano preferire il deserto e le montagne più alte del mondo.',
      story: [
        'Dalla Persia si può andare in Cina per mare. I Polo cavalcano per settimane verso sud, tra i deserti, poi scendono in una pianura rovente piena di palme da datteri, uccelli e briganti.',
        'Sulla costa trovano un porto dove le navi dell’India scaricano spezie, perle e zanne d’elefante. Il sole è terribile. Quando un mercante straniero muore qui, il re si prende tutto ciò che possiede.',
      ],
      quest:
        '**Trova l’antico porto del regno**, sulla terraferma, dove un fiume arriva al mare.',
      hint: 'È all’ingresso stretto del Golfo Persico, sul lato nord, vicino alla città di Minab. La celebre isola è un po’ a ovest.',
      outcome: [
        'Le navi sono «cosa ben misera, e molte si perdono». Le assi sono cucite con corda di fibra di cocco, perché non ci sono chiodi di ferro. Sul carico stanno in piedi cavalli diretti in India.',
        'Il libro non dice perché tornarono indietro. Forse furono queste navi. Risalgono verso nord e prendono la via di terra.',
      ],
      place:
        'Quasi certo per la città. Le sue rovine oggi sono nell’entroterra, perché il fiume ha riempito il canale. Verso il 1300 gli abitanti si spostarono sull’isola che ora porta il nome.',
    },
    balkh: {
      name: 'Balkh, Afghanistan',
      title: 'Balkh',
      source: '1273 circa',
      summary:
        'Una nobile città è in rovina, cinquant’anni dopo il passaggio dei mongoli.',
      story: [
        'Per settimane attraversano i deserti della Persia orientale. Poi arrivano in una città che era stata tra le più grandi dell’Asia. I greci la chiamavano Battra, e si racconta che Alessandro Magno vi sposò la figlia di Dario.',
        'Nel 1220 venne Gengis Khan, il nonno dell’uomo verso cui viaggiano.',
      ],
      quest:
        '**Trova Battra**, una vecchia città dalle mura rotonde nella pianura del nord dell’Afghanistan.',
      hint: 'È a circa 20 km a nord-ovest di Mazar-i Sharif, dove finiscono le montagne e comincia la pianura dell’Amu Darya.',
      outcome: [
        'I palazzi di marmo ci sono ancora, in rovina. Oltre la città cavalcano dodici giorni senza vedere una casa: la gente è fuggita sulle montagne per i briganti e gli eserciti.',
        'Il libro lo racconta senza una parola contro i mongoli. Marco avrebbe lavorato per loro per diciassette anni.',
      ],
      place:
        'Quasi certo: il nome, le rovine e il resto della strada corrispondono. Le nozze sono una leggenda: Alessandro sposò Rossane qui vicino, e la figlia di Dario a Susa.',
    },
    pamir: {
      name: 'Monti del Pamir, Tagikistan e Afghanistan',
      title: 'Il tetto del mondo',
      source: '1273–1274 circa',
      summary:
        'Sulla pianura più alta di cui abbia mai sentito parlare, il fuoco arde male e nessun uccello vola.',
      story: [
        'La strada sale lungo il fiume Oxus, per la stretta terra del Wakhan. Poi si arrampica ancora per tre giorni, «a tale altezza che si dice sia il luogo più alto del mondo».',
        'Tra due montagne c’è un lago, e ne esce un fiume attraverso i migliori pascoli che esistano. Una bestia magra vi ingrassa in dieci giorni. Vi vivono pecore selvatiche, con corna lunghe sei palmi.',
      ],
      quest:
        '**Trova il lago sull’alta pianura** dove nasce un ramo del fiume Oxus.',
      hint: 'Guarda l’angolo nord-est dell’Afghanistan, al confine con il Tagikistan. Il lago è a più di 4000 m di altezza.',
      outcome: [
        'Per dodici giorni non vedono né una casa né nulla di verde. Fa così freddo che nessun uccello vola. Il fuoco non è vivo come al solito, dice Marco, e cuoce male il cibo.',
        'Dà la colpa al freddo. In realtà è l’altitudine: quassù l’acqua bolle a una temperatura più bassa. Le pecore dalle lunghe corna portano oggi il suo nome nella scienza, Ovis ammon polii.',
      ],
      place:
        'Quasi certo per la regione. Non si sa quale delle due valli prese, né quindi quale lago vide. Il lago Zorkul, mostrato qui, corrisponde bene.',
    },
    kashgar: {
      name: 'Kashgar, Cina',
      title: 'Kashgar',
      source: '1274 circa',
      summary:
        'Sceso dalle montagne, raggiunge la prima grande oasi nelle terre del Gran Khan.',
      story: [
        'Dall’altra parte delle montagne c’è un deserto grande come la Germania. La Via della Seta lo aggira, da un’oasi all’altra.',
        'La prima e più bella ha giardini, vigne e campi di cotone. I suoi mercanti viaggiano per tutto il mondo. A Marco non piacciono: li dice avari, e trova che mangino e bevano male.',
      ],
      quest:
        '**Trova la porta occidentale della Cina**, un’oasi ai piedi delle montagne.',
      hint: 'È la città più occidentale della Cina, dove le montagne del Kirghizistan e del Tagikistan incontrano il deserto del Taklamakan.',
      outcome: [
        'Da qui la terra appartiene al Gran Khan. La gente è musulmana, dice il libro, e ci sono cristiani che hanno le loro chiese.',
        'I Polo prendono la strada del sud. Passa per Yarkand e Khotan, dove si cerca la giada nei fiumi.',
      ],
      place:
        'Quasi certo: il nome è cambiato appena, ed è sull’unica strada che corrisponde.',
    },
    lop: {
      name: 'Deserto di Lop, Cina',
      title: 'Il deserto di Lop',
      source: '1274 circa',
      summary:
        'Per un mese attraversano un deserto dove gli spiriti chiamano i viaggiatori per nome.',
      story: [
        'Nell’ultima città prima del deserto tutti riposano una settimana e comprano cibo per un mese. Là non c’è nulla da mangiare, nemmeno animali selvatici. C’è acqua in circa 28 luoghi, per cinquanta o cento persone alla volta.',
        'Chi di notte resta indietro sente delle voci. Sembrano quelle dei suoi amici, lo chiamano per nome e lo portano via finché nessuno lo trova più. Perfino di giorno si sentono nell’aria tamburi e musica.',
      ],
      quest:
        '**Trova il grande deserto** tra le oasi dell’ovest e le prime città della Cina.',
      hint: 'È a est del Taklamakan. Cerca il letto asciutto di un enorme lago salato, le cui antiche rive dall’alto sembrano un orecchio.',
      outcome: [
        'Perciò i viaggiatori stanno vicini. Legano campanelli agli animali, e prima di dormire mettono un segno che indica la via per il mattino dopo.',
        'Dopo trenta giorni l’hanno attraversato. I suoni, tra l’altro, sono veri: quando la sabbia asciutta scivola sulle dune può ronzare, e perfino rimbombare come un tamburo.',
      ],
      place:
        'Quasi certo per il deserto. Il lago si è prosciugato nel XX secolo. Non si conosce la sua via esatta. Passava probabilmente a sud del lago.',
    },
    dunhuang: {
      name: 'Dunhuang, Cina',
      title: 'La città della sabbia',
      source: '1274 circa',
      summary:
        'Alla fine del deserto incontra il buddhismo, con più templi e statue di quanti ne possa contare.',
      story: [
        'Dopo trenta giorni di deserto appare un’isola verde. Qui si incontrano le strade che aggirano il deserto, e qui comincia la Cina.',
        'La città è piena di monasteri e di «idoli di molte maniere». A capodanno i genitori portano un montone davanti alla statua, per proteggere i figli. Lo cuociono, glielo mettono davanti e pregano. Poi lo riportano a casa e lo mangiano in famiglia.',
      ],
      quest:
        '**Trova Sachiu, la città della sabbia**, un’oasi accanto ad alte dune.',
      hint: 'È nell’estremo ovest della provincia del Gansu. Le dune cominciano subito a sud della città.',
      outcome: [
        'Qui vicino i monaci scavarono centinaia di grotte in una parete di roccia, e le dipinsero per quasi mille anni: le grotte di Mogao. Il libro non ne parla.',
        'Marco racconta di più dei funerali. I morti aspettano mesi in casa, finché un astrologo trova il giorno giusto. Allora vengono bruciati con figure di carta di servi, cammelli e cavalli, che saranno veri nell’altro mondo.',
      ],
      place:
        'Quasi certo: Sachiu è Shazhou, «distretto della sabbia», il nome della città a quel tempo.',
    },
    zhangye: {
      name: 'Zhangye, Cina',
      title: 'Campichu',
      source: '1274 circa',
      summary:
        'In una città di giganteschi Buddha dorati i Polo restano un anno intero.',
      story: [
        'La strada corre tra montagne innevate e il deserto, in un corridoio largo solo qualche decina di chilometri. Nel mezzo c’è la capitale della provincia.',
        'I cristiani hanno qui tre chiese bellissime. I buddhisti hanno molti templi, con statue enormi coperte d’oro. Le più grandi giacciono sul fianco, con figure più piccole intorno che sembrano adorarle.',
      ],
      quest:
        '**Trova Campichu**, l’antica capitale in mezzo al corridoio del Gansu.',
      hint: 'È un’oasi verde a circa 500 km a sud-est della città della sabbia, con i monti Qilian a sud.',
      outcome: [
        'Il libro dice che Maffeo e Marco vissero qui un anno intero, in missione. Non dice quale, né quando.',
        'Un Buddha dormiente del 1100 circa è ancora qui. È lungo più di 30 metri, e può essere uno di quelli che vide Marco.',
      ],
      place:
        'Quasi certo: Campichu è Ganzhou, l’antico nome della città, e la statua distesa c’è ancora. L’anno passato qui potrebbe anche appartenere a un viaggio successivo.',
    },
    shangdu: {
      name: 'Shangdu (Xanadu), Mongolia Interna, Cina',
      title: 'Il palazzo d’estate',
      source: 'Estate 1275',
      summary:
        'Dopo tre anni e mezzo si inginocchiano davanti al Gran Khan, che chiede chi sia quel giovane.',
      story: [
        'Il Khan viene a sapere che arrivano, e manda gente incontro a loro a quaranta giorni di strada. Passa i mesi caldi nelle praterie della Mongolia, in un palazzo di marmo con sale dorate.',
        'Intorno, un muro protegge un parco con ruscelli, prati e cervi. Vi sorge un secondo palazzo, fatto di bambù e tenuto da duecento corde di seta. Si può smontare come una tenda.',
      ],
      quest:
        '**Trova la capitale d’estate di Kublai Khan**, mura quadrate nella prateria vuota.',
      hint: 'È a circa 270 km a nord di Pechino, nella Mongolia Interna. Dall’alto si vedono ancora le linee delle mura.',
      outcome: [
        'Si inginocchiano e consegnano le lettere e l’olio santo. «Chi è con voi?» chiede il Khan. «Mio figlio, e vostro servitore», dice Niccolò. «Sia benvenuto anche lui.»',
        'Un giorno del 1797 il poeta inglese Coleridge lesse di questo luogo, si addormentò e sognò una poesia: «A Xanadu Kubla Khan fece alzare una maestosa dimora di piacere».',
      ],
      place:
        'Quasi certo: le rovine corrispondono alla sua descrizione, e oggi sono patrimonio mondiale. Il libro chiama Kemenfu il luogo del primo incontro, un nome più antico dello stesso posto.',
    },
    khanbaliq: {
      name: 'Pechino, Cina',
      title: 'Khanbaliq',
      source: 'Dal 1275',
      summary:
        'Nella nuova capitale del Khan tutto è più grande che a Venezia, e si paga con la carta.',
      story: [
        'D’inverno il Khan vive nella sua nuova capitale, «la città del Khan». Le strade sono così diritte che si vede da una porta all’altra, e gli isolati sono disposti come le caselle di una scacchiera.',
        'Ciò che più stupisce il mercante è il denaro. Il Khan lo fa fare con la corteccia dei gelsi e lo fa segnare con un sigillo rosso. Non gli costa nulla, e con esso compra oro, argento e perle. Chi lo rifiuta, o lo imita, rischia la vita.',
      ],
      quest:
        '**Trova la capitale d’inverno del Khan**, oggi la capitale di un paese molto più grande.',
      hint: 'È sul bordo nord della grande pianura della Cina, con montagne a nord e a ovest, a circa 150 km dal mare.',
      outcome: [
        'Marco impara gli usi e le lingue della corte. Nota un’altra cosa: gli altri inviati tornano e riferiscono solo del loro incarico, e il Khan li chiama sciocchi. Preferirebbe sentire parlare di paesi strani.',
        'Così a ogni viaggio Marco ricorda tutto ciò che è nuovo o curioso. Questo ne fa il narratore preferito del Khan, e più tardi riempie il suo libro.',
      ],
      place:
        'Certo per la città: la sua pianta si vede ancora nelle strade di Pechino. Il palazzo era dove poi fu costruita la Città Proibita.',
    },
    xian: {
      name: 'Xi’an, Cina',
      title: 'Kenjanfu',
      source: '1277–1280 circa',
      summary:
        'Nella sua prima missione attraversa un ponte famoso e arriva in una città di seta che un tempo governò la Cina.',
      story: [
        'Il Khan manda il giovane in missione in un paese a sei mesi di strada. A sud della capitale attraversa un ponte di marmo con file di leoni di pietra, e pensa che non abbia eguali al mondo.',
        'Dopo settimane tra gelsi e bachi da seta raggiunge una grande città che fu sede di re potenti. Ora vi governa un figlio del Khan, Mangalai.',
      ],
      quest:
        '**Trova Kenjanfu**, un’antica capitale di imperatori nella valle del fiume Wei.',
      hint: 'È nella provincia dello Shaanxi, subito a nord dei monti Qinling. Le sue mura formano ancora un rettangolo perfetto.',
      outcome: [
        'Qui si tessono seta e oro, e si fa l’equipaggiamento dell’esercito. Fuori città c’è il palazzo del principe, con sale dipinte d’oro. Governa bene ed è amato, dice il libro.',
        'Ciò che non dice: 1500 anni prima, il primo imperatore della Cina fu sepolto qui vicino con un esercito d’argilla. Nessuno sapeva di quei soldati. Furono trovati nel 1974.',
      ],
      place:
        'Quasi certo: Kenjanfu è Jingzhao, il nome della città a quel tempo, e il principe è noto anche dai libri cinesi. Le date di questo viaggio sono un’ipotesi.',
    },
    chengdu: {
      name: 'Chengdu, Cina',
      title: 'Sindafu',
      source: '1277–1280 circa',
      summary:
        'Dietro le montagne c’è una città di canali, con un ponte coperto pieno di botteghe.',
      story: [
        'Per venti giorni cavalca tra montagne boscose. Poi la terra si apre, e davanti a lui si stende una ricca pianura.',
        'Un re divise un tempo la sua capitale tra i tre figli, ciascuno con le proprie mura. Nel mezzo scorre un fiume così largo, dice il libro, da sembrare un mare, con più navi di quante chiunque a casa crederebbe.',
      ],
      quest:
        '**Trova Sindafu**, la capitale del Sichuan, in una pianura circondata da montagne.',
      hint: 'È a circa 600 km a sud-ovest dell’ultima tappa. A ovest la terra sale dritta verso il Tibet.',
      outcome: [
        'Sul fiume passa un ponte dal tetto dipinto su colonne di marmo. Al mattino vi montano botteghe di legno, e la sera le smontano. Il pedaggio del Khan rende mille pezzi d’oro al giorno.',
        'Più avanti la guerra ha svuotato la terra, e vi si aggirano le tigri. Di notte i viaggiatori gettano bambù verde nel fuoco: scoppia con tanto rumore che nessun animale si avvicina, e ai cavalli bisogna coprire le orecchie.',
      ],
      place:
        'Quasi certo: il nome e la pianura corrispondono. I fiumi della città oggi sono molto più piccoli, ma vi esistono ancora ponti con botteghe.',
    },
    kunming: {
      name: 'Kunming, Cina',
      title: 'Yachi',
      source: '1277–1280 circa',
      summary:
        'In una provincia conquistata pochi anni prima si paga con le conchiglie e si mangia carne cruda con l’aglio.',
      story: [
        'Ora arriva nell’estremo sud-ovest, che Kublai stesso conquistò prima di essere imperatore. Vi regna un nipote del Khan.',
        'La gente ha buoni cavalli e sale da pozzi profondi. Nella capitale vivono musulmani, buddhisti e qualche cristiano. Vicino c’è un grande lago, pieno dei migliori pesci del mondo.',
      ],
      quest:
        '**Trova Yachi**, una città all’estremità nord di un lungo lago, negli altopiani dello Yunnan.',
      hint: 'Oggi è la capitale dello Yunnan, a quasi 1900 m di altezza. Il lago a sud si chiama Dian.',
      outcome: [
        'Qui nemmeno la carta moneta serve a molto. Si paga con i cauri, piccole conchiglie bianche che vengono dal mare lontano: ottanta per un po’ d’argento.',
        'È una delle prove migliori che Marco fu davvero in Cina. Documenti e ritrovamenti di quel tempo gli danno ragione, e nessun altro autore straniero ne parla con tanta precisione.',
      ],
      place:
        'Quasi certo: gli studiosi concordano che Yachi sia Kunming, per il lago e per la strada che vi porta.',
    },
    dali: {
      name: 'Dali, Cina',
      title: 'Carajan',
      source: '1277–1280 circa',
      summary:
        'Nei fiumi di un antico regno c’è oro, e ci sono serpenti capaci di inghiottire un uomo.',
      story: [
        'Dieci giorni più a ovest c’è un’altra capitale, tra un lago e un muro di montagne. Fino al 1253 vi regnarono re propri. Poi l’esercito di Kublai varcò le montagne.',
        'C’è tanto oro nei fiumi che lo danno via per sole sei volte il suo peso in argento.',
      ],
      quest:
        '**Trova l’antica capitale del regno**, sulla riva ovest di un lago a forma di orecchio.',
      hint: 'È nell’ovest dello Yunnan, a circa 250 km dall’ultima tappa. Spesso c’è neve sulle montagne alle sue spalle.',
      outcome: [
        'Poi il libro descrive un mostro: lungo dieci passi e grosso come una botte, con due zampe corte, artigli da leone e una bocca che può inghiottire un uomo intero. Di giorno si nasconde dal caldo, di notte va a bere. I cacciatori interrano lame sulla sua traccia.',
        'Molto probabilmente era un coccodrillo. Gli diede due zampe in meno, quindi forse ne aveva solo sentito parlare. Lo cacciavano per il fiele, una medicina che valeva molto.',
      ],
      place:
        'Quasi certo: Carajan era il nome di tutta la provincia, e questa la sua antica capitale. Poi parla della Birmania, ma non è chiaro se ci andò.',
    },
    yangzhou: {
      name: 'Yangzhou, Cina',
      title: 'Yanju',
      source: '1282–1285 circa',
      summary:
        'Marco governò questa ricca città per tre anni, dice il libro. La maggior parte degli storici ne dubita.',
      story: [
        'Nel 1279 Kublai sconfigge l’ultima flotta della dinastia Song, e tutta la Cina è sua. Il sud è più ricco di qualsiasi cosa al nord. Ci si arriva per il Gran Canale, dove migliaia di barche portano riso e sale.',
        'Vicino allo Yangtze c’è una città che ne ha altre 27 sotto di sé. La gente vive di commercio, e fabbrica armature e selle per l’esercito.',
      ],
      quest:
        '**Trova Yanju**, dove il Gran Canale arriva al grande fiume Yangtze.',
      hint: 'È sul lato nord dello Yangtze, a circa 70 km a nord-est di Nanchino.',
      outcome: [
        '«Messer Marco Polo in persona governò questa città tre anni interi, per ordine del Gran Khan.» È la frase più audace del libro.',
        'Gli elenchi dei governatori si sono conservati, e lui non c’è. Forse ebbe una carica minore, o qualcuno copiò male una parola. Sa molto del sale e delle sue tasse, quindi può aver lavorato per l’ufficio del sale.',
      ],
      place:
        'Quasi certo per la città. Che vi abbia vissuto è possibile, che l’abbia governata è improbabile. Non si conosce nessuna fonte cinese che lo nomini.',
    },
    hangzhou: {
      name: 'Hangzhou, Cina',
      title: 'Quinsai, la città del cielo',
      source: '1285 circa',
      summary:
        'Tra un lago e un fiume c’è «la città più bella del mondo», con dodicimila ponti.',
      story: [
        'Fino al 1276 vi abitarono gli imperatori Song. Quando si avvicinò l’esercito del Khan, l’imperatrice descrisse la città in una lettera al suo generale, perché la risparmiasse. E così fu.',
        'Le strade e i canali sono larghi, e barche e carri portano tutto ciò che si può desiderare. Nei giorni di mercato 40.000 o 50.000 persone vengono in ciascuna delle dieci piazze.',
      ],
      quest:
        '**Trova la città del cielo**, tra un piccolo lago e l’ampia foce di un fiume.',
      hint: 'È all’estremità sud del Gran Canale, a circa 170 km a sud-ovest di Shanghai.',
      outcome: [
        'Marco dice di esserci stato spesso. Parla di barche dipinte per le feste sul lago, di vesti di seta e bagni caldi, e di una guardia su una torre che batte su un’asse quando c’è un incendio. Ci sono dodicimila ponti, dice. Perfino un amico dei numeri deve aver sorriso.',
        'Eppure non era così lontano dal vero: forse vi abitava un milione di persone. Era probabilmente la città più grande del mondo, e Venezia ne aveva circa un decimo.',
      ],
      place:
        'Quasi certo: Quinsai viene dal cinese per «residenza provvisoria» dell’imperatore. «Città del cielo» è un errore, o il ricordo di un vecchio detto che paragonava la città al paradiso.',
    },
    quanzhou: {
      name: 'Quanzhou, Cina',
      title: 'Zayton',
      source: '1291 circa',
      summary:
        'Il Khan non vuole lasciarli andare. Una principessa di 17 anni apre loro la via di casa.',
      story: [
        'Dopo diciassette anni i Polo vogliono tornare a casa. Sono ricchi, e il Khan è vecchio. E se muore, e al suo successore non piacciono gli stranieri? Ma ogni volta che lo chiedono, lui dice di no.',
        'Allora arrivano gli inviati di Arghun, che regna sulla Persia. Sua moglie è morta, e ne vuole un’altra della stessa famiglia. Il Khan sceglie Kököchin, 17 anni. La strada è chiusa dalla guerra, quindi deve andare per mare. E chi conosce il mare? I tre veneziani.',
      ],
      quest:
        '**Trova il porto di Zayton**, nella provincia di fronte a Taiwan.',
      hint: 'È sulla costa del Fujian, tra Fuzhou e Xiamen, alla foce del fiume Jin.',
      outcome: [
        'Per ogni nave di pepe che va ad Alessandria ne vengono qui cento, dice Marco: è uno dei due porti più grandi del mondo. La porcellana costa così poco che con una monetina di Venezia si comprano tre belle ciotole.',
        'Kublai dà loro due tavolette d’oro e lettere per i re d’Europa. Con tredici navi a quattro alberi e 600 persone, senza contare i marinai, salpano.',
      ],
      place:
        'Quasi certo per Zayton, uno dei grandi porti di quel tempo. Il libro non dice dove si imbarcarono, ma fa cominciare qui la via del mare.',
    },
    champa: {
      name: 'Vijaya, presso Quy Nhon, Vietnam',
      title: 'Champa',
      source: '1285 o 1291 circa',
      summary:
        'Un vecchio re ha salvato il suo paese mandando elefanti al Khan.',
      story: [
        'Oltre il mare della Cina c’è il regno di Champa. Negli anni Ottanta del Duecento il Khan vi mandò un esercito. Distrusse molto, ma non riuscì a tenere la terra.',
        'Il libro lo racconta così: il re era molto vecchio, e provava pena per la sua gente. Offrì al Khan quanti elefanti voleva ogni anno, purché l’esercito se ne andasse. Il Khan ebbe pietà e accettò: venti dei più grandi e più belli.',
      ],
      quest:
        '**Trova la costa dell’antico regno**, al centro dell’odierno Vietnam. La sua capitale era vicino alla città di Quy Nhon.',
      hint: 'Guarda a sud di Da Nang e a nord di Nha Trang, dove il paese è stretto e le montagne si avvicinano al mare.',
      outcome: [
        'Marco fu qui di persona, dice il libro, nell’anno 1285: quindi aveva già navigato per il Khan. Il re aveva 326 figli.',
        'Le foreste sono piene di elefanti, di ebano per i pezzi degli scacchi e di un legno profumato che si brucia come incenso.',
      ],
      place:
        'Quasi certo per il regno, probabile per il luogo: il libro non nomina nessuna città. Le torri di mattoni rossi dei cham si alzano ancora sulle colline intorno a Quy Nhon.',
    },
    sumatra: {
      name: 'Pasai, Sumatra, Indonesia',
      title: 'Giava la Minore',
      source: '1292 circa',
      summary:
        'Per cinque mesi il vento li trattiene su un’isola dove Marco vede gli unicorni, e resta deluso.',
      story: [
        'Per uno stretto tra coste basse le navi arrivano a una grande isola. Qui devono aspettare che il vento giri. Ci vogliono cinque mesi.',
        'Circa 2000 persone scendono a terra. Scavano un fossato intorno al campo e costruiscono torri di legno, perché hanno sentito che ci sono mangiatori di uomini. Ma la gente dell’isola viene a commerciare e porta loro da mangiare.',
      ],
      quest:
        '**Trova il porto di Samara**, sulla costa nord dell’isola che oggi si chiama Sumatra.',
      hint: 'È nella provincia di Aceh, vicino all’estremità nord dell’isola, presso la città di Lhokseumawe.',
      outcome: [
        'Ci sono gli unicorni! Ma sono «molto brutti»: grandi quasi come elefanti, con il pelo del bufalo e un grosso corno nero. Amano il fango, e non poserebbero mai la testa in grembo a una fanciulla. È la prima notizia europea del rinoceronte di Sumatra.',
        'Marco assaggia il vino di palma e le noci di cocco, e mangia pane fatto con un albero. Porta a casa i semi di un legno per tingere. A Venezia non spunta nulla: troppo freddo, pensa.',
      ],
      place:
        'Quasi certo per il nord di Sumatra. Samara è probabilmente Samudra, la città che più tardi diede il nome a tutta l’isola.',
    },
    ceylon: {
      name: 'Sri Lanka',
      title: 'Seilan',
      source: '1292–1293 circa',
      summary:
        '«La migliore isola del mondo per la sua grandezza» ha il rubino più grande della terra, e la tomba del primo uomo su una montagna.',
      story: [
        'Per il mare aperto arrivano a un’isola che è, dice il libro, la migliore del mondo per la sua grandezza. Il suo re possiede un rubino lungo come una mano e grosso come un braccio, «rosso come il fuoco». Il Khan offrì in cambio una città. Il re disse di no: veniva dai suoi antenati.',
        'Nel mezzo si alza una montagna ripida. Alla roccia sono appese catene, perché si possa salire. I musulmani dicono che in cima è sepolto Adamo. I buddhisti dicono che è il primo dei loro santi.',
      ],
      quest:
        '**Trova l’isola di Seilan**, a forma di goccia, vicinissima al sud dell’India.',
      hint: 'Colombo è la sua città più grande. Una catena di banchi di sabbia la unisce quasi all’India.',
      outcome: [
        'Marco racconta la vita del Buddha, un principe che vide per la prima volta un vecchio e un morto, e lasciò il suo palazzo. Nessun europeo l’aveva raccontata così bene prima di lui. «Se fosse stato cristiano, sarebbe stato un gran santo.»',
        'La gente sale ancora la montagna, di notte, per vedere sorgere il sole. Si chiama Picco di Adamo, e in cima si vede un’impronta: di Buddha, di Shiva o di Adamo.',
      ],
      place:
        'Quasi certo: Seilan è Ceylon, il nome dello Sri Lanka fino al 1972. L’immagine mostra la montagna. Non si sa se vi salì.',
    },
    mylapore: {
      name: 'Mylapore, Chennai, India',
      title: 'La tomba di san Tommaso',
      source: '1293 circa',
      summary:
        'In una piccola città dell’India, cristiani e musulmani pregano sulla tomba di un apostolo.',
      story: [
        'Sulla costa dell’India ci si tuffa per le perle, e il re non porta che un panno, e più gioielli di quanto valga una città.',
        'In una cittadina dove i mercanti non vanno quasi mai giace il corpo di san Tommaso, l’apostolo che non voleva credere. Cristiani e musulmani ci vanno in pellegrinaggio. Portano via un po’ della terra rossa e la danno a chi ha la febbre.',
      ],
      quest:
        '**Trova la tomba di san Tommaso**, sul mare nel sud-est dell’India.',
      hint: 'È nella più grande città del Tamil Nadu, chiamata a lungo Madras, qualche chilometro a sud del suo porto.',
      outcome: [
        'Marco sente parlare di un miracolo di pochi anni prima. Un signore aveva riempito con il suo riso le case dei pellegrini. Di notte gli apparve il santo, gli puntò una forca alla gola e gli ordinò di sgombrarle. Il mattino dopo le case erano vuote.',
        'E gli raccontano come morì Tommaso: pregava nel bosco tra i suoi pavoni quando un cacciatore mirò a uno degli uccelli, e colpì il santo.',
      ],
      place:
        'Quasi certo per il luogo della tomba, sulla quale oggi sorge una chiesa. Che Marco ci sia andato di persona è probabile, non sicuro. Che Tommaso sia morto qui è un’antica tradizione.',
    },
    kollam: {
      name: 'Kollam, India',
      title: 'Coilum',
      source: '1293 circa',
      summary:
        'Sulla costa del pepe tutto è diverso da casa, «e più bello e migliore».',
      story: [
        'Oltre la punta sud dell’India le navi arrivano alla costa da cui viene il pepe d’Europa. Pochi, a casa, hanno mai visto come cresce.',
        'Non cresce selvatico, spiega Marco. Lo piantano e lo annaffiano, e lo colgono da maggio a luglio. Qui vengono navi dalla Cina e dall’Arabia. Nel regno vivono indù, cristiani ed ebrei.',
      ],
      quest:
        '**Trova Coilum**, un vecchio porto del pepe nel sud-ovest dell’India.',
      hint: 'È nel Kerala, a circa 60 km a nord-ovest di Thiruvananthapuram, tra il mare e un lago dai molti bracci.',
      outcome: [
        'Fa così caldo che si potrebbe cuocere un uovo nel fiume, dice. Ci sono leoni neri, pappagalli bianchi e pavoni più grandi dei nostri. «Tutto ciò che hanno è diverso dal nostro, e più bello e migliore.»',
        'Per un uomo di Venezia era più di una bella storia. Ogni sacco di pepe passava per molte mani prima di arrivarci, e ognuna prendeva la sua parte. Duecento anni dopo i portoghesi vennero a prenderselo da soli.',
      ],
      place:
        'Quasi certo: Coilum è Kollam, detta anche Quilon, uno dei grandi porti dell’India per mille anni.',
    },
    trebizond: {
      name: 'Trabzon, Turchia',
      title: 'Trebisonda',
      source: '1294–1295 circa',
      summary:
        'Di 600 persone quasi nessuna è viva. La principessa sì, e piange quando partono.',
      story: [
        'Il viaggio dalla Cina alla Persia dura circa due anni. Dei 600 viaggiatori muoiono quasi tutti, dice il libro, e non dice come. I tre veneziani e la principessa sopravvivono.',
        'Anche Arghun, che doveva sposarla, è morto. Così lei sposa suo figlio Ghazan. Quando i Polo si congedano, piange: si erano presi cura di lei come di una figlia.',
      ],
      quest:
        '**Trova il porto sul Mar Nero** dove finisce la loro lunga strada per terra.',
      hint: 'È nel nord-est della Turchia, ai piedi di montagne verdi. Era la capitale di un piccolo impero greco.',
      outcome: [
        'Viaggiano con tavolette d’oro, che ordinano a tutti di dare loro cavalli, cibo e guardie, a volte duecento cavalieri. Lungo la strada vengono a sapere che Kublai Khan è morto.',
        'Non c’è quindi più ritorno in Oriente. In questa città finiscono le terre dei mongoli, e con esse il potere delle tavolette. Da qui i Polo navigano come tutti gli altri mercanti d’Italia.',
      ],
      place:
        'Quasi certo: il libro nomina la città, ed è sulla via consueta da Tabriz a Costantinopoli.',
    },
    homecoming: {
      name: 'Venezia, la casa dei Polo',
      title: 'A casa',
      source: '1295',
      summary:
        'Tre sconosciuti vestiti di stracci bussano alla propria porta, e nessuno li fa entrare.',
      story: [
        'Per Costantinopoli e le isole greche navigano verso casa. È il 1295. Sono stati via 24 anni, e tutti li credono morti da tempo.',
        'Duecentocinquant’anni dopo in città si raccontava ancora come arrivarono alla loro porta: tre uomini con mantelli mongoli strappati, che avevano quasi dimenticato la propria lingua. Nella casa vivevano dei parenti, e non volevano farli entrare.',
      ],
      quest:
        '**Trova la casa dei Polo**, vicino a Rialto, nella città dove tutto cominciò.',
      hint: 'È da dove partì il primo viaggio, in cima all’Adriatico.',
      outcome: [
        'Allora diedero un grande banchetto, continua la storia. Alla fine Marco portò i tre vecchi mantelli e ne aprì le cuciture. Caddero rubini, zaffiri, diamanti e smeraldi. Allora tutti li riconobbero.',
        'La corte dove sorgeva la casa si chiama ancora Corte del Milion, dal soprannome di Marco, «Milione». Forse lo ebbe per tutti i milioni delle sue storie.',
      ],
      place:
        'Certo per la città e quasi certo per la casa. Il banchetto è una leggenda, scritta da Ramusio nel XVI secolo.',
    },
    genoa: {
      name: 'Genova, Italia',
      title: 'La prigione',
      source: '1298',
      summary:
        'Un prigioniero di guerra racconta la sua vita a uno scrittore chiuso con lui, e nasce uno dei libri più famosi del mondo.',
      story: [
        'Venezia è in guerra con la sua grande rivale. Marco va per mare contro di lei, e viene catturato. Ora è nella città del nemico, e ha tempo.',
        'Con lui c’è Rustichello da Pisa, prigioniero da anni, che scrive romanzi sui cavalieri di re Artù. Marco parla. Rustichello scrive, in francese, la lingua delle belle storie.',
      ],
      quest:
        '**Trova la città della prigione**, la grande rivale di Venezia sull’altro mare d’Italia.',
      hint: 'È un porto del nord-ovest, tra il mare e ripide montagne, al centro della costa ligure.',
      outcome: [
        '«Imperatori e re, duchi e marchesi, conti, cavalieri e borghesi, prendete questo libro e fatelo leggere», comincia. Nessun uomo, dice, ha visto tanto del mondo da quando Dio creò Adamo.',
        'Senza la guerra Marco sarebbe forse rimasto un mercante con belle storie da tavola. Nel 1299 le due città fanno pace, e lui torna a casa.',
      ],
      place:
        'Certo per la città: lo dice il libro stesso. Si racconta che la prigione fosse Palazzo San Giorgio. Si discute in quale battaglia fu catturato.',
    },
  },
}
