import type { ScenarioTexts } from '../scenario.ts'
import type { MozartStop } from './stops.ts'

export const it: ScenarioTexts<MozartStop> = {
  title: 'I Mozart in viaggio',
  dates: '1763–1766',
  summary:
    'Attraversa l’Europa in carrozza con Wolfgang, sette anni, e la sorella Nannerl, undici, di corte in corte, fino a Parigi, Londra e L’Aia.',
  intro: [
    'Nel giugno 1763 un musicista di Salisburgo fa salire la famiglia su una carrozza. Leopold Mozart vuole mostrare all’Europa i suoi due figli: Nannerl, undici anni, che suona il clavicembalo come un maestro, e Wolfgang, sette, che già compone.',
    'Resteranno via quasi tre anni e mezzo. Viaggia con loro di corte in corte: leggi ogni parte della storia, trova sulla mappa dove ti porta e guarda crescere il percorso.',
    'Conosciamo il viaggio dalle lettere di Leopold, dai ricordi di Nannerl e dai giornali dell’epoca. La musica che senti è dello stesso Wolfgang: piccoli pezzi dal quaderno di musica di Nannerl, dove furono annotate le sue prime opere, e passi delle sinfonie composte lungo la strada.',
  ],
  ending: [
    'Il viaggio rese famoso Wolfgang, che imparò dai migliori musicisti d’Europa. Viaggerà per gran parte della vita, e lascerà più di 800 opere quando morirà a Vienna nel 1791, a soli 35 anni.',
    'Per Nannerl i viaggi finirono molto prima. Quando Leopold porta Wolfgang in Italia, nel 1769, lei ha 18 anni: troppo grande per una bambina prodigio, deve restare a casa. Insegnerà il pianoforte, ed è grazie ai suoi ricordi che conosciamo così bene questa storia.',
    'Anche lei componeva. «Mi stupisce che tu sappia comporre così bene», le scrive Wolfgang di una canzone oggi perduta. A lungo si credette che di suo non fosse rimasto nulla. Nel 2026 una biblioteca di New York ha mostrato la fine di una sua piccola opera, l’unica conosciuta, che era stata scambiata per una del fratello.',
  ],
  stops: {
    salzburg: {
      name: 'Salisburgo, Austria',
      title: 'Salisburgo',
      source: '9 giugno 1763',
      summary:
        'Leopold Mozart parte con la moglie e i due figli, dotatissimi, per presentarli alle corti d’Europa.',
      story: [
        'Nannerl aveva sette anni quando il padre cominciò a darle lezioni. Il fratellino di tre anni si sedeva alla tastiera dopo di lei e cercava le note che suonano bene insieme. A cinque anni inventava già pezzi suoi.',
        'Lo scorso autunno i bambini hanno suonato a Vienna per l’imperatrice Maria Teresa. Wolfgang le è saltato in grembo e l’ha baciata. Ora Leopold progetta qualcosa di più audace: arrivare fino a Parigi, passando per tutte le corti disposte ad ascoltare.',
      ],
      quest:
        '**Trova Salisburgo**, la città dei Mozart, sul bordo settentrionale delle Alpi.',
      hint: 'È in Austria, proprio al confine con la Germania, circa 115 km a est di Monaco di Baviera.',
      outcome: [
        'La famiglia abita al terzo piano di una casa della Getreidegasse, una via stretta del centro storico. Wolfgang è nato lì. Il padrone di casa, il mercante Lorenz Hagenauer, presta loro denaro per il viaggio e riceverà la maggior parte delle lettere di Leopold.',
        'Il 9 giugno 1763 partono: Leopold, la moglie Anna Maria, Nannerl e Wolfgang. Il quaderno di Nannerl viaggia con loro. Ha ancora pagine bianche.',
      ],
      place:
        'Certo: la casa dove nacque Wolfgang esiste ancora, al numero 9 della Getreidegasse, ed è un museo dal 1880.',
    },
    wasserburg: {
      name: 'Wasserburg am Inn, Germania',
      title: 'Wasserburg',
      source: 'Giugno 1763',
      summary:
        'Si rompe una ruota della carrozza. Per passare il tempo, Wolfgang prova per la prima volta i pedali di un organo da chiesa.',
      story: [
        'Il grande viaggio comincia male. Non sono andati lontano quando si rompe una ruota della carrozza, e la riparazione richiede un giorno intero.',
        'Che cosa fanno dei musicisti quando si annoiano? Vanno a vedere l’organo della chiesa. Leopold spiega a Wolfgang a che cosa servono i pedali.',
      ],
      quest:
        '**Trova Wasserburg**, una vecchia città quasi circondata da un’ansa del fiume Inn, sulla strada per Monaco di Baviera.',
      hint: 'È in Baviera, circa 50 km a est di Monaco, venendo da Salisburgo.',
      outcome: [
        'Wolfgang scosta lo sgabello, perché da seduto ha le gambe troppo corte, e suona in piedi, premendo i pedali «come se si esercitasse da mesi». Tutti restano stupiti, scrive Leopold.',
        'Da allora suona l’organo ovunque ne trovi uno. Lo ammirano per questo, dice il padre, ancora più che al clavicembalo.',
      ],
      place:
        'Certo: lo racconta Leopold in una lettera. Il fiume circonda ancora la città vecchia, e nell’immagine si vede bene.',
    },
    nymphenburg: {
      name: 'Castello di Nymphenburg, Monaco di Baviera, Germania',
      title: 'Nymphenburg',
      source: '12 giugno 1763',
      summary:
        'I bambini suonano per l’elettore di Baviera nel suo palazzo estivo, e Wolfgang esegue un concerto per violino.',
      story: [
        'È estate, e i principi non sono nelle capitali. Vanno a caccia e danno feste nei loro palazzi di campagna, quindi è lì che vanno i Mozart.',
        'Il 12 giugno arrivano a Monaco e vanno subito dall’elettore di Baviera. Il principe di Zweibrücken mette una buona parola per loro.',
      ],
      quest:
        '**Trova Nymphenburg**, la residenza estiva dei sovrani di Baviera, con i suoi lunghi canali, ai margini di Monaco.',
      hint: 'È nell’ovest di Monaco di Baviera, la più grande città della Germania meridionale.',
      outcome: [
        'Suonano per l’elettore più volte. Wolfgang esegue un concerto al violino e inventa i passi solistici «di testa sua». Due serate rendono metà di quanto Leopold guadagna in un anno.',
        'Ad Augusta, la città natale di Leopold, ci sono tre concerti. Sua madre non viene a nessuno: hanno litigato.',
      ],
      place:
        'Certo: il palazzo c’è ancora, con il parco e i canali, e le lettere di Leopold raccontano la visita.',
    },
    schwetzingen: {
      name: 'Schwetzingen, Germania',
      title: 'Schwetzingen',
      source: '18 luglio 1763',
      summary:
        'Quattro ore di musica nel palazzo dell’elettore palatino, con quella che Leopold chiama la migliore orchestra della Germania.',
      story: [
        'Le giornate in carrozza sono lunghe. Per passare il tempo Wolfgang inventa un paese: il regno di Rücken, dove vivono solo bambini e lui è il re. Gli dà delle leggi e ne fa disegnare la mappa da un servitore.',
        'Li aspetta la corte estiva di Karl Theodor, un elettore che ama la musica più di ogni altra cosa e mantiene un’orchestra famosa.',
      ],
      quest:
        '**Trova Schwetzingen**, un palazzo con un enorme giardino rotondo, nella pianura del Reno.',
      hint: 'È nel sud-ovest della Germania, tra Heidelberg e Mannheim, non lontano dal Reno.',
      outcome: [
        'Il 18 luglio la corte ascolta dalle cinque alle nove di sera. I bambini, scrive Leopold, hanno messo in subbuglio tutta Schwetzingen.',
        'Lui ammira l’orchestra: giovani di buone maniere, «né beoni né giocatori». Non ha bisogno di dire con chi li confronta. Nella vicina Heidelberg Wolfgang suona l’organo così bene che vi scrivono il suo nome.',
      ],
      place:
        'Certo: il palazzo e il giardino ci sono ancora. La scritta sull’organo di Heidelberg è andata perduta.',
    },
    frankfurt: {
      name: 'Francoforte sul Meno, Germania',
      title: 'Francoforte',
      source: 'Agosto 1763',
      summary:
        'Un concerto diventa quattro. Tra il pubblico c’è un ragazzo di quattordici anni: Goethe.',
      story: [
        'A Magonza il sovrano è malato, e a corte non c’è niente da guadagnare. La famiglia dà tre concerti in città e prende una barca che risale il Meno.',
        'Qui non c’è nessun principe, ma ricchi mercanti. Leopold affitta una sala e mette un annuncio. È previsto un solo concerto.',
      ],
      quest:
        '**Trova Francoforte**, la città libera dei mercanti e delle fiere, sul fiume Meno.',
      hint: 'È al centro della Germania occidentale, circa 30 km a est del punto in cui il Meno sfocia nel Reno.',
      outcome: [
        'Saranno quattro. Il bambino, promette il giornale, suonerà con un panno sui tasti come se li vedesse, e dirà il nome di ogni nota che sente, anche di una campana, di un bicchiere o di un orologio.',
        'Tra il pubblico siede un ragazzo di quattordici anni, Johann Wolfgang von Goethe. Da vecchio ricorda ancora «l’omino con la parrucca incipriata e la spada».',
      ],
      place:
        'Certo: si conosce l’annuncio del 30 agosto 1763, che dice persino il nome della sala.',
    },
    aachen: {
      name: 'Aquisgrana, Germania',
      title: 'Aquisgrana',
      source: 'Settembre 1763',
      summary:
        'Una principessa di Prussia bacia i bambini, ma non ha denaro. Leopold rifiuta l’invito a Berlino.',
      story: [
        'Scendono il Reno in barca, per Coblenza e Bonn, fino a Colonia, di cui annotano solo un «duomo sudicio». Ci vorrà ancora più di un secolo per finirlo.',
        'Poi la strada piega a ovest, verso una città di sorgenti calde, dove i potenti vanno a fare i bagni. Tra gli ospiti c’è la principessa Amalia di Prussia, sorella di Federico il Grande. Ama la musica, e compone lei stessa.',
      ],
      quest:
        '**Trova Aquisgrana**, l’antica città di Carlo Magno, nota per le sue sorgenti calde.',
      hint: 'È la città più occidentale della Germania, dove incontra il Belgio e i Paesi Bassi, circa 60 km a ovest di Colonia.',
      outcome: [
        'La principessa è entusiasta e li vuole a Berlino. Leopold dice di no. «Non ha denaro», spiega in una lettera.',
        'Se i baci dati ai bambini, soprattutto a Wolfgang, fossero stati monete d’oro, continua, vivrebbero bene. Ma né l’oste né il mastro di posta si pagano con i baci.',
      ],
      place:
        'Certo: lo racconta la lettera di Leopold. Ci si bagna ancora nelle sorgenti calde.',
    },
    brussels: {
      name: 'Bruxelles, Belgio',
      title: 'Bruxelles',
      source: 'Ottobre e novembre 1763',
      summary:
        'Settimane ad aspettare un principe che preferisce la caccia. Wolfgang ne approfitta per comporre.',
      story: [
        'Il 5 ottobre raggiungono la capitale dei Paesi Bassi austriaci. La governa il principe Carlo di Lorena, cognato dell’imperatrice. Leopold spera di suonare davanti a lui e non osa ripartire.',
        'Aspetta una settimana dopo l’altra. La locanda non è a buon mercato. Il principe, si lamenta, non fa che cacciare, mangiare e bere.',
      ],
      quest:
        '**Trova Bruxelles**, allora sede del governatore austriaco, oggi capitale del Belgio.',
      hint: 'È al centro del Belgio, circa 45 km a sud di Anversa.',
      outcome: [
        'A Wolfgang non dispiace. Il 14 ottobre finisce un vivace pezzo per clavicembalo, un Allegro in do. Aprirà la prima opera che farà stampare.',
        'Il 7 novembre il principe finalmente viene, ed è un gran concerto. Una settimana dopo sono sulla strada per Parigi.',
      ],
      place:
        'Certo: ci sono lettere di Leopold scritte da qui, e il pezzo porta la sua data.',
    },
    versailles: {
      name: 'Versailles, Francia',
      title: 'Versailles',
      source: 'Novembre 1763 – aprile 1764',
      summary:
        'Alla cena di Capodanno Wolfgang sta in piedi accanto alla regina, e viene stampata la sua prima musica.',
      story: [
        'Parigi! Arrivano il 18 novembre con molte lettere di presentazione. Una sola serve a qualcosa, dice Leopold: quella per Melchior Grimm, uno scrittore tedesco che conosce tutti. È lui ad aprire ogni porta.',
        'La vigilia di Natale vanno a corte per due settimane. Madame de Pompadour fa mettere Wolfgang in piedi su un tavolo davanti a sé. Lui vuole baciarla, e lei si scosta. «Chi è questa che non vuole baciarmi?» chiede. «L’imperatrice mi ha baciato!»',
      ],
      quest:
        '**Trova Versailles**, il palazzo di re Luigi XV, con i suoi giardini senza fine, alle porte di Parigi.',
      hint: 'È circa 17 km a sud-ovest del centro di Parigi.',
      outcome: [
        'A Capodanno la famiglia viene introdotta alla cena reale. Wolfgang sta accanto alla regina Maria, che è cresciuta parlando tedesco. Lei chiacchiera con lui, gli dà dei dolci e traduce per il re.',
        'Tornati a Parigi danno due concerti, e quattro sonate vengono stampate come opera di un bambino di sette anni. Ci scappa un errore. Leopold si consola: almeno prova che le ha scritte Wolfgang.',
      ],
      place:
        'Certo: ne parlano molte lettere e ricordi. Mettiamo la tappa a Versailles. La famiglia alloggiò soprattutto a Parigi, quindi vale anche un clic lì.',
    },
    calais: {
      name: 'Calais, Francia',
      title: 'Calais',
      source: 'Aprile 1764',
      summary:
        'La famiglia vede il mare, passa in Inghilterra su una piccola barca e soffre molto il mal di mare.',
      story: [
        'Londra non era prevista. Ma a Parigi tutti dicono a Leopold la stessa cosa: gli inglesi amano i musicisti stranieri, e li pagano bene.',
        'Il 10 aprile partono. Finalmente arrivano al mare. Nannerl scrive nel diario «come il mare scappa via e poi ritorna».',
      ],
      quest:
        '**Trova Calais**, il porto dove il mare tra Francia e Inghilterra è più stretto.',
      hint: 'È sulla punta settentrionale della Francia, di fronte a Dover, circa 235 km a nord di Parigi.',
      outcome: [
        'Ha visto la marea: Salisburgo è lontana da ogni mare. Il battello postale è strapieno, così Leopold ne noleggia uno piccolo tutto per loro.',
        'Per lo stomaco non è una buona idea. Hanno tutti un terribile mal di mare. Da Dover proseguono per Londra.',
      ],
      place:
        'Certo: ne parlano sia il diario di Nannerl sia le lettere di Leopold.',
    },
    london: {
      name: 'Londra, Inghilterra',
      title: 'Londra',
      source: 'Aprile 1764 – luglio 1765',
      summary:
        'Quindici mesi con un re gentile, un amico di nome Bach, l’esame di uno studioso e la prima sinfonia di Wolfgang.',
      story: [
        'Quattro giorni dopo l’arrivo suonano per re Giorgio III e la regina Carlotta. Qualche settimana dopo la carrozza reale li incrocia nel parco. Il re si sporge dal finestrino, sorridente, e saluta Wolfgang con un cenno.',
        'Il maestro di musica della regina è Johann Christian Bach, un figlio del grande Bach. Prende Wolfgang sulle ginocchia, e insieme suonano una sonata, una battuta ciascuno a turno. Chi non guardava, dice Nannerl, avrebbe creduto che suonasse una persona sola.',
      ],
      quest:
        '**Trova Londra**, la più grande città d’Europa a quel tempo, sul Tamigi.',
      hint: 'È nel sud-est dell’Inghilterra, a circa 60 km dalla foce del Tamigi.',
      outcome: [
        'D’estate Leopold si ammala gravemente. Si trasferiscono in una casa tranquilla a Chelsea, dove nessuno può toccare uno strumento. Così Wolfgang, a otto anni, scrive una sinfonia, con Nannerl accanto. «Ricordami di dare qualcosa di davvero bello al corno», le dice.',
        'Uno studioso, Daines Barrington, verifica se è davvero un bambino. Wolfgang legge a prima vista una musica difficile e inventa un’aria di furore. Poi entra un gatto. Lui lascia subito il clavicembalo e non torna per un bel po’. Barrington è convinto.',
      ],
      place:
        'Certo: la casa dove forse scrisse la sinfonia è ancora al 180 di Ebury Street, e una targa lo ricorda. L’immagine è presa lì. Vale un clic in qualunque punto del centro.',
    },
    hague: {
      name: 'L’Aia, Paesi Bassi',
      title: 'L’Aia',
      source: 'Settembre 1765 – marzo 1766',
      summary:
        'Nannerl rischia di morire di febbre, poi si ammala Wolfgang. Continua a comporre a letto.',
      story: [
        'Leopold vuole tornare a casa. Ma un inviato lo prega di venire in Olanda, dove una principessa, sorella del giovane principe d’Orange, desidera ascoltare i bambini. A Lilla la malattia li trattiene per quattro settimane.',
        'Arrivano l’11 settembre. Nannerl ha un raffreddore, che diventa una febbre pericolosa. In ottobre riceve gli ultimi sacramenti. I genitori, accanto al letto, le parlano della morte, mentre Wolfgang fa musica nella stanza vicina.',
      ],
      quest:
        '**Trova L’Aia**, dove si trova la corte dei principi d’Orange, vicino alla costa dell’Olanda.',
      hint: 'È nell’ovest dei Paesi Bassi, sul mare del Nord, circa 50 km a sud-ovest di Amsterdam.',
      outcome: [
        'Un medico mandato dalla principessa cambia la cura, e Nannerl vive. È appena in piedi quando si ammala Wolfgang, per settimane. Si fa mettere un’asse di traverso sul letto per poter scrivere. La sua quinta sinfonia è di quei mesi.',
        'Nel marzo 1766 il principe compie diciotto anni. Per la festa Wolfgang scrive un allegro miscuglio di melodie, con i corni e una finta cornamusa. Finisce con la canzone che tutto il paese fischietta, il Wilhelmus, oggi inno nazionale.',
      ],
      place:
        'Certo: le lettere, i giornali e la musica stampata nominano tutti la città.',
    },
    haarlem: {
      name: 'Haarlem, Paesi Bassi',
      title: 'Haarlem',
      source: 'Primavera 1766',
      summary:
        'Wolfgang, dieci anni, è invitato a suonare uno dei più grandi organi del mondo.',
      story: [
        'È Quaresima, e ad Amsterdam ogni divertimento è vietato. I Mozart possono suonare lo stesso: i doni di questi bambini, decidono le autorità, servono alla gloria di Dio.',
        'Poi uno stampatore porta un regalo a Leopold: il suo stesso libro su come si suona il violino, in olandese. L’organista che lo accompagna ha un invito per Wolfgang.',
      ],
      quest:
        '**Trova Haarlem**, la cui grande chiesa ha uno degli organi più famosi del mondo, poco a ovest di Amsterdam.',
      hint: 'È nell’ovest dei Paesi Bassi, circa 18 km a ovest di Amsterdam, vicino alle dune.',
      outcome: [
        'Il giorno dopo Wolfgang, dieci anni compiuti a gennaio, suona l’organo di San Bavone. Quando fu finito, nel 1738, era il più grande del mondo.',
        'Händel lo suonò prima di lui, e Mendelssohn dopo. Melville lo cita persino in «Moby Dick»: le ossa nella bocca di una balena gli ricordano le sue mille canne. Lo si può ancora ascoltare nei concerti.',
      ],
      place:
        'Certo: la chiesa sorge in mezzo alla città vecchia, al centro dell’immagine. La melodia che senti è il Wilhelmus.',
    },
    dijon: {
      name: 'Digione, Francia',
      title: 'Digione',
      source: 'Luglio 1766',
      summary:
        'Sulla via del ritorno i bambini suonano con un’orchestra locale. Leopold ha una parola per ogni musicista.',
      story: [
        'Passando per Bruxelles tornano a Parigi. Grimm trova che entrambi abbiano fatto grandi progressi. Nessuno, scrive, suona il clavicembalo con più brillantezza di Nannerl, tranne il fratello.',
        'Ma un prodigio visto due volte non è più tanto un prodigio. In luglio prendono la via di casa, con una deviazione: il principe di Condé li ha invitati dove si riuniscono gli stati della sua provincia.',
      ],
      quest: '**Trova Digione**, l’antica capitale dei duchi di Borgogna.',
      hint: 'È nella Francia orientale, circa 260 km a sud-est di Parigi e 175 km a nord di Lione.',
      outcome: [
        'Il 19 luglio danno un concerto con musicisti della città. Leopold annota che cosa ne pensa: «molto mediocre», «un misero italiano, detestabile», «asini tutti», «uno strimpellatore», «marcio».',
        'A Lione restano un mese. Un mercante ha uno scherzo preferito: Wolfgang deve cantargli una canzone italiana con gli occhiali sul naso.',
      ],
      place:
        'Certo: gli appunti di Leopold danno la città, il giorno e i musicisti.',
    },
    geneva: {
      name: 'Ginevra, Svizzera',
      title: 'Ginevra',
      source: 'Agosto 1766',
      summary:
        'Un compositore scrive un pezzo difficilissimo per mettere alla prova Wolfgang, e lo sorprende a inventare ciò che non sa suonare.',
      story: [
        'Leopold è tentato di proseguire dritto verso l’Italia. «Il nostro interesse e l’amore per i viaggi» lo spingono. Ma ha promesso di tornare a casa, e mantiene la parola.',
        'Così prendono la via più breve, per la Svizzera, fino a una città in fondo a un grande lago. È in agitazione, e Leopold trova tutto in disordine.',
      ],
      quest:
        '**Trova Ginevra**, dove il Rodano esce dal più grande lago delle Alpi.',
      hint: 'È sulla punta sud-occidentale della Svizzera, quasi circondata dalla Francia, circa 110 km a nord-est di Lione.',
      outcome: [
        'I bambini danno due concerti. Un giovane compositore di Liegi, André Grétry, scrive per Wolfgang un Allegro più difficile che può. Il bambino lo suona senza fermarsi, e tutti gridano al miracolo.',
        'Tutti tranne Grétry. Molti anni dopo racconta perché: dove era troppo difficile, Wolfgang aveva semplicemente suonato qualcos’altro che ci stava bene.',
      ],
      place:
        'Certo: Grétry racconta la visita nelle sue memorie. Se la cerchi nel libro di Jahn, la traduzione inglese dice «Ghent», Gand. È un errore: in tedesco Ginevra si chiama «Genf».',
    },
    zurich: {
      name: 'Zurigo, Svizzera',
      title: 'Zurigo',
      source: 'Settembre e ottobre 1766',
      summary:
        'Due settimane con la famiglia di un poeta, che regala loro i suoi libri e li lascia partire a malincuore.',
      story: [
        'A Losanna vogliono solo passare. Ma persone di rango li pregano di restare, e restano cinque giorni. A Berna è una settimana.',
        'Poi arrivano in una città su un altro lago, dove li aspetta un pittore e poeta letto in tutta Europa: Salomon Gessner.',
      ],
      quest: '**Trova Zurigo**, all’estremità nord di un lago lungo e stretto.',
      hint: 'È nel nord della Svizzera, circa 95 km a nord-est di Berna.',
      outcome: [
        'Restano due settimane, e l’addio è duro per tutti. Gessner regala loro le sue opere e scrive all’inizio: «Possano essere felici quanto è straordinario il loro merito!»',
        'Parla di entrambi i bambini, «onore del loro paese e ammirazione del mondo».',
      ],
      place:
        'Certo: la dedica di Gessner ci è giunta, anche se la data stampata nel libro di Jahn, il 3 agosto, non può essere giusta. Allora erano a Lione.',
    },
    donaueschingen: {
      name: 'Donaueschingen, Germania',
      title: 'Donaueschingen',
      source: 'Ottobre 1766',
      summary:
        'Dodici giorni di musica, ogni sera dalle cinque alle nove, per un principe che piange quando partono.',
      story: [
        'È arrivato l’autunno. Per Winterthur e Sciaffusa, oltre il Reno, tornano in terra tedesca.',
        'Il principe Joseph Wenzel di Fürstenberg, che ama la musica, li aspetta nella sua piccola città.',
      ],
      quest:
        '**Trova Donaueschingen**, la piccola città dei principi di Fürstenberg, dove nasce il Danubio.',
      hint: 'È nel sud-ovest della Germania, ai margini della Foresta Nera, circa 30 km a nord di Sciaffusa.',
      outcome: [
        'Restano dodici giorni e suonano ogni sera dalle cinque alle nove, sempre qualcosa di nuovo. C’è anche il miscuglio di melodie dell’Aia.',
        'Quando partono, il principe piange. A Biberach Wolfgang gareggia all’organo con un altro bambino, di due anni più grande. Non vince nessuno, e tutti e due diventano più famosi.',
      ],
      place:
        'Certo: Leopold parla dei dodici giorni. Il palazzo è ancora dei principi di Fürstenberg, che ci abitano.',
    },
    home: {
      name: 'Salisburgo, Austria',
      title: 'A casa',
      source: '29 novembre 1766',
      summary:
        'Dopo quasi tre anni e mezzo la famiglia torna nel suo piccolo appartamento, con un baule pieno di regali.',
      story: [
        'Un’ultima corte, a Monaco di Baviera. A cena Wolfgang siede accanto all’elettore, che gli canticchia qualche battuta. Prima che il pasto finisca, ne ha scritto un pezzo a matita. Poi si ammala di nuovo.',
        'Ha nostalgia di casa da tempo. Una mattina, durante il viaggio, si svegliò in lacrime perché gli mancavano gli amici, e li nominò uno per uno.',
      ],
      quest:
        '**Trova la strada di casa**, fino alla città dove il viaggio è cominciato.',
      hint: 'La conosci già: sul bordo settentrionale delle Alpi, appena oltre il confine austriaco, circa 115 km a est di Monaco.',
      outcome: [
        'Il 29 novembre 1766 la carrozza si ferma nella Getreidegasse. Wolfgang aveva sette anni alla partenza e ne ha quasi undici. Nannerl ne ha quindici. I soli regali, calcola un monaco, valgono 12.000 fiorini, più di trent’anni della paga di Leopold. Pensa che il viaggio sia costato ancora di più.',
        'Pochi giorni dopo si suona in duomo una sinfonia di Wolfgang. L’arcivescovo non crede che sia sua: non è, dice, abbastanza brutta per essere di un bambino.',
      ],
      place:
        'Certo: è la stessa casa dell’inizio. La famiglia vi abitò fino al 1773.',
    },
  },
}
