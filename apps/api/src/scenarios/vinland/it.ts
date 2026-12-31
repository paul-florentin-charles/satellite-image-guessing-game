import type { ScenarioTexts } from '../scenario.ts'
import type { VinlandStop } from './stops.ts'

export const it: ScenarioTexts<VinlandStop> = {
  title: 'La via del Vinland',
  dates: '960–1000 circa',
  summary:
    'Naviga verso ovest con Erik il Rosso, Bjarni Herjólfsson e Leif Erikson, dalla Norvegia alla Groenlandia e all’America, 500 anni prima di Colombo.',
  intro: [
    'Intorno all’anno 1000, gente dell’Islanda e della Groenlandia raggiunge l’America su navi aperte, con una sola vela e senza bussola. Tre marinai aprono la strada: un fuorilegge, un mercante che si perde e il figlio del fuorilegge.',
    'Segui Erik il Rosso, Bjarni Herjólfsson e Leif Erikson attraverso l’Atlantico del Nord. Leggi ogni parte della storia, trova sulla mappa dove ti porta e guarda crescere il percorso.',
    'Due saghe islandesi raccontano questi viaggi, la Saga dei Groenlandesi e la Saga di Erik il Rosso. Furono scritte nel XIII secolo, almeno 200 anni dopo i fatti, e si contraddicono: nella seconda Leif trova l’America per caso, e Bjarni non compare. Noi seguiamo soprattutto la prima. Ogni tappa ti dice quanto è sicuro il suo luogo.',
  ],
  ending: [
    'Il ricordo non si perse del tutto. Intorno al 1340 un frate di Milano, Galvano Fiamma, scrisse di una terra a ovest della Groenlandia, con giganti, alberi e animali. La chiamò Marckalada: Markland. Un secolo e mezzo dopo, Colombo salpò.',
    'Per molto tempo ci furono solo le saghe, e molti credevano che il Vinland fosse una leggenda. Poi, nel 1960, un abitante del posto, George Decker, mostrò i monticelli erbosi vicino a casa sua all’esploratore norvegese Helge Ingstad. Con la moglie, l’archeologa Anne Stine Ingstad, portò alla luce le case che hai trovato.',
    'Sono ancora le uniche tracce certe di case vichinghe in America, fuori dalla Groenlandia. Tutto il resto, dall’uva alle tombe, lo si cerca ancora.',
  ],
  travellers: [
    'Erik il Rosso',
    'Bjarni Herjólfsson',
    'Leif Erikson',
    'Chi venne dopo',
  ],
  stops: {
    jaeren: {
      name: 'Jæren, Norvegia',
      title: 'Jæren',
      source: 'Verso il 960',
      summary:
        'Erik il Rosso cresce qui, finché il padre è bandito per delle uccisioni e la famiglia parte per l’Islanda.',
      story: [
        'Erik Thorvaldsson è un bambino, chiamato «il Rosso» probabilmente per i capelli. Suo padre Thorvald ha una fattoria sulla costa della Norvegia.',
        'Poi Thorvald è coinvolto in alcune uccisioni. Le saghe non dicono chi morì, né perché, ma la famiglia deve lasciare il paese.',
      ],
      quest:
        '**Trova lo Jæren**, una costa piatta con lunghe spiagge, nel sud-ovest della montuosa Norvegia.',
      hint: 'È subito a sud della città di Stavanger, all’angolo sud-occidentale della Norvegia.',
      outcome: [
        'Caricano una nave e salpano verso ovest, per l’Islanda. Da circa un secolo vi arrivano norvegesi, e le terre buone sono occupate. La famiglia deve accontentarsi della costa fredda e ripida dell’estremo nord-ovest.',
        'Thorvald muore lì. Erik sposa Thjodhild e si trasferisce con lei più a sud, nella valle della sua famiglia.',
      ],
      place:
        'Certo come regione: entrambe le saghe nominano lo Jæren. Nessuno sa quale fattoria fosse.',
    },
    haukadalur: {
      name: 'Eiríksstaðir, Islanda',
      title: 'Haukadalur',
      source: '970–982 circa',
      summary:
        'Erik costruisce una fattoria e probabilmente nasce Leif, ma due contese finiscono nel sangue, ed Erik è fuorilegge per tre anni.',
      story: [
        'A Haukadalur, la «valle dei falchi», Erik libera un terreno e costruisce una casa di torba. Probabilmente vi nasce Leif.',
        'Un giorno gli schiavi di Erik provocano una frana che colpisce la fattoria di un vicino. Un parente del vicino li uccide. Erik uccide lui, e anche un altro uomo, un famoso duellante.',
      ],
      quest:
        '**Trova Haukadalur**, una valle verde nell’ovest dell’Islanda, nell’entroterra dell’ampia baia di Breiðafjörður.',
      hint: 'È circa 100 km a nord di Reykjavík, vicino al fondo della baia, subito a sud dei Fiordi occidentali.',
      outcome: [
        'Bandito dalla valle, Erik si trasferisce sulle isole della baia. Lì presta delle assi intagliate della sua casa a un certo Thorgest, che non vuole restituirle. Erik se le riprende, Thorgest lo insegue, e due figli di Thorgest muoiono.',
        'L’assemblea dichiara Erik fuorilegge per tre anni: chiunque può ucciderlo. Gli amici lo nascondono tra le isole mentre i nemici lo cercano.',
      ],
      place:
        'Quasi certo: dove le saghe collocano la fattoria, gli archeologi hanno scavato una casa di torba di quell’epoca, con un lungo focolare al centro. Accanto c’è una copia.',
    },
    snaefellsjokull: {
      name: 'Snæfellsjökull, Islanda',
      title: 'Snæfellsjökull',
      source: '982',
      summary:
        'Erik lascia l’Islanda ai piedi di questo ghiacciaio, in cerca di una terra che un marinaio vide un tempo a ovest.',
      story: [
        'Dove può andare un fuorilegge? Erik ricorda una storia. Decenni prima un marinaio di nome Gunnbjörn fu spinto dal vento molto a ovest, e vide lì degli scogli, e una terra.',
        'Erik dice agli amici che andrà a cercarla, e che tornerà se la trova. Lo accompagnano per mare oltre le ultime isole, e si salutano da amici.',
      ],
      quest:
        '**Trova lo Snæfellsjökull**, il ghiacciaio sopra un vulcano che è l’ultima cosa che i marinai diretti a ovest vedono dell’Islanda.',
      hint: 'È proprio sulla punta della lunga penisola dell’Islanda occidentale, a nord-ovest di Reykjavík, dall’altra parte della baia.',
      outcome: [
        'Con il ghiacciaio alle spalle, Erik fa rotta verso ovest. Con il tempo limpido si vede da molto lontano in mare, e questo aiuta a tenere la rotta.',
        'Secoli dopo Jules Verne farà scendere i suoi eroi in questo vulcano, in viaggio verso il centro della Terra.',
      ],
      place:
        'Certo: entrambe le saghe dicono che partì da questo ghiacciaio, che porta ancora lo stesso nome.',
    },
    gunnbjorn: {
      name: 'Tasiilaq, Groenlandia',
      title: 'Il muro di ghiaccio',
      source: '982',
      summary:
        'Erik raggiunge la costa est della Groenlandia, tutta montagne e ghiaccio, e gira a sud in cerca di una terra migliore.',
      story: [
        'Dopo giorni in mare, delle montagne spuntano dall’acqua, roccia nera con il ghiaccio dietro. È la terra di cui parlava Gunnbjörn.',
        'Non è un posto dove vivere. Il ghiaccio va alla deriva lungo la costa, e i ghiacciai scendono fino al mare. Le saghe chiamano «Camicia nera» la prima montagna che Erik vede.',
      ],
      quest:
        '**Trova la costa dove Erik vide per la prima volta la Groenlandia**, al di là del mare rispetto all’Islanda, un po’ a nord dell’ovest.',
      hint: 'Cerca sulla costa est della Groenlandia, più o meno all’altezza del nord dell’Islanda, appena a sud del circolo polare artico.',
      outcome: [
        'Erik non si ferma. Segue la costa verso sud, in cerca di un posto dove si possa vivere, e doppia la punta meridionale della Groenlandia.',
        'Altri ci avevano provato prima di lui: qualche anno prima un gruppo guidato da Snæbjörn galti aveva passato un inverno terribile in questo paese, e aveva fallito.',
      ],
      place:
        'Sconosciuto: nessuno può dire quale montagna fosse. Gli scogli di Gunnbjörn erano forse vicino all’odierna Tasiilaq, dove è stata presa questa immagine. Forse erano persino un miraggio. Un clic entro 180 km da lì è giusto.',
    },
    brattahlid: {
      name: 'Qassiarsuk, Groenlandia',
      title: 'Brattahlíð',
      source: '982–985',
      summary:
        'Erik esplora per tre anni, sceglie la terra migliore in fondo a un fiordo e chiama il paese Groenlandia, «terra verde».',
      story: [
        'A ovest della punta, tutto cambia. Lunghi fiordi entrano nell’interno e in fondo, al riparo dal mare, c’è erba.',
        'Erik passa tre inverni a esplorare e dà un nome ai luoghi. Il migliore lo tiene per sé: Brattahlíð, «il ripido pendio», sul fiordo che chiama Eriksfjord.',
      ],
      quest:
        '**Trova Brattahlíð**, la fattoria di Erik, a quasi 100 km dal mare aperto, in fondo a un fiordo nel sud della Groenlandia.',
      hint: 'È nell’estremo sud-ovest della Groenlandia, circa 180 km a nord-ovest della punta meridionale. Segui il lungo fiordo dietro Qaqortoq.',
      outcome: [
        'Passati i tre anni, Erik torna a raccontarlo. Chiama il paese Groenlandia, «terra verde», perché, dice, la gente vorrà andarci se ha un bel nome.',
        'Comanderà qui fino alla fine della sua vita. Quando la moglie diventa cristiana, fa costruire una chiesa, ma non troppo vicino alla casa: Erik resta fedele agli antichi dèi. Lei si rifiuta di vivere ancora con lui e questo, dice la saga, lo irrita molto.',
      ],
      place:
        'Quasi certo: qui ci sono le rovine di una grande fattoria vichinga, e nel 1961 fu trovata una minuscola chiesa di torba, molto simile a quella della saga.',
    },
    eyrarbakki: {
      name: 'Eyrarbakki, Islanda',
      title: 'Eyrar',
      source: '985 o 986',
      summary:
        'Bjarni torna dalla Norvegia per passare l’inverno con il padre, e scopre che è partito per la Groenlandia.',
      story: [
        'Il bel nome di Erik funziona. Circa 25 navi lasciano l’Islanda con lui, piene di famiglie, bestiame e attrezzi. Ne arrivano solo 14; le altre tornano indietro o si perdono.',
        'Quella stessa estate Bjarni Herjólfsson, un giovane mercante, arriva dalla Norvegia con la nave piena. Passa un inverno su due con il padre. Questa volta la casa è vuota: il padre è partito con Erik.',
      ],
      quest:
        '**Trova Eyrar**, il porto dove approda Bjarni, sulla piatta costa sud dell’Islanda.',
      hint: 'È circa 50 km a sud-est di Reykjavík, vicino alla foce del fiume Ölfusá.',
      outcome: [
        'Bjarni non scarica nemmeno. Vuole passare l’inverno con il padre, come sempre, e chiede all’equipaggio se lo accompagna in Groenlandia.',
        '«Ci prenderanno per pazzi» dice, «perché nessuno di noi è mai stato nel mare di Groenlandia». Dicono tutti di sì.',
      ],
      place:
        'Quasi certo: Eyrar è l’antico nome di questo porto. Per secoli fu il principale del sud.',
    },
    newfoundland: {
      name: 'Terranova, Canada',
      title: 'La costa sconosciuta',
      source: '985 o 986',
      summary:
        'Perso nella nebbia, Bjarni vede una costa di foreste e basse colline: forse il primo europeo a vedere l’America. Non sbarca.',
      story: [
        'Per tre giorni va tutto bene. Poi il vento gira a nord e cala la nebbia. Vanno alla deriva per molti giorni, senza sapere dove.',
        'Finalmente torna il sole, e navigano ancora un giorno. Appare una terra: non montagne e ghiaccio, ma basse colline coperte di foreste. «Questa non può essere la Groenlandia» dice Bjarni.',
      ],
      quest:
        '**Trova la terra che Bjarni vide probabilmente per prima**, una grande isola boscosa al largo della costa est del Canada.',
      hint: 'È la grande isola triangolare all’ingresso del golfo di San Lorenzo.',
      outcome: [
        'L’equipaggio vuole sbarcare per prendere legna e acqua. «Non vi manca né l’una né l’altra» dice Bjarni, e fa rotta verso nord. Passa una seconda terra, piatta e boscosa, poi una terza, con montagne e ghiacciai. Quella non ha niente da offrire, gli sembra, e non si ferma nemmeno lì.',
        'Così è forse il primo europeo ad aver visto l’America, e non vi mise mai piede. Gli rimprovereranno di essere stato così poco curioso.',
      ],
      place:
        'Solo probabile: la saga dà soltanto i giorni di navigazione e l’aspetto della costa. Molti storici pensano a Terranova, poi al Labrador e all’isola di Baffin; altri collocano le tre terre altrove. Un clic in qualsiasi punto dell’isola è giusto.',
    },
    herjolfsnes: {
      name: 'Ikigaat, Groenlandia',
      title: 'Herjolfsnes',
      source: '985 o 986',
      summary:
        'Dopo altri quattro giorni in mare, Bjarni approda proprio sotto la nuova fattoria del padre.',
      story: [
        'Con un forte vento in poppa, lasciano la terza terra e prendono il largo. Bjarni fa ridurre la vela, perché non si rompa niente.',
        'Quattro giorni dopo appare una quarta costa. «Questa somiglia più di tutte a ciò che mi hanno detto della Groenlandia» dice Bjarni. «Qui sbarcheremo».',
      ],
      quest:
        '**Trova Herjolfsnes**, «il capo di Herjólf», una fattoria vichinga vicina alla punta sud della Groenlandia.',
      hint: 'È sulla costa sud-ovest, solo circa 50 km a nord-ovest di capo Farvel.',
      outcome: [
        'La sera approdano sotto un promontorio dove c’è una barca. Lì vive Herjólf, il padre di Bjarni. Senza una mappa, dopo settimane alla deriva, ha trovato la casa giusta.',
        'Bjarni smette di navigare e resta. Più tardi Herjolfsnes sarà un porto noto, e le sue tombe hanno conservato gli abiti di chi vi fu sepolto: cappucci e vesti che si vedono ancora nei musei.',
      ],
      place:
        'Quasi certo: qui sono state scavate una chiesa, delle fattorie e molte tombe, anche se il mare ne ha portata via una parte.',
    },
    nidaros: {
      name: 'Trondheim, Norvegia',
      title: 'Nidaros',
      source: 'Verso il 1000',
      summary:
        'Leif passa un inverno con re Olaf e si fa battezzare. In Norvegia si parla delle terre viste da Bjarni.',
      story: [
        'Passano gli anni. Leif, il figlio di Erik, è ormai un uomo: grande, forte e saggio, dice la saga. Salpa per la Norvegia, per la corte di re Olaf Tryggvason.',
        'Lungo la strada le tempeste lo trattengono nelle Ebridi per quasi tutta un’estate, e lì si innamora di una nobildonna, Thorgunna. Lei avrà un figlio da lui.',
      ],
      quest:
        '**Trova Nidaros**, la città che re Olaf ha appena fondato, su un fiordo al centro della Norvegia.',
      hint: 'Oggi è la terza città della Norvegia, sulla riva sud di un ampio fiordo, circa 390 km a nord di Oslo.',
      outcome: [
        'Il re parla a Leif della sua fede, e Leif e il suo equipaggio si fanno battezzare. Secondo una delle saghe, Olaf lo rimanda poi a casa per convertire la Groenlandia. Alcuni storici ne dubitano.',
        'Anche Bjarni è stato in Norvegia, e ha parlato delle terre che vide. La gente trova che gli sia mancata la curiosità.',
      ],
      place:
        'Certo: Nidaros è l’antico nome di Trondheim. La sua grande cattedrale fu costruita più tardi, sulla tomba di un altro re Olaf.',
    },
    homecoming: {
      name: 'Qassiarsuk, Groenlandia',
      title: 'Ritorno dal padre',
      source: 'Verso il 1000',
      summary:
        'Leif torna a casa, compra la nave di Bjarni e chiede al padre di guidare il viaggio. Una caduta da cavallo trattiene Erik a casa.',
      story: [
        'Leif torna a casa dal padre e porta con sé la nuova fede. Secondo una delle saghe molti la abbracciano, sua madre Thjodhild tra i primi. Erik non ha fretta di lasciare i suoi antichi dèi.',
        'In Groenlandia tutti parlano ormai di esplorare. Leif va da Bjarni, compra la sua nave e raduna un equipaggio di 35 uomini.',
      ],
      quest:
        '**Ritrova la fattoria di suo padre in Groenlandia**: ci sei già stato, con Erik.',
      hint: 'È la tappa 5, in fondo a un lungo fiordo nel sud-ovest della Groenlandia.',
      outcome: [
        'Leif chiede al padre di guidare il viaggio. Erik si sente troppo vecchio, ma cede. Ormai vicino alla nave, il suo cavallo inciampa, e lui cade e si ferisce a un piede. «Non sono destinato a trovare altre terre oltre a questa» dice, e torna a casa.',
        'L’altra saga colloca la caduta prima di un viaggio successivo. Erik ha appena nascosto uno scrigno d’oro e d’argento quando cade da cavallo e si rompe le costole. Dà la colpa al tesoro nascosto, e manda a dire alla moglie di andare a prenderlo.',
      ],
      place:
        'Quasi certo, come prima: è la stessa fattoria, vista da più in alto. Da qui il fiordo porta al mare aperto e alle terre dell’ovest.',
    },
    helluland: {
      name: 'Isola di Baffin, Canada',
      title: 'Helluland',
      source: 'Verso il 1000',
      summary:
        'Leif segue la rotta di Bjarni al contrario. La sua prima terra è tutta roccia e ghiacciai: la chiama «terra delle pietre piatte».',
      story: [
        'Leif lascia la fattoria del padre con 35 uomini, sulla stessa nave che portò Bjarni lungo le coste sconosciute.',
        'Fa la rotta di Bjarni nel senso opposto, e arriva prima alla terra che Bjarni vide per ultima.',
      ],
      quest:
        '**Trova l’Helluland**, un’isola enorme di roccia e ghiaccio, al di là del mare, a ovest della Groenlandia.',
      hint: 'È l’isola più grande del Canada, tra la Groenlandia e la baia di Hudson.',
      outcome: [
        'Remano fino a riva. Non c’è erba: ghiacciai nell’interno e, da lì al mare, solo roccia piatta. «Almeno abbiamo fatto meglio di Bjarni: siamo scesi a terra» dice Leif.',
        'La chiama Helluland, «terra delle pietre piatte», e riparte. L’altra saga aggiunge che era piena di volpi artiche.',
      ],
      place:
        'Probabile: la maggior parte degli studiosi pensa all’isola di Baffin, alcuni al nord del Labrador. Si discute se i Vichinghi vi abbiano mai soggiornato. Il luogo dell’immagine è solo un esempio, e un clic in qualsiasi punto dell’isola è giusto.',
    },
    markland: {
      name: 'Cape Porcupine, Canada',
      title: 'Markland',
      source: 'Verso il 1000',
      summary:
        'Foreste e lunghe spiagge bianche: Leif la chiama «terra delle foreste». I Groenlandesi verranno qui per la legna per secoli.',
      story: [
        'Leif naviga verso sud e trova una seconda terra. Questa è piatta e coperta di foreste, con ampie spiagge di sabbia bianca che scendono dolcemente al mare.',
        'Per gente della Groenlandia, dove quasi non crescono alberi, è un tesoro. Navi, tetti e bare hanno bisogno di legno.',
      ],
      quest:
        '**Trova il Markland**, la «terra delle foreste», sulla costa del Labrador, dove una spiaggia di sabbia bianca si estende per decine di chilometri.',
      hint: 'Cerca sulla costa est del Canada, circa 280 km a nord della punta di Terranova, vicino a una grande baia.',
      outcome: [
        '«Questa terra avrà il nome di ciò che offre» dice Leif. Non restano a lungo: soffia vento da nord-est, e ripartono.',
        'L’altra saga parla di spiagge così lunghe che furono chiamate Furðustrandir, «spiagge meravigliose». E ancora nel 1347 una nave che tornava dal Markland andò alla deriva fino in Islanda.',
      ],
      place:
        'Probabile come regione: il Markland era quasi certamente parte del Labrador. Capo Porcupine, con le spiagge più lunghe di quella costa, è un’ipotesi popolare, ma non vi è stato trovato niente di vichingo.',
    },
    'leifs-houses': {
      name: 'L’Anse aux Meadows, Canada',
      title: 'Le case di Leif',
      source: 'Verso il 1000',
      summary:
        'Leif passa l’inverno nel Vinland. Qui sono stati trovati otto edifici vichinghi, e legno tagliato nell’anno 1021.',
      story: [
        'Dopo due giorni in mare raggiungono un’isola e assaggiano la rugiada sull’erba: niente era mai stato così dolce. Dietro, un capo punta a nord. La nave si arena con la bassa marea, ma non riescono ad aspettare, e corrono a terra.',
        'C’è un fiume, un lago, e salmoni più grandi di quanti ne abbiano mai visti. Decidono di passare lì l’inverno, e costruiscono grandi case.',
      ],
      quest:
        '**Trova le uniche case vichinghe mai scoperte in America**, fuori dalla Groenlandia, in una baia erbosa di Terranova.',
      hint: 'Sono sulla punta nord dell’isola di Terranova, sullo stretto che la separa dal Labrador.',
      outcome: [
        'Qui sorgevano otto edifici di torba, con posto per decine di persone. I Vichinghi lavoravano il ferro, riparavano le navi, e hanno lasciato uno spillone di bronzo e un fuso, segno che c’erano anche donne.',
        'Parte del legno trovato qui fu tagliata con lame di metallo. Una tempesta solare aveva lasciato il segno negli anelli degli alberi nel 993; contando gli anelli da lì, dei ricercatori hanno trovato l’anno in cui furono abbattuti: 1021, esattamente.',
      ],
      place:
        'È certo che qui vissero dei Vichinghi. Che siano proprio le case di Leif, nessuno può provarlo: il legno è di una ventina d’anni posteriore al suo viaggio, e l’uva non cresce così a nord.',
    },
    grapes: {
      name: 'Baia di Miramichi, Canada',
      title: 'La terra dell’uva',
      source: 'Verso il 1000',
      summary:
        'Tyrkir trova l’uva, e Leif chiama il paese Vinland. Alcune noci trovate presso le case venivano da queste parti.',
      story: [
        'Ogni giorno Leif manda metà dei suoi uomini a esplorare. Una sera ne manca uno: il vecchio Tyrkir, un tedesco che ha aiutato a crescere Leif. Leif va a cercarlo con dodici uomini.',
        'Tyrkir viene loro incontro di ottimo umore, roteando gli occhi e parlando tedesco. Alla fine lo dice in norreno: «Ho trovato viti e uva!». Ne è sicuro? «Sono nato dove non mancano né le une né l’altra».',
      ],
      quest:
        '**Trova la regione dove forse raccolsero l’uva**, sulla costa canadese, nel sud-ovest del golfo di San Lorenzo.',
      hint: 'È una baia sulla costa est del Nuovo Brunswick, a nord-ovest dell’Isola del Principe Edoardo.',
      outcome: [
        'Per tutto l’inverno raccolgono uva e abbattono alberi. In primavera tornano a casa con la nave piena, e Leif chiama il paese da ciò che offre: Vinland, «terra del vino».',
        'Vicino alla Groenlandia vede della gente su uno scoglio in mare, e salva tutti e quindici i naufraghi. Da allora lo chiamano Leif il Fortunato.',
      ],
      place:
        'Solo un’ipotesi, ma con un indizio: presso le case vichinghe di Terranova sono state trovate noci di noce cinereo. Quest’albero non cresce più a nord di qui, e nemmeno la vite selvatica. Ma entrambi crescono anche più a sud, e il Vinland forse arrivava oltre. Un clic entro 170 km è giusto.',
    },
    hvalsey: {
      name: 'Hvalsey, Groenlandia',
      title: 'Hvalsey',
      source: '1000–1408 circa',
      summary:
        'Chi va dopo nel Vinland non ci resta. In Groenlandia i Vichinghi vivono ancora quattro secoli, fino a un ultimo matrimonio.',
      story: [
        'Erik muore l’inverno dopo il ritorno di Leif, e Leif non riparte mai. Suo fratello Thorvald sì. Sorprende nove persone sotto delle canoe di pelle, e ne fa uccidere otto. Ne arrivano molte altre, e una freccia uccide Thorvald.',
        'Poi Gudrid e Thorfinn Karlsefni provano a stabilirsi lì con una sessantina di persone. Il loro figlio Snorri nasce nel Vinland. Scambiano pellicce con la gente del paese, poi combattono, e capiscono che non vivranno mai in pace su una terra già abitata. Tornano a casa.',
      ],
      quest:
        '**Trova Hvalsey**, «isola delle balene», la chiesa vichinga meglio conservata della Groenlandia, su un fiordo vicino alla fattoria di Erik.',
      hint: 'È nel sud della Groenlandia, circa 18 km a nord-est della città di Qaqortoq e 40 km a sud di Brattahlíð.',
      outcome: [
        'Le fattorie vichinghe della Groenlandia durano più di 400 anni. Un giorno di settembre del 1408 Thorstein Olafsson e Sigrid Björnsdóttir si sposano in questa chiesa. Vanno a vivere in Islanda, e le lettere sul loro matrimonio sono le ultime notizie scritte dei Vichinghi di Groenlandia.',
        'Nessuno sa con certezza che cosa accadde dopo. Un clima più freddo, meno commerci e la partenza dei giovani ebbero probabilmente tutti la loro parte. Quando un missionario andò a cercarli nel 1721, c’erano solo rovine. Gli Inuit erano ancora lì.',
      ],
      place:
        'Certo: i muri della chiesa sono ancora alti quasi come un tempo, e il matrimonio è noto da diverse lettere.',
    },
  },
}
