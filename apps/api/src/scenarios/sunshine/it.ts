import type { ScenarioTexts } from '../scenario.ts'
import type { SunshineStop } from './stops.ts'

export const it: ScenarioTexts<SunshineStop> = {
  title: 'The Eternal Sunshine Tour',
  dates: '6 giugno – 1º settembre 2026',
  summary:
    'Segui Ariana Grande nel suo primo tour in sette anni: 41 concerti in dieci città, dalla California al Tamigi.',
  intro: [
    'Nel giugno 2026 Ariana Grande torna in tour, per la prima volta in sette anni. Nel frattempo ha pubblicato due album e ha interpretato Glinda nei due film di «Wicked».',
    'Il tour porta il nome del suo album «Eternal Sunshine», che deve il suo al film «Eternal Sunshine of the Spotless Mind». Lì le persone si fanno cancellare i ricordi dolorosi. Anche sul palco si racconta una storia tra una canzone e l’altra: una donna sta per dimenticare tutto, e deve decidere se lo vuole davvero.',
    'Trova le dieci città, una dopo l’altra. Il colore del percorso cambia con il Paese in cui porta. Le città, le sale e le date sono note. Come tutti abbiano viaggiato dall’una all’altra non si racconta, quindi le linee uniscono semplicemente le città in ordine.',
  ],
  ending: [
    'Dopo 41 concerti sono stati venduti 638.000 biglietti, per quasi 108 milioni di dollari. Solo le dieci serate di Londra hanno riunito 179.000 persone.',
    'Aveva annunciato questo tour come un ultimo grande saluto: per molto tempo vuole recitare invece di cantare in tour. Nel dicembre 2026 sono usciti un film del concerto e un altro su come è nato.',
    'E la donna della storia? Nell’ultimo video tra le canzoni fa a pezzi la macchina. Si tiene i suoi ricordi, anche quelli brutti.',
  ],
  travellers: ['Stati Uniti', 'Canada', 'Inghilterra'],
  stops: {
    oakland: {
      name: 'Oakland, Stati Uniti',
      title: 'Oakland',
      source: '6, 9 e 10 giugno · Oakland Arena',
      summary:
        'Il primo concerto in sette anni: chiede silenzio e costruisce un coro con la propria voce.',
      story: [
        'Tutto comincia nel nord della California. Nessuno canta prima di lei: sugli schermi un orologio fa il conto alla rovescia degli ultimi quindici minuti.',
        'Molti portano orecchie da coniglio, come lei sulla copertina di un album, o la bacchetta di una strega buona.',
      ],
      quest: '**Trova Oakland**, un grande porto della California.',
      hint: 'È sulla riva orientale della baia di San Francisco, proprio di fronte a San Francisco.',
      outcome: [
        'Apre con «Yes, And?». Una ventina di minuti dopo chiede a migliaia di persone che urlano di fare silenzio, e loro lo fanno. Con una loop station registra una linea sull’altra, finché comincia «Eternal Sunshine».',
        'Una canzone ha solo una settimana: «Hate That I Made You Love Me». Sua madre è in sala, accolta anche lei come una star.',
      ],
      place: 'Certo: tutti e tre i concerti si sono tenuti all’Oakland Arena.',
    },
    'los-angeles': {
      name: 'Los Angeles, Stati Uniti',
      title: 'Los Angeles',
      source: '13–20 giugno · Crypto.com Arena e Kia Forum',
      summary:
        'Cinque concerti in due sale. Nella seconda svela le canzoni del suo prossimo album.',
      story: [
        'Il tour scende verso sud, nella città degli studi cinematografici. Qui i concerti sono cinque, in due sale diverse.',
        'Un milione di persone aveva cercato di comprare i biglietti per questa città e per la precedente.',
      ],
      quest: '**Trova Los Angeles**, la più grande città della California.',
      hint: 'È sulla costa del Pacifico, nel sud dello Stato, a circa 200 km dal confine con il Messico.',
      outcome: [
        'Le prime due serate sono in centro, alla Crypto.com Arena. Per le altre tre lo spettacolo passa al Kia Forum di Inglewood, una piccola città a sé, proprio accanto.',
        '«Thank U, Next» diventa un pigiama party con i suoi ballerini su un divano. Al Forum mostra anche i titoli di tutte le canzoni di «Petal», il suo prossimo album.',
      ],
      place:
        'Certo. I manifesti dicevano Los Angeles per entrambe le sale, quindi qui sono una sola tappa.',
    },
    austin: {
      name: 'Austin, Stati Uniti',
      title: 'Austin',
      source: '24, 26 e 27 giugno · Moody Center',
      summary:
        'Gli unici concerti in Texas. Il giorno del secondo compie 33 anni.',
      story: [
        'Dal Pacifico il percorso si spinge molto all’interno, fino all’unica città del Texas in programma.',
        'Canta il 24, il 26 e il 27 giugno. Il giorno di mezzo è il suo compleanno: compie 33 anni. I fan cominciano a festeggiare due giorni prima.',
      ],
      quest: '**Trova Austin**, la capitale del Texas.',
      hint: 'È nel centro dello Stato, sul fiume Colorado del Texas, tra Dallas e San Antonio.',
      outcome: [
        'Sul palco c’è una casa in rovina, e le fiamme corrono sul pavimento e sugli schermi. Per «The Boy Is Mine» appare con una maschera da gatto e fa schioccare una frusta.',
        'Poi chiede di nuovo silenzio. «Migliaia di persone hanno subito obbedito», scrive il giornale locale.',
      ],
      place: 'Certo: tutti e tre i concerti si sono tenuti al Moody Center.',
    },
    sunrise: {
      name: 'Sunrise, Stati Uniti',
      title: 'Sunrise',
      source: '30 giugno, 2 e 3 luglio · Amerant Bank Arena',
      summary:
        'Quasi a casa: qui ha cantato per la prima volta in un palazzetto, a otto anni.',
      story: [
        'La Florida è casa sua: è cresciuta a Boca Raton, a soli 30 km circa da qui.',
        'La sala non è nella famosa città sul mare, ma in un sobborgo dal nome azzeccato, al margine di un’enorme palude, le Everglades.',
      ],
      quest: '**Trova Sunrise**, una piccola città nel sud della Florida.',
      hint: 'È a nord di Miami e nell’entroterra di Fort Lauderdale, dove finiscono le case e cominciano le Everglades.',
      outcome: [
        '«La prima volta che ho cantato in un palazzetto è stata qui», racconta al pubblico. Aveva otto anni, ed era l’inno nazionale prima di una partita dei Panthers.',
        'Alla fine, durante «Supernatural», un raggio di luce la solleva fino al tetto. Poi i nomi di tutti quelli che hanno lavorato allo spettacolo scorrono sugli schermi, come dopo un film.',
      ],
      place:
        'Certo: tutti e tre i concerti si sono tenuti in questa sala, che aveva un altro nome quando lei era bambina.',
    },
    atlanta: {
      name: 'Atlanta, Stati Uniti',
      title: 'Atlanta',
      source: '6, 8 e 9 luglio · State Farm Arena',
      summary:
        'I suoi primi concerti qui dal 2019, e una canzone che mancava da undici anni.',
      story: [
        'Il percorso piega verso nord, nella più grande città della Georgia. Ci ha cantato per l’ultima volta nel novembre 2019.',
        'Ogni serata comincia puntuale e dura circa due ore, con 23 canzoni da quasi tutti i suoi album.',
      ],
      quest: '**Trova Atlanta**, la capitale dello Stato della Georgia.',
      hint: 'È lontana dal mare, a sud dei monti Appalachi, circa 230 km a est di Birmingham, in Alabama.',
      outcome: [
        'Le grida più forti sono forse per «Honeymoon Avenue», dal suo primo album. Non faceva parte di un tour dal 2015.',
        'In varie canzoni sale nel registro di fischio, più in alto di dove arriva la maggior parte delle voci.',
      ],
      place:
        'Certo: tutti e tre i concerti si sono tenuti alla State Farm Arena.',
    },
    'new-york': {
      name: 'New York, Stati Uniti',
      title: 'New York',
      source: '13–19 luglio · Barclays Center',
      summary:
        'Cinque serate a Brooklyn, un ospite che esce dalla casa e una canzone senza band.',
      story: [
        'Ora il percorso segue la costa atlantica verso nord. Sono previsti cinque concerti nella stessa sala, a Brooklyn.',
        'Cominciano con un giorno di ritardo: ci sono problemi di produzione, e la serata del 12 luglio deve aspettare fino al 14.',
      ],
      quest: '**Trova New York**, la più grande città degli Stati Uniti.',
      hint: 'È dove il fiume Hudson sfocia nell’Atlantico, in parte su isole, tra Filadelfia e Boston.',
      outcome: [
        'La terza sera si apre la porta della casa sul palco ed esce Ty Dolla $ign. Cantano «Safety Net», che hanno registrato insieme nel 2020.',
        'L’ultima sera la tecnica si guasta. Canta «Be Alright» senza alcuno strumento.',
      ],
      place:
        'Certo: tutti e cinque i concerti si sono tenuti al Barclays Center di Brooklyn, uno dei cinque distretti della città.',
    },
    boston: {
      name: 'Boston, Stati Uniti',
      title: 'Boston',
      source: '23, 25 e 26 luglio · TD Garden',
      summary:
        'La casa in rovina sul palco si copre di fiori, e una vecchia canzone torna per una sera.',
      story: [
        'Di nuovo due concerti vanno spostati di un giorno o due per colpa della produzione.',
        'Il palco è complicato: una casa intera, con una scala e una camera da letto di sopra, che cambia nel corso della serata.',
      ],
      quest: '**Trova Boston**, la più grande città del New England.',
      hint: 'È sulla costa del Massachusetts, in una baia a circa 300 km a nord-est di New York.',
      outcome: [
        'La rovina si copre a poco a poco di fiori e foglie. Per «Imperfect for You» canta dalla camera di sopra. È bellissimo, scrive una critica, ma lontano dal pubblico.',
        'Il 25 c’è una sorpresa: «Sweetener», la canzone che ha dato il nome al suo tour precedente, con la sola voce.',
      ],
      place: 'Certo: tutti e tre i concerti si sono tenuti al TD Garden.',
    },
    montreal: {
      name: 'Montréal, Canada',
      title: 'Montréal',
      source: '28, 30 e 31 luglio · Centre Bell',
      summary:
        'L’unica città del Canada, e la prima a sentire il nuovo album, ore prima del resto del mondo.',
      story: [
        'Per la prima volta il tour lascia gli Stati Uniti. È l’unica città del Canada in cui canta.',
        'E sono giorni speciali: il suo ottavo album, «Petal», esce a mezzanotte, dopo il secondo concerto.',
      ],
      quest: '**Trova Montréal**, la più grande città del Québec.',
      hint: 'È su un’isola del fiume San Lorenzo, a circa 60 km a nord del confine con gli Stati Uniti.',
      outcome: [
        'Qualche ora prima ne canta «Like I Do», che nessuno ha ancora sentito. «Non c’è nessun altro posto, e nessun altro con cui preferirei essere», dice in sostanza.',
        'Lascia scegliere anche i fan, guardando i titoli sui loro telefoni. Esce «Sometimes», del 2016. Ride perché non si ricorda come fa, e il pubblico la aiuta.',
      ],
      place: 'Certo: tutti e tre i concerti si sono tenuti al Centre Bell.',
    },
    chicago: {
      name: 'Chicago, Stati Uniti',
      title: 'Chicago',
      source: '3, 5 e 6 agosto · United Center',
      summary:
        'L’ultima città d’America, dove il pubblico conosce già un album che ha tre giorni.',
      story: [
        'Di nuovo negli Stati Uniti, per gli ultimi tre concerti da questa parte dell’oceano.',
        'Il nuovo album è uscito da tre giorni. Lo spettacolo è cresciuto fino a 26 canzoni.',
      ],
      quest: '**Trova Chicago**, la più grande città del Midwest.',
      hint: 'È su uno dei Grandi Laghi, all’estremità sud-occidentale del lago Michigan.',
      outcome: [
        'I fan contano gli ultimi dieci secondi come se fosse Capodanno. Canta quattro canzoni di «Petal», e la maggior parte del pubblico ne sa già ogni parola.',
        'Con questo finisce l’America: 31 concerti e 459.000 biglietti. Nessuna parte dei suoi tour precedenti aveva incassato tanto.',
      ],
      place: 'Certo: tutti e tre i concerti si sono tenuti allo United Center.',
    },
    london: {
      name: 'Londra, Regno Unito',
      title: 'Londra',
      source: '15 agosto – 1º settembre · The O2 Arena',
      summary:
        'Dieci serate in una sola sala, con l’altra strega di «Wicked» come ospite.',
      story: [
        'L’ultima parte attraversa l’Atlantico. In una sola città tiene dieci concerti, quasi un quarto di tutto il tour.',
        'Due milioni di persone avevano cercato i biglietti, spariti in 15 minuti. Conosce bene la città: ci ha vissuto mentre si girava «Wicked».',
      ],
      quest: '**Trova Londra**, dove finisce il tour.',
      hint: 'È nel sud-est dell’Inghilterra, sul Tamigi, circa 60 km prima che il fiume arrivi al mare.',
      outcome: [
        'La seconda sera sale sul palco Cynthia Erivo, l’altra strega. Cantano «For Good», dal musical, e poi due vecchie canzoni insieme, come Judy Garland e Barbra Streisand in televisione nel 1963.',
        'Il 1º settembre la luce la solleva fino al tetto per l’ultima volta.',
      ],
      place:
        'Certo: tutti e dieci i concerti si sono tenuti a The O2, un’enorme cupola bianca in un’ansa del Tamigi.',
    },
  },
}
