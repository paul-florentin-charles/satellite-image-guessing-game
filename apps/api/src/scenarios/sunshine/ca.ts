import type { ScenarioTexts } from '../scenario.ts'
import type { SunshineStop } from './stops.ts'

export const ca: ScenarioTexts<SunshineStop> = {
  title: 'The Eternal Sunshine Tour',
  dates: '6 de juny – 1 de setembre del 2026',
  summary:
    'Segueix Ariana Grande en la seva primera gira en set anys: 41 concerts en deu ciutats, de Califòrnia al Tàmesi.',
  intro: [
    'El juny del 2026 Ariana Grande torna a sortir de gira, per primera vegada en set anys. Mentrestant ha publicat dos àlbums i ha interpretat la Glinda a les dues pel·lícules de «Wicked».',
    'La gira porta el nom del seu àlbum «Eternal Sunshine», que deu el seu a la pel·lícula «Eternal Sunshine of the Spotless Mind». Hi ha gent que s’hi fa esborrar els records dolorosos. També a l’escenari s’explica una història entre cançó i cançó: una dona està a punt d’oblidar-ho tot, i ha de decidir si de debò ho vol.',
    'Troba les deu ciutats, una rere l’altra. El color de la ruta canvia segons el país on porta. Les ciutats, les sales i les dates es coneixen. Com van viatjar tots entre l’una i l’altra no s’explica, així que les línies simplement uneixen les ciutats en ordre.',
  ],
  ending: [
    'Després de 41 concerts s’han venut 638.000 entrades, per gairebé 108 milions de dòlars. Només les deu nits de Londres van reunir 179.000 persones.',
    'Havia anunciat aquesta gira com un últim gran comiat: durant molt de temps vol actuar en lloc de cantar de gira. El desembre del 2026 es van estrenar una pel·lícula del concert i una altra sobre com es va fer.',
    'I la dona de la història? A l’últim vídeo entre cançons destrossa la màquina. Es queda els seus records, també els dolents.',
  ],
  travellers: ['Estats Units', 'Canadà', 'Anglaterra'],
  stops: {
    oakland: {
      name: 'Oakland, Estats Units',
      title: 'Oakland',
      source: '6, 9 i 10 de juny · Oakland Arena',
      summary:
        'El primer concert en set anys: demana silenci i construeix un cor amb la seva pròpia veu.',
      story: [
        'Tot comença al nord de Califòrnia. Ningú no canta abans que ella: a les pantalles, un rellotge compta enrere els últims quinze minuts.',
        'Molts porten orelles de conill, com ella a la portada d’un àlbum, o la vareta d’una bruixa bona.',
      ],
      quest: '**Troba Oakland**, un gran port de Califòrnia.',
      hint: 'És a la riba est de la badia de San Francisco, just davant de San Francisco.',
      outcome: [
        'Obre amb «Yes, And?». Uns vint minuts després demana a milers de persones que criden que callin, i callen. Amb una estació de bucles grava una línia sobre l’altra, fins que comença «Eternal Sunshine».',
        'Una cançó només té una setmana: «Hate That I Made You Love Me». La seva mare és a la sala, i la reben com una altra estrella.',
      ],
      place: 'Segur: tots tres concerts van ser a l’Oakland Arena.',
    },
    'los-angeles': {
      name: 'Los Angeles, Estats Units',
      title: 'Los Angeles',
      source: '13–20 de juny · Crypto.com Arena i Kia Forum',
      summary:
        'Cinc concerts en dues sales. A la segona revela les cançons del seu pròxim àlbum.',
      story: [
        'La gira baixa cap al sud, a la ciutat dels estudis de cinema. Aquí hi ha cinc concerts, en dues sales diferents.',
        'Un milió de persones havien intentat comprar entrades per a aquesta ciutat i l’anterior.',
      ],
      quest: '**Troba Los Angeles**, la ciutat més gran de Califòrnia.',
      hint: 'És a la costa del Pacífic, al sud de l’estat, a uns 200 km de la frontera amb Mèxic.',
      outcome: [
        'Les dues primeres nits són al centre, al Crypto.com Arena. Per a les altres tres, l’espectacle passa al Kia Forum d’Inglewood, una petita ciutat a part, just al costat.',
        '«Thank U, Next» es converteix en una festa de pijames amb els seus ballarins en un sofà. Al Forum mostra també els títols de totes les cançons de «Petal», el seu pròxim àlbum.',
      ],
      place:
        'Segur. Els cartells deien Los Angeles per a totes dues sales, així que aquí són una sola etapa.',
    },
    austin: {
      name: 'Austin, Estats Units',
      title: 'Austin',
      source: '24, 26 i 27 de juny · Moody Center',
      summary: 'Els únics concerts a Texas. El dia del segon fa 33 anys.',
      story: [
        'Des del Pacífic, la ruta s’endinsa molt en el país, fins a l’única ciutat de Texas de la llista.',
        'Canta els dies 24, 26 i 27 de juny. El del mig és el seu aniversari: fa 33 anys. Els fans comencen a celebrar-ho dos dies abans.',
      ],
      quest: '**Troba Austin**, la capital de Texas.',
      hint: 'És al mig de l’estat, a la vora del riu Colorado de Texas, entre Dallas i San Antonio.',
      outcome: [
        'A l’escenari hi ha una casa en ruïnes, i les flames corren per terra i per les pantalles. Per a «The Boy Is Mine» apareix amb una màscara de gat i fa petar un fuet.',
        'Després torna a demanar silenci. «Milers de persones van obeir a l’instant», escriu el diari local.',
      ],
      place: 'Segur: tots tres concerts van ser al Moody Center.',
    },
    sunrise: {
      name: 'Sunrise, Estats Units',
      title: 'Sunrise',
      source: '30 de juny, 2 i 3 de juliol · Amerant Bank Arena',
      summary:
        'Gairebé a casa: aquí va cantar per primera vegada en un gran pavelló, als vuit anys.',
      story: [
        'Florida és casa seva: va créixer a Boca Raton, a només uns 30 km d’aquí.',
        'La sala no és a la famosa ciutat vora el mar, sinó en un suburbi amb un nom molt adequat, a la vora d’un aiguamoll immens, els Everglades.',
      ],
      quest: '**Troba Sunrise**, una petita ciutat del sud de Florida.',
      hint: 'És al nord de Miami i terra endins des de Fort Lauderdale, on s’acaben les cases i comencen els Everglades.',
      outcome: [
        '«La primera vegada que vaig cantar en un gran pavelló va ser aquí», explica al públic. Tenia vuit anys, i era l’himne nacional abans d’un partit dels Panthers.',
        'Al final, durant «Supernatural», un raig de llum l’eleva fins al sostre. Després els noms de tots els que han treballat en l’espectacle passen per les pantalles, com després d’una pel·lícula.',
      ],
      place:
        'Segur: tots tres concerts van ser en aquesta sala, que tenia un altre nom quan ella era petita.',
    },
    atlanta: {
      name: 'Atlanta, Estats Units',
      title: 'Atlanta',
      source: '6, 8 i 9 de juliol · State Farm Arena',
      summary:
        'Els seus primers concerts aquí des del 2019, i una cançó que faltava des de feia onze anys.',
      story: [
        'La ruta gira cap al nord, a la ciutat més gran de Geòrgia. Hi va cantar per última vegada el novembre del 2019.',
        'Cada nit comença puntual i dura unes dues hores, amb 23 cançons de gairebé tots els seus àlbums.',
      ],
      quest: '**Troba Atlanta**, la capital de l’estat de Geòrgia.',
      hint: 'És lluny del mar, al sud dels Apalatxes, uns 230 km a l’est de Birmingham, a Alabama.',
      outcome: [
        'Els crits més forts són potser per a «Honeymoon Avenue», del seu primer àlbum. No formava part d’una gira des del 2015.',
        'En diverses cançons puja al registre de xiulet, més amunt d’on arriben la majoria de veus.',
      ],
      place: 'Segur: tots tres concerts van ser al State Farm Arena.',
    },
    'new-york': {
      name: 'Nova York, Estats Units',
      title: 'Nova York',
      source: '13–19 de juliol · Barclays Center',
      summary:
        'Cinc nits a Brooklyn, un convidat que surt de la casa i una cançó sense banda.',
      story: [
        'Ara la ruta segueix la costa atlàntica cap al nord. Hi ha cinc concerts previstos a la mateixa sala, a Brooklyn.',
        'Comencen amb un dia de retard: hi ha problemes de producció, i la nit del 12 de juliol ha d’esperar fins al 14.',
      ],
      quest: '**Troba Nova York**, la ciutat més gran dels Estats Units.',
      hint: 'És on el riu Hudson desemboca a l’Atlàntic, en part sobre illes, entre Filadèlfia i Boston.',
      outcome: [
        'La tercera nit s’obre la porta de la casa de l’escenari i en surt Ty Dolla $ign. Canten «Safety Net», que van gravar junts el 2020.',
        'L’última nit falla la tècnica. Canta «Be Alright» sense cap instrument.',
      ],
      place:
        'Segur: tots cinc concerts van ser al Barclays Center de Brooklyn, un dels cinc districtes de la ciutat.',
    },
    boston: {
      name: 'Boston, Estats Units',
      title: 'Boston',
      source: '23, 25 i 26 de juliol · TD Garden',
      summary:
        'La casa en ruïnes de l’escenari es cobreix de flors, i una cançó antiga torna per una nit.',
      story: [
        'Un altre cop cal moure dos concerts un o dos dies per culpa de la producció.',
        'L’escenari és complicat: una casa sencera, amb escala i un dormitori a dalt, que canvia al llarg de la nit.',
      ],
      quest: '**Troba Boston**, la ciutat més gran de Nova Anglaterra.',
      hint: 'És a la costa de Massachusetts, en una badia a uns 300 km al nord-est de Nova York.',
      outcome: [
        'La ruïna es va cobrint de flors i fulles. A «Imperfect for You» canta des del dormitori de dalt. És molt bonic, escriu una crítica, però queda lluny del públic.',
        'El 25 hi ha una sorpresa: «Sweetener», la cançó que va donar nom a la seva gira anterior, només amb la seva veu.',
      ],
      place: 'Segur: tots tres concerts van ser al TD Garden.',
    },
    montreal: {
      name: 'Montreal, Canadà',
      title: 'Montreal',
      source: '28, 30 i 31 de juliol · Centre Bell',
      summary:
        'L’única ciutat del Canadà, i la primera a sentir el nou àlbum, hores abans que la resta del món.',
      story: [
        'Per primera vegada la gira surt dels Estats Units. És l’única ciutat del Canadà on canta.',
        'I són dies especials: el seu vuitè àlbum, «Petal», surt a mitjanit, després del segon concert.',
      ],
      quest: '**Troba Montreal**, la ciutat més gran del Quebec.',
      hint: 'És en una illa del riu Sant Llorenç, a uns 60 km al nord de la frontera amb els Estats Units.',
      outcome: [
        'Unes hores abans en canta «Like I Do», que ningú no ha sentit encara. «No hi ha cap altre lloc ni ningú més amb qui preferiria estar», ve a dir.',
        'També deixa triar els fans, mirant els títols als seus telèfons. Surt «Sometimes», del 2016. Riu perquè no recorda com fa, i el públic l’ajuda.',
      ],
      place: 'Segur: tots tres concerts van ser al Centre Bell.',
    },
    chicago: {
      name: 'Chicago, Estats Units',
      title: 'Chicago',
      source: '3, 5 i 6 d’agost · United Center',
      summary:
        'L’última ciutat d’Amèrica, on el públic ja coneix un àlbum que té tres dies.',
      story: [
        'De tornada als Estats Units, per als tres últims concerts a aquesta banda de l’oceà.',
        'El nou àlbum fa tres dies que ha sortit. L’espectacle ha crescut fins a 26 cançons.',
      ],
      quest: '**Troba Chicago**, la ciutat més gran del Mig Oest.',
      hint: 'És a la vora d’un dels Grans Llacs, a l’extrem sud-oest del llac Michigan.',
      outcome: [
        'Els fans compten enrere els últims deu segons com si fos la nit de Cap d’Any. Canta quatre cançons de «Petal», i la majoria del públic ja se’n sap cada paraula.',
        'Amb això s’acaba Amèrica: 31 concerts i 459.000 entrades. Cap part de les seves gires anteriors no havia recaptat tant.',
      ],
      place: 'Segur: tots tres concerts van ser al United Center.',
    },
    london: {
      name: 'Londres, Regne Unit',
      title: 'Londres',
      source: '15 d’agost – 1 de setembre · The O2 Arena',
      summary:
        'Deu nits en una mateixa sala, amb l’altra bruixa de «Wicked» com a convidada.',
      story: [
        'L’última part travessa l’Atlàntic. En una sola ciutat fa deu concerts, gairebé una quarta part de tota la gira.',
        'Dos milions de persones havien volgut entrades, que van volar en 15 minuts. Coneix bé la ciutat: hi va viure mentre es rodava «Wicked».',
      ],
      quest: '**Troba Londres**, on s’acaba la gira.',
      hint: 'És al sud-est d’Anglaterra, a la vora del Tàmesi, uns 60 km abans que el riu arribi al mar.',
      outcome: [
        'La segona nit puja a l’escenari Cynthia Erivo, l’altra bruixa. Canten «For Good», del musical, i després dues cançons antigues alhora, com Judy Garland i Barbra Streisand a la televisió el 1963.',
        'L’1 de setembre la llum l’eleva fins al sostre per última vegada.',
      ],
      place:
        'Segur: tots deu concerts van ser a The O2, una enorme cúpula blanca en un meandre del Tàmesi.',
    },
  },
}
