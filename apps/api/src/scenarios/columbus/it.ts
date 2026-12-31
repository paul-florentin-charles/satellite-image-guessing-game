import type { ScenarioTexts } from '../scenario.ts'
import type { ColumbusStop } from './stops.ts'

export const it: ScenarioTexts<ColumbusStop> = {
  title: 'I viaggi di Cristoforo Colombo',
  dates: '1492–1506',
  summary:
    'Naviga verso ovest per raggiungere l’Asia e imbattiti in un continente di cui nessuno in Europa ha sentito parlare. Quattro traversate, da tre piccole navi a una spiaggia della Giamaica, e ciò che fecero a chi viveva lì.',
  intro: [
    'Nel 1492 Cristoforo Colombo, un marinaio di Genova, vuole raggiungere le ricchezze dell’Asia navigando verso ovest. Crede che la Terra sia molto più piccola di quanto è. I dotti glielo dicono, e hanno ragione. Ma la regina Isabella di Castiglia e il re Ferdinando d’Aragona lo lasciano provare.',
    'Seguilo in quattro viaggi. Leggi ogni parte della storia, trova sulla mappa dove ti porta e guarda crescere le rotte, un colore per ogni viaggio.',
    'Il suo diario è andato perduto. Ce ne resta un lungo riassunto del frate Bartolomé de las Casas, oltre a lettere di Colombo e di persone che navigarono con lui. Sono tutti spagnoli o al servizio della Spagna. Gli abitanti delle isole non hanno lasciato racconti scritti, perciò li vediamo solo con gli occhi di chi prese la loro terra. Ogni tappa ti dice quanto è sicuro il luogo.',
  ],
  ending: [
    'Colombo non rinunciò mai chiaramente all’idea di aver raggiunto l’Asia. Per questo il nuovo continente non porta il suo nome. Nel 1507 un cartografo lo chiamò America, da Amerigo Vespucci, che aveva scritto che era un mondo nuovo.',
    'Per la gente delle isole fu la fine del loro mondo. Le malattie dell’Europa, il lavoro forzato, la fame e la guerra li uccisero così in fretta che, nel giro di qualche decennio, a Hispaniola restavano solo centinaia di Taino, dove ce n’erano stati decine o centinaia di migliaia. Le navi portarono allora africani ridotti in schiavitù, perché lavorassero al loro posto.',
    'I Taino non sono scomparsi del tutto. Molte persone dei Caraibi discendono da loro, e alcune si dicono Taino ancora oggi. Anche tu usi le loro parole: amaca, canoa, uragano, tabacco e barbecue.',
  ],
  travellers: [
    'Primo viaggio, 1492–1493',
    'Secondo viaggio, 1493–1496',
    'Terzo viaggio, 1498–1500',
    'Quarto viaggio, 1502–1504',
  ],
  stops: {
    palos: {
      name: 'Palos de la Frontera, Spagna',
      title: 'Palos',
      source: '3 agosto 1492',
      summary:
        'Tre piccole navi e circa 90 uomini lasciano un modesto porto fluviale per cercare l’Asia a ovest.',
      story: [
        'Colombo aspetta questo momento da anni. Il Portogallo lo ha respinto, e all’inizio anche la Spagna. Ora il re e la regina gli promettono il titolo di ammiraglio, il governo di tutte le terre che troverà e un decimo delle loro ricchezze.',
        'Un piccolo porto deve fornire due delle navi, come punizione per una vecchia colpa. I marinai non si fidano dello straniero. Martín Alonso Pinzón, un capitano che qui conoscono tutti, li convince a partire.',
      ],
      quest:
        '**Trova Palos**, una cittadina su un fiume nel sud-ovest della Spagna, vicino al confine con il Portogallo.',
      hint: 'È in Andalusia, di fronte a Huelva, dove il Tinto e l’Odiel arrivano all’Atlantico.',
      outcome: [
        'Venerdì 3 agosto, alle otto del mattino, la Santa María, la Pinta e la Niña superano la barra alla foce del fiume.',
        'Non naviga subito verso ovest. Scende a sud, alle isole Canarie, l’ultima terra che la Spagna possiede nell’oceano.',
      ],
      place:
        'Certo: il diario indica il porto e l’ora. Da allora il fiume si è riempito di fango, e il vecchio porto è asciutto.',
    },
    gomera: {
      name: 'La Gomera, isole Canarie',
      title: 'La Gomera',
      source: 'Agosto – 6 settembre 1492',
      summary:
        'Riparazioni, acqua, legna e carne ai margini del mondo conosciuto. Dopo, nient’altro che oceano.',
      story: [
        'Dopo tre giorni si stacca il timone della Pinta. Colombo sospetta del proprietario, che non voleva partire. Ci vogliono settimane per ripararlo, alle Canarie. Lungo la strada gli equipaggi vedono uscire fuoco dalla grande montagna di Tenerife.',
        'Poi le navi si riuniscono a un’isola rotonda, più piccola, per caricare acqua, legna e carne. Lì c’è gente che giura di vedere ogni anno una terra, molto lontano a ovest.',
      ],
      quest:
        '**Trova La Gomera**, una piccola isola rotonda nell’ovest delle Canarie.',
      hint: 'È appena a ovest di Tenerife ed è larga circa 25 km, con valli profonde che vanno dal centro al mare.',
      outcome: [
        'Il 6 settembre salpano. Presto non c’è più terra in vista. Colombo annota ogni giorno due distanze: quella vera, e una più breve per l’equipaggio, perché «non si spaventasse».',
        'Passano le settimane. Gli aghi delle bussole non indicano più dove dovrebbero. Il 10 ottobre gli uomini non ne possono più, e lui risponde che è inutile lamentarsi: andrà avanti finché non troverà le Indie.',
      ],
      place: 'Certo: il diario nomina l’isola e il giorno in cui la lasciò.',
    },
    guanahani: {
      name: 'San Salvador, Bahamas',
      title: 'Guanahani',
      source: '12 ottobre 1492',
      summary:
        'Due ore dopo mezzanotte un marinaio vede la terra. Quella sera stessa Colombo pensa già a dei servitori.',
      story: [
        'L’11 ottobre passano galleggiando un bastone intagliato e un ramo carico di bacche. Quella sera i marinai cantano la Salve Regina, come ogni giorno. Alle dieci Colombo crede di vedere una luce, «come una candelina di cera che si alzava e si abbassava».',
        'Due ore dopo mezzanotte Rodrigo de Triana, sulla Pinta, vede la terra. Al mattino la gente scende sulla spiaggia. Sono Lucaiani, e chiamano la loro isola Guanahani.',
      ],
      quest:
        '**Trova Guanahani**, un’isola bassa con dei laghi al centro, sul bordo esterno delle Bahamas.',
      hint: 'Molto probabilmente è l’isola che guarda l’Atlantico aperto a circa 600 km a sud-est di Miami. È lunga una ventina di chilometri.',
      outcome: [
        'Colombo sbarca con la bandiera reale e dichiara che l’isola appartiene alla Spagna. Distribuisce berretti rossi e perline di vetro. La gente nuota fino alle barche con pappagalli, cotone e lance. Lui chiama l’isola San Salvador, e loro «indiani».',
        '«Devono essere buoni servitori», scrive già quel primo giorno. Due giorni dopo ne prende sette con la forza perché gli facciano da interpreti, e annota che con cinquanta uomini potrebbe far fare agli altri tutto ciò che vuole.',
      ],
      place:
        'Incerto: il diario descrive un’isola piatta e verde, con un grande lago e una barriera tutto intorno. I più pensano a questa, che per questo nel 1925 fu chiamata San Salvador. Ne sono state proposte diverse altre.',
    },
    bariay: {
      name: 'Bariay, Cuba',
      title: 'Bariay',
      source: '28 ottobre 1492',
      summary:
        'Scambia Cuba per l’Asia e manda un uomo che sa l’ebraico e l’arabo a cercarne il re.',
      story: [
        'La gente che ha portato con sé gli parla di una grande isola chiamata Colba. Dev’essere Cipango, pensa, il Giappone di Marco Polo, e più in là la terra del Gran Khan.',
        'Entra in un fiume tra alberi e palme. È la terra «più bella che occhi abbiano visto». I pescatori sono fuggiti e resta solo un cane, che non abbaia mai. Una montagna ne porta un’altra piccola in cima, «come una graziosa moschea».',
      ],
      quest: '**Trova la baia di Bariay**, sulla costa nord-orientale di Cuba.',
      hint: 'È nella provincia di Holguín, a circa 35 km a nord-est della città omonima, tra Gibara e le spiagge di Guardalavaca.',
      outcome: [
        'Più avanti lungo la costa manda due uomini nell’interno, verso il re. Uno è Luis de Torres, che sa l’ebraico e un po’ di arabo, lingue utili alla corte del Khan. Trovano un villaggio di una cinquantina di case, dove li accolgono con grandi onori.',
        'Al ritorno incrociano gente che aspira il fumo da un rotolo di foglie acceso. È la prima volta che degli europei vedono il tabacco.',
      ],
      place:
        'Quasi certo: la montagna che sembra una moschea si alza dietro questa baia. Anche qualche altra lungo la costa la rivendica.',
    },
    navidad: {
      name: 'Caracol, Haiti',
      title: 'La Navidad',
      source: '25 dicembre 1492',
      summary:
        'La notte di Natale al timone c’è un ragazzo, e la Santa María si incaglia.',
      story: [
        'Da Cuba passa a una grande isola che chiama La Española, Hispaniola. I Taino che ci vivono portano oro. Uno dei loro re, Guacanagarí, lo invita da lui.',
        'La notte di Natale il mare è fermo come l’acqua in una scodella. Tutti dormono, e il marinaio al timone lo lascia a un ragazzo, cosa vietata. Verso mezzanotte la Santa María scivola su un banco di sabbia, così piano che quasi nessuno se ne accorge.',
      ],
      quest:
        '**Trova La Navidad**, in un’ampia baia della costa nord di Haiti.',
      hint: 'È circa 15 km a est della città di Cap-Haïtien, vicino al confine con la Repubblica Dominicana.',
      outcome: [
        'La nave è perduta. Guacanagarí piange quando lo sa, e la sua gente porta tutto a terra. Non manca nemmeno un ago. «Amano il prossimo come sé stessi», scrive Colombo.',
        'Lui lo prende per un segno di Dio: deve lasciare qui degli uomini. Con il legno della nave costruiscono un forte e gli danno il nome della festa, Navidad. Restano in 39, a cercare oro finché lui non tornerà.',
      ],
      place:
        'Probabile: la baia corrisponde al diario, e nel 1977 vi furono trovati oggetti che forse vengono dal forte. Non c’è una prova definitiva, e la nave non è mai stata trovata.',
    },
    samana: {
      name: 'Baia di Samaná, Repubblica Dominicana',
      title: 'Il golfo delle Frecce',
      source: '13 gennaio 1493',
      summary:
        'Uomini dai lunghi archi non vogliono vendere tutte le loro armi. È il primo scontro.',
      story: [
        'Sulla via dell’est, in cerca di un vento per tornare a casa, getta l’ancora in una grande baia. La gente qui è diversa. Hanno il viso annerito col carbone e i capelli lunghi legati dietro, e portano archi grandi come quelli degli inglesi. Probabilmente sono Ciguayos.',
        'Sette marinai scendono a terra per comprare archi. Gli uomini ne vendono due. Poi più di cinquanta corrono a prendere le armi e delle corde.',
      ],
      quest:
        '**Trova il golfo delle Frecce**, una baia lunga e stretta nell’est di Hispaniola.',
      hint: 'È sulla costa nord-orientale della Repubblica Dominicana, a sud di una penisola montuosa. D’inverno ci vengono le megattere.',
      outcome: [
        'I marinai attaccano per primi. Feriscono due uomini, e gli altri scappano lasciando le frecce. È il primo sangue tra spagnoli e abitanti di queste isole di cui parla il diario.',
        'Il giorno dopo il loro capo viene alla nave in pace, e Colombo gli dà biscotti e miele. Il 16 gennaio fa rotta per la Spagna.',
      ],
      place:
        'Quasi certo che fu in questa baia o proprio accanto. Su quale spiaggia, non lo sa nessuno.',
    },
    'santa-maria': {
      name: 'Santa Maria, Azzorre',
      title: 'Santa Maria',
      source: '14–24 febbraio 1493',
      summary:
        'Sopravvivono a una tempesta terribile, vanno a ringraziare in camicia e vengono arrestati.',
      story: [
        'Pinzón è tornato con la Pinta. A metà febbraio una tempesta colpisce le due piccole navi, che si perdono di vista. Sulla Niña gli uomini estraggono dei ceci da un berretto per scegliere chi andrà in pellegrinaggio. Colombo pesca quello con la croce.',
        'Teme che nessuno saprà mai che cosa ha trovato. Lo scrive su una pergamena, la avvolge in una tela cerata, la chiude in un barile e lo getta in mare.',
      ],
      quest:
        '**Trova la prima isola** a cui arrivano, nel sud-est delle Azzorre.',
      hint: 'È piccola, lunga circa 15 km, e sta a sud di São Miguel, nel mezzo dell’Atlantico, alla latitudine del sud della Spagna.',
      outcome: [
        'Metà dell’equipaggio va in camicia a una cappella, come promesso. Mentre pregano, i portoghesi li arrestano. Il capitano vuole anche Colombo.',
        'Lui minaccia e tratta, e il vento gli spezza i cavi. Dopo diversi giorni un notaio e due preti leggono le sue carte, e gli uomini sono liberi. Il barile non fu mai trovato.',
      ],
      place:
        'Certo: il diario ne dà il nome. La cappella sarebbe quella di Anjos, sulla costa nord.',
    },
    lisbon: {
      name: 'Lisbona, Portogallo',
      title: 'Lisbona',
      source: '4–13 marzo 1493',
      summary:
        'Un’altra tempesta lo spinge verso il re che un tempo lo mandò via.',
      story: [
        'Vuole raggiungere la Spagna, ma una nuova tempesta gli strappa tutte le vele e lo spinge verso gli scogli. Il 4 marzo si salva nella foce di un grande fiume, proprio in Portogallo.',
        'Accanto a lui c’è una grande nave da guerra. Il suo maestro è Bartolomeu Dias, che ha doppiato la punta meridionale dell’Africa. Poi folle intere arrivano in barca a vedere gli «indiani», così numerose che coprono l’acqua.',
      ],
      quest:
        '**Trova Lisbona**, il porto da cui il Portogallo manda le sue navi in Africa.',
      hint: 'È sul Tago, vicino a dove il fiume arriva all’Atlantico.',
      outcome: [
        'Il re Giovanni II lo riceve con onore. Anni prima si era rifiutato di pagare questo viaggio. Ora osserva che, secondo un vecchio trattato, le nuove terre sono sue.',
        'I due regni litigano fino al trattato di Tordesillas del 1494, che taglia l’oceano in due: l’ovest alla Spagna, l’est al Portogallo. Nessuno chiede a chi ci vive.',
      ],
      place:
        'Certo: gettò l’ancora a Restelo, l’odierna Belém. Incontrò il re in un monastero a circa 50 km.',
    },
    barcelona: {
      name: 'Barcellona, Spagna',
      title: 'Barcellona',
      source: 'Aprile 1493',
      summary:
        'Con pappagalli, oro e sei prigionieri si presenta al re e alla regina, e può sedersi.',
      story: [
        'Il 15 marzo è di nuovo nel fiume lasciato sette mesi prima. Anche Pinzón è tornato, malato, e muore poco dopo. La corte è dall’altra parte del paese.',
        'Colombo attraversa la Spagna con pappagalli, maschere d’oro e la gente che ha preso dalle isole. Una lettera alla corte lo ha preceduto. Stampata quella primavera, porta presto la notizia in tutta Europa.',
      ],
      quest: '**Trova Barcellona**, dove soggiornano il re e la regina.',
      hint: 'È il grande porto mediterraneo della Catalogna, tra due fiumi e una catena di colline.',
      outcome: [
        'Ferdinando e Isabella si alzano per salutarlo e lo fanno sedere accanto a loro, un onore raro. Ora è ammiraglio del mare Oceano e viceré delle Indie.',
        'Nella lettera promette loro oro, cotone, spezie e «schiavi, quanti ne vorranno far caricare». Vogliono che riparta subito, con molte più navi.',
      ],
      place:
        'Certo: quella primavera la corte era qui. Non si sa in quale edificio fu ricevuto. Alcuni dicono nel palazzo reale, in Plaça del Rei.',
    },
    cadiz: {
      name: 'Cadice, Spagna',
      title: 'Cadice',
      source: '25 settembre 1493',
      summary:
        'Stavolta sono 17 navi e più di mille uomini, che vengono per restare.',
      story: [
        'Sei mesi dopo non c’è più nessuno da convincere. Soldati, contadini, artigiani, preti e giovani nobili vogliono tutti venire. Caricano cavalli, maiali, grano, canna da zucchero e armi da fuoco.',
        'Viene anche un medico della corte. Il dottor Chanca racconterà il viaggio in una lunga lettera alla sua città, Siviglia.',
      ],
      quest:
        '**Trova Cadice**, un vecchio porto su una stretta lingua di terra nel sud della Spagna.',
      hint: 'È sull’Atlantico, a nord-ovest dello stretto di Gibilterra, circondata quasi del tutto dall’acqua.',
      outcome: [
        'Il 25 settembre partono 17 navi con circa 1200 uomini. Non è più un’esplorazione. Vanno a fondare una colonia.',
        'Naviga più a sud della prima volta. Dopo le Canarie, gli alisei li portano dall’altra parte dell’oceano in sole tre settimane.',
      ],
      place: 'Certo: il dottor Chanca nomina il porto e il giorno.',
    },
    dominica: {
      name: 'Dominica',
      title: 'L’isola della Domenica',
      source: '3 novembre 1493',
      summary:
        'All’alba di una domenica il pilota grida, e davanti a loro si alza una montagna verde.',
      story: [
        'Gli uomini sono stanchi del cibo cattivo e di pompare acqua dalle navi. Secondo il dottor Chanca, tutti sospiravano la terra.',
        'All’alba di domenica 3 novembre un pilota grida: «La ricompensa, abbiamo la terra!». Davanti a loro si alza un’isola alta e montuosa, verde fino al bordo dell’acqua. Lo stesso giorno ne appaiono altre cinque.',
      ],
      quest:
        '**Trova l’isola che prende il nome dalla domenica**, al centro dell’arco delle Piccole Antille.',
      hint: 'È una delle isole più montuose dei Caraibi, tra Guadalupa e Martinica, e un paese a sé.',
      outcome: [
        'Ne seguono la costa per più di una lega in cerca di un porto e non lo trovano, così gettano l’ancora presso un’isola piatta lì vicino. Alcuni marinai vi assaggiano un frutto sconosciuto. Il viso si gonfia, e quasi impazziscono dal dolore.',
        'Il suo popolo, i Kalinago, la chiamava Wai’tu kubuli. Ci vivono ancora oggi, e hanno un proprio territorio sulla costa est.',
      ],
      place:
        'Quasi certo: l’isola ha conservato il nome, e si trova dove la colloca il dottor Chanca.',
    },
    guadeloupe: {
      name: 'Guadalupa, Francia',
      title: 'Guadalupa',
      source: '4–10 novembre 1493',
      summary:
        'Una cascata sembra cadere dal cielo, sette uomini si perdono nel bosco e una voce diventa un pretesto.',
      story: [
        'L’isola successiva ha una montagna «che sembrava volesse arrivare al cielo». Da tre leghe vedono qualcosa di bianco e scommettono: roccia o acqua? È una cascata.',
        'I villaggi sono vuoti, perché la gente è fuggita. Nelle case gli spagnoli trovano belle stoffe di cotone, e ossa umane. Ora sono convinti che siano i Caribi, di cui si dice che mangino gli uomini.',
      ],
      quest:
        '**Trova Guadalupa**, due isole che quasi si toccano, come le ali di una farfalla.',
      hint: 'È a nord di Dominica. Sbarcarono sull’ala ovest, che è alta e ha un vulcano.',
      outcome: [
        'Un capitano si perde nel bosco con sei uomini. È così fitto che non vedono le stelle, e ci mettono quattro giorni a tornare. Alcune donne prigioniere sull’isola vanno alle navi e chiedono di essere portate via.',
        'Oggi molti storici dubitano di quello che qui si dice sul mangiare uomini. Le ossa forse erano di antenati, conservate con rispetto. Per la Spagna la parola «Caribi» ebbe presto una sua utilità: chi veniva chiamato così poteva essere ridotto in schiavitù per legge.',
      ],
      place:
        'Certo: ha conservato il nome che lui le diede, quello di un monastero spagnolo. La cascata è probabilmente una di quelle del Carbet.',
    },
    'saint-croix': {
      name: 'Saint Croix, Isole Vergini Americane',
      title: 'Santa Cruz',
      source: '14 novembre 1493',
      summary:
        'Quattro uomini e due donne in una canoa si difendono da venticinque spagnoli.',
      story: [
        'A mezzogiorno raggiungono un’isola coltivata da un capo all’altro. Una barca va a terra e prende donne e ragazzi da un villaggio.',
        'Al suo ritorno, una canoa gira la punta: quattro uomini, due donne e un ragazzo. Vedono la flotta e per un’ora non si muovono, tanto sono stupiti.',
      ],
      quest:
        '**Trova Santa Cruz**, un’isola lunga e solitaria a sud delle altre isole Vergini.',
      hint: 'È circa 100 km a sud-est di Porto Rico. La baia è a metà della costa nord.',
      outcome: [
        'Gli spagnoli tagliano loro la strada. Allora i sei prendono gli archi, sia le donne sia gli uomini, «con molta audacia», scrive il dottor Chanca. Anche con la canoa rovesciata continuano a tirare nell’acqua. Due spagnoli sono colpiti, e uno ne muore.',
        'Li catturano tutti, uno ferito a morte. Un nobile a bordo, Michele da Cuneo, si vanterà in una lettera che Colombo gli diede una delle donne, e che lui la picchiò e la violentò. È uno dei pochi racconti che dicono apertamente che cosa significasse la conquista.',
      ],
      place:
        'Quasi certo: la baia di Salt River corrisponde ai racconti. È l’unico posto degli attuali Stati Uniti dove si sa che sbarcarono uomini di Colombo.',
    },
    'navidad-burned': {
      name: 'Caracol, Haiti',
      title: 'La Navidad, undici mesi dopo',
      source: '27–28 novembre 1493',
      summary:
        'Fa sparare due cannoni per salutare i 39 uomini lasciati lì. Nessuno risponde.',
      story: [
        'Si affretta a tornare dagli uomini del forte. Lungo la strada, sulla riva di un fiume, la sua gente trova quattro corpi, due dei quali con delle corde. Uno dei quattro ha la barba. La gente delle isole non ne ha.',
        'Di notte gettano l’ancora davanti al punto dove si perse la Santa María. Colombo fa sparare due cannoni. Non arriva risposta, e sulla riva non c’è una luce.',
      ],
      quest:
        '**Torna a La Navidad**, il forte fatto con il legno della Santa María. Stavolta conosci la strada.',
      hint: 'È sulla costa nord di Haiti, a est di Cap-Haïtien, dove passò il suo primo Natale nelle isole.',
      outcome: [
        'Il forte è bruciato fino a terra, e i 39 uomini sono morti. Avevano litigato tra loro per l’oro e le donne, e alcuni ne avevano prese tre o quattro ciascuno. Poi il cacicco Caonabo scese dalle montagne e uccise gli altri.',
        'Guacanagarí dice di aver combattuto al loro fianco e di essere stato ferito. Il dottor Chanca gli guarda la gamba, e non trova nulla. Colombo lascia correre, ma l’amicizia è finita.',
      ],
      place:
        'Probabile, come la prima volta: il forte non è mai stato trovato con certezza.',
    },
    isabela: {
      name: 'La Isabela, Repubblica Dominicana',
      title: 'La Isabela',
      source: 'Gennaio 1494 – marzo 1496',
      summary:
        'La prima città spagnola d’America: fame, febbre e un tributo d’oro che nessuno può pagare.',
      story: [
        'Il vento è così contrario che tornare indietro lungo la costa costa loro più fatica dell’intero oceano. Esausti, sbarcano nel primo posto buono, e Colombo vi fonda una città. Le dà il nome della regina.',
        'Ha una chiesa, un magazzino e una casa di pietra per lui. Ma in pochi giorni un terzo degli uomini è malato, e il cibo finisce. Molti sono giovani nobili che non hanno mai pensato di lavorare. Ora devono farlo, e per questo lo odiano.',
      ],
      quest:
        '**Trova La Isabela**, la prima città fondata dalla Spagna in America, sulla costa nord di Hispaniola.',
      hint: 'È nella Repubblica Dominicana, a ovest di Puerto Plata, su una piccola punta accanto a un fiume.',
      outcome: [
        'C’è oro nelle colline del Cibao, ma troppo poco. Nel 1495 Colombo manda circa 500 persone in Spagna perché siano vendute come schiave, e fa guerra con cavalli e cani a chi resiste.',
        'Poi pretende un tributo. Nella terra dell’oro, chiunque abbia almeno 14 anni deve riempire di polvere d’oro un sonaglio da falco ogni tre mesi. È più di quanto diano i fiumi. Chi non può pagare viene punito. Molti fuggono, molti muoiono di fame. Nel 1500 la città è deserta.',
      ],
      place:
        'Certo: le sue fondamenta sono state portate alla luce, e si possono visitare.',
    },
    juventud: {
      name: 'Isola della Gioventù, Cuba',
      title: 'La Evangelista',
      source: 'Giugno 1494',
      summary:
        'Tutti gli uomini a bordo devono giurare che Cuba non è un’isola.',
      story: [
        'In aprile affida la colonia al fratello Diego e va a cercare la Cina. Per settimane segue la costa sud di Cuba, in un labirinto di isolotti, su un’acqua a volte bianca come il latte.',
        'Dev’essere terraferma. Un’isola non può essere così lunga. Ma le navi fanno acqua, il cibo marcisce e gli equipaggi vogliono tornare a casa.',
      ],
      quest:
        '**Trova La Evangelista**, la grande isola dove torna indietro, a sud della Cuba occidentale.',
      hint: 'È quasi rotonda, larga circa 60 km, e da allora ha avuto molti nomi, tra cui isola dei Pini.',
      outcome: [
        'Il 12 giugno manda un notaio di nave in nave. Tutti devono giurare che Cuba è la terraferma dell’Asia. Chi poi dirà altro pagherà una multa e avrà la lingua tagliata.',
        'La fine dell’isola non è più lontana, ma lui non lo sa. Qui riempie i barili d’acqua e torna indietro. Arriva a La Isabela così malato che ci vede appena.',
      ],
      place:
        'Quasi certo: è l’unica grande isola davanti a quella costa. Il giuramento fu fatto poco prima, lungo la costa di Cuba.',
    },
    sanlucar: {
      name: 'Sanlúcar de Barrameda, Spagna',
      title: 'Sanlúcar',
      source: '30 maggio 1498',
      summary:
        'La sua fama è sbiadita, e ci mette due anni a trovare sei navi e abbastanza uomini.',
      story: [
        'È tornato nel 1496, e con lui le lamentele dei coloni. L’oro non ha ripagato le navi. Quasi più nessuno vuole andare nelle Indie, così ai condannati si offre la grazia se partono.',
        'Solo nel 1498 riesce ad armare sei navi. Il re del Portogallo, si dice, credeva che ci fosse una grande terra a sud. Colombo vuole vedere se aveva ragione.',
      ],
      quest: '**Trova Sanlúcar**, alla foce del fiume che porta a Siviglia.',
      hint: 'È dove il Guadalquivir arriva all’Atlantico, circa 35 km a nord di Cadice, di fronte alle paludi di Doñana.',
      outcome: [
        'Parte il 30 maggio «in nome della Santissima Trinità». Navi da guerra francesi lo aspettano, così fa un giro per Madera.',
        'Alle Canarie manda tre navi dritte a Hispaniola con le provviste. Con le altre tre fa rotta a sud, più lontano che mai.',
      ],
      place: 'Certo: Las Casas nomina il porto e il giorno.',
    },
    'boa-vista': {
      name: 'Boa Vista, Capo Verde',
      title: 'Boa Vista',
      source: '27 giugno 1498',
      summary:
        'Un’isola chiamata «bella vista», dove nulla è verde e i malati mangiano tartarughe.',
      story: [
        'Al largo dell’Africa ci sono isole che appartengono al Portogallo. Il loro nome è falso, osserva: si chiamano come un capo verde, ma sono così aride che non ci vede nulla di verde.',
        'Getta l’ancora alla seconda. Qui vengono i lebbrosi per guarire. Mangiano tartarughe e si lavano nel loro sangue.',
      ],
      quest:
        '**Trova Boa Vista**, un’isola arida di dune nell’est di Capo Verde.',
      hint: 'È l’isola di Capo Verde più vicina all’Africa, a sud di Sal, e quasi rotonda.',
      outcome: [
        'Qui ci sono solo sei o sette case, e una folla di capre. Imbarca sale e carne. Sull’isola successiva aspetta otto giorni del bestiame per la colonia, invano.',
        'In luglio il vento cade del tutto. Per otto giorni le navi stanno ferme in un tale caldo che gli uomini credono di bruciare. Le botti di vino scoppiano, e la carne marcisce. Quando il vento torna, corre dritto verso ovest.',
      ],
      place: 'Certo: Las Casas dà il nome che porta ancora.',
    },
    trinidad: {
      name: 'Trinidad, Trinidad e Tobago',
      title: 'Trinidad',
      source: '31 luglio 1498',
      summary:
        'Quando l’acqua sta per finire, un marinaio vede tre montagne. La danza di benvenuto va male.',
      story: [
        'Dopo settimane in mare manca l’acqua. Colombo rinuncia all’ovest e vira a nord, verso le isole che conosce. Quel mezzogiorno il suo servitore Alonso Pérez sale in cima all’albero e vede tre montagne, unite alla base.',
        'Aveva deciso di dare alla prima terra trovata il nome del Dio che è tre in uno. Gli sembra un miracolo.',
      ],
      quest:
        '**Trova Trinidad**, una grande isola quadrata vicinissima alla costa del Sud America.',
      hint: 'È l’isola più meridionale dei Caraibi, a soli 11 km circa dal Venezuela nel punto più vicino.',
      outcome: [
        'Arriva una canoa con 25 giovani. Per far loro piacere, Colombo fa suonare un tamburello e ballare dei ragazzi sul ponte. Loro la prendono per una danza di guerra, lasciano le pagaie e tirano una nuvola di frecce.',
        'A sud vede un’altra costa. La prende per un’isola in più. È il Sud America.',
      ],
      place:
        'Certo: ha conservato il nome. Le tre montagne sono probabilmente le Trinity Hills, a sud-est.',
    },
    paria: {
      name: 'Golfo di Paria, Venezuela',
      title: 'Paria',
      source: 'Agosto 1498',
      summary:
        'Qui scorre così tanta acqua dolce che può venire solo da un continente.',
      story: [
        'Di notte, nello stretto, sente un ruggito terribile. Un’onda alta come la nave arriva, la solleva e la lascia ricadere. Scrive che sente ancora la paura nel corpo. Chiama lo stretto Bocca del Serpente.',
        'Dietro c’è un golfo calmo. Più vi si addentra, meno l’acqua è salata. Alla fine è così dolce che si può bere.',
      ],
      quest:
        '**Trova il golfo di Paria**, un mare quasi chiuso tra Trinidad e il continente.',
      hint: 'È all’estremo nord-est del Venezuela. Una lunga penisola montuosa lo chiude a nord, e il delta dell’Orinoco è a sud.',
      outcome: [
        'Verso il 5 agosto i suoi uomini sbarcano sulla penisola. Per quanto si sa, nessun europeo aveva mai messo piede in Sud America. La gente è cordiale, vive in belle case e porta oro e perle. Lui ne porta via sei.',
        'Tanta acqua ha bisogno di una terra immensa. Scrive al re e alla regina di «queste terre così grandi, che sono un altro mondo». Poi gli viene un’altra idea. La Bibbia dice che un grande fiume esce dal Paradiso terrestre, e tutti lo pongono alla fine dell’Oriente. Forse gli è vicino.',
      ],
      place:
        'Certo che fu questo golfo. Si discute dove esattamente i primi uomini sbarcarono sulla penisola.',
    },
    'santo-domingo': {
      name: 'Santo Domingo, Repubblica Dominicana',
      title: 'Santo Domingo',
      source: 'Agosto 1498 – ottobre 1500',
      summary: 'Il viceré delle Indie viene messo in catene e mandato a casa.',
      story: [
        'Il fratello Bartolomeo ha spostato la colonia sulla costa sud di Hispaniola. Quando Colombo arriva, mezzo cieco per il male agli occhi, buona parte dei coloni è in rivolta.',
        'Non riesce a riportare l’ordine. Dà terre ai ribelli, e i Taino che ci vivono perché gliele lavorino. Altri li fa impiccare. Con ogni nave arrivano lamentele in Spagna, e la corte manda un giudice, Francisco de Bobadilla.',
      ],
      quest:
        '**Trova Santo Domingo**, la nuova capitale della colonia, alla foce di un fiume.',
      hint: 'È sulla costa sud di Hispaniola, e oggi è la capitale della Repubblica Dominicana.',
      outcome: [
        'Quando Bobadilla entra in porto, nell’agosto del 1500, dei corpi pendono dalla forca. Si stabilisce nella casa dell’ammiraglio e fa incatenare i tre fratelli. I testimoni non sono difficili da trovare.',
        'In mare il capitano si offre di togliergli le catene. Secondo suo figlio, Colombo rifiuta: solo il re e la regina possono farlo. Lo fanno, e se ne vergognano. Ma non governerà mai più.',
      ],
      place:
        'Certo: la città non si è mai spostata molto. All’inizio era sull’altra riva del fiume.',
    },
    hurricane: {
      name: 'Santo Domingo, Repubblica Dominicana',
      title: 'Il porto chiuso',
      source: '29 giugno 1502',
      summary:
        'Avverte di un uragano e nessuno gli crede. Una flotta di una trentina di navi prende il mare.',
      story: [
        'Ha più di 50 anni ed è malato. Con quattro vecchie navi può partire ancora una volta, per cercare un passaggio verso l’India. Suo figlio Fernando, 13 anni, è a bordo. C’è un ordine severo: non deve sbarcare nella sua stessa colonia.',
        'Ma una delle navi quasi non tiene il mare, e lui vede i segni di una grande tempesta. Così getta l’ancora davanti allo stesso porto dove fu incatenato, chiede riparo e avverte il governatore di non far partire la flotta.',
      ],
      quest: '**Trova il porto che gli è chiuso**. Ci sei già stato.',
      hint: 'È la capitale fondata da suo fratello, sulla costa sud di Hispaniola.',
      outcome: [
        'Il governatore Ovando rifiuta, e la gente ride del profeta. La flotta parte per la Spagna, carica d’oro. Dopo due giorni colpisce l’uragano. Affonda una ventina di navi con circa 500 persone. Tra loro Bobadilla e un cacicco prigioniero, Guarionex.',
        'Colombo si è riparato vicino alla costa, e le sue quattro navi sopravvivono. Della grande flotta solo una raggiunge la Spagna, si racconta: quella che porta il suo oro. I suoi nemici dicono che la tempesta l’ha chiamata lui.',
      ],
      place:
        'Certo: lo racconta nella sua lettera dalla Giamaica. Affrontò la tempesta un po’ più a ovest.',
    },
    guanaja: {
      name: 'Guanaja, Honduras',
      title: 'L’isola dei Pini',
      source: '30 luglio 1502',
      summary:
        'Passa una canoa lunga come una galea, piena di cose che nessuno ha nelle isole.',
      story: [
        'Le correnti lo portano attraverso il mare fino a una piccola isola boscosa, non lontano da una costa alta. Le dà il nome dei suoi pini.',
        'Allora arriva una canoa, ricavata da un solo tronco e lunga come una galea. Pagaiano venticinque uomini. In mezzo, sotto un tetto di foglie di palma, siede un uomo con le sue donne e i suoi figli.',
      ],
      quest:
        '**Trova l’isola dei Pini**, una delle isole della Baia, al largo della costa nord dell’Honduras.',
      hint: 'È la più orientale delle tre grandi, oltre Roatán, lunga circa 15 km.',
      outcome: [
        'È carica di stoffe di cotone colorate, asce e sonagli di rame, spade di legno con il filo di pietra, birra di mais e dei semi bruni che devono essere preziosi, perché tutti si chinano quando ne cade uno. Sono semi di cacao, che servono da moneta. Per quanto si sa, nessun europeo li aveva mai visti.',
        'I mercanti erano forse Maya, e parlano di un paese ricco a ovest. Se li avesse seguiti, forse avrebbe trovato le città del Messico. Ma lui cerca uno stretto. Prende ciò che gli piace, tiene un vecchio come guida e vira a est.',
      ],
      place:
        'Quasi certo: suo figlio descrive l’isola, e le mappe presto la mostrano qui.',
    },
    gracias: {
      name: 'Capo Gracias a Dios, Nicaragua e Honduras',
      title: 'Il capo Grazie-a-Dio',
      source: '12 settembre 1502',
      summary:
        'Dopo settimane di pioggia e tuoni la costa gira finalmente a sud, e anche il vento.',
      story: [
        'Lungo il continente naviga contro il vento, la corrente e la pioggia. «Non vidi né il sole né le stelle», scrive. Le vele sono strappate, gli uomini si confessano l’un l’altro e aspettano la fine del mondo.',
        'È così malato che comanda da una piccola cabina costruita sul ponte. Ciò che gli fa più male è vedere suo figlio in tutto questo. Ma il ragazzo fa coraggio agli altri, «come se avesse navigato ottant’anni».',
      ],
      quest:
        '**Trova il capo per cui ringraziò Dio**, dove la costa dell’America Centrale gira di colpo a sud.',
      hint: 'È alla foce del fiume Coco, al confine tra Honduras e Nicaragua.',
      outcome: [
        'Il 12 settembre doppiano un capo basso, e di colpo il vento è a favore. Lui ringrazia Dio, e dà questo nome al capo.',
        'Ora segue la costa verso sud, lungo gli attuali Nicaragua e Costa Rica. La gente porta dischi d’oro al collo. Gli parlano di una terra ricca sul mare, a nove giorni di cammino oltre le montagne. Da lì, calcola, ci sono solo dieci giorni fino al Gange. Quel mare era probabilmente il Pacifico.',
      ],
      place: 'Certo: il capo porta ancora questo nome.',
    },
    portobelo: {
      name: 'Portobelo, Panama',
      title: 'Portobelo',
      source: 'Novembre 1502',
      summary: 'Un bel porto, a 70 km dal Pacifico. Non lo saprà mai.',
      story: [
        'Il 2 novembre entra in una baia così bella, con campi e case intorno, che la chiama «porto bello». La pioggia ce lo trattiene una settimana.',
        'Va un po’ più a est, poi torna indietro. Allora comincia la peggiore tempesta della sua vita. «Occhi non videro mai il mare così alto, brutto e fatto schiuma.» Il cielo brucia come una fornace giorno e notte.',
      ],
      quest:
        '**Trova Portobelo**, una baia profonda sulla costa caraibica di Panama.',
      hint: 'È circa 30 km a nord-est di Colón, dove oggi comincia il canale di Panama.',
      outcome: [
        'Per un mese il vento lo sbatte su e giù lungo questa costa, fin dopo Natale.',
        'Qui non c’è nessuno stretto. Ma l’altro oceano è a soli 70 km. Nel 1513 Vasco Núñez de Balboa attraverserà le montagne e lo vedrà. Più tardi da questa baia partirà l’oro del Perù.',
      ],
      place: 'Certo: la città ha conservato il nome che lui diede alla baia.',
    },
    belen: {
      name: 'Río Belén, Panama',
      title: 'Belén',
      source: 'Gennaio – aprile 1503',
      summary:
        'Costruisce un villaggio su un fiume pieno d’oro, e cattura il re a cui appartiene la terra.',
      story: [
        'Il 6 gennaio, giorno dei Re Magi, trova riparo in un fiume e lo chiama Belén, Betlemme. Questa è Veragua, la terra dell’oro. In due ore i suoi uomini raccolgono oro tra le radici degli alberi.',
        'Decide di lasciare qui il fratello con 80 uomini, e fa costruire delle case. Il re della terra, che gli spagnoli chiamano il Quibían, li osserva. «Sapevo bene che la concordia non sarebbe durata», scrive Colombo. In fondo, gli aveva preso la terra.',
      ],
      quest:
        '**Trova Belén**, un piccolo fiume sulla selvaggia costa caraibica di Panama.',
      hint: 'Sfocia a ovest di Colón, a circa 110 km, dove ancora oggi non ci sono quasi strade.',
      outcome: [
        'Il suo capitano Diego Méndez scopre che si stanno radunando dei guerrieri. Così gli spagnoli prendono il Quibían in casa sua, con la famiglia. Quella notte lui salta dalla barca, legato com’è, e fugge. Alcuni degli altri prigionieri si tolgono la vita nella stiva di una nave.',
        'Poi attacca. Una dozzina di uomini viene uccisa in una barca, e il villaggio non si può tenere. Colombo è al largo, con la febbre, e sente una voce dal cielo. A Pasqua prende a bordo gli altri e lascia lì una nave, mangiata dai vermi.',
      ],
      place:
        'Quasi certo: il fiume ha conservato il nome. I resti del villaggio non sono stati trovati.',
    },
    jamaica: {
      name: 'Saint Ann’s Bay, Giamaica',
      title: 'Santa Gloria',
      source: 'Giugno 1503 – giugno 1504',
      summary:
        'Arenato per un anno con navi marce, si serve di un’eclissi di Luna per avere cibo.',
      story: [
        'Le teredini, molluschi che mangiano il legno, hanno bucato gli scafi fino a ridurli a favi. Gli uomini pompano giorno e notte, e svuotano l’acqua con pentole e calderoni. Il 25 giugno 1503 arena le sue ultime due navi sulla spiaggia di una baia della Giamaica, una accanto all’altra.',
        'Qui non passa mai una nave. Diego Méndez parte per Hispaniola in canoa, attraverso 200 km di mare aperto. Sulla spiaggia metà degli uomini si ammutina. I Taino li nutrono da mesi, e ora ne hanno abbastanza.',
      ],
      quest:
        '**Trova la baia di Santa Gloria**, a metà della costa nord della Giamaica.',
      hint: 'È a ovest di Ocho Rios, nella parrocchia che porta il nome di sant’Anna.',
      outcome: [
        'Colombo ha un almanacco che annuncia un’eclissi di Luna per il 29 febbraio 1504. Riunisce i capi: il suo Dio è adirato e toglierà loro la Luna. Quando diventa scura e rossa, accorrono con del cibo e lo supplicano di pregare per loro.',
        'Méndez ha raggiunto Hispaniola, ma il governatore Ovando lo fa aspettare mesi. Solo dopo un anno arrivano i soccorsi. Dei 147 uomini partiti dalla Spagna, 110 sono ancora vivi.',
      ],
      place:
        'Quasi certo: la Spagna fondò qui la sua prima città in Giamaica nel 1509. Le due navi sono state cercate, senza trovarle.',
    },
    valladolid: {
      name: 'Valladolid, Spagna',
      title: 'Valladolid',
      source: '20 maggio 1506',
      summary:
        'Muore in Spagna, chiedendo ancora tutto ciò che gli era stato promesso.',
      story: [
        'È tornato nel novembre del 1504. Tre settimane dopo è morta la regina Isabella, che aveva creduto in lui. Ora segue il re Ferdinando di città in città su una mula, malato di dolori alle articolazioni, e chiede i titoli promessi.',
        'Il re è cortese, e non gli dà nulla. La Spagna non ha più bisogno di lui.',
      ],
      quest:
        '**Trova Valladolid**, dove soggiorna la corte, nel cuore della Vecchia Castiglia.',
      hint: 'È sul fiume Pisuerga, circa 160 km a nord-ovest di Madrid.',
      outcome: [
        'Muore qui il 20 maggio 1506, a circa 54 anni. Per quanto si sa, credeva ancora di essere stato in Asia.',
        'Il suo corpo continuò a viaggiare: a Siviglia, a Santo Domingo, all’Avana e di nuovo a Siviglia. I test del DNA sostengono che delle ossa nella sua cattedrale siano le sue. Santo Domingo dice di averlo anche lei.',
      ],
      place:
        'Certo: il suo ultimo testamento fu firmato qui il giorno prima. Non si sa in quale casa morì.',
    },
  },
}
