import type { ScenarioTexts } from '../scenario.ts'
import type { MozartStop } from './stops.ts'

export const ca: ScenarioTexts<MozartStop> = {
  title: 'Els Mozart de gira',
  dates: '1763–1766',
  summary:
    'Travessa Europa en carruatge amb en Wolfgang, de set anys, i la seva germana Nannerl, d’onze, de cort en cort, fins a París, Londres i la Haia.',
  intro: [
    'El juny del 1763, un músic de Salzburg fa pujar la família a un carruatge. Leopold Mozart vol mostrar a Europa els seus dos fills: la Nannerl, d’onze anys, que toca el clavicèmbal com un mestre, i en Wolfgang, de set, que ja compon.',
    'Seran fora gairebé tres anys i mig. Viatja amb ells de cort en cort: llegeix cada part de la història, troba al mapa on et porta i mira com creix la ruta.',
    'Coneixem el viatge per les cartes d’en Leopold, els records de la Nannerl i els diaris de l’època. La música que sents és del mateix Wolfgang: peces breus del quadern de música de la Nannerl, on es van anotar les seves primeres obres, i passatges de les simfonies que va compondre pel camí.',
  ],
  ending: [
    'El viatge va fer famós en Wolfgang, que va aprendre dels millors músics d’Europa. Viatjarà bona part de la vida, i deixarà més de 800 obres quan mori a Viena el 1791, amb només 35 anys.',
    'Per a la Nannerl, els viatges es van acabar molt abans. Quan en Leopold porta en Wolfgang a Itàlia, el 1769, ella té 18 anys: massa gran per ser una nena prodigi, s’ha de quedar a casa. Farà classes de piano, i gràcies als seus records coneixem tan bé aquesta història.',
    'Ella també componia. «Em meravella que sàpigues compondre tan bé», li escriu en Wolfgang sobre una cançó avui perduda. Durant molt de temps es va creure que no en quedava res. El 2026, una biblioteca de Nova York va mostrar el final d’una petita obra seva, l’única coneguda, que s’havia pres per una del seu germà.',
  ],
  stops: {
    salzburg: {
      name: 'Salzburg, Àustria',
      title: 'Salzburg',
      source: '9 de juny del 1763',
      summary:
        'Leopold Mozart marxa amb la dona i els dos fills, de gran talent, per presentar-los a les corts d’Europa.',
      story: [
        'La Nannerl tenia set anys quan el pare li va començar a fer classes. El germà petit, de tres, seia al teclat després d’ella i buscava notes que sonessin bé juntes. Als cinc anys ja s’inventava peces pròpies.',
        'La tardor passada, els nens van tocar a Viena per a l’emperadriu Maria Teresa. En Wolfgang li va saltar a la falda i li va fer un petó. Ara en Leopold planeja una cosa més atrevida: arribar fins a París, passant per totes les corts que vulguin escoltar.',
      ],
      quest:
        '**Troba Salzburg**, la ciutat dels Mozart, a la vora nord dels Alps.',
      hint: 'És a Àustria, tocant a la frontera amb Alemanya, a uns 115 km a l’est de Múnic.',
      outcome: [
        'La família viu al tercer pis d’una casa de la Getreidegasse, un carrer estret del nucli antic. En Wolfgang hi va néixer. El propietari, el comerciant Lorenz Hagenauer, els deixa diners per al camí i rebrà la majoria de les cartes d’en Leopold.',
        'El 9 de juny del 1763 se’n van: en Leopold, la seva dona Anna Maria, la Nannerl i en Wolfgang. El quadern de la Nannerl va amb ells. Encara hi queden pàgines en blanc.',
      ],
      place:
        'Segur: la casa on va néixer en Wolfgang encara és al número 9 de la Getreidegasse, i és un museu des del 1880.',
    },
    wasserburg: {
      name: 'Wasserburg am Inn, Alemanya',
      title: 'Wasserburg',
      source: 'Juny del 1763',
      summary:
        'Es trenca una roda del carruatge. Per passar l’estona, en Wolfgang prova per primera vegada els pedals d’un orgue d’església.',
      story: [
        'El gran viatge comença malament. No són gaire lluny quan es trenca una roda del carruatge, i la reparació dura un dia sencer.',
        'Què fan uns músics quan s’avorreixen? Van a veure l’orgue de l’església. En Leopold explica a en Wolfgang per a què serveixen els pedals.',
      ],
      quest:
        '**Troba Wasserburg**, una ciutat antiga gairebé envoltada per un revolt del riu Inn, al camí de Múnic.',
      hint: 'És a Baviera, a uns 50 km a l’est de Múnic, venint de Salzburg.',
      outcome: [
        'En Wolfgang aparta el tamboret, perquè assegut no li arriben les cames, i toca dret, trepitjant els pedals «com si fes mesos que hi practiqués». Tothom queda meravellat, escriu en Leopold.',
        'D’ara endavant toca l’orgue allà on en troba un. L’admiren per això, diu el pare, encara més que al clavicèmbal.',
      ],
      place:
        'Segur: en Leopold ho explica en una carta. El riu encara envolta la ciutat antiga, i a la imatge es veu molt bé.',
    },
    nymphenburg: {
      name: 'Palau de Nymphenburg, Múnic, Alemanya',
      title: 'Nymphenburg',
      source: '12 de juny del 1763',
      summary:
        'Els nens toquen per a l’elector de Baviera al seu palau d’estiu, i en Wolfgang interpreta un concert per a violí.',
      story: [
        'És estiu, i els prínceps no són a les capitals. Cacen i fan festes als seus palaus de camp, i per això els Mozart van cap allà.',
        'El 12 de juny arriben a Múnic i van de dret a veure l’elector de Baviera. El príncep de Zweibrücken parla a favor seu.',
      ],
      quest:
        '**Troba Nymphenburg**, la residència d’estiu dels sobirans de Baviera, amb els seus llargs canals, als afores de Múnic.',
      hint: 'És a l’oest de Múnic, la ciutat més gran del sud d’Alemanya.',
      outcome: [
        'Toquen per a l’elector una vegada i una altra. En Wolfgang interpreta un concert al violí i s’inventa els passatges de solista «del seu propi cap». Dues vetllades donen la meitat del que en Leopold guanya en un any.',
        'A Augsburg, la ciutat natal d’en Leopold, hi ha tres concerts. La seva pròpia mare no va a cap: estan renyits.',
      ],
      place:
        'Segur: el palau encara hi és, amb el parc i els canals, i les cartes d’en Leopold expliquen la visita.',
    },
    schwetzingen: {
      name: 'Schwetzingen, Alemanya',
      title: 'Schwetzingen',
      source: '18 de juliol del 1763',
      summary:
        'Quatre hores de música al palau de l’elector palatí, amb la que en Leopold anomena la millor orquestra d’Alemanya.',
      story: [
        'Els dies al carruatge són llargs. Per passar el temps, en Wolfgang s’inventa un país: el regne de Rücken, on només viuen nens i ell n’és el rei. Li dona lleis i fa que un criat en dibuixi el mapa.',
        'Els espera la cort d’estiu de Karl Theodor, un elector que estima la música més que res i manté una orquestra famosa.',
      ],
      quest:
        '**Troba Schwetzingen**, un palau amb un enorme jardí rodó, a la plana del Rin.',
      hint: 'És al sud-oest d’Alemanya, entre Heidelberg i Mannheim, no gaire lluny del Rin.',
      outcome: [
        'El 18 de juliol, la cort escolta de cinc a nou del vespre. Els nens, escriu en Leopold, han esvalotat tot Schwetzingen.',
        'Ell admira l’orquestra: joves ben educats, «ni bevedors ni jugadors». No li cal dir amb qui els compara. A Heidelberg, allà a prop, en Wolfgang toca tan bé l’orgue que hi inscriuen el seu nom.',
      ],
      place:
        'Segur: el palau i el jardí encara hi són. La inscripció de l’orgue de Heidelberg s’ha perdut.',
    },
    frankfurt: {
      name: 'Frankfurt del Main, Alemanya',
      title: 'Frankfurt',
      source: 'Agost del 1763',
      summary:
        'Un concert es converteix en quatre. Entre el públic hi ha un noi de catorze anys: Goethe.',
      story: [
        'A Magúncia, el sobirà està malalt, i a la cort no hi ha res a guanyar. La família fa tres concerts a la ciutat i agafa un vaixell que remunta el Main.',
        'Aquí no hi ha cap príncep, sinó comerciants rics. En Leopold lloga una sala i posa un anunci. Només està previst un concert.',
      ],
      quest:
        '**Troba Frankfurt**, la ciutat lliure dels comerciants i les fires, a la vora del Main.',
      hint: 'És al mig de l’oest d’Alemanya, a uns 30 km a l’est d’on el Main desemboca al Rin.',
      outcome: [
        'N’hi haurà quatre. El nen, promet el diari, tocarà amb un drap damunt de les tecles tan bé com si les veiés, i dirà el nom de qualsevol nota que senti, encara que sigui d’una campana, un got o un rellotge.',
        'Entre el públic seu un noi de catorze anys, Johann Wolfgang von Goethe. Ja vell, encara recorda «aquell homenet amb la perruca empolvorada i l’espasa».',
      ],
      place:
        'Segur: es coneix l’anunci del 30 d’agost del 1763, que fins i tot diu el nom de la sala.',
    },
    aachen: {
      name: 'Aquisgrà, Alemanya',
      title: 'Aquisgrà',
      source: 'Setembre del 1763',
      summary:
        'Una princesa de Prússia omple els nens de petons, però no té diners. En Leopold rebutja la invitació a Berlín.',
      story: [
        'Baixen pel Rin en vaixell, per Coblença i Bonn, fins a Colònia, d’on només anoten una «catedral bruta». Encara trigaran més d’un segle a acabar-la.',
        'Després el camí gira cap a l’oest, a una ciutat amb aigües termals on els poderosos van a banyar-se. Entre els hostes hi ha la princesa Amàlia de Prússia, germana de Frederic el Gran. Estima la música, i ella mateixa compon.',
      ],
      quest:
        '**Troba Aquisgrà**, l’antiga ciutat de Carlemany, coneguda per les aigües termals.',
      hint: 'És la ciutat més occidental d’Alemanya, on es troba amb Bèlgica i els Països Baixos, a uns 60 km a l’oest de Colònia.',
      outcome: [
        'La princesa està encantada i vol que vagin a Berlín. En Leopold diu que no. «No té diners», explica en una carta.',
        'Si els petons que va fer als nens, sobretot a en Wolfgang, haguessin estat monedes d’or, continua, viurien bé. Però ni l’hostaler ni el mestre de postes no cobren en petons.',
      ],
      place:
        'Segur: ho explica la carta d’en Leopold. La gent encara es banya a les aigües termals.',
    },
    brussels: {
      name: 'Brussel·les, Bèlgica',
      title: 'Brussel·les',
      source: 'Octubre i novembre del 1763',
      summary:
        'Setmanes esperant un príncep que s’estima més caçar. En Wolfgang ho aprofita per compondre.',
      story: [
        'El 5 d’octubre arriben a la capital dels Països Baixos austríacs. La governa el príncep Carles de Lorena, cunyat de l’emperadriu. En Leopold espera tocar davant d’ell i no gosa marxar.',
        'Espera una setmana rere l’altra. L’hostal no és barat. El príncep, es queixa, no fa res més que caçar, menjar i beure.',
      ],
      quest:
        '**Troba Brussel·les**, aleshores seu del governador austríac i avui capital de Bèlgica.',
      hint: 'És al mig de Bèlgica, a uns 45 km al sud d’Anvers.',
      outcome: [
        'A en Wolfgang no li fa res. El 14 d’octubre acaba una peça alegre per a clavicèmbal, un Allegro en do. Obrirà la primera obra seva que s’imprimeixi.',
        'El 7 de novembre el príncep ve per fi, i és un gran concert. Una setmana després són camí de París.',
      ],
      place:
        'Segur: hi ha cartes d’en Leopold escrites aquí, i la peça porta la data.',
    },
    versailles: {
      name: 'Versalles, França',
      title: 'Versalles',
      source: 'Novembre del 1763 – abril del 1764',
      summary:
        'Al sopar de Cap d’Any, en Wolfgang està dret al costat de la reina, i s’imprimeix la seva primera música.',
      story: [
        'París! Hi arriben el 18 de novembre amb moltes cartes de recomanació. Només una serveix d’alguna cosa, diu en Leopold: la que va adreçada a Melchior Grimm, un escriptor alemany que coneix tothom. Ell els obre totes les portes.',
        'La nit de Nadal se’n van dues setmanes a la cort. Madame de Pompadour fa posar en Wolfgang dret damunt d’una taula, davant d’ella. Ell li vol fer un petó, i ella s’aparta. «Qui és aquesta, que no em vol fer un petó?», pregunta. «L’emperadriu sí que me’n va fer!»',
      ],
      quest:
        '**Troba Versalles**, el palau del rei Lluís XV, amb jardins sense fi, a tocar de París.',
      hint: 'És a uns 17 km al sud-oest del centre de París.',
      outcome: [
        'El dia de Cap d’Any fan entrar la família al sopar reial. En Wolfgang està al costat de la reina Maria, que va créixer parlant alemany. Ella hi xerra, li dona dolços i tradueix per al rei.',
        'De tornada a París fan dos concerts, i s’imprimeixen quatre sonates com a obra d’un nen de set anys. S’hi escapa un error. En Leopold es consola: almenys demostra que les ha escrites en Wolfgang.',
      ],
      place:
        'Segur: ho expliquen moltes cartes i records. Situem la parada a Versalles. La família va viure sobretot a París, i per tant un clic allà també val.',
    },
    calais: {
      name: 'Calais, França',
      title: 'Calais',
      source: 'Abril del 1764',
      summary:
        'La família veu el mar, passa a Anglaterra en un vaixell petit i es mareja moltíssim.',
      story: [
        'Londres no entrava en el pla. Però a París tothom diu el mateix a en Leopold: als anglesos els encanten els músics estrangers, i els paguen bé.',
        'El 10 d’abril se’n van. Per fi arriben al mar. La Nannerl escriu al diari «com el mar s’escapa i torna una altra vegada».',
      ],
      quest:
        '**Troba Calais**, el port on el mar entre França i Anglaterra és més estret.',
      hint: 'És a la punta nord de França, davant de Dover, a uns 235 km al nord de París.',
      outcome: [
        'Ha vist la marea: Salzburg és lluny de qualsevol mar. El vaixell del correu va ple, i en Leopold en lloga un de petit per a ells sols.',
        'Per a l’estómac és mala idea. Tots es maregen moltíssim. Des de Dover continuen cap a Londres.',
      ],
      place:
        'Segur: ho expliquen tant el diari de la Nannerl com les cartes d’en Leopold.',
    },
    london: {
      name: 'Londres, Anglaterra',
      title: 'Londres',
      source: 'Abril del 1764 – juliol del 1765',
      summary:
        'Quinze mesos amb un rei amable, un amic que es diu Bach, l’examen d’un erudit i la primera simfonia d’en Wolfgang.',
      story: [
        'Quatre dies després d’arribar toquen per al rei Jordi III i la reina Carlota. Unes setmanes més tard, el carruatge reial se’ls creua al parc. El rei treu el cap per la finestra, somrient, i saluda en Wolfgang.',
        'El mestre de música de la reina és Johann Christian Bach, un fill del gran Bach. Asseu en Wolfgang als genolls i toquen junts una sonata, un compàs cadascun per torns. Qui no mirés, diu la Nannerl, hauria cregut que tocava una sola persona.',
      ],
      quest:
        '**Troba Londres**, la ciutat més gran d’Europa en aquella època, a la vora del Tàmesi.',
      hint: 'És al sud-est d’Anglaterra, a uns 60 km de la desembocadura del Tàmesi.',
      outcome: [
        'A l’estiu, en Leopold es posa greument malalt. Es muden a una casa tranquil·la de Chelsea, on ningú no pot tocar cap instrument. Així que en Wolfgang, amb vuit anys, escriu una simfonia, amb la Nannerl al costat. «Recorda’m que doni alguna cosa bona de debò a la trompa», li diu.',
        'Un erudit, Daines Barrington, comprova si de veritat és un nen. En Wolfgang llegeix a primera vista una música difícil i s’inventa una ària de fúria. Llavors entra un gat. Deixa a l’instant el clavicèmbal i triga molt a tornar. Barrington en queda convençut.',
      ],
      place:
        'Segur: la casa on potser va escriure la simfonia encara és al 180 d’Ebury Street, i una placa ho recorda. La imatge està presa allà. Val un clic a qualsevol lloc del centre.',
    },
    hague: {
      name: 'La Haia, Països Baixos',
      title: 'La Haia',
      source: 'Setembre del 1765 – març del 1766',
      summary:
        'La Nannerl és a punt de morir d’unes febres; després es posa malalt en Wolfgang. Continua component al llit.',
      story: [
        'En Leopold vol tornar a casa. Però un enviat li prega que vagi a Holanda, on una princesa, germana del jove príncep d’Orange, desitja sentir els nens. A Lilla, la malaltia els reté quatre setmanes.',
        'Hi arriben l’11 de setembre. La Nannerl té un refredat que es torna una febre perillosa. A l’octubre rep els últims sagraments. Els pares, al costat del llit, li parlen de la mort, mentre en Wolfgang fa música a l’habitació del costat.',
      ],
      quest:
        '**Troba la Haia**, on hi ha la cort dels prínceps d’Orange, a prop de la costa d’Holanda.',
      hint: 'És a l’oest dels Països Baixos, vora el mar del Nord, a uns 50 km al sud-oest d’Amsterdam.',
      outcome: [
        'Un metge enviat per la princesa canvia el tractament, i la Nannerl viu. Tot just s’aixeca, es posa malalt en Wolfgang, durant setmanes. Fa que li posin una fusta damunt del llit per poder escriure. D’aquells mesos és la seva cinquena simfonia.',
        'El març del 1766, el príncep fa divuit anys. Per a la festa, en Wolfgang escriu una alegre barreja de melodies, amb trompes i una cornamusa imitada. Acaba amb la cançó que xiula tot el país, el Wilhelmus, avui himne nacional.',
      ],
      place:
        'Segur: les cartes, els diaris i la música impresa anomenen la ciutat.',
    },
    haarlem: {
      name: 'Haarlem, Països Baixos',
      title: 'Haarlem',
      source: 'Primavera del 1766',
      summary:
        'Conviden en Wolfgang, de deu anys, a tocar un dels orgues més grans del món.',
      story: [
        'És Quaresma, i a Amsterdam està prohibida qualsevol diversió. Els Mozart poden tocar igualment: els dons d’aquests nens, decideixen les autoritats, serveixen la glòria de Déu.',
        'Després un impressor porta un regal a en Leopold: el seu propi llibre sobre com tocar el violí, en neerlandès. L’organista que l’acompanya té una invitació per a en Wolfgang.',
      ],
      quest:
        '**Troba Haarlem**, que a la seva gran església té un dels orgues més famosos del món, una mica a l’oest d’Amsterdam.',
      hint: 'És a l’oest dels Països Baixos, a uns 18 km a l’oest d’Amsterdam, a prop de les dunes.',
      outcome: [
        'L’endemà, en Wolfgang, que ha fet deu anys al gener, toca l’orgue de Sant Bavó. Quan es va acabar, el 1738, era el més gran del món.',
        'Händel el va tocar abans que ell, i Mendelssohn després. Melville fins i tot el cita a «Moby Dick»: els ossos de la boca d’una balena li recorden els seus mil tubs. Encara es pot sentir en concerts.',
      ],
      place:
        'Segur: l’església és al mig del nucli antic, al centre de la imatge. La melodia que sents és el Wilhelmus.',
    },
    dijon: {
      name: 'Dijon, França',
      title: 'Dijon',
      source: 'Juliol del 1766',
      summary:
        'De tornada a casa, els nens toquen amb una orquestra local. En Leopold té una paraula per a cada músic.',
      story: [
        'Per Brussel·les tornen a París. Grimm troba que tots dos han progressat molt. Ningú, escriu, no toca el clavicèmbal amb més brillantor que la Nannerl, tret del seu germà.',
        'Però un prodigi vist dues vegades ja no ho és tant. Al juliol emprenen la tornada, amb una marrada: el príncep de Condé els ha convidat al lloc on es reuneixen els estats de la seva província.',
      ],
      quest: '**Troba Dijon**, l’antiga capital dels ducs de Borgonya.',
      hint: 'És a l’est de França, a uns 260 km al sud-est de París i 175 km al nord de Lió.',
      outcome: [
        'El 19 de juliol fan un concert amb músics de la ciutat. En Leopold anota què en pensa: «molt mediocre», «un italià miserable, detestable», «tots uns ases», «un gratador», «podrit».',
        'A Lió es queden un mes. Un comerciant hi té una broma preferida: en Wolfgang li ha de cantar una cançó italiana amb unes ulleres al nas.',
      ],
      place:
        'Segur: les notes d’en Leopold donen la ciutat, el dia i els músics.',
    },
    geneva: {
      name: 'Ginebra, Suïssa',
      title: 'Ginebra',
      source: 'Agost del 1766',
      summary:
        'Un compositor escriu una peça molt difícil per posar a prova en Wolfgang, i l’enxampa inventant-se el que no pot tocar.',
      story: [
        'A en Leopold el tempta continuar cap a Itàlia sense més. «El nostre propi interès i l’amor als viatges» li ho demanen. Però ha promès tornar a casa, i compleix la paraula.',
        'Així que agafen el camí més curt, per Suïssa, fins a una ciutat al final d’un gran llac. Està esvalotada, i en Leopold ho troba tot en desordre.',
      ],
      quest: '**Troba Ginebra**, on el Roine surt del llac més gran dels Alps.',
      hint: 'És a l’extrem sud-oest de Suïssa, gairebé envoltada per França, a uns 110 km al nord-est de Lió.',
      outcome: [
        'Els nens fan dos concerts. Un jove compositor de Lieja, André Grétry, escriu per a en Wolfgang un Allegro tan difícil com pot. El nen el toca sense aturar-se, i tothom crida miracle.',
        'Tothom menys Grétry. Molts anys després explica per què: on era massa difícil, en Wolfgang simplement havia tocat una altra cosa que encaixava.',
      ],
      place:
        'Segur: Grétry explica la visita a les seves memòries. Si la busques al llibre de Jahn, la traducció anglesa diu «Ghent», Gant. És un error: en alemany, Ginebra es diu «Genf».',
    },
    zurich: {
      name: 'Zúric, Suïssa',
      title: 'Zúric',
      source: 'Setembre i octubre del 1766',
      summary:
        'Dues setmanes amb la família d’un poeta, que els regala els seus llibres i els veu marxar amb recança.',
      story: [
        'A Lausana només hi volen passar. Però gent distingida els demana que es quedin, i s’hi queden cinc dies. A Berna és una setmana.',
        'Després arriben a una ciutat vora un altre llac, on els espera un pintor i poeta llegit a tot Europa: Salomon Gessner.',
      ],
      quest: '**Troba Zúric**, a l’extrem nord d’un llac llarg i estret.',
      hint: 'És al nord de Suïssa, a uns 95 km al nord-est de Berna.',
      outcome: [
        'S’hi queden dues setmanes, i el comiat és dur per a tots. Gessner els regala les seves obres i hi escriu al principi: «Que siguin tan feliços com extraordinari és el seu mèrit!»',
        'Es refereix als dos nens, «honor del seu país i admiració del món».',
      ],
      place:
        'Segur: conservem la dedicatòria de Gessner, tot i que la data impresa al llibre de Jahn, el 3 d’agost, no pot ser correcta. Aleshores eren a Lió.',
    },
    donaueschingen: {
      name: 'Donaueschingen, Alemanya',
      title: 'Donaueschingen',
      source: 'Octubre del 1766',
      summary:
        'Dotze dies de música, cada vespre de cinc a nou, per a un príncep que plora quan se’n van.',
      story: [
        'Ha arribat la tardor. Per Winterthur i Schaffhausen, més enllà del Rin, tornen a terres alemanyes.',
        'El príncep Joseph Wenzel de Fürstenberg, que estima la música, els espera a la seva petita ciutat.',
      ],
      quest:
        '**Troba Donaueschingen**, la petita ciutat dels prínceps de Fürstenberg, on neix el Danubi.',
      hint: 'És al sud-oest d’Alemanya, a la vora de la Selva Negra, a uns 30 km al nord de Schaffhausen.',
      outcome: [
        'S’hi queden dotze dies i toquen cada vespre de cinc a nou, sempre alguna cosa nova. La barreja de melodies de la Haia n’és una.',
        'Quan se’n van, el príncep plora. A Biberach, en Wolfgang competeix a l’orgue amb un altre noi, dos anys més gran. No guanya cap dels dos, i tots dos es fan més famosos.',
      ],
      place:
        'Segur: en Leopold parla dels dotze dies. El palau encara és dels prínceps de Fürstenberg, que hi viuen.',
    },
    home: {
      name: 'Salzburg, Àustria',
      title: 'A casa',
      source: '29 de novembre del 1766',
      summary:
        'Després de gairebé tres anys i mig, la família torna al seu petit pis, amb un bagul ple de regals.',
      story: [
        'Una última cort, a Múnic. Al sopar, en Wolfgang seu al costat de l’elector, que li taral·leja uns compassos. Abans que s’acabi l’àpat n’ha escrit una peça amb llapis. Després torna a posar-se malalt.',
        'Fa molt que enyora casa seva. Un matí, durant el viatge, es va despertar plorant perquè li faltaven els amics, i els va anomenar un per un.',
      ],
      quest: '**Troba el camí de casa**, a la ciutat on va començar el viatge.',
      hint: 'Ja hi has estat: a la vora nord dels Alps, just a l’altra banda de la frontera austríaca, a uns 115 km a l’est de Múnic.',
      outcome: [
        'El 29 de novembre del 1766 el carruatge s’atura a la Getreidegasse. En Wolfgang tenia set anys en marxar i en té gairebé onze. La Nannerl en té quinze. Només els regals, calcula un monjo, valen 12.000 florins, més de trenta anys del sou d’en Leopold. Creu que el viatge ha costat encara més.',
        'Uns dies després toquen a la catedral una simfonia d’en Wolfgang. L’arquebisbe no creu que sigui seva: no és, diu, prou dolenta per ser d’un nen.',
      ],
      place:
        'Segur: és la mateixa casa que al principi. La família hi va viure fins al 1773.',
    },
  },
}
