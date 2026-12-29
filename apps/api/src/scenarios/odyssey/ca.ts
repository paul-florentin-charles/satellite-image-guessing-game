import type { ScenarioTexts } from '../scenario.ts'
import type { OdysseyStop } from './stops.ts'

export const ca: ScenarioTexts<OdysseyStop> = {
  title: 'L’Odissea',
  summary:
    'Segueix Ulisses des de les ruïnes de Troia fins a casa seva, a Ítaca, entre gegants, fetilleres i monstres.',
  intro: [
    'Troia ha caigut. Després de deu anys de guerra, els reis grecs carreguen els vaixells i tornen a casa. Per a Ulisses, rei de la petita illa d’Ítaca, el viatge hauria de durar unes setmanes. Trigarà deu anys més.',
    'El seu viatge s’explica a l’Odissea, un poema atribuït a Homer i compost cap al segle VIII aC. Llegeix cada part de la història, troba al mapa on et porta i mira com creix la seva ruta.',
    'L’Odissea és un mite. Troia i Ítaca són al mapa, però des de l’antiguitat es discuteix on va passar la resta, o si va passar enlloc. Aquesta ruta segueix llocs que la tradició ha relacionat amb la història, i et diu fins a quin punt és segur cadascun.',
  ],
  ending: [
    'Vint anys després de marxar a la guerra, Ulisses és a casa. Dels dotze vaixells que van salpar amb ell de Troia no en va tornar cap, i de les seves tripulacions, només ell.',
    'El savi grec Eratòstenes no creia en mapes com aquest. Sabràs per on va vagar Ulisses, deia, quan trobis el sabater que va cosir el bot dels vents.',
  ],
  stops: {
    troy: {
      name: 'Troia, Turquia',
      title: 'Troia',
      source: 'Odissea, cant VIII',
      summary:
        'Gràcies al cavall de fusta, els grecs prenen la ciutat. Ulisses marxa cap a casa amb dotze vaixells.',
      story: [
        'Fa deu anys que els grecs assetgen Troia, i les muralles encara resisteixen. Aleshores Ulisses té una idea. Els grecs construeixen un enorme cavall de fusta, hi amaguen els seus millors guerrers i fan veure que se’n van.',
        'Els troians arrosseguen el cavall dins la ciutat i ho celebren. A la nit, els guerrers en surten i obren les portes.',
      ],
      quest:
        '**Troba Troia**, la ciutat propera a l’estret que porta de l’Egeu cap a la mar Negra.',
      hint: 'És a l’extrem nord-oest de Turquia, a l’entrada dels Dardanels.',
      outcome: [
        'La ciutat crema i la guerra s’ha acabat. Ulisses salpa cap a Ítaca amb dotze vaixells, plens d’homes que fa deu anys que no veuen la família.',
      ],
      place:
        'És un lloc àmpliament acceptat. Les ruïnes del turó de Hisarlık s’excaven des del segle XIX i són Patrimoni Mundial. Si la guerra dels poemes va passar de debò és una altra qüestió.',
    },
    ismaros: {
      name: 'Maronea, Grècia',
      title: 'Els cícons',
      source: 'Odissea, cant IX',
      summary:
        'Els grecs saquegen Ísmar i s’hi queden massa. Moren sis homes de cada vaixell, però Ulisses s’endú un vi molt fort.',
      story: [
        'El vent porta primer els vaixells a Ísmar, la ciutat dels cícons, que havien estat aliats de Troia. Ulisses i els seus homes l’assalten i es reparteixen el botí.',
        'Ell vol marxar de seguida. Els seus homes s’estimen més quedar-se a la platja, amb el vi i les ovelles.',
      ],
      quest:
        '**Troba Ísmar**, a la costa de Tràcia, a una curta travessia de Troia pel nord de l’Egeu.',
      hint: 'Mira a la costa del nord-est de Grècia, al nord de l’illa de Samotràcia.',
      outcome: [
        'A trenc d’alba, els cícons tornen amb els seus veïns. Sis homes de cada vaixell moren abans que els grecs aconsegueixin fugir.',
        'En surt una cosa bona: Maró, un sacerdot a qui Ulisses va perdonar la vida, li ha donat un vi molt fort. Aquest vi el salvarà.',
      ],
      place:
        'Força segur: Estrabó cita Ísmar com a ciutat dels cícons, a prop de Maronea, que deuria el nom a Maró. No se’n coneix el lloc exacte.',
    },
    'lotus-eaters': {
      name: 'Gerba, Tunísia',
      title: 'Els lotòfags',
      source: 'Odissea, cant IX',
      summary:
        'Qui tasta el lotus oblida casa seva. Ulisses ha de tornar els seus exploradors als vaixells per força.',
      story: [
        'Els vaixells estan a punt de doblar el cap Màlea, a l’extrem sud de Grècia. Ítaca és a només uns dies. Aleshores un vent del nord els arrossega mar endins durant nou dies.',
        'El desè arriben a una terra desconeguda. La gent és amable i ofereix als exploradors el seu menjar: el dolç fruit del lotus.',
      ],
      quest:
        '**Troba el país dels lotòfags**, una illa gran i plana davant la costa del nord d’Àfrica.',
      hint: 'És al golf de Gabès, al sud de Tunísia, i gairebé toca el continent.',
      outcome: [
        'Qui tasta el lotus oblida casa seva i només vol quedar-se i menjar-ne més. Ulisses s’endú per força els seus exploradors, que ploren, i els lliga sota els bancs dels remers.',
      ],
      place:
        'Una tradició antiga: l’historiador Polibi va triar Gerba al segle II aC. Abans que ell, Heròdot havia situat els lotòfags en un cap de la mateixa costa. A partir d’aquí, ningú no pot estar-ne segur.',
    },
    cyclops: {
      name: 'Illes Ciclòpies, Itàlia',
      title: 'El ciclop',
      source: 'Odissea, cant IX',
      summary:
        'Atrapat per Polifem, el gegant d’un sol ull, Ulisses l’encega i fuig sota les seves ovelles. Posidó venjarà el seu fill.',
      story: [
        'Ulisses i dotze homes exploren una cova plena de formatges i xais. Al vespre torna l’amo: Polifem, un gegant d’un sol ull, fill de Posidó, el déu del mar. Fa rodar una roca davant l’entrada i es menja dos dels homes.',
        'L’endemà al vespre ja en falten sis. Ulisses li serveix el vi fort de Maró i li diu que es diu «Ningú».',
      ],
      quest:
        '**Troba la costa dels ciclops**, al peu del volcà més alt d’Itàlia.',
      hint: 'El volcà és l’Etna. Mira a la costa que té a sota, a l’est de Sicília, a prop de Catània.',
      outcome: [
        'Quan el gegant s’adorm, els grecs l’enceguen amb una estaca ardent. «Ningú em fa mal!», crida, i els veïns se’n tornen al llit. Al matí els homes s’escapen, agafats al ventre de les seves ovelles.',
        'Des del vaixell, Ulisses no es pot estar de cridar el seu nom de debò. Polifem li llança roques i demana venjança al seu pare, Posidó.',
      ],
      place:
        'Una tradició antiga: Tucídides i Estrabó expliquen que els ciclops vivien a Sicília, tot i que Homer no ho diu mai. Es diu que les roques fosques davant d’Aci Trezza són les que va llançar Polifem.',
    },
    aeolus: {
      name: 'Lipari, Itàlia',
      title: 'El senyor dels vents',
      source: 'Odissea, cant X',
      summary:
        'Èol tanca els vents en un bot. A la vista d’Ítaca, la tripulació l’obre i la tempesta els retorna al punt de partida.',
      story: [
        'Èol, el senyor dels vents, viu en una illa flotant amb els seus sis fills i les seves sis filles. Durant un mes obsequia els seus hostes i els pregunta per la guerra.',
        'Com a regal de comiat, tanca tots els vents perillosos en un bot de cuir. Només queda lliure el suau vent de l’oest: bufa des de l’oest i empeny els vaixells cap a l’est, fins a Ítaca.',
      ],
      quest:
        '**Troba l’illa d’Èol**, en un grup d’illes volcàniques que porta el seu nom.',
      hint: 'Les illes Eòlies són just al nord de Sicília. Busca’n la més gran.',
      outcome: [
        'El desè dia veuen els focs d’Ítaca. Ulisses, que ha portat el timó tot el camí, s’adorm. Els seus homes es pensen que el bot és ple d’or i plata, i l’obren.',
        'La tempesta els retorna al punt de partida. Aquesta vegada Èol els fa fora: els déus deuen odiar un home així.',
      ],
      place:
        'Una tradició antiga: Estrabó escriu que Èol va ser rei de les illes al voltant de Lipari, que encara es diuen Eòlies. Alguns deien que vivia a Stromboli, una de les veïnes.',
    },
    laestrygonians: {
      name: 'Bonifacio, França',
      title: 'Els lestrígons',
      source: 'Odissea, cant X',
      summary:
        'En un port perfecte, uns gegants menjadors d’homes destrossen els vaixells a cops de roca. De dotze, en queda un.',
      story: [
        'Sense vent, els homes remen durant sis dies. El setè troben un port perfecte: una entrada estreta entre dos caps, penya-segats alts tot al voltant, aigua sense una onada.',
        'Onze vaixells hi amarren, l’un al costat de l’altre. Ulisses lliga el seu a una roca, a fora.',
      ],
      quest:
        '**Troba el port dels lestrígons**, sota uns penya-segats blancs, a l’estret entre dues grans illes.',
      hint: 'Les illes són Còrsega i Sardenya. El port és a l’extrem sud de Còrsega.',
      outcome: [
        'La gent d’aquesta terra són gegants, i mengen homes. Des dels penya-segats llancen roques, destrossen els vaixells i arponen els mariners com si fossin peixos.',
        'Ulisses talla l’amarra i fuig. De dotze vaixells, en queda un.',
      ],
      place:
        'Una idea moderna. Tucídides i Estrabó situaven aquests gegants a Sicília, però al segle XX el mariner i escriptor Ernle Bradford va reconèixer a Bonifacio el port que descriu Homer.',
    },
    circe: {
      name: 'Mont Circeo, Itàlia',
      title: 'Circe',
      source: 'Odissea, cant X',
      summary:
        'Circe converteix els exploradors en porcs. Amb l’ajuda d’Hermes, Ulisses els recupera i s’hi queda un any.',
      story: [
        'L’últim vaixell arriba a Eea, on viu la deessa Circe. Llops i lleons mansos ronden casa seva. Fa entrar els exploradors, els dona formatge, mel i vi, i els toca amb la seva vara.',
        'Es converteixen en porcs. Només un home, que s’havia quedat a fora, torna per explicar-ho.',
      ],
      quest:
        '**Troba la llar de Circe**, una muntanya solitària que s’alça vora el mar a la costa oest d’Itàlia.',
      hint: 'És més o menys a mig camí entre Roma i Nàpols.',
      outcome: [
        'El déu Hermes dona a Ulisses una herba, el moli, que el protegeix de la màgia. Circe es rendeix, retorna als porcs la forma humana i es converteix en la seva amant.',
        'S’hi queden un any. Després els seus homes li recorden casa seva. Circe el deixa marxar, però abans, li diu, ha de demanar el camí als morts.',
      ],
      place:
        'Una tradició antiga, viva en el nom de la muntanya. Homer parla d’una illa, i Estrabó explica que la muntanya ho sembla, entre el mar i els aiguamolls. En la seva època Circe hi tenia un temple.',
    },
    underworld: {
      name: 'Llac Avern, Itàlia',
      title: 'El país dels morts',
      source: 'Odissea, cant XI',
      summary:
        'L’endeví mort Tirèsias adverteix Ulisses: ningú no ha de tocar les vaques del déu del sol.',
      story: [
        'Cap viu no hi ha navegat mai abans. A la vora del món, Ulisses cava una fossa i l’omple amb la sang d’un moltó i d’una ovella negra.',
        'Els morts hi acudeixen en massa, atrets per la sang. Ell els manté a ratlla amb l’espasa i només n’espera un: Tirèsias, l’endeví cec.',
      ],
      quest:
        '**Troba l’entrada a l’inframon**, un llac en un antic cràter, a prop d’una gran ciutat del sud d’Itàlia.',
      hint: 'La ciutat és Nàpols. El llac és just a l’oest, a tocar de la costa.',
      outcome: [
        'Tirèsias l’adverteix: encara pot tornar a casa, però només si ningú no toca les vaques del déu del sol. Ulisses hi troba també Aquil·les, i la seva mare, que va morir de tant enyorar-lo. Tres vegades intenta abraçar-la, i tres vegades se li esmuny com una ombra.',
      ],
      place:
        'Una tradició antiga. Homer situa el país dels morts al confí de l’oceà, però Estrabó explica que abans d’ell l’escena se situava en aquest llac de cràter, on es deia que els morts donaven oracles.',
    },
    sirens: {
      name: 'Li Galli, Itàlia',
      title: 'Les sirenes',
      source: 'Odissea, cant XII',
      summary:
        'Lligat al pal, Ulisses escolta el cant mortal de les sirenes mentre els seus homes remen amb cera a les orelles.',
      story: [
        'Després d’una parada a casa de Circe, el vaixell posa rumb al sud. Ella ha advertit Ulisses: qui sent cantar les sirenes va cap a elles i no se’n va mai més. Al seu voltant jeuen els ossos dels qui les van escoltar.',
        'Ell tapa amb cera les orelles dels seus homes. Però vol sentir el cant.',
      ],
      quest:
        '**Troba les roques de les sirenes**, unes illes minúscules davant d’una famosa costa escarpada al sud de Nàpols.',
      hint: 'Són davant la costa amalfitana, entre Capri i Positano.',
      outcome: [
        'Els seus homes el lliguen al pal. Les sirenes li prometen tot el saber del món, i ell suplica que el deslliguin. Tal com els va ordenar, els seus homes el lliguen encara més fort i remen fins que el cant s’apaga.',
      ],
      place:
        'Una tradició antiga: Estrabó ja anomena «les Sirenes» aquests illots deserts i rocosos, però sap que d’altres les situen a prop de l’estret de Messina. El seu nom actual, «els galls», recorda que els grecs representaven les sirenes com a ocells amb cap de dona.',
    },
    'scylla-charybdis': {
      name: 'Estret de Messina, Itàlia',
      title: 'Escil·la i Caribdis',
      source: 'Odissea, cant XII',
      summary:
        'Escil·la atrapa sis homes. Després els altres es mengen les vaques sagrades i Zeus destrueix l’últim vaixell.',
      story: [
        'Després ve un estret amb un monstre a cada banda. Caribdis s’empassa el mar i l’escup, tres vegades al dia. Al davant, en una cova dalt del penya-segat, viu Escil·la, amb sis caps sobre sis colls llargs.',
        'Passar a prop de Caribdis és perdre el vaixell. Passar a prop d’Escil·la és perdre sis homes. El consell de Circe és clar: triar Escil·la.',
      ],
      quest:
        '**Troba l’estret d’Escil·la i Caribdis**, de només uns 3 km al punt més estret.',
      hint: 'Separa Sicília de la punta de la bota italiana.',
      outcome: [
        'Mentre tots miren el remolí, Escil·la atrapa sis homes. És la cosa més llastimosa que Ulisses va veure mai al mar.',
        'Després, a l’illa del déu del sol, els seus homes afamats acaben matant les vaques sagrades. Zeus fulmina el vaixell amb un llamp. Només sobreviu Ulisses, a la deriva sobre les restes durant nou dies.',
      ],
      place:
        'Una tradició antiga, i de les més populars: Tucídides ja l’esmenta i l’explica pels forts corrents de l’estret. Al costat continental, el poble de Scilla porta el nom del monstre.',
    },
    calypso: {
      name: 'Gozo, Malta',
      title: 'Calipso',
      source: 'Odissea, cants V i XII',
      summary:
        'La nimfa Calipso reté Ulisses set anys a la seva illa, fins que els déus l’obliguen a deixar-lo marxar.',
      story: [
        'Les onades el porten a Ogígia, una illa lluny de tot, on la nimfa Calipso viu en una cova entre vinyes i fonts. Ella el salva, se n’enamora i no el deixa marxar.',
        'Li ofereix fer-lo immortal. Cada dia, ell seu a la riba i mira el mar.',
      ],
      quest:
        '**Troba l’illa de Calipso**, la veïna petita de l’illa principal d’un país al sud de Sicília.',
      hint: 'El país és Malta. L’illa és just al nord-oest de la principal.',
      outcome: [
        'S’hi queda set anys. Per fi els déus se n’apiaden i envien Hermes a dir a Calipso que el deixi marxar. Ella li dona eines, pa i vi, i ell es construeix un rai.',
      ],
      place:
        'Una tradició antiga: el poeta Cal·límac ja anomenava aquesta illa, i Estrabó explica que d’altres l’hi van retreure. Damunt la badia de Ramla s’ensenya la cova de Calipso. D’altres situen Ogígia lluny, a l’Atlàntic.',
    },
    phaeacians: {
      name: 'Corfú, Grècia',
      title: 'Els feacis',
      source: 'Odissea, cants V a VIII',
      summary:
        'Nàufrag una altra vegada, Ulisses és acollit per Nausica. Als seus pares els explica tota la seva història.',
      story: [
        'El divuitè dia al rai, Ulisses veu muntanyes. També el veu a ell Posidó, que no ha oblidat el seu fill, el ciclop. Una tempesta fa miques el rai.',
        'Neda dos dies i dues nits, i s’arrossega fins a la riba d’Esquèria. Allà Nausica, la filla del rei, juga a pilota amb les seves amigues mentre s’eixuga la roba.',
      ],
      quest:
        '**Troba l’illa dels feacis**, una illa verda on l’Adriàtic s’uneix amb la mar Jònica.',
      hint: 'És una illa grega, molt a prop de la costa d’Albània.',
      outcome: [
        'Nausica envia l’estranger al palau dels seus pares. Al sopar, un aede canta el cavall de fusta, i Ulisses plora. El rei li pregunta qui és, i ell els explica tota la història que acabes de seguir.',
      ],
      place:
        'Una tradició antiga: al segle V aC, Tucídides ja escrivia que els feacis havien viscut a Corfú. Homer els situa lluny dels altres homes.',
    },
    ithaca: {
      name: 'Ítaca, Grècia',
      title: 'Ítaca',
      source: 'Odissea, cants XIII a XXIII',
      summary:
        'Disfressat de captaire, Ulisses venç els 108 pretendents de Penèlope. Només el llit la convenç que és ell.',
      story: [
        'Els feacis el porten a casa en una nit, adormit a la coberta d’un vaixell veloç. Quan es desperta a la platja, no reconeix la seva pròpia illa.',
        'Les coses van malament. Fa anys que 108 homes ocupen el seu palau, es mengen els seus ramats i pressionen la seva dona, Penèlope, perquè es casi amb un d’ells. La deessa Atena li dona l’aspecte d’un vell captaire.',
      ],
      quest:
        '**Troba Ítaca**, una illa petita i rocosa davant la costa oest de Grècia.',
      hint: 'És una de les illes Jòniques, just al costat de Cefalònia, molt més gran.',
      outcome: [
        'Només el seu vell gos, Argos, el reconeix, i mor. Penèlope promet casar-se amb qui aconsegueixi tensar l’arc d’Ulisses i disparar a través de dotze destrals. El captaire ho aconsegueix, i després gira l’arc contra els pretendents.',
        'Penèlope encara el posa a prova: que moguin el nostre llit, diu. No es pot moure, respon ell. El va construir ell mateix, al voltant d’una olivera viva. Ara ella ho sap.',
      ],
      place:
        'Àmpliament acceptat: l’illa porta aquest nom des de fa molt. Però la descripció d’Homer no hi encaixa bé, i alguns busquen la seva Ítaca a la propera Lèucada o a l’oest de Cefalònia.',
    },
  },
}
