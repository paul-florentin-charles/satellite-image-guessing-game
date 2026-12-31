import type { ScenarioTexts } from '../scenario.ts'
import type { AlexanderStop } from './stops.ts'

export const ca: ScenarioTexts<AlexanderStop> = {
  title: 'Alexandre el Gran',
  dates: '356–323 aC',
  summary:
    'Cavalca amb Alexandre des de les seves primeres batalles d’adolescent fins als confins de l’Índia, i fins a la seva mort a Babilònia als 32 anys.',
  intro: [
    'L’any 356 aC neix un príncep a Macedònia, un regne del nord de Grècia. Quan mor, abans de fer 33 anys, governa des de l’Adriàtic fins a l’Indus, i no ha perdut mai cap batalla.',
    'Segueix Alexandre durant tot el seu viatge, més de 20.000 km. Llegeix cada part de la història, troba al mapa on et porta i mira com creix la ruta.',
    'Això és història, però explicada tard. Els millors relats que tenim, els d’Arrià i Plutarc, es van escriure més de 400 anys després, a partir de llibres de testimonis que s’han perdut. L’admiren, i no sempre estan d’acord. Cada etapa et diu si el seu lloc és segur.',
  ],
  ending: [
    'El seu fill encara no havia nascut. En pocs anys els seus generals lluitaven per l’imperi, que es va trencar en regnes on es parlava grec des d’Egipte fins a l’Afganistan. La seva mare, la seva dona Roxana i el seu fill van ser assassinats.',
    'El seu cos va ser portat a Egipte, i emperadors romans el van anar a veure a Alexandria. Des de llavors, la tomba s’ha perdut. Més de cent expedicions l’han buscada.',
    'Uns recorden un geni; d’altres, les ciutats que va cremar i la gent que va vendre. Els autors antics ja ho discutien.',
  ],
  stops: {
    pella: {
      name: 'Pel·la, Grècia',
      title: 'Pel·la',
      source: '356–340 aC',
      summary:
        'Alexandre creix a la cort del seu pare Filip, doma el cavall Bucèfal i té Aristòtil com a mestre.',
      story: [
        'El rei Filip II ha fet de Macedònia la primera potència de Grècia. Un dia, un marxant li ofereix un cavall negre esplèndid, Bucèfal, que ningú no aconsegueix muntar. Filip el rebutja.',
        'El seu jove fill Alexandre s’ha fixat en una cosa: el cavall té por de la seva pròpia ombra. El gira cap al sol, l’acaricia i li salta al llom.',
      ],
      quest:
        '**Troba Pel·la**, la capital de Macedònia, a la plana a l’oest de l’actual Tessalònica.',
      hint: 'És al nord de Grècia, uns 40 km al nord-oest del fons del golf Termaic.',
      outcome: [
        '«Fill meu, busca un regne a la teva mida —diu Filip—. Macedònia és massa petita per a tu». Bucèfal portarà Alexandre fins a l’Índia.',
        'Als 13 anys rep un mestre: Aristòtil, el filòsof més gran del seu temps. Les lliçons es fan a Mieza, no gaire lluny d’aquí.',
      ],
      place:
        'Segur: les ruïnes de la ciutat, amb el palau i els mosaics, es poden visitar. Aleshores era a prop del mar; des de llavors, els rius han omplert el golf.',
    },
    maedi: {
      name: 'Sandanski, Bulgària',
      title: 'La primera campanya',
      source: '340 aC, 16 anys',
      summary:
        'Regent als 16 anys, Alexandre derrota els medes de Tràcia i funda la primera ciutat amb el seu nom.',
      story: [
        'Filip marxa a assetjar Bizanci i confia el segell reial al seu fill. Alexandre té 16 anys, i governa Macedònia en la seva absència.',
        'Els medes de Tràcia, un poble de les muntanyes del nord que no s’ha de confondre amb els de Pèrsia, hi veuen una oportunitat i es revolten. Alexandre no espera el seu pare.',
      ],
      quest:
        '**Troba la terra dels medes de Tràcia**, al curs mitjà del riu Estrimó, que baixa de les muntanyes a l’Egeu.',
      hint: 'Avui el riu es diu Struma. Busca a l’extrem sud-oest de Bulgària, a prop de la frontera amb Grècia.',
      outcome: [
        'Els derrota, pren la seva ciutat i els n’expulsa. Hi instal·la altra gent, i l’anomena Alexandròpolis, «la ciutat d’Alexandre». És la primera de moltes.',
      ],
      place:
        'Es coneix la regió, però no la ciutat: no s’ha trobat mai. Alguns arqueòlegs la busquen entre Petrich i Sandanski, on es va prendre aquesta imatge.',
    },
    chaeronea: {
      name: 'Queronea, Grècia',
      title: 'Queronea',
      source: '338 aC, 18 anys',
      summary:
        'Filip derrota Atenes i Tebes. Es diu que Alexandre va ser el primer a trencar les files del Batalló Sagrat.',
      story: [
        'Atenes i Tebes s’uneixen contra Filip. La seva millor unitat és el Batalló Sagrat de Tebes, 300 homes escollits que tenen fama d’invencibles.',
        'Filip comanda en persona una ala dels macedonis. El seu fill, de 18 anys, lluita a l’altra, davant dels tebans.',
      ],
      quest:
        '**Troba Queronea**, una petita ciutat a la plana entre Delfos i Tebes, en el camí cap al centre de Grècia.',
      hint: 'És a Beòcia, uns 100 km al nord-oest d’Atenes, no gaire lluny del peu del mont Parnàs.',
      outcome: [
        'Diuen que Alexandre és el primer a trencar les files del Batalló Sagrat. Els seus homes moren allà mateix. Filip és ara l’amo de Grècia, i planeja atacar l’Imperi persa.',
        'Dos anys després l’assassinen al casament de la seva filla. Alexandre és rei als 20 anys.',
      ],
      place:
        'Segur: un lleó de pedra encara s’alça al camp de batalla, al costat d’una tomba amb 254 esquelets. Sovint es creu que són els homes del Batalló Sagrat.',
    },
    danube: {
      name: 'Zimnicea, Romania',
      title: 'A l’altra banda del Danubi',
      source: '335 aC, 20 anys',
      summary:
        'Alexandre travessa el Danubi en una nit. Després destrueix Tebes, que s’ha revoltat.',
      story: [
        'Els pobles del nord no tenen gaire respecte pel jove rei. Ell travessa les muntanyes dels Balcans i arriba al Danubi, el riu més gran que coneix. A l’altra riba esperen 14.000 guerrers getes.',
        'A Alexandre li ve el desig de passar-hi. Els seus homes omplen de fenc el cuir de les tendes per fer-ne flotadors, i apleguen les barques dels pescadors.',
      ],
      quest:
        '**Troba el Danubi** allà on corre al nord de les muntanyes dels Balcans, entre les actuals Bulgària i Romania.',
      hint: 'Segueix la frontera entre els dos països, i busca a prop del seu revolt més al sud, més o menys a la meitat.',
      outcome: [
        'Més de 5.000 homes travessen en una sola nit i desembarquen en un camp de blat alt. Els getes no se’n saben avenir, i fugen.',
        'Mentrestant, a Grècia corre el rumor que Alexandre és mort. Tebes es revolta. En poques setmanes torna a ser-hi, i destrueix la ciutat: 6.000 morts, i 30.000 persones venudes com a esclaves. Cap altra ciutat no gosa moure’s.',
      ],
      place:
        'El riu és segur, el punt exacte és una suposició. Aquest n’és un tram possible: a prop de Zimnicea hi havia una fortalesa dels getes i els dacis.',
    },
    granicus: {
      name: 'Riu Biga, Turquia',
      title: 'El Granic',
      source: '334 aC, 21 anys',
      summary:
        'Primera victòria sobre els perses. En la lluita vora el riu, Clitos salva la vida a Alexandre.',
      story: [
        'Alexandre passa a Àsia amb uns 40.000 homes. Primer visita Troia, on honora Aquil·les, el seu heroi, i pren un escut sagrat del temple.',
        'Els governadors perses l’esperen darrere d’un riu de ribes costerudes. És tard, i el seu general Parmenió li aconsella acampar. Alexandre respon que, després d’haver travessat l’Hel·lespont, li faria vergonya que l’aturés un rierol.',
      ],
      quest:
        '**Troba el riu Granic**, que desemboca al mar de Màrmara, a uns dies de marxa a l’est de Troia.',
      hint: 'És al nord-oest de Turquia, entre els Dardanels i la península de Kapıdağ.',
      outcome: [
        'Entra a cavall a l’aigua, amb les plomes blanques a la vista de tothom. Un persa aixeca l’espasa darrere seu, però Clitos, un oficial, li talla el braç. Recorda aquest nom.',
        'El camí de l’Àsia Menor és obert. Sardes es rendeix; Milet i Halicarnàs cauen després d’un setge.',
      ],
      place:
        'Gairebé segur: el Granic és l’actual riu Biga. Es discuteix on van lluitar exactament, perquè el riu pot haver canviat de lloc.',
    },
    gordion: {
      name: 'Yassıhüyük, Turquia',
      title: 'El nus gordià',
      source: '333 aC, 22 anys',
      summary:
        'Qui deslligui el nus governarà Àsia. Alexandre se’n surt, amb l’espasa o amb un truc.',
      story: [
        'A la ciutadella de Gòrdion, l’antiga capital de Frígia, hi ha un carro antiquíssim. El jou està lligat amb un nus d’escorça que no mostra ni principi ni fi.',
        'Qui el deslligui, diu la gent, governarà Àsia. Tothom mira com Alexandre en busca un cap i no el troba.',
      ],
      quest:
        '**Troba Gòrdion**, a l’altiplà del centre de l’Àsia Menor, on el camí travessa el riu Sakarya.',
      hint: 'És uns 80 km al sud-oest d’Ankara.',
      outcome: [
        'Segons la majoria dels autors, va treure l’espasa i va partir el nus en dos. Aristobul, que era amb ell, diu que només va treure la clavilla que el subjectava. A la nit hi va haver trons i llamps, i tothom ho va prendre com un senyal que els déus hi estaven d’acord.',
      ],
      place:
        'Segur: la ciutadella s’excava des del 1900 a prop del poble de Yassıhüyük, entre més de cent túmuls.',
    },
    issus: {
      name: 'Payas, Turquia',
      title: 'Issos',
      source: '333 aC, 23 anys',
      summary:
        'En una plana estreta vora el mar, Alexandre derrota Darios III, que fuig i abandona la família.',
      story: [
        'Darios III, el Gran Rei de Pèrsia, ve ara en persona, amb un exèrcit enorme. Tots dos es creuen sense veure’s a les muntanyes, i de cop Darios és darrere d’Alexandre, a la costa.',
        'Alexandre fa mitja volta. La plana entre les muntanyes i el mar és estreta: aquí els perses no poden aprofitar el seu nombre.',
      ],
      quest:
        '**Troba el camp de batalla d’Issos**, a la costa on l’Àsia Menor gira cap a Síria.',
      hint: 'És a l’angle nord-est de la Mediterrània, al fons del golf d’Alexandreta (İskenderun).',
      outcome: [
        'Alexandre carrega de dret contra Darios, que gira el carro i fuig. Deixa enrere l’escut, el mantell i l’arc, i al campament la mare, la dona i els fills. Alexandre els fa tractar com a reis.',
        'Més tard, Darios li ofereix terres i diners a canvi de la pau. Alexandre s’hi nega.',
      ],
      place:
        'La plana és gairebé segura, el riu no: els exèrcits eren a banda i banda del Pínar, que és l’actual Deli o bé el Payas, a uns 10 km l’un de l’altre.',
    },
    tyre: {
      name: 'Tir, Líban',
      title: 'Tir',
      source: '332 aC, 23 anys',
      summary:
        'La ciutat illa resisteix set mesos, fins que Alexandre construeix un camí a través del mar.',
      story: [
        'Les ciutats de Fenícia obren les portes, i amb elles els perses perden la flota. Només una es nega a deixar-lo entrar: Tir, en una illa de muralles altes, a gairebé un quilòmetre de la costa.',
        'Alexandre no té flota per prendre-la. Així que decideix anar-hi a peu, i fa construir un camí a través del mar.',
      ],
      quest:
        '**Troba Tir**, abans una illa davant de la costa de Fenícia, a l’actual Líban.',
      hint: 'És a l’extrem sud del Líban, uns 20 km de la frontera amb Israel.',
      outcome: [
        'Els tiris cremen les seves torres amb un vaixell en flames. Ell eixampla el camí, fa venir vaixells de Sidó i de Xipre, i al cap de set mesos obre una bretxa a la muralla. Moren uns 8.000 tiris, i 30.000 són venuts com a esclaus.',
        'Tir no va tornar a ser mai una illa. La sorra es va acumular al llarg del camí, i ara la ciutat és en una península.',
      ],
      place:
        'Segur, i visible des de l’espai: la llengua de terra de la imatge es va formar al voltant del camí d’Alexandre.',
    },
    alexandria: {
      name: 'Alexandria, Egipte',
      title: 'Alexandria',
      source: '331 aC, 24 anys',
      summary:
        'Egipte rep bé Alexandre. Ell tria el lloc de la més famosa de les ciutats amb el seu nom.',
      story: [
        'Egipte està tip dels perses, i es rendeix sense lluitar. Alexandre vol fundar una ciutat grega vora el mar.',
        'En un somni, explica Plutarc, un ancià li recita un vers d’Homer sobre una illa anomenada Faros, davant d’Egipte. Al matí hi va, i veu una franja de terra entre el mar i una llacuna.',
      ],
      quest:
        '**Troba Alexandria**, a la costa de la Mediterrània, a la vora occidental del delta del Nil.',
      hint: 'És uns 180 km al nord-oest del Caire.',
      outcome: [
        'No hi ha guix per marcar els carrers, així que fan servir farina d’ordi. Estols d’ocells venen i se la mengen tota. Mal senyal? No, diuen els endevins: aquesta ciutat alimentarà molta gent.',
        'Tenen raó. Es converteix en una de les ciutats més grans de l’antiguitat, amb la biblioteca i el far. Alexandre no en veurà mai cap casa.',
      ],
      place:
        'Segur: la ciutat no s’ha abandonat mai. Avui Faros està unida a la costa.',
    },
    siwa: {
      name: 'Oasi de Siwa, Egipte',
      title: 'L’oracle d’Ammon',
      source: '331 aC, 24 anys',
      summary:
        'Després d’una marxa pel desert, el sacerdot saluda Alexandre com a fill d’un déu.',
      story: [
        'Molt endins del desert hi ha un oasi amb un oracle del déu Ammon, que els grecs identifiquen amb Zeus. Alexandre li vol fer una pregunta.',
        'Primer segueix la costa cap a l’oest, i després s’endinsa en el desert. La sorra cobreix les petjades, i fins i tot els guies es perden. Dos corbs, diuen alguns, van mostrar el camí.',
      ],
      quest: '**Troba l’oasi d’Ammon**, al mig del desert, a l’oest d’Egipte.',
      hint: 'És a uns 50 km de la frontera amb Líbia i 300 km al sud de la Mediterrània, vora uns grans llacs salats.',
      outcome: [
        'El sacerdot el saluda com a fill de Zeus. Segons una anècdota va ser un lapsus: volia dir «fill meu» en grec, i es va equivocar en la terminació. A Alexandre li va agradar l’error.',
        'No va explicar mai a ningú què havia preguntat. Només va dir que havia sentit el que desitjava sentir.',
      ],
      place:
        'Segur: les ruïnes del temple de l’oracle s’alcen sobre una roca de l’oasi.',
    },
    gaugamela: {
      name: 'Tel Gomel, Iraq',
      title: 'Gaugamela',
      source: '331 aC, 25 anys',
      summary:
        'Alexandre troba una escletxa en l’enorme exèrcit de Darios. L’Imperi persa és seu.',
      story: [
        'Darios ha aplegat un nou exèrcit de tot el seu imperi, amb carros que porten fulles tallants a les rodes i 15 elefants. Aquesta vegada tria una gran plana, i la fa aplanar per als carros.',
        'Els autors antics parlen d’un milió d’homes. Gairebé segur que en són massa, però els 47.000 d’Alexandre són clarament menys.',
      ],
      quest:
        '**Troba la plana de Gaugamela**, més enllà del Tigris, a prop de les ruïnes de Nínive.',
      hint: 'És al nord de l’Iraq, entre Mossul i les primeres muntanyes del Kurdistan.',
      outcome: [
        'Alexandre cavalca molt cap a la dreta, i els perses el segueixen, fins que s’obre una escletxa a la seva línia. Forma un tascó de genets i hi carrega contra Darios, que torna a fugir.',
        'Babilònia i Susa obren les portes. Ara anomenen Alexandre rei d’Àsia.',
      ],
      place:
        'Probable: Tel Gomel és el més citat de diversos turons a la plana a l’est de Mossul. El nom té alguna cosa a veure amb un camell.',
    },
    persepolis: {
      name: 'Persèpolis, Iran',
      title: 'Persèpolis',
      source: '330 aC, 25 anys',
      summary:
        'Alexandre crema el palau dels reis perses. Poc després, Darios és assassinat pels seus.',
      story: [
        'Al cor de Pèrsia, els Grans Reis han construït una ciutat de columnes i escalinates, i l’han omplerta de tresors. Calen milers de mules i camells per endur-s’ho tot.',
        'Els macedonis hi passen l’hivern. Una nit de vi, Taís d’Atenes pren la paraula: li agradaria calar foc a la casa de Xerxes, que una vegada va cremar la seva ciutat.',
      ],
      quest:
        '**Troba Persèpolis**, la ciutat dels reis perses, en una plana alta de les muntanyes Zagros.',
      hint: 'És al sud de l’Iran, uns 60 km al nord-est de Xiraz.',
      outcome: [
        'Alexandre agafa una torxa i va al davant. Això diu Plutarc. Segons Arrià no va ser un caprici sinó una venjança per Grècia, i poc assenyada: cremava el que ja era seu.',
        'Després persegueix Darios cap al nord-est, i el troba moribund, apunyalat per Bessos, el seu propi governador. N’envia el cos perquè l’enterrin amb els reis.',
      ],
      place:
        'Segur: la terrassa, els relleus i algunes columnes encara hi són. Als palaus s’han trobat rastres de l’incendi.',
    },
    'hindu-kush': {
      name: 'Coll de Khawak, Afganistan',
      title: 'L’Hindu Kush',
      source: '329 aC, 26 anys',
      summary:
        'L’exèrcit travessa la neu de l’Hindu Kush per atrapar Bessos, l’assassí de Darios.',
      story: [
        'Bessos ha fugit a Bactriana, a l’altra banda de les muntanyes, i es fa dir Gran Rei. Ha arrasat les terres al peu de la serralada, perquè ningú no el pugui seguir.',
        'Alexandre funda encara una altra Alexandria, al nord de l’actual Kabul. A la primavera, amb la neu encara alta, comença a pujar.',
      ],
      quest:
        '**Troba el coll de l’Hindu Kush**, les altes muntanyes entre Kabul i les planes de l’Àsia Central.',
      hint: 'És al capdamunt de la vall del Panjshir, uns 140 km al nord-est de Kabul.',
      outcome: [
        'L’exèrcit gairebé no té res per menjar, però passa. Bessos crema les barques al riu Oxus i continua fugint. Aviat els seus propis homes el lliuren, i Alexandre el fa executar.',
      ],
      place:
        'Una tradició: se sol pensar en el coll de Khawak, a 3.848 m. N’hi ha d’altres, i cap prova.',
    },
    jaxartes: {
      name: 'Khujand, Tadjikistan',
      title: 'Alexandria la Més Llunyana',
      source: '329 aC, 27 anys',
      summary:
        'Vora el riu Iaxartes, Alexandre aixeca una ciutat en vint dies i lluita contra els genets escites.',
      story: [
        'Alexandre arriba al riu Iaxartes, al límit de l’Imperi persa. Més enllà viuen els escites, un poble de genets.',
        'Hi vol una ciutat per guardar la frontera: Alexandria Escata, «la Més Llunyana». Aleshores tota la regió es revolta a la seva esquena.',
      ],
      quest:
        '**Troba Alexandria la Més Llunyana**, on el riu Iaxartes surt de la vall de Ferganà.',
      hint: 'El riu és l’actual Sirdarià. Busca al nord del Tadjikistan, uns 120 km al sud de Taixkent.',
      outcome: [
        'Les muralles són dretes en vint dies. Els escites disparen des de l’altra riba i se’n burlen, així que ell travessa sobre flotadors plens de fenc, com una vegada al Danubi, cobert per les catapultes.',
        'Guanya, però emmalalteix per l’aigua en mal estat. La revolta el retindrà dos anys en aquesta regió.',
      ],
      place:
        'Gairebé segur: era a Khujand o molt a prop, a la riba sud del riu.',
    },
    maracanda: {
      name: 'Samarcanda, Uzbekistan',
      title: 'La mort de Clitos',
      source: '328 aC, 28 anys',
      summary:
        'En una baralla d’embriacs, Alexandre mata Clitos, que li havia salvat la vida. L’any següent es casa amb Roxana.',
      story: [
        'Ara Alexandre porta roba persa i espera que el saludin com un rei persa. Als seus vells soldats no els agrada.',
        'En un banquet amb molt de vi, uns aduladors el posen per damunt dels herois, i un cantor es burla d’oficials macedonis que van perdre un combat. Clitos, que li va salvar la vida al Granic, s’aixeca: va ser la sang dels macedonis la que va fer gran Alexandre.',
      ],
      quest:
        '**Troba Maracanda**, la capital de Sogdiana, més tard una ciutat famosa de la Ruta de la Seda.',
      hint: 'És a l’est de l’Uzbekistan, a la vall del riu Zeravxan.',
      outcome: [
        'Uns amics treuen Clitos a fora, però ell torna a entrar. Alexandre agafa una llança i el travessa. A l’instant s’horroritza. Passa dies ajagut a la tenda, sense menjar.',
        'El 327 aC ataca una fortalesa damunt d’una roca, els defensors de la qual li aconsellen que busqui soldats amb ales. Tres-cents homes s’hi enfilen de nit amb cordes i estaques de tenda. Entre els presoners hi ha Roxana, i s’hi casa.',
      ],
      place:
        'Segur: l’antiga Maracanda és el turó d’Afrasiab, a la vora de la ciutat actual. On era la roca de Roxana, no ho sap ningú.',
    },
    hydaspes: {
      name: 'Riu Jhelum, Pakistan',
      title: 'Els elefants de Poros',
      source: '326 aC, 29 anys',
      summary:
        'Alexandre derrota el rei Poros i els seus elefants, i li torna el regne. Mor Bucèfal.',
      story: [
        'Alexandre entra a l’Índia. A l’altra riba del riu Hidaspes, crescut pel desglaç, hi ha el rei Poros, un home gegantí, amb una filera d’elefants de guerra. Els cavalls en tenen por, i és impossible desembarcar.',
        'Nit rere nit, Alexandre mana als seus homes que facin soroll al llarg de la riba, fins que Poros deixa de fer-ne cas.',
      ],
      quest:
        '**Troba el riu Hidaspes**, el primer dels cinc rius del Panjab quan es ve de l’oest.',
      hint: 'És al nord del Pakistan, uns 120 km al sud-est d’Islamabad, on el riu surt de les muntanyes.',
      outcome: [
        'En una nit de tempesta travessa riu amunt, amagat per una illa. A la batalla, els elefants ferits trepitgen amics i enemics. Poros lluita fins al final. Com vol que el tractin? «Com un rei». Alexandre li torna el regne, i encara més terres.',
        'Aquí mor el vell Bucèfal. Alexandre dona el seu nom a una ciutat.',
      ],
      place:
        'El riu és segur: és l’actual Jhelum. Es discuteix per on el va travessar, al llarg d’uns 50 km de riba.',
    },
    hyphasis: {
      name: 'Riu Beas, Índia',
      title: 'Ni un pas més',
      source: '326 aC, 30 anys',
      summary:
        'Després de vuit anys, els soldats es neguen a continuar. Alexandre fa mitja volta.',
      story: [
        'Més enllà del pròxim riu, diu la gent, hi ha terres riques, amb reis que tenen milers d’elefants. Alexandre vol continuar, fins a la fi del món.',
        'Els seus soldats fa vuit anys que són fora. Fa setmanes que plou. Es reuneixen al campament, i diuen que no faran ni un pas més.',
      ],
      quest:
        '**Troba el riu Hífasis**, un dels cinc rius del Panjab, el punt més a l’est on va arribar Alexandre.',
      hint: 'És al nord-oest de l’Índia, a l’est de la ciutat d’Amritsar.',
      outcome: [
        'Alexandre fa un discurs. Silenci. Es tanca tres dies a la tenda, però ningú no cedeix. Al final fa consultar els déus: els senyals són contraris a travessar. Els soldats ploren d’alegria.',
        'Fa construir dotze altars, alts com torres, per mostrar fins on va arribar. Després fa mitja volta.',
      ],
      place:
        'El riu és segur: és el Beas. Els altars no s’han trobat mai, de manera que aquest n’és només un tram possible.',
    },
    malli: {
      name: 'Multan, Pakistan',
      title: 'Sol dins la fortalesa',
      source: '325 aC, 30 anys',
      summary:
        'Alexandre salta sol dins una fortalesa dels mal·lis, i una fletxa li travessa el pit.',
      story: [
        'L’exèrcit baixa pels rius cap a l’oceà, en una flota construïda per a això. Pel camí ataca els mal·lis, que no es volen sotmetre. Moren a milers.',
        'A la ciutadella, l’assalt és massa lent per a Alexandre. Agafa una escala i hi puja el primer. Darrere seu, les escales es trenquen. És dalt de la muralla amb tres homes, un blanc fàcil.',
      ],
      quest:
        '**Troba la ciutat dels mal·lis**, a la plana on s’ajunten els rius del Panjab.',
      hint: 'És al centre del Pakistan, a l’est del riu Chenab, uns 300 km al sud-oest de Lahore.',
      outcome: [
        'Salta, però cap a dins. D’esquena al mur, lluita fins que una fletxa li travessa la cuirassa i se li clava al pit. Peucestes el cobreix amb l’escut de Troia. Els soldats hi irrompen, i no perdonen ningú.',
        'L’exèrcit el creu mort. Tan bon punt es pot moure, es fa portar en vaixell davant del campament, i aixeca la mà.',
      ],
      place:
        'Probable, no segur: la majoria identifica la ciutat amb Multan, una de les més antigues del Pakistan.',
    },
    indus: {
      name: 'Delta de l’Indus, Pakistan',
      title: 'L’oceà',
      source: '325 aC, 31 anys',
      summary:
        'Alexandre arriba a l’oceà, les marees del qual espanten els seus homes, i envia una flota al golf Pèrsic.',
      story: [
        'A Patala, el gran riu es divideix en dos. Alexandre hi fa construir un port, i baixa per un dels braços.',
        'De cop l’aigua desapareix, i els vaixells queden en sec. Els macedonis només coneixen la Mediterrània, que gairebé no té marees. Encara s’espanten més quan el mar torna.',
      ],
      quest:
        '**Troba les boques del riu Indus**, on desemboca al mar d’Aràbia.',
      hint: 'Són al sud del Pakistan, just al sud-est de Karachi.',
      outcome: [
        'Alexandre surt a mar oberta, per poder dir que ho ha fet. Sacrifica toros a Posidó, i llança copes d’or a les onades.',
        'El seu amic Nearc navegarà per la costa desconeguda fins al golf Pèrsic. Ell hi anirà per terra.',
      ],
      place:
        'El delta és segur, però des de llavors el riu ha canviat de curs moltes vegades, i la costa s’ha mogut. No se sap on era Patala.',
    },
    gedrosia: {
      name: 'Makran, Pakistan',
      title: 'El desert de Gedròsia',
      source: '325 aC, 31 anys',
      summary:
        'Seixanta dies de calor, sorra i set destrueixen una gran part de l’exèrcit.',
      story: [
        'Alexandre tria el pitjor camí de tornada: el desert de Gedròsia. Diuen que cap exèrcit no n’ha sortit viu, tret d’un grapat d’homes de la reina Semíramis i de Cir. Ell ho vol fer millor, i portar provisions a la flota.',
        'Marxen de nit per la calor. La sorra és fonda com la neu. Qui s’adorm es queda enrere.',
      ],
      quest:
        '**Troba el desert de Gedròsia**, al llarg de la costa entre l’Indus i l’entrada del golf Pèrsic.',
      hint: 'Mira la costa del sud-oest del Pakistan, a prop de la frontera amb l’Iran.',
      outcome: [
        'Quan gairebé no queda aigua, uns soldats n’hi porten una mica en un casc. Ell la vessa davant de tothom: no beurà si ells no poden.',
        'Una nit, una riuada s’endú les dones i els nens del campament. Al cap de seixanta dies arriben a Pura. Va ser pitjor, escriu Arrià, que tot el que havien patit a Àsia.',
      ],
      place:
        'La regió és segura, la ruta exacta no: anava en part per la costa i en part per l’interior, fins a Pura, probablement a prop de Bampur, a l’Iran.',
    },
    susa: {
      name: 'Susa, Iran',
      title: 'Susa',
      source: '324 aC, 31 anys',
      summary:
        'Alexandre i vuitanta dels seus es casen amb dones perses. Uns mesos després mor el seu amic Hefestió.',
      story: [
        'De tornada a Pèrsia, Alexandre castiga governadors que no esperaven que tornés. Després celebra el casament més gran del seu temps.',
        'Ell mateix es casa amb una filla de Darios, tot i que ja té dona. El seu millor amic, Hefestió, es casa amb la germana: els seus fills seran cosins.',
      ],
      quest:
        '**Troba Susa**, la capital d’hivern dels reis perses, a la plana a l’est del Tigris.',
      hint: 'És al sud-oest de l’Iran, uns 100 km al nord d’Ahvaz.',
      outcome: [
        'Vuitanta oficials es casen el mateix dia amb nobles perses, a la manera persa. Deu mil soldats que ja viuen amb dones d’Àsia reben regals. Macedonis i perses han de governar junts, però la idea agrada a pocs.',
        'A la tardor, a Ecbàtana, Hefestió emmalalteix i mor. Alexandre està fora de si.',
      ],
      place:
        'Segur: les ruïnes són al costat de la ciutat de Shush. Hi viu gent des de fa més de 6.000 anys.',
    },
    babylon: {
      name: 'Babilònia, Iraq',
      title: 'Babilònia',
      source: '323 aC, 32 anys',
      summary:
        'Alexandre planeja conquerir Aràbia, però emmalalteix després d’un banquet, i mor als 32 anys.',
      story: [
        'Uns sacerdots de Babilònia adverteixen Alexandre que no entri a la seva ciutat. Ell hi entra. Cauen corbs morts als seus peus, i un desconegut s’asseu al seu tron. Tothom hi veu mals presagis.',
        'Ja torna a fer plans: una flota, un port, una campanya a Aràbia. Llavors passa dues nits bevent amb un amic anomenat Medi, i se sent amb febre.',
      ],
      quest:
        '**Troba Babilònia**, la gran ciutat de l’Eufrates on acaba el viatge.',
      hint: 'És a l’Iraq, uns 85 km al sud de Bagdad.',
      outcome: [
        'La febre no baixa. Quan ja no pot parlar, els soldats exigeixen veure’l. Desfilen un a un davant del seu llit, i ell saluda cadascun amb un moviment del cap o dels ulls.',
        'A qui deixa l’imperi? «Al més fort», es diu que va respondre. Mor el juny del 323 aC, abans de fer 33 anys.',
      ],
      place:
        'Segur: una tauleta d’argila babilònica anota fins i tot la mort del rei. No se’n coneix la causa: s’ha pensat en la malària, la febre tifoide, el vi o el verí.',
    },
  },
}
