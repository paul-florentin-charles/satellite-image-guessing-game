import type { ScenarioTexts } from '../scenario.ts'
import type { AlexanderStop } from './stops.ts'

export const it: ScenarioTexts<AlexanderStop> = {
  title: 'Alessandro Magno',
  dates: '356–323 a.C.',
  summary:
    'Cavalca con Alessandro dalle sue prime battaglie da ragazzo fino ai confini dell’India, e fino alla sua morte a Babilonia a 32 anni.',
  intro: [
    'Nel 356 a.C. nasce un principe in Macedonia, un regno nel nord della Grecia. Quando muore, prima di compiere 33 anni, governa dall’Adriatico all’Indo, e non ha mai perso una battaglia.',
    'Segui Alessandro per tutto il suo viaggio, più di 20.000 km. Leggi ogni parte della storia, trova sulla mappa dove ti porta e guarda crescere il percorso.',
    'Questa è storia, ma raccontata tardi. I migliori racconti che abbiamo, quelli di Arriano e Plutarco, furono scritti più di 400 anni dopo, a partire da libri di testimoni oggi perduti. Lo ammirano, e non sempre sono d’accordo. Ogni tappa ti dice quanto è sicuro il suo luogo.',
  ],
  ending: [
    'Suo figlio non era ancora nato. In pochi anni i suoi generali si contesero l’impero, che si spezzò in regni dove si parlava greco dall’Egitto all’Afghanistan. Sua madre, sua moglie Rossane e suo figlio furono tutti assassinati.',
    'Il suo corpo fu portato in Egitto, e degli imperatori romani andarono a vederlo ad Alessandria. Da allora la tomba è perduta. Più di cento spedizioni l’hanno cercata.',
    'Alcuni ricordano un genio, altri le città che bruciò e le persone che vendette. Ne discutevano già gli autori antichi.',
  ],
  stops: {
    pella: {
      name: 'Pella, Grecia',
      title: 'Pella',
      source: '356–340 a.C.',
      summary:
        'Alessandro cresce alla corte del padre Filippo, doma il cavallo Bucefalo e ha come maestro Aristotele.',
      story: [
        'Il re Filippo II ha fatto della Macedonia la prima potenza della Grecia. Un giorno un mercante gli offre uno splendido cavallo nero, Bucefalo, che nessuno riesce a montare. Filippo lo rimanda indietro.',
        'Il suo giovane figlio Alessandro ha notato qualcosa: il cavallo ha paura della propria ombra. Lo gira verso il sole, lo accarezza e gli salta in groppa.',
      ],
      quest:
        '**Trova Pella**, la capitale della Macedonia, nella pianura a ovest dell’odierna Salonicco.',
      hint: 'È nel nord della Grecia, circa 40 km a nord-ovest del fondo del golfo Termaico.',
      outcome: [
        '«Figlio mio, cerca un regno alla tua altezza» dice Filippo. «La Macedonia è troppo piccola per te». Bucefalo porterà Alessandro fino in India.',
        'A 13 anni riceve un maestro: Aristotele, il più grande filosofo del suo tempo. Le lezioni si tengono a Mieza, non lontano da qui.',
      ],
      place:
        'Certo: le rovine della città, con il palazzo e i mosaici, si possono visitare. Allora era vicina al mare; da allora i fiumi hanno riempito il golfo.',
    },
    maedi: {
      name: 'Sandanski, Bulgaria',
      title: 'La prima campagna',
      source: '340 a.C., 16 anni',
      summary:
        'Reggente a 16 anni, Alessandro sconfigge i Medi di Tracia e fonda la prima città con il suo nome.',
      story: [
        'Filippo parte per assediare Bisanzio e affida il sigillo reale al figlio. Alessandro ha 16 anni, e governa la Macedonia in sua assenza.',
        'I Medi di Tracia, un popolo delle montagne del nord da non confondere con quelli della Persia, colgono l’occasione e si ribellano. Alessandro non aspetta il padre.',
      ],
      quest:
        '**Trova la terra dei Medi di Tracia**, lungo il corso medio del fiume Strimone, che scende dalle montagne all’Egeo.',
      hint: 'Oggi il fiume si chiama Struma. Cerca nell’angolo sud-ovest della Bulgaria, vicino al confine con la Grecia.',
      outcome: [
        'Li sconfigge, prende la loro città e li scaccia. Vi insedia altra gente, e la chiama Alessandropoli, «la città di Alessandro». È la prima di molte.',
      ],
      place:
        'Si conosce la regione, non la città: non è mai stata trovata. Alcuni archeologi la cercano tra Petrič e Sandanski, dove è stata ripresa questa immagine.',
    },
    chaeronea: {
      name: 'Cheronea, Grecia',
      title: 'Cheronea',
      source: '338 a.C., 18 anni',
      summary:
        'Filippo sconfigge Atene e Tebe. Si dice che Alessandro sia stato il primo a sfondare il Battaglione sacro.',
      story: [
        'Atene e Tebe si uniscono contro Filippo. Il loro reparto migliore è il Battaglione sacro di Tebe, 300 uomini scelti che hanno fama di essere invincibili.',
        'Filippo comanda di persona un’ala dei Macedoni. Suo figlio, 18 anni, combatte sull’altra, di fronte ai Tebani.',
      ],
      quest:
        '**Trova Cheronea**, una piccola città nella pianura tra Delfi e Tebe, sulla strada per la Grecia centrale.',
      hint: 'È in Beozia, circa 100 km a nord-ovest di Atene, non lontano dai piedi del monte Parnaso.',
      outcome: [
        'Dicono che Alessandro sia il primo a spezzare le file del Battaglione sacro. I suoi uomini muoiono sul posto. Filippo è ormai padrone della Grecia, e progetta di attaccare l’Impero persiano.',
        'Due anni dopo viene assassinato alle nozze della figlia. Alessandro è re a 20 anni.',
      ],
      place:
        'Certo: un leone di pietra si alza ancora sul campo di battaglia, accanto a una tomba con 254 scheletri. Spesso si pensa che siano gli uomini del Battaglione sacro.',
    },
    danube: {
      name: 'Zimnicea, Romania',
      title: 'Oltre il Danubio',
      source: '335 a.C., 20 anni',
      summary:
        'Alessandro attraversa il Danubio in una notte. Poi distrugge Tebe, che si è ribellata.',
      story: [
        'I popoli del nord non hanno molto rispetto per il giovane re. Lui attraversa i monti Balcani e arriva al Danubio, il più grande fiume che conosca. Sull’altra riva aspettano 14.000 guerrieri geti.',
        'Alessandro è preso dal desiderio di passare di là. I suoi uomini riempiono di fieno il cuoio delle tende per farne galleggianti, e raccolgono le barche dei pescatori.',
      ],
      quest:
        '**Trova il Danubio** dove scorre a nord dei monti Balcani, tra le odierne Bulgaria e Romania.',
      hint: 'Segui il confine tra i due paesi, e cerca vicino alla sua ansa più a sud, più o meno a metà.',
      outcome: [
        'Più di 5.000 uomini attraversano in una sola notte e sbarcano in un campo di grano alto. I Geti non credono ai loro occhi, e fuggono.',
        'Intanto in Grecia corre voce che Alessandro sia morto. Tebe si ribella. In poche settimane lui è di ritorno, e distrugge la città: 6.000 morti, e 30.000 persone vendute come schiave. Nessun’altra città osa muoversi.',
      ],
      place:
        'Il fiume è certo, il punto esatto è una supposizione. Questo è un tratto possibile: vicino a Zimnicea c’era una fortezza dei Geti e dei Daci.',
    },
    granicus: {
      name: 'Fiume Biga, Turchia',
      title: 'Il Granico',
      source: '334 a.C., 21 anni',
      summary:
        'Prima vittoria sui Persiani. Nella lotta presso il fiume, Clito salva la vita ad Alessandro.',
      story: [
        'Alessandro passa in Asia con circa 40.000 uomini. Prima visita Troia, dove onora Achille, il suo eroe, e prende uno scudo sacro dal tempio.',
        'I governatori persiani lo aspettano dietro un fiume dalle rive ripide. È tardi, e il suo generale Parmenione gli consiglia di accamparsi. Alessandro risponde che, dopo aver passato l’Ellesponto, si vergognerebbe di farsi fermare da un ruscello.',
      ],
      quest:
        '**Trova il fiume Granico**, che sfocia nel mar di Marmara, a qualche giorno di marcia a est di Troia.',
      hint: 'È nel nord-ovest della Turchia, tra i Dardanelli e la penisola di Kapıdağ.',
      outcome: [
        'Entra a cavallo nell’acqua, con le piume bianche visibili a tutti. Un persiano alza la spada dietro di lui, ma Clito, un ufficiale, gli taglia il braccio. Ricorda il suo nome.',
        'La via dell’Asia Minore è aperta. Sardi si arrende; Mileto e Alicarnasso cadono dopo un assedio.',
      ],
      place:
        'Quasi certo: il Granico è l’odierno fiume Biga. Si discute dove abbiano combattuto esattamente, perché il fiume può essersi spostato.',
    },
    gordion: {
      name: 'Yassıhüyük, Turchia',
      title: 'Il nodo gordiano',
      source: '333 a.C., 22 anni',
      summary:
        'Chi scioglie il nodo governerà l’Asia. Alessandro ci riesce, con la spada o con un trucco.',
      story: [
        'Nella cittadella di Gordio, l’antica capitale della Frigia, c’è un carro antichissimo. Il giogo è legato con un nodo di corteccia che non mostra né inizio né fine.',
        'Chi lo scioglie, dice la gente, governerà l’Asia. Tutti guardano Alessandro cercare un capo, e non trovarlo.',
      ],
      quest:
        '**Trova Gordio**, sull’altopiano al centro dell’Asia Minore, dove la strada attraversa il fiume Sakarya.',
      hint: 'È circa 80 km a sud-ovest di Ankara.',
      outcome: [
        'Secondo la maggior parte degli autori, sguainò la spada e tagliò il nodo in due. Aristobulo, che era con lui, dice che sfilò semplicemente il perno che lo teneva. Di notte ci furono tuoni e lampi, e tutti lo presero come segno che gli dèi erano d’accordo.',
      ],
      place:
        'Certo: la cittadella si scava dal 1900 vicino al villaggio di Yassıhüyük, tra più di cento tumuli.',
    },
    issus: {
      name: 'Payas, Turchia',
      title: 'Isso',
      source: '333 a.C., 23 anni',
      summary:
        'In una pianura stretta sul mare, Alessandro sconfigge Dario III, che fugge e abbandona la famiglia.',
      story: [
        'Dario III, il Gran Re di Persia, viene ora di persona, con un esercito enorme. I due si mancano tra le montagne, e all’improvviso Dario è alle spalle di Alessandro, sulla costa.',
        'Alessandro torna indietro. La pianura tra le montagne e il mare è stretta: qui i Persiani non possono sfruttare il loro numero.',
      ],
      quest:
        '**Trova il campo di battaglia di Isso**, sulla costa dove l’Asia Minore piega verso la Siria.',
      hint: 'È all’angolo nord-orientale del Mediterraneo, in fondo al golfo di Alessandretta (İskenderun).',
      outcome: [
        'Alessandro carica dritto contro Dario, che gira il carro e fugge. Lascia lo scudo, il mantello e l’arco, e nell’accampamento la madre, la moglie e i figli. Alessandro li fa trattare da reali.',
        'Più tardi Dario gli offre terre e denaro in cambio della pace. Alessandro rifiuta.',
      ],
      place:
        'La pianura è quasi certa, il fiume no: gli eserciti stavano ai due lati del Pinaro, che è l’odierno Deli oppure il Payas, a circa 10 km l’uno dall’altro.',
    },
    tyre: {
      name: 'Tiro, Libano',
      title: 'Tiro',
      source: '332 a.C., 23 anni',
      summary:
        'La città isola resiste sette mesi, finché Alessandro non costruisce una strada attraverso il mare.',
      story: [
        'Le città della Fenicia aprono le porte, e con loro i Persiani perdono la flotta. Una sola rifiuta di farlo entrare: Tiro, su un’isola dalle alte mura, a quasi un chilometro dalla costa.',
        'Alessandro non ha una flotta per prenderla. Così decide di andarci a piedi, e fa costruire una strada attraverso il mare.',
      ],
      quest:
        '**Trova Tiro**, un tempo un’isola al largo della Fenicia, nell’odierno Libano.',
      hint: 'È nell’estremo sud del Libano, a circa 20 km dal confine con Israele.',
      outcome: [
        'I Tiri bruciano le sue torri con una nave in fiamme. Lui allarga la strada, fa venire navi da Sidone e da Cipro, e dopo sette mesi apre una breccia nelle mura. Circa 8.000 Tiri vengono uccisi, e 30.000 venduti come schiavi.',
        'Tiro non tornò mai a essere un’isola. La sabbia si accumulò lungo la strada, e oggi la città è su una penisola.',
      ],
      place:
        'Certo, e visibile dallo spazio: la lingua di terra nell’immagine si è formata intorno alla strada di Alessandro.',
    },
    alexandria: {
      name: 'Alessandria, Egitto',
      title: 'Alessandria',
      source: '331 a.C., 24 anni',
      summary:
        'L’Egitto accoglie Alessandro. Lui sceglie il luogo della più famosa delle città con il suo nome.',
      story: [
        'L’Egitto ne ha abbastanza dei Persiani, e si arrende senza combattere. Alessandro vuole fondare una città greca sul mare.',
        'In sogno, racconta Plutarco, un vecchio gli recita un verso di Omero su un’isola chiamata Faro, al largo dell’Egitto. Al mattino ci va, e vede una striscia di terra tra il mare e una laguna.',
      ],
      quest:
        '**Trova Alessandria**, sulla costa del Mediterraneo, al margine occidentale del delta del Nilo.',
      hint: 'È circa 180 km a nord-ovest del Cairo.',
      outcome: [
        'Non c’è gesso per segnare le strade, così usano farina d’orzo. Stormi di uccelli arrivano e se la mangiano tutta. Cattivo segno? No, dicono gli indovini: questa città nutrirà molta gente.',
        'Hanno ragione. Diventa una delle più grandi città dell’antichità, con la sua biblioteca e il suo faro. Alessandro non ne vedrà mai una sola casa.',
      ],
      place:
        'Certo: la città non è mai stata abbandonata. Faro oggi è unita alla costa.',
    },
    siwa: {
      name: 'Oasi di Siwa, Egitto',
      title: 'L’oracolo di Ammone',
      source: '331 a.C., 24 anni',
      summary:
        'Dopo una marcia nel deserto, il sacerdote saluta Alessandro come figlio di un dio.',
      story: [
        'Lontano nel deserto c’è un’oasi con un oracolo del dio Ammone, che i Greci identificano con Zeus. Alessandro vuole fargli una domanda.',
        'Prima segue la costa verso ovest, poi si addentra nel deserto. La sabbia copre le tracce, e perfino le guide si perdono. Due corvi, dicono alcuni, mostrarono la strada.',
      ],
      quest:
        '**Trova l’oasi di Ammone**, in pieno deserto, nell’ovest dell’Egitto.',
      hint: 'È a circa 50 km dal confine con la Libia e a 300 km a sud del Mediterraneo, presso grandi laghi salati.',
      outcome: [
        'Il sacerdote lo saluta come figlio di Zeus. Secondo un aneddoto fu un lapsus: voleva dire «figlio mio» in greco, e sbagliò la desinenza. Ad Alessandro l’errore piacque.',
        'Non raccontò mai a nessuno che cosa avesse chiesto. Disse solo di aver sentito ciò che desiderava sentire.',
      ],
      place:
        'Certo: le rovine del tempio dell’oracolo si alzano su una roccia dell’oasi.',
    },
    gaugamela: {
      name: 'Tel Gomel, Iraq',
      title: 'Gaugamela',
      source: '331 a.C., 25 anni',
      summary:
        'Alessandro trova un varco nell’enorme esercito di Dario. L’Impero persiano è suo.',
      story: [
        'Dario ha radunato un nuovo esercito da tutto il suo impero, con carri che hanno lame alle ruote e 15 elefanti. Questa volta sceglie una vasta pianura, e la fa spianare per i carri.',
        'Gli autori antichi parlano di un milione di uomini. Sono quasi certamente troppi, ma i 47.000 di Alessandro sono chiaramente in minoranza.',
      ],
      quest:
        '**Trova la pianura di Gaugamela**, oltre il Tigri, vicino alle rovine di Ninive.',
      hint: 'È nel nord dell’Iraq, tra Mosul e le prime montagne del Kurdistan.',
      outcome: [
        'Alessandro cavalca molto a destra, e i Persiani lo seguono, finché nella loro linea si apre un varco. Forma un cuneo di cavalieri e vi si lancia contro Dario, che fugge ancora.',
        'Babilonia e Susa aprono le porte. Ora Alessandro è chiamato re dell’Asia.',
      ],
      place:
        'Probabile: Tel Gomel è la più citata tra diverse colline nella pianura a est di Mosul. Il nome ha qualcosa a che fare con un cammello.',
    },
    persepolis: {
      name: 'Persepoli, Iran',
      title: 'Persepoli',
      source: '330 a.C., 25 anni',
      summary:
        'Alessandro brucia il palazzo dei re persiani. Poco dopo, Dario è assassinato dai suoi.',
      story: [
        'Nel cuore della Persia, i Gran Re hanno costruito una città di colonne e scalinate, e l’hanno riempita di tesori. Servono migliaia di muli e cammelli per portare via tutto.',
        'I Macedoni ci passano l’inverno. Una notte di vino, Taide di Atene prende la parola: le piacerebbe dare fuoco alla casa di Serse, che un tempo bruciò la sua città.',
      ],
      quest:
        '**Trova Persepoli**, la città dei re persiani, su un’alta pianura dei monti Zagros.',
      hint: 'È nel sud dell’Iran, circa 60 km a nord-est di Shiraz.',
      outcome: [
        'Alessandro prende una torcia e va davanti a tutti. Così dice Plutarco. Secondo Arriano non fu un capriccio ma una vendetta per la Grecia, e poco saggia: bruciava ciò che era già suo.',
        'Poi insegue Dario verso nord-est, e lo trova morente, pugnalato da Besso, il suo stesso governatore. Rimanda indietro il corpo perché sia sepolto con i re.',
      ],
      place:
        'Certo: la terrazza, i rilievi e alcune colonne sono ancora lì. Nei palazzi si sono trovate tracce dell’incendio.',
    },
    'hindu-kush': {
      name: 'Passo Khawak, Afghanistan',
      title: 'L’Hindu Kush',
      source: '329 a.C., 26 anni',
      summary:
        'L’esercito attraversa la neve dell’Hindu Kush per catturare Besso, l’assassino di Dario.',
      story: [
        'Besso è fuggito in Battriana, al di là delle montagne, e si fa chiamare Gran Re. Ha devastato le terre ai loro piedi, perché nessuno possa seguirlo.',
        'Alessandro fonda ancora un’altra Alessandria, a nord dell’odierna Kabul. In primavera, con la neve ancora alta, comincia a salire.',
      ],
      quest:
        '**Trova il passo dell’Hindu Kush**, le alte montagne tra Kabul e le pianure dell’Asia centrale.',
      hint: 'È in cima alla valle del Panjshir, circa 140 km a nord-est di Kabul.',
      outcome: [
        'L’esercito non ha quasi nulla da mangiare, ma passa. Besso brucia le barche sul fiume Oxus e continua a fuggire. Presto i suoi stessi uomini lo consegnano, e Alessandro lo fa giustiziare.',
      ],
      place:
        'Una tradizione: di solito si pensa al passo Khawak, a 3.848 m. Ce ne sono altri, e nessuna prova.',
    },
    jaxartes: {
      name: 'Khujand, Tagikistan',
      title: 'Alessandria la Più Lontana',
      source: '329 a.C., 27 anni',
      summary:
        'Sul fiume Iassarte, Alessandro costruisce una città in venti giorni e combatte i cavalieri sciti.',
      story: [
        'Alessandro raggiunge il fiume Iassarte, al limite dell’Impero persiano. Oltre vivono gli Sciti, un popolo di cavalieri.',
        'Vuole qui una città per sorvegliare il confine: Alessandria Eschate, «la Più Lontana». Allora tutta la regione si ribella alle sue spalle.',
      ],
      quest:
        '**Trova Alessandria la Più Lontana**, dove il fiume Iassarte esce dalla valle di Fergana.',
      hint: 'Il fiume è l’odierno Syr Darya. Cerca nel nord del Tagikistan, circa 120 km a sud di Tashkent.',
      outcome: [
        'Le mura sono in piedi in venti giorni. Gli Sciti tirano dall’altra riva e lo deridono, così lui attraversa su galleggianti pieni di fieno, come una volta sul Danubio, coperto dalle catapulte.',
        'Vince, ma si ammala per l’acqua cattiva. La rivolta lo tratterrà due anni in questa regione.',
      ],
      place:
        'Quasi certo: era a Khujand o molto vicino, sulla riva sud del fiume.',
    },
    maracanda: {
      name: 'Samarcanda, Uzbekistan',
      title: 'La morte di Clito',
      source: '328 a.C., 28 anni',
      summary:
        'In una lite tra ubriachi, Alessandro uccide Clito, che gli aveva salvato la vita. L’anno dopo sposa Rossane.',
      story: [
        'Alessandro ora porta abiti persiani e si aspetta di essere salutato come un re persiano. Ai suoi vecchi soldati non piace.',
        'In un banchetto con molto vino, degli adulatori lo mettono al di sopra degli eroi, e un cantore deride ufficiali macedoni che hanno perso uno scontro. Clito, che gli salvò la vita al Granico, si alza: è stato il sangue dei Macedoni a fare grande Alessandro.',
      ],
      quest:
        '**Trova Maracanda**, la capitale della Sogdiana, più tardi una città famosa della Via della seta.',
      hint: 'È nell’est dell’Uzbekistan, nella valle del fiume Zeravshan.',
      outcome: [
        'Degli amici portano fuori Clito, ma lui rientra. Alessandro afferra una lancia e lo trafigge. Subito inorridisce. Resta per giorni sdraiato nella tenda, senza mangiare.',
        'Nel 327 a.C. attacca una fortezza su una roccia, i cui difensori gli consigliano di trovare soldati con le ali. Trecento uomini si arrampicano di notte con corde e picchetti da tenda. Tra i prigionieri c’è Rossane, e lui la sposa.',
      ],
      place:
        'Certo: l’antica Maracanda è la collina di Afrasiab, al margine della città odierna. Dove fosse la roccia di Rossane, nessuno lo sa.',
    },
    hydaspes: {
      name: 'Fiume Jhelum, Pakistan',
      title: 'Gli elefanti di Poro',
      source: '326 a.C., 29 anni',
      summary:
        'Alessandro sconfigge il re Poro e i suoi elefanti, e gli restituisce il regno. Muore Bucefalo.',
      story: [
        'Alessandro entra in India. Sull’altra riva del fiume Idaspe, gonfio per il disgelo, c’è il re Poro, un uomo gigantesco, con una fila di elefanti da guerra. I cavalli ne hanno paura, e sbarcare è impossibile.',
        'Notte dopo notte, Alessandro fa fare rumore ai suoi uomini lungo la riva, finché Poro non ci bada più.',
      ],
      quest:
        '**Trova il fiume Idaspe**, il primo dei cinque fiumi del Punjab per chi viene da ovest.',
      hint: 'È nel nord del Pakistan, circa 120 km a sud-est di Islamabad, dove il fiume esce dalle montagne.',
      outcome: [
        'In una notte di tempesta attraversa più a monte, nascosto da un’isola. Nella battaglia gli elefanti feriti calpestano amici e nemici. Poro combatte fino alla fine. Come vuole essere trattato? «Da re». Alessandro gli restituisce il regno, e altre terre.',
        'Qui muore il vecchio Bucefalo. Alessandro dà il suo nome a una città.',
      ],
      place:
        'Il fiume è certo: è l’odierno Jhelum. Si discute dove l’abbia attraversato, lungo circa 50 km di riva.',
    },
    hyphasis: {
      name: 'Fiume Beas, India',
      title: 'Non un passo di più',
      source: '326 a.C., 30 anni',
      summary:
        'Dopo otto anni, i soldati si rifiutano di proseguire. Alessandro torna indietro.',
      story: [
        'Oltre il prossimo fiume, dice la gente, ci sono terre ricche, con re che hanno migliaia di elefanti. Alessandro vuole continuare, fino alla fine del mondo.',
        'I suoi soldati sono via da otto anni. Piove da settimane. Si riuniscono nell’accampamento, e dicono che non faranno un passo di più.',
      ],
      quest:
        '**Trova il fiume Ifasi**, uno dei cinque fiumi del Punjab, il punto più a est raggiunto da Alessandro.',
      hint: 'È nel nord-ovest dell’India, a est della città di Amritsar.',
      outcome: [
        'Alessandro fa un discorso. Silenzio. Si chiude per tre giorni nella tenda, ma nessuno cede. Alla fine fa consultare gli dèi: i segni sono contrari alla traversata. I soldati piangono di gioia.',
        'Fa costruire dodici altari, alti come torri, per mostrare fin dove è arrivato. Poi torna indietro.',
      ],
      place:
        'Il fiume è certo: è il Beas. Gli altari non sono mai stati trovati, quindi questo è solo un tratto possibile.',
    },
    malli: {
      name: 'Multan, Pakistan',
      title: 'Solo dentro la fortezza',
      source: '325 a.C., 30 anni',
      summary:
        'Alessandro salta da solo dentro una fortezza dei Malli, e una freccia gli trafigge il petto.',
      story: [
        'L’esercito scende i fiumi verso l’oceano, su una flotta costruita apposta. Lungo la strada attacca i Malli, che non vogliono sottomettersi. Vengono uccisi a migliaia.',
        'Alla loro cittadella, l’assalto è troppo lento per Alessandro. Afferra una scala e sale per primo. Dietro di lui le scale si spezzano. È sulle mura con tre uomini, un bersaglio facile.',
      ],
      quest:
        '**Trova la città dei Malli**, nella pianura dove si uniscono i fiumi del Punjab.',
      hint: 'È al centro del Pakistan, a est del fiume Chenab, circa 300 km a sud-ovest di Lahore.',
      outcome: [
        'Salta, ma verso l’interno. Con le spalle al muro combatte, finché una freccia gli attraversa la corazza e gli si pianta nel petto. Peucesta lo copre con lo scudo di Troia. I soldati irrompono, e non risparmiano nessuno.',
        'L’esercito lo crede morto. Appena può muoversi, si fa portare in barca davanti all’accampamento, e alza la mano.',
      ],
      place:
        'Probabile, non certo: i più identificano la città con Multan, una delle più antiche del Pakistan.',
    },
    indus: {
      name: 'Delta dell’Indo, Pakistan',
      title: 'L’oceano',
      source: '325 a.C., 31 anni',
      summary:
        'Alessandro raggiunge l’oceano, le cui maree spaventano i suoi uomini, e manda una flotta verso il golfo Persico.',
      story: [
        'A Patala il grande fiume si divide in due. Alessandro fa costruire un porto, e scende lungo uno dei rami.',
        'All’improvviso l’acqua sparisce, e le navi restano in secco. I Macedoni conoscono solo il Mediterraneo, che quasi non ha maree. Si spaventano ancora di più quando il mare ritorna.',
      ],
      quest: '**Trova le foci del fiume Indo**, dove sbocca nel mar Arabico.',
      hint: 'Sono nel sud del Pakistan, appena a sud-est di Karachi.',
      outcome: [
        'Alessandro esce in mare aperto, per poter dire di averlo fatto. Sacrifica tori a Poseidone, e getta coppe d’oro tra le onde.',
        'Il suo amico Nearco navigherà lungo la costa sconosciuta fino al golfo Persico. Lui andrà via terra.',
      ],
      place:
        'Il delta è certo, ma da allora il fiume ha cambiato corso molte volte, e la costa si è spostata. Non si sa dove fosse Patala.',
    },
    gedrosia: {
      name: 'Makran, Pakistan',
      title: 'Il deserto di Gedrosia',
      source: '325 a.C., 31 anni',
      summary:
        'Sessanta giorni di caldo, sabbia e sete distruggono gran parte dell’esercito.',
      story: [
        'Alessandro sceglie la peggiore via del ritorno: il deserto di Gedrosia. Dicono che nessun esercito ne sia mai uscito vivo, tranne un pugno di uomini della regina Semiramide e di Ciro. Lui vuole fare meglio, e portare provviste alla flotta.',
        'Marciano di notte per il caldo. La sabbia è profonda come la neve. Chi si addormenta viene lasciato indietro.',
      ],
      quest:
        '**Trova il deserto di Gedrosia**, lungo la costa tra l’Indo e l’ingresso del golfo Persico.',
      hint: 'Guarda la costa nel sud-ovest del Pakistan, vicino al confine con l’Iran.',
      outcome: [
        'Quando l’acqua è quasi finita, dei soldati gliene portano un po’ in un elmo. Lui la versa a terra davanti a tutti: non berrà se loro non possono.',
        'Una notte una piena improvvisa travolge le donne e i bambini dell’accampamento. Dopo sessanta giorni arrivano a Pura. Fu peggio, scrive Arriano, di tutto ciò che avevano sofferto in Asia.',
      ],
      place:
        'La regione è certa, il percorso esatto no: andava in parte lungo la costa, in parte nell’interno, fino a Pura, probabilmente vicino a Bampur, in Iran.',
    },
    susa: {
      name: 'Susa, Iran',
      title: 'Susa',
      source: '324 a.C., 31 anni',
      summary:
        'Alessandro e ottanta dei suoi sposano donne persiane. Qualche mese dopo muore il suo amico Efestione.',
      story: [
        'Tornato in Persia, Alessandro punisce governatori che non si aspettavano di rivederlo. Poi celebra le nozze più grandi del suo tempo.',
        'Lui stesso sposa una figlia di Dario, anche se ha già una moglie. Il suo amico più caro, Efestione, ne sposa la sorella: i loro figli saranno cugini.',
      ],
      quest:
        '**Trova Susa**, la capitale d’inverno dei re persiani, nella pianura a est del Tigri.',
      hint: 'È nel sud-ovest dell’Iran, circa 100 km a nord di Ahvaz.',
      outcome: [
        'Ottanta ufficiali sposano lo stesso giorno nobili persiane, alla maniera persiana. Diecimila soldati che vivono già con donne d’Asia ricevono doni. Macedoni e Persiani devono governare insieme, ma l’idea piace a pochi.',
        'In autunno, a Ecbatana, Efestione si ammala e muore. Alessandro è fuori di sé.',
      ],
      place:
        'Certo: le rovine sono accanto alla città di Shush. Ci vive gente da più di 6.000 anni.',
    },
    babylon: {
      name: 'Babilonia, Iraq',
      title: 'Babilonia',
      source: '323 a.C., 32 anni',
      summary:
        'Alessandro progetta di conquistare l’Arabia, ma si ammala dopo un banchetto, e muore a 32 anni.',
      story: [
        'Dei sacerdoti di Babilonia avvertono Alessandro di non entrare nella loro città. Lui entra. Cadono corvi morti ai suoi piedi, e uno sconosciuto si siede sul suo trono. Tutti vedono cattivi presagi.',
        'Sta già facendo altri progetti: una flotta, un porto, una campagna in Arabia. Poi passa due notti a bere con un amico di nome Medio, e si sente febbricitante.',
      ],
      quest:
        '**Trova Babilonia**, la grande città sull’Eufrate dove finisce il viaggio.',
      hint: 'È in Iraq, circa 85 km a sud di Baghdad.',
      outcome: [
        'La febbre non passa. Quando non può più parlare, i soldati pretendono di vederlo. Sfilano uno a uno davanti al suo letto, e lui saluta ciascuno con un cenno della testa o degli occhi.',
        'A chi lascia l’impero? «Al più forte», si dice che abbia risposto. Muore nel giugno del 323 a.C., prima di compiere 33 anni.',
      ],
      place:
        'Certo: una tavoletta d’argilla babilonese annota perfino la morte del re. La causa non si conosce: si è pensato alla malaria, alla febbre tifoide, al vino o al veleno.',
    },
  },
}
