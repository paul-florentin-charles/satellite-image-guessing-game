/**
 * Names in French, Spanish, Catalan and Italian, in this order, for what the
 * titles of Wikipedia do not give, or give in a stiff form. By English name,
 * without the country, year or town. Leave one empty to use the title after
 * all, or else the English name; "=" is the English name.
 */
const NAMES = `
China|Chine|China|Xina|Cina
DR Congo|RD Congo|RD del Congo|RD del Congo|RD del Congo
Eswatini|=|Esuatini|=|=
Micronesia|Micronésie|=|Micronèsia|=
Moldova|||Moldàvia|
Monaco||||=
Palau|||=|
Palestine|||Palestina|Palestina
Northern Mariana Islands|Îles Mariannes du Nord|Islas Marianas del Norte|Illes Mariannes Septentrionals|Isole Marianne Settentrionali
American Samoa|Samoa américaines|Samoa Americana|Samoa Americana|Samoa Americane
Saint Vincent and the Grenadines||||Saint Vincent e Grenadine
United States|||Estats Units|Stati Uniti
Ireland|||Irlanda|
Timor-Leste||||Timor Est
Greenland|Groenland|Groenlandia|Groenlàndia|Groenlandia
Hawaii|Hawaï|Hawái|=|=
Tenerife|=|=|=|=
French Polynesia|Polynésie française|Polinesia Francesa|Polinèsia Francesa|Polinesia francese
Galápagos|=|=|=|=
Azores|Açores|=|Açores|Azzorre
Kuril Islands|Îles Kouriles|Islas Kuriles|Illes Kurils|Isole Curili
Faroe Islands|Îles Féroé|Islas Feroe|Illes Fèroe|Fær Øer
Falkland Islands|Îles Malouines|Islas Malvinas|Illes Malvines|Isole Falkland
Saint Helena|Sainte-Hélène|Santa Elena|Santa Helena|Sant'Elena
French Guiana|Guyane|Guayana Francesa|Guaiana Francesa|Guyana francese
Jerusalem|Jérusalem|Jerusalén|=|Gerusalemme
Atlantic Forest|Forêt atlantique|Mata Atlántica|Mata Atlàntica|Foresta atlantica
Grand Erg Oriental|=|Gran Erg Oriental|Gran Erg Oriental|Grande Erg Orientale
Sahara|=|Sáhara|Sàhara|=
Taiwan||Taiwán|=|
Réunion||||La Riunione
Occitanie|=|Occitania|Occitània|Occitania
Basque Country|||País Basc|
Tyrol||Tirol|Tirol|
Ticino|Tessin|Tesino|=|=
Valais|=|=|=|Vallese
Graubünden|Grisons|Grisones|Grisons|Grigioni
Podlaskie Voivodeship|Podlachie|Podlaquia|Podlàquia|Podlachia
Warmian–Masurian Voivodeship|Varmie-Mazurie|Varmia y Masuria|Vàrmia i Masúria|Varmia-Masuria
Friesland||Frisia|Frísia|
Zeeland||Zelanda||
Wallonia|Wallonie|Valonia||
Lapland||Laponia||Lapponia
Skåne County|Scanie|Escania|Escània|Scania
Yakutia|Iakoutie|Yakutia|Iacútia|Jacuzia
Chukotka|Tchoukotka|=|Txukotka|Čukotka
Kaliningrad Oblast||||Oblast di Kaliningrad
Kamchatka Krai|||Territori de Kamtxatka|
Zakarpattia Oblast||||Oblast della Transcarpazia
Guangdong||Cantón||
Balochistan||Baluchistán||
Aceh||=||
Otago||=||
Canterbury|=|=|=|=
Bahia||Bahía|=|
Acre|||=|
Rio Grande do Sul||=||
Tocantins|||=|
Oaxaca|||=|
Chihuahua|||=|
Sonora|||=|
Western Cape||Cabo Occidental||Capo Occidentale
KwaZulu-Natal||=||
Limpopo||=|=|=
Northern Cape||Cabo Septentrional||Capo Settentrionale
Aysén Region||Región de Aysén||
La Guajira Department|=|=|=|La Guajira
Chocó Department||||Chocó
Loreto Department|Loreto|Loreto|Loreto|Loreto
Fars Province||||Provincia di Fars
Tigray Region||Tigray|Tigre|Tigrè
Somali Region|Région Somali|||Regione dei Somali
Khövsgöl Province|Province de Khövsgöl|||Provincia di Hôvsgôl
Mangystau Region|Région de Manguistaou|||
Syunik Province||||Provincia di Syunik
Nakhchivan||Najicheván||Naxçıvan
New York|=|Nueva York|Nova York|=
Washington D.C.|Washington|=|=|=
Mexico City|Mexico|||
Tel Aviv|=|=|=|=
Mumbai|||Bombai|
Marseille|||Marsella|
Ashgabat|||Aixkhabad|Ashgabat
Karaganda|||=|
Cartagena|Carthagène|=|=|=
Santarém|||=|
Khujand||||Khujand
Lake Geneva|Lac Léman|||Lago di Ginevra
Lake Titicaca||||Lago Titicaca
Lake Chad||||Lago Ciad
Vänern|Lac Vänern|||Lago Vänern
Vättern|Lac Vättern||Llac Vättern|Lago Vättern
Lake Balaton|||Llac Balaton|Lago Balaton
Crater Lake|||=|
Lake Balkhash|||Llac Balkhaix|Lago Balkhash
Issyk-Kul|Lac Issyk-Koul||Llac Issik Kul|Lago Issyk-Kul
Lake Nicaragua||Lago de Nicaragua||
Qinghai Lake|||Llac Qinghai|
Lake Volta||||Lago Volta
Lake Eyre|Lac Eyre|Lago Eyre|Llac Eyre|Lago Eyre
Lake Peipus|||Llac Peipus|Lago Peipus
Lake Inari|||Llac Inari|Lago Inari
Reindeer Lake|||Llac Reindeer|
Lake Khövsgöl||||Lago Hôvsgôl
Lake Okeechobee|||Llac Okeechobee|
Tonlé Sap|=|=|=|=
Mar Chiquita|=|=|=|=
Salton Sea|Mer de Salton|||
Lake Tai|Lac Tai|Lago Tai|Llac Tai|Lago Tai
Mjøsa|Lac Mjøsa|Lago Mjøsa|Llac Mjøsa|Lago Mjøsa
English Channel|La Manche|||
Gulf of Saint Lawrence|Golfe du Saint-Laurent|Golfo de San Lorenzo|Golf de Sant Llorenç|Golfo di San Lorenzo
Gulf of Khambhat|Golfe de Cambay|Golfo de Khambhat|Golf de Khambhat|Golfo di Khambhat
Gulf of Kutch|||Golf de Kutch|
Bohai Sea|Mer de Bohai||Mar de Bohai|
Yangtze||||=
Ob River|Ob|Río Obi|Obi|Ob
Ural River|Oural|Río Ural|Ural|Ural
Salween|Salouen|Río Saluén|=|=
Caucasus Mountains|Caucase|Cáucaso|Caucas|Caucaso
Southern Alps|Alpes du Sud (Nouvelle-Zélande)|||Alpi meridionali
Apennines|Apennins|Apeninos|Apenins|Appennini
Patagonian Andes|Andes de Patagonie|Andes patagónicos|Andes patagònics|Ande patagoniche
Massif Central|||Massís Central|
Drakensberg||||=
Espinhaço Mountains||||Serra do Espinhaço
Torngat Mountains||||Monti Torngat
Ethiopian Highlands|Hauts plateaux d'Éthiopie|||
MacDonnell Ranges||||Monti MacDonnell
Hamersley Range|||Serralada Hamersley|Monti Hamersley
Kopet Dag|||=|
Jura Mountains|Jura|Jura|Jura|Giura
Vosges|=|Vosgos||
Denali|=|||Denali
Sugarloaf Mountain|Pain de Sucre||Pa de Sucre|
Annapurna|=|=|=|=
Dhaulagiri||||=
Puncak Jaya||=||
Triglav||||Tricorno
Grand Teton|||=|
Snowdon|||=|
Mount Mulanje|Mont Mulanje|Monte Mulanje|Mont Mulanje|Monte Mulanje
Mount Gongga|Mont Gongga||Mont Gongga|Monte Gongga
Lenin Peak||||Picco Lenin
Kilimanjaro|Kilimandjaro|=|=|Kilimangiaro
Mount Teide|Teide|Teide|Teide|Teide
Yellowstone Caldera|||Caldera de Yellowstone|
Campi Flegrei|Champs Phlégréens|Campos Flégreos|Camps Flegreus|=
Ngorongoro Crater|Cratère du Ngorongoro|Cráter del Ngorongoro|Cràter del Ngorongoro|Cratere di Ngorongoro
Taal|=|=|=|=
Stromboli||||=
Mount Taranaki|Mont Taranaki|||
Villarrica||Villarrica|=|
Cotopaxi||=||
Chimborazo||=||
Erta Ale||=||
Nevado del Ruiz||=||
Santa María|=|=|=|=
Sangay||=||
Tungurahua||=||
Llullaillaco||=||
Licancabur||=||
Arenal Volcano|||Volcà Arenal|
Ol Doinyo Lengai|||=|
Mount Shasta|||Mont Shasta|
Mount Rinjani|||Mont Rinjani|
Mount Washington|||Mont Washington|
Mount Baker|||Mont Baker|
Mount Meru|Mont Meru|Monte Meru|Mont Meru|Monte Meru
Mount Yasur|||Mont Yasur|Monte Yasur
Mount Aniakchak||||Monte Aniakchak
Masaya Volcano|||Volcà Masaya|
Nabro Volcano|||Volcà Nabro|Vulcano Nabro
Paektu Mountain|Mont Paektu|Monte Paektu|Mont Paektu|Monte Paektu
Mount Nemrut|Mont Nemrut|Monte Nemrut|Mont Nemrut|Monte Nemrut
Waw an Namus|||=|
Shiveluch||||=
Oahu|=|=|=|=
Bali||=|=|=
Mauritius|Île Maurice|||
Isabela|=|=|=|=
Trinidad||=|=|
South Georgia||Georgia del Sur|Geòrgia del Sud|
São Miguel|=|San Miguel|=|=
São Tomé||Santo Tomé|=|
Palawan|=|=|=|=
Bougainville|=|=|=|=
Kiritimati|=|=|=|=
Shikoku||=||
Karpathos||||Karpathos
Masirah Island|Île de Masirah|Isla de Masira|Illa de Masira|Isola di Masira
Santiago Island|Île de Santiago|Isla de Santiago|Illa de Santiago|Isola di Santiago
Italian Peninsula|Péninsule italienne|Península itálica|Península Itàlica|Penisola italiana
Korean Peninsula|Péninsule coréenne|Península de Corea|Península de Corea|Penisola coreana
Arabian Peninsula|Péninsule Arabique|Península arábiga|Península Aràbiga|
Kamchatka|Kamtchatka|=|Kamtxatka|Kamčatka
Jutland||Jutlandia||
Sinai|Sinaï|Sinaí|Sinaí|=
Istria|||Ístria|
Musandam Peninsula|Péninsule de Musandam||Península de Musandam|
Balkan Peninsula|Péninsule des Balkans|Península balcánica|Península Balcànica|Penisola balcanica
Dingle Peninsula|||Península de Dingle|
Cap Bon|=|Cabo Bon|=|Capo Bon
Eyre Peninsula|||Península d'Eyre|
Gydan Peninsula|Péninsule de Gydan|Península de Guida|Península de Guida|Penisola di Gyda
Otago Peninsula|||Península d'Otago|Penisola di Otago
Taitao Peninsula|||Península de Taitao|
Cobourg Peninsula|||Península de Cobourg|Penisola di Cobourg
Llŷn Peninsula|Péninsule de Llŷn|||Penisola di Llŷn
Kathiawar||Kathiawar||
Upper Peninsula of Michigan|||Península superior de Michigan|Penisola superiore del Michigan
Delmarva Peninsula||||Penisola di Delmarva
Boothia Peninsula||||Penisola di Boothia
Nicoya Peninsula||||Penisola di Nicoya
Paraguaná Peninsula||||Penisola di Paraguaná
Banks Peninsula|||Península de Banks|
Shandong Peninsula|||Península de Shandong|
Coromandel Peninsula|||Península de Coromandel|
Kii Peninsula|||Península de Kii|
Bōsō Peninsula|||Península de Bōsō|
Mani Peninsula|Péninsule du Magne|||Penisola di Mani
Mississippi Delta|Delta du Mississippi|Delta del Misisipi|Delta del Mississipi|Delta del Mississippi
Mouth of the Amazon|Embouchure de l'Amazone|Desembocadura del Amazonas|Desembocadura de l'Amazones|Foce del Rio delle Amazzoni
Po Delta|Delta du Pô|Delta del Po|Delta del Po|Delta del Po
Thames Estuary|||Estuari del Tàmesi|
Tagus Estuary|Estuaire du Tage|Estuario del Tajo|Estuari del Tajo|Estuario del Tago
Seine Estuary|Estuaire de la Seine|Estuario del Sena|Estuari del Sena|Estuario della Senna
Rhône Delta|Delta du Rhône|Delta del Ródano|Delta del Roine|Delta del Rodano
Gironde Estuary|Estuaire de la Gironde|Estuario de la Gironda|Estuari de la Gironda|Estuario della Gironda
Ebro Delta||Delta del Ebro|Delta de l'Ebre|Delta dell'Ebro
Rhine and Meuse Delta|Delta du Rhin et de la Meuse|Delta del Rin y del Mosa|Delta del Rin i del Mosa|Delta del Reno e della Mosa
Volga Delta|Delta de la Volga||Delta del Volga|Delta del Volga
Mekong Delta||Delta del Mekong||
Elbe Estuary|Estuaire de l'Elbe|Estuario del Elba|Estuari de l'Elba|Estuario dell'Elba
Humber Estuary|Estuaire du Humber|Estuario del Humber|Estuari del Humber|Estuario dell'Humber
St. Lawrence Estuary|Estuaire du Saint-Laurent|Estuario del San Lorenzo|Estuari del Sant Llorenç|Estuario del San Lorenzo
Loire Estuary|Estuaire de la Loire|Estuario del Loira|Estuari del Loira|Estuario della Loira
Lena Delta|||Delta del Lena|Delta della Lena
Yukon Delta|Delta du Yukon|Delta del Yukón|Delta del Yukon|Delta dello Yukon
Irrawaddy Delta|Delta de l'Irrawaddy|Delta del Irawadi|Delta de l'Irauadi|
Orinoco Delta|Delta de l'Orénoque||Delta de l'Orinoco|Delta dell'Orinoco
Yellow River Delta|Delta du fleuve Jaune|Delta del río Amarillo|Delta del riu Groc|Delta del Fiume Giallo
Indus Delta|Delta de l'Indus|Delta del Indo|Delta de l'Indus|Delta dell'Indo
Betsiboka Delta|Delta de la Betsiboka|Delta del Betsiboka|Delta del Betsiboka|Delta del Betsiboka
Zambezi Delta|Delta du Zambèze|Delta del Zambeze|Delta del Zambezi|Delta dello Zambesi
Red River Delta||Delta del río Rojo||
Mahakam Delta|Delta du Mahakam|Delta del Mahakam|Delta del Mahakam|Delta del Mahakam
Selenga Delta|Delta de la Selenga|Delta del Selengá|Delta del Selengà|Delta della Selenga
Mackenzie Delta|Delta du Mackenzie|Delta del Mackenzie|Delta del Mackenzie|Delta del Mackenzie
Puget Sound||=||
Delaware Bay|||Badia de Delaware|
Severn Estuary||Estuario del Severn|Estuari del Severn|
Vistula Delta|Delta de la Vistule|Delta del Vístula|Delta del Vístula|Delta della Vistola
Kızılırmak Delta|Delta du Kızılırmak|Delta del Kızılırmak|Delta del Kızılırmak|Delta del Kızılırmak
Godavari Delta|Delta de la Godavari|Delta del Godavari|Delta del Godavari|Delta del Godavari
Krishna Delta|Delta de la Krishna|Delta del Krishná|Delta del Krishna|Delta del Krishna
Colorado River Delta|Delta du Colorado||Delta del Colorado|Delta del Colorado
Yangtze Estuary|Estuaire du Yangtsé|Estuario del Yangtsé|Estuari del Iang-Tsé|Estuario dello Yangtze
Senegal River Delta|Delta du Sénégal|Delta del río Senegal|Delta del riu Senegal|Delta del Senegal
Paraná Delta|||Delta del Paraná|
Dnieper Estuary|Estuaire du Dniepr|Estuario del Dniéper|Estuari del Dniéper|Estuario del Dnepr
Gambia Estuary|Estuaire de la Gambie|Estuario del Gambia|Estuari del Gàmbia|Estuario del Gambia
Shannon Estuary|Estuaire du Shannon|Estuario del Shannon|Estuari del Shannon|Estuario dello Shannon
Mouth of the Congo|Embouchure du Congo|Desembocadura del Congo|Desembocadura del Congo|Foce del Congo
Parnaíba Delta|Delta du Parnaíba|Delta del Parnaíba|Delta del Parnaíba|Delta del Parnaíba
Pechora Delta|Delta de la Petchora|Delta del Pechora|Delta del Petxora|Delta della Pečora
Rufiji Delta|Delta du Rufiji|Delta del Rufiji|Delta del Rufiji|Delta del Rufiji
Kura Delta|Delta de la Koura|Delta del Kurá|Delta del Kura|Delta del Kura
Terek Delta|Delta du Terek|Delta del Térek|Delta del Tèrek|Delta del Terek
Evros Delta|Delta de l'Évros|Delta del Evros|Delta de l'Evros|Delta dell'Evros
Mouth of the Shatt al-Arab|Embouchure du Chatt-el-Arab|Desembocadura del Shatt al-Arab|Desembocadura del Xatt al-Arab|Foce dello Shatt al-'Arab
Mahanadi Delta|Delta de la Mahanadi|Delta del Mahanadi|Delta del Mahanadi|Delta del Mahanadi
Fly River Delta|Delta du Fly|Delta del Fly|Delta del Fly|Delta del Fly
Saloum Delta|Delta du Saloum|Delta del Saloum|Delta del Saloum|Delta del Saloum
Ogooué Delta|Delta de l'Ogooué|Delta del Ogooué|Delta de l'Ogooué|Delta dell'Ogooué
Copper River Delta|Delta de la Copper|Delta del río Copper|Delta del riu Copper|Delta del Copper
Kuban Delta|Delta du Kouban|Delta del Kubán|Delta del Kuban|Delta del Kuban
Indigirka Delta|Delta de l'Indiguirka|Delta del Indigirka|Delta de l'Indiguirka|Delta dell'Indigirka
Pyramids of Giza|Pyramides de Gizeh|Pirámides de Guiza|Piràmides de Giza|Piramidi di Giza
The Pentagon|Le Pentagone|||Il Pentagono
St Peter's Basilica|Basilique Saint-Pierre|Basílica de San Pedro|Basílica de Sant Pere|Basilica di San Pietro
Sagrada Família||Sagrada Familia|=|
Great Mosque of Mecca|Grande Mosquée de La Mecque|Gran Mezquita de La Meca|Gran Mesquita de la Meca|Grande Moschea della Mecca
Borobudur|=|||
Mont-Saint-Michel|=|=|=|=
Leaning Tower of Pisa|Tour de Pise|Torre de Pisa|Torre de Pisa|Torre di Pisa
Neuschwanstein Castle||Castillo de Neuschwanstein||
Moscow Kremlin|Kremlin de Moscou|Kremlin de Moscú|Kremlin de Moscou|Cremlino di Mosca
Sydney Opera House||||Opera di Sydney
Christ the Redeemer|Christ Rédempteur|Cristo Redentor|Crist Redemptor|Cristo Redentore
Kennedy Space Center||Centro Espacial Kennedy|Centre Espacial Kennedy|=
Alcatraz Island|||Illa d'Alcatraz|Isola di Alcatraz
Itaipu Dam|||Presa d'Itaipú|
Aswan Dam|Barrage d'Assouan|Presa de Asuán|Presa d'Assuan|Diga di Assuan
Abu Simbel|Abou Simbel|||
Karnak|||=|=
Palm Jumeirah||||=
Great Wall of China|Grande Muraille de Chine|||
Potala Palace||Palacio de Potala||
Golden Temple|Temple d'Or||Temple Daurat|
Shwedagon Pagoda||Pagoda de Shwedagon||
Pyramids of Meroë|Pyramides de Méroé|||Piramidi di Meroe
Nazca Lines|Lignes de Nazca|Líneas de Nazca|Línies de Nazca|Linee di Nazca
Ajanta Caves|Grottes d'Ajanta|Cuevas de Ajanta||
Prambanan|=|||
Mỹ Sơn|=|=|=|=
Carnac Stones|Alignements de Carnac|Alineamientos de Carnac|Alineaments de Carnac|Allineamenti di Carnac
Grand Coulee Dam|||Presa Grand Coulee|
Megiddo|=|Megido|Meguidó|=
Nalanda|=|=|=|=
Xanadu|=|Xanadú|Xanadú|=
Chichén Itzá|=|=|=|=
Petra|||=|
Hattusa||||=
Anuradhapura||||=
Volubilis|=|||
Hampi|=|||
Palenque||=|=|
Copán|||=|
Cahokia|||=|
Aksum|Aksoum|=|=|Axum
Mesa Verde|=|=|=|=
Omaha Beach||=|=|
Utah Beach||=|=|
Dunkirk|Dunkerque|Dunkerque|Dunkerque|=
Bastogne|=|Bastoña|=|=
Monte Cassino|=|Montecassino|Montecassino|Montecassino
Tobruk|Tobrouk|=|=|=
Prokhorovka|=|Projorovka|=|Prochorovka
Iwo Jima||=||
Midway Atoll|Atoll de Midway|Atolón de Midway|Atol de Midway|
Corregidor|||=|
Chuuk Lagoon|Lagon de Chuuk|Laguna de Chuuk|Llacuna de Chuuk|Laguna di Chuuk
Verdun|=|Verdún|=|=
Somme battlefield|Champ de bataille de la Somme|Campo de batalla del Somme|Camp de batalla del Somme|Campo di battaglia della Somme
Passchendaele|=|=|Passendale|=
Vimy Ridge|Crête de Vimy|Cresta de Vimy|Cresta de Vimy|Crinale di Vimy
Anzac Cove|Baie Anzac|Cala Anzac|Cala Anzac|=
Borodino|=|Borodinó|Borodinó|=
Cape Trafalgar|Cap Trafalgar|Cabo Trafalgar|Cap de Trafalgar|Capo Trafalgar
Aboukir Bay|Baie d'Aboukir|Bahía de Abukir|Badia d'Abukir|Baia di Abukir
Actium|=|Accio|Àccium|Azio
Marathon|=|Maratón|Marató|Maratona
Thermopylae|Thermopyles|Termópilas|Termòpiles|Termopili
Salamis Strait|Détroit de Salamine|Estrecho de Salamina|Estret de Salamina|Stretto di Salamina
Cannae|Cannes (Apulie)|Cannas|Cannes (Pulla)|Canne
Alesia|Alésia|=|Alèsia|=
Teutoburg Forest battlefield|Champ de bataille de Teutobourg|Campo de batalla de Teutoburgo|Camp de batalla de Teutoburg|Campo di battaglia di Teutoburgo
Chaeronea|Chéronée|Queronea|Queronea|Cheronea
Hastings battlefield|Champ de bataille d'Hastings|Campo de batalla de Hastings|Camp de batalla de Hastings|Campo di battaglia di Hastings
Agincourt|Azincourt|Azincourt|Azincourt|Azincourt
Bosworth Field|Bosworth|Bosworth|Bosworth|=
Manzikert|=|=|=|Manzicerta
Horns of Hattin|Cornes de Hattin|Cuernos de Hattin|Banyes de Hattin|Corni di Hattin
Blenheim|Höchstädt|Höchstädt|=|=
Balaklava|=|Balaclava|=|=
Sedan|=|Sedán|=|=
Solferino|Solférino|=|=|=
The Alamo|Fort Alamo|El Álamo|El Álamo|Alamo
Bay of Pigs|Baie des Cochons|Bahía de Cochinos|Badia dels Porcs|Baia dei Porci
Boyacá Bridge|Pont de Boyacá|Puente de Boyacá|Pont de Boyacá|Ponte di Boyacá
Goose Green|=|Pradera del Ganso|=|=
Plains of Abraham|Plaines d'Abraham|Llanuras de Abraham|Planes d'Abraham|Piana di Abraham
Isandlwana|=|=|=|=
Adwa|Adoua|Adua|=|Adua
Dien Bien Phu|Diên Biên Phu|=|=|=
Red Cliffs|Falaise rouge|Acantilados Rojos|Penya-segats Rojos|Scogliere Rosse
Marco Polo Bridge|Pont Marco-Polo|Puente de Marco Polo|Pont de Marco Polo|Ponte di Marco Polo
Bikini Atoll|Atoll de Bikini|Atolón de Bikini|Atol de Bikini|
Los Alamos|=|Los Álamos|=|=
Trinity Site|Site de Trinity|Sitio de Trinity|Lloc de Trinity|Sito di Trinity
Chernobyl|Tchernobyl|Chernóbil|Txornòbil|Černobyl'
Wright Brothers National Memorial|Mémorial national des frères Wright||Memorial Nacional dels Germans Wright|Memoriale nazionale dei fratelli Wright
Bridge on the River Kwai|Pont de la rivière Kwaï|Puente sobre el río Kwai|Pont sobre el riu Kwai|Ponte sul fiume Kwai
Port Arthur|=|=|=|=
Botany Bay|||Badia de Botany|
Kealakekua Bay|||Badia de Kealakekua|Baia di Kealakekua
Tunguska|Toungouska|=|=|=
San Salvador Island|Île de San Salvador|Isla de San Salvador|Illa de San Salvador|Isola di San Salvador
Plymouth Rock||||=
Cape Coast Castle||Castillo de Cape Coast||Castello di Cape Coast
Elba||Isla de Elba|Illa d'Elba|
Namib Desert|Désert du Namib|Desierto del Namib|Desert del Namib|Deserto del Namib
Gobi Desert|||Desert de Gobi|
Rub' al Khali||Rub al-Jali||
Taklamakan Desert||Desierto de Taklamakán|Desert de Taklamakan|
Uluru|=|||=
White Sands|=|=|=|=
Thar Desert|||Desert de Thar|
Kalahari Desert||Desierto del Kalahari|Desert del Kalahari|Deserto del Kalahari
Karakum Desert|||Desert de Karakum|
Kyzylkum Desert||Desierto de Kyzyl Kum|Desert de Kizilkum|
Dasht-e Kavir|=|=|=|=
Dasht-e Lut|=|=|=|=
Sechura Desert|||Desert de Sechura|
Ennedi Plateau||Meseta de Ennedi|Altiplà d'Ennedi|Altopiano dell'Ennedi
Great Basin Desert||||Deserto del Gran Bacino
Monument Valley||=||
Great Sand Dunes|=|=|=|=
Bonneville Salt Flats|Désert de sel de Bonneville|||Saline di Bonneville
Great Sand Sea|||Gran Mar de Sorra|Grande Mare di Sabbia
Siwa Oasis|Oasis de Siwa|Oasis de Siwa||Oasi di Siwa
Eastern Desert|Désert Arabique||Desert Aràbic|
Karoo|=|||
Nafud Desert|||Desert de Nafud|
Badain Jaran Desert|||Desert de Badain Jaran|
Patagonian Desert|Désert de Patagonie|Desierto patagónico|Desert de la Patagònia|
Lençóis Maranhenses|=|=|=|=
Makgadikgadi Pans|Pans de Makgadikgadi|Salares de Makgadikgadi|Salars de Makgadikgadi|Saline di Makgadikgadi
Etosha Pan||Salar de Etosha|Salar d'Etosha|Salina di Etosha
Wahiba Sands|Sables de Wahiba|Arenas de Wahiba|Arenes de Wahiba|Sabbie di Wahiba
Registan Desert|||Desert del Registan|Deserto del Registan
Idehan Murzuq|Erg de Mourzouq|=|=|Deserto di Murzuch
Great Salt Lake Desert|Désert du Grand Lac Salé|Desierto del Gran Lago Salado|Desert del Gran Llac Salat|
Ordos Desert||Desierto de Ordos|Desert d'Ordos|
Betpak-Dala|=|=|=|=
Tengger Desert|Désert de Tengger||Desert de Tengger|
Gurbantünggüt Desert|Désert de Gurbantünggüt||Desert de Gurbantünggüt|
Painted Desert|=|Desierto Pintado|Desert Pintat|Deserto Dipinto
Oleshky Sands||Arenas de Oleshky|Sorres d'Oleixki|
Tottori Sand Dunes|||Dunes de Tottori|
Dune of Pilat||Duna de Pilat||
Amazon Rainforest|Forêt amazonienne|Selva amazónica|Selva amazònica|Foresta amazzonica
Borneo Rainforest|Forêt de Bornéo|Selva de Borneo|Selva de Borneo|Foresta del Borneo
Tijuca Forest|Forêt de Tijuca|Bosque de Tijuca|Bosc de Tijuca|Foresta di Tijuca
Olympic National Forest|Forêt nationale Olympique|Bosque nacional Olympic|Bosc Nacional Olympic|Foresta nazionale Olympic
Tongass National Forest||||Foresta nazionale di Tongass
Congo Rainforest|Forêt du Congo|Selva del Congo|Selva del Congo|Foresta del Congo
Ardennes|=||Ardenes|Ardenne
Landes Forest|Forêt des Landes||Bosc de les Landes|Foresta delle Landes
Fontainebleau Forest|Forêt de Fontainebleau|Bosque de Fontainebleau|Bosc de Fontainebleau|Foresta di Fontainebleau
Daintree Rainforest||Selva de Daintree|Selva de Daintree|
Monteverde Cloud Forest|Forêt de nuages de Monteverde|Bosque nuboso de Monteverde|Bosc nebulós de Monteverde|Foresta nebulosa di Monteverde
Iguaçu|=|Iguazú|=|=
Kakamega Forest|Forêt de Kakamega|||Foresta di Kakamega
Bwindi Impenetrable Forest|Forêt impénétrable de Bwindi|Bosque impenetrable de Bwindi|Bosc impenetrable de Bwindi|Foresta impenetrabile di Bwindi
Valdivian Rainforest|Forêt valdivienne|Selva valdiviana|Selva valdiviana|Foresta valdiviana
Taï Forest|Forêt de Taï|Bosque de Taï|Bosc de Taï|Foresta di Taï
Forest of Dean|||Bosc de Dean|
Thuringian Forest|||Bosc de Turíngia|Foresta di Turingia
Vienna Woods|Forêt viennoise||Boscos de Viena|
Compiègne Forest|Forêt de Compiègne|Bosque de Compiègne|Bosc de Compiègne|Foresta di Compiègne
Orléans Forest|Forêt d'Orléans|Bosque de Orleans|Bosc d'Orleans|Foresta di Orléans
Redwood National Park|Parc national de Redwood|Parque nacional de Redwood|Parc Nacional de Redwood|Parco nazionale di Redwood
Great Smoky Mountains|||Muntanyes Great Smoky|
Great Bear Rainforest|Forêt du Grand Ours|Bosque del Gran Oso|Bosc del Gran Os|Foresta del Grande Orso
El Yunque|=|=|=|=
Darién Forest|Forêt du Darién|Selva del Darién|Selva del Darién|Foresta del Darién
Manú Rainforest|Forêt de Manú|Selva del Manu|Selva del Manu|Foresta di Manu
Yasuní Rainforest|Forêt de Yasuní|Selva del Yasuní|Selva del Yasuní|Foresta di Yasuní
Taman Negara|=|=|=|=
Khao Yai|=|=|=|=
Gunung Leuser|=|=|=|=
Gir Forest|Forêt de Gir|Bosque de Gir|Bosc de Gir|Foresta di Gir
Ituri Rainforest|||Selva d'Ituri|
Mabira Forest|Forêt de Mabira|Bosque de Mabira|Bosc de Mabira|Foresta di Mabira
Nyungwe Forest|Forêt de Nyungwe|Bosque de Nyungwe||Foresta di Nyungwe
Waipoua Forest|||Bosc de Waipoua|Foresta di Waipoua
Hoia Forest|Forêt de Hoia|Bosque de Hoia|Bosc de Hoia|Foresta di Hoia
Kielder Forest|Forêt de Kielder|Bosque de Kielder|Bosc de Kielder|Foresta di Kielder
Grunewald|=|=|=|=
Palatinate Forest||||Foresta Palatina
Paimpont Forest|Forêt de Paimpont|Bosque de Paimpont|Bosc de Paimpont|Foresta di Paimpont
Forest of Tronçais||Bosque de Tronçais|Bosc de Tronçais|
Salonga Forest|Forêt de la Salonga|Selva de Salonga|Selva de Salonga|Foresta di Salonga
Korup Forest|Forêt de Korup|Selva de Korup|Selva de Korup|Foresta di Korup
Ranomafana Forest|Forêt de Ranomafana|Selva de Ranomafana|Selva de Ranomafana|Foresta di Ranomafana
Masoala Forest|Forêt de Masoala|Selva de Masoala|Selva de Masoala|Foresta di Masoala
Budongo Forest|Forêt de Budongo|Bosque de Budongo|Bosc de Budongo|Foresta di Budongo
Kibale Forest|Forêt de Kibale|Bosque de Kibale|Bosc de Kibale|Foresta di Kibale
Kakum Forest|Forêt de Kakum|Bosque de Kakum|Bosc de Kakum|Foresta di Kakum
Lopé Forest|Forêt de la Lopé|Selva de Lopé|Selva de Lopé|Foresta di Lopé
Sinharaja Forest|Forêt de Sinharaja|Bosque de Sinharaja|Bosc de Sinharaja|Foresta di Sinharaja
Chiribiquete Forest|Forêt de Chiribiquete|Selva de Chiribiquete|Selva de Chiribiquete|Foresta di Chiribiquete
Braulio Carrillo Forest|Forêt Braulio Carrillo|Bosque Braulio Carrillo|Bosc Braulio Carrillo|Foresta Braulio Carrillo
Muir Woods|=|=|=|=
Ocala National Forest||Bosque nacional de Ocala|Bosc Nacional d'Ocala|Foresta nazionale di Ocala
Monongahela National Forest||Bosque nacional de Monongahela|Bosc Nacional de Monongahela|Foresta nazionale di Monongahela
Iwokrama Forest|||Bosc d'Iwokrama|Foresta di Iwokrama
Knysna Forest|Forêt de Knysna|Bosque de Knysna|Bosc de Knysna|Foresta di Knysna
Lisbon earthquake|Séisme de Lisbonne|Terremoto de Lisboa|Terratrèmol de Lisboa|Terremoto di Lisbona
San Francisco earthquake|Séisme de San Francisco|Terremoto de San Francisco|Terratrèmol de San Francisco|Terremoto di San Francisco
Messina earthquake|Séisme de Messine|Terremoto de Mesina|Terratrèmol de Messina|Terremoto di Messina
Yokohama earthquake|Séisme de Yokohama|Terremoto de Yokohama|Terratrèmol de Yokohama|Terremoto di Yokohama
Valdivia earthquake|Séisme de Valdivia|Terremoto de Valdivia|Terratrèmol de Valdivia|Terremoto di Valdivia
Anchorage earthquake|Séisme d'Anchorage|Terremoto de Anchorage|Terratrèmol d'Anchorage|Terremoto di Anchorage
Tangshan earthquake|Séisme de Tangshan|Terremoto de Tangshan|Terratrèmol de Tangshan|Terremoto di Tangshan
Mexico City earthquake|Séisme de Mexico|Terremoto de Ciudad de México|Terratrèmol de Ciutat de Mèxic|Terremoto di Città del Messico
Spitak earthquake|Séisme de Spitak|Terremoto de Spitak|Terratrèmol de Spitak|Terremoto di Spitak
Kobe earthquake|Séisme de Kobe|Terremoto de Kobe|Terratrèmol de Kobe|Terremoto di Kobe
İzmit earthquake|Séisme d'İzmit|Terremoto de İzmit|Terratrèmol d'İzmit|Terremoto di İzmit
Bam earthquake|Séisme de Bam|Terremoto de Bam|Terratrèmol de Bam|Terremoto di Bam
Muzaffarabad earthquake|Séisme de Muzaffarabad|Terremoto de Muzaffarabad|Terratrèmol de Muzaffarabad|Terremoto di Muzaffarabad
Wenchuan earthquake|Séisme de Wenchuan|Terremoto de Wenchuan|Terratrèmol de Wenchuan|Terremoto di Wenchuan
L'Aquila earthquake|Séisme de L'Aquila|Terremoto de L'Aquila|Terratrèmol de L'Aquila|Terremoto dell'Aquila
Port-au-Prince earthquake|Séisme de Port-au-Prince|Terremoto de Puerto Príncipe|Terratrèmol de Port-au-Prince|Terremoto di Port-au-Prince
Christchurch earthquake|Séisme de Christchurch|Terremoto de Christchurch|Terratrèmol de Christchurch|Terremoto di Christchurch
Kathmandu earthquake|Séisme de Katmandou|Terremoto de Katmandú|Terratrèmol de Katmandú|Terremoto di Katmandu
Antakya earthquake|Séisme d'Antakya|Terremoto de Antioquía|Terratrèmol d'Antioquia|Terremoto di Antiochia
Huaxian earthquake|Séisme de Huaxian|Terremoto de Huaxian|Terratrèmol de Huaxian|Terremoto di Huaxian
Agadir earthquake|Séisme d'Agadir|Terremoto de Agadir|Terratrèmol d'Agadir|Terremoto di Agadir
Managua earthquake|Séisme de Managua|Terremoto de Managua|Terratrèmol de Managua|Terremoto di Managua
Skopje earthquake|Séisme de Skopje|Terremoto de Skopie|Terratrèmol de Skopje|Terremoto di Skopje
Ashgabat earthquake|Séisme d'Achgabat|Terremoto de Asjabad|Terratrèmol d'Aixgabat|Terremoto di Ashgabat
Bhuj earthquake|Séisme de Bhuj|Terremoto de Bhuj|Terratrèmol de Bhuj|Terremoto di Bhuj
Port Royal earthquake|Séisme de Port Royal|Terremoto de Port Royal|Terratrèmol de Port Royal|Terremoto di Port Royal
Noto earthquake|Séisme de Noto|Terremoto de Noto|Terratrèmol de Noto|Terremoto di Noto
Amatrice earthquake|Séisme d'Amatrice|Terremoto de Amatrice|Terratrèmol d'Amatrice|Terremoto di Amatrice
Aleppo earthquake|Séisme d'Alep|Terremoto de Alepo|Terratrèmol d'Alep|Terremoto di Aleppo
Banda Aceh tsunami|Tsunami de Banda Aceh|Tsunami de Banda Aceh|Tsunami de Banda Aceh|Tsunami di Banda Aceh
Sendai tsunami|Tsunami de Sendai|Tsunami de Sendai|Tsunami de Sendai|Tsunami di Sendai
Hilo tsunami|Tsunami de Hilo|Tsunami de Hilo|Tsunami de Hilo|Tsunami di Hilo
Palu tsunami|Tsunami de Palu|Tsunami de Palu|Tsunami de Palu|Tsunami di Palu
Aitape tsunami|Tsunami d'Aitape|Tsunami de Aitape|Tsunami d'Aitape|Tsunami di Aitape
Lituya Bay tsunami|Tsunami de la baie Lituya|Tsunami de la bahía de Lituya|Tsunami de la badia de Lituya|Tsunami della baia di Lituya
Vesuvius eruption|Éruption du Vésuve|Erupción del Vesubio|Erupció del Vesuvi|Eruzione del Vesuvio
Krakatoa eruption|Éruption du Krakatoa|Erupción del Krakatoa|Erupció del Krakatoa|Eruzione del Krakatoa
Tambora eruption|Éruption du Tambora|Erupción del Tambora|Erupció del Tambora|Eruzione del Tambora
Mount Pelée eruption|Éruption de la montagne Pelée|Erupción del monte Pelée|Erupció del mont Pelée|Eruzione della Pelée
Armero mudflow|Coulée de boue d'Armero|Avalancha de Armero|Allau de fang d'Armero|Colata di fango di Armero
Pinatubo eruption|Éruption du Pinatubo|Erupción del Pinatubo|Erupció del Pinatubo|Eruzione del Pinatubo
Mount St. Helens eruption|Éruption du mont Saint Helens|Erupción del monte Santa Helena|Erupció del mont Saint Helens|Eruzione del monte Saint Helens
Laki eruption|Éruption du Laki|Erupción del Laki|Erupció del Laki|Eruzione del Laki
Soufrière Hills eruption|Éruption de la Soufrière de Montserrat|Erupción de Soufrière Hills|Erupció de Soufrière Hills|Eruzione delle Soufrière Hills
Goma eruption|Éruption de Goma|Erupción de Goma|Erupció de Goma|Eruzione di Goma
Heimaey eruption|Éruption de Heimaey|Erupción de Heimaey|Erupció de Heimaey|Eruzione di Heimaey
La Palma eruption|Éruption de La Palma|Erupción de La Palma|Erupció de La Palma|Eruzione di La Palma
Huaynaputina eruption|Éruption du Huaynaputina|Erupción del Huaynaputina|Erupció del Huaynaputina|Eruzione dello Huaynaputina
Shimabara eruption|Éruption de Shimabara|Erupción de Shimabara|Erupció de Shimabara|Eruzione di Shimabara
El Chichón eruption|Éruption d'El Chichón|Erupción de El Chichón|Erupció d'El Chichón|Eruzione di El Chichón
Lake Nyos disaster|Catastrophe du lac Nyos|Desastre del lago Nyos|Desastre del llac Nyos|Disastro del lago Nyos
New Orleans flood|Inondation de La Nouvelle-Orléans|Inundación de Nueva Orleans|Inundació de Nova Orleans|Inondazione di New Orleans
Galveston hurricane|Ouragan de Galveston|Huracán de Galveston|Huracà de Galveston|Uragano di Galveston
Bhola cyclone|Cyclone de Bhola|Ciclón de Bhola|Cicló de Bhola|Ciclone di Bhola
Tacloban typhoon|Typhon de Tacloban|Tifón de Tacloban|Tifó de Tacloban|Tifone di Tacloban
Irrawaddy Delta cyclone|Cyclone du delta de l'Irrawaddy|Ciclón del delta del Irawadi|Cicló del delta de l'Irauadi|Ciclone del delta dell'Irrawaddy
Darwin cyclone|Cyclone de Darwin|Ciclón de Darwin|Cicló de Darwin|Ciclone di Darwin
Beira cyclone|Cyclone de Beira|Ciclón de Beira|Cicló de Beira|Ciclone di Beira
Abaco hurricane|Ouragan d'Abaco|Huracán de Ábaco|Huracà d'Abaco|Uragano di Abaco
Okeechobee hurricane|Ouragan d'Okeechobee|Huracán de Okeechobee|Huracà d'Okeechobee|Uragano di Okeechobee
Santo Domingo hurricane|Ouragan de Saint-Domingue|Huracán de Santo Domingo|Huracà de Santo Domingo|Uragano di Santo Domingo
Tegucigalpa hurricane|Ouragan de Tegucigalpa|Huracán de Tegucigalpa|Huracà de Tegucigalpa|Uragano di Tegucigalpa
Wuhan flood|Inondation de Wuhan|Inundación de Wuhan|Inundació de Wuhan|Inondazione di Wuhan
Zhengzhou flood|Inondation de Zhengzhou|Inundación de Zhengzhou|Inundació de Zhengzhou|Inondazione di Zhengzhou
Johnstown flood|Inondation de Johnstown|Inundación de Johnstown|Inundació de Johnstown|Inondazione di Johnstown
Greenville flood|Inondation de Greenville|Inundación de Greenville|Inundació de Greenville|Inondazione di Greenville
Zeeland flood|Inondation de Zélande|Inundación de Zelanda|Inundació de Zelanda|Inondazione della Zelanda
Florence flood|Inondation de Florence|Inundación de Florencia|Inundació de Florència|Alluvione di Firenze
Valencia flood|Inondation de Valence|Inundación de Valencia|Inundació de València|Alluvione di Valencia
Derna flood|Inondation de Derna|Inundación de Derna|Inundació de Derna|Alluvione di Derna
Ahr Valley flood|Inondation de la vallée de l'Ahr|Inundación del valle del Ahr|Inundació de la vall de l'Ahr|Alluvione della valle dell'Ahr
Sukkur flood|Inondation de Sukkur|Inundación de Sukkur|Inundació de Sukkur|Inondazione di Sukkur
Rungholt flood|Inondation de Rungholt|Inundación de Rungholt|Inundació de Rungholt|Inondazione di Rungholt
Biesbosch flood|Inondation du Biesbosch|Inundación de Biesbosch|Inundació de Biesbosch|Inondazione di Biesbosch
Vargas mudslides|Coulées de boue de Vargas|Tragedia de Vargas|Tragèdia de Vargas|Tragedia di Vargas
Vajont landslide|Glissement de terrain du Vajont|Deslizamiento de Vajont|Esllavissada de Vajont|Disastro del Vajont
Yungay avalanche|Avalanche de Yungay|Alud de Yungay|Allau de Yungay|Valanga di Yungay
Kedarnath flood|Inondation de Kedarnath|Inundación de Kedarnath|Inundació de Kedarnath|Alluvione di Kedarnath
Banqiao flood|Inondation de Banqiao|Inundación de Banqiao|Inundació de Banqiao|Inondazione di Banqiao
Porto Alegre flood|Inondation de Porto Alegre|Inundación de Porto Alegre|Inundació de Porto Alegre|Alluvione di Porto Alegre
Great Fire of London|Grand incendie de Londres|Gran incendio de Londres|Gran incendi de Londres|Grande incendio di Londra
Great Chicago Fire|Grand incendie de Chicago|Gran incendio de Chicago|Gran incendi de Chicago|Grande incendio di Chicago
Great Fire of Rome|Grand incendie de Rome|Gran incendio de Roma|Gran incendi de Roma|Grande incendio di Roma
Peshtigo fire|Incendie de Peshtigo|Incendio de Peshtigo|Incendi de Peshtigo|Incendio di Peshtigo
Kinglake bushfire|Incendie de Kinglake|Incendio de Kinglake|Incendi de Kinglake|Incendio di Kinglake
Paradise wildfire|Incendie de Paradise|Incendio de Paradise|Incendi de Paradise|Incendio di Paradise
Lahaina wildfire|Incendie de Lahaina|Incendio de Lahaina|Incendi de Lahaina|Incendio di Lahaina
Mati wildfire|Incendie de Mati|Incendio de Mati|Incendi de Mati|Incendio di Mati
Fort McMurray wildfire|Incendie de Fort McMurray|Incendio de Fort McMurray|Incendi de Fort McMurray|Incendio di Fort McMurray
Pedrógão Grande wildfire|Incendie de Pedrógão Grande|Incendio de Pedrógão Grande|Incendi de Pedrógão Grande|Incendio di Pedrógão Grande
Los Angeles wildfires|Incendies de Los Angeles|Incendios de Los Ángeles|Incendis de Los Angeles|Incendi di Los Angeles
Mallacoota bushfire|Incendie de Mallacoota|Incendio de Mallacoota|Incendi de Mallacoota|Incendio di Mallacoota
Dust Bowl|=|=|=|=
Korem famine|Famine de Korem|Hambruna de Korem|Fam de Korem|Carestia di Korem
Jericho|Jéricho|Jericó|Jericó|Gerico
Sufetula|=|=|=|=
Tipasa|=|=|=|=
Mapungubwe|=|=|=|=
Aphrodisias|=|Afrodisias|Afrodísias|Afrodisia
Hierapolis|Hiérapolis|Hierápolis|Hieràpolis|Ierapoli
Xanthos|=|Janto|Xantos|=
Corinth|Corinthe|Corinto|Corint|Corinto
Messene|Messène|Mesene|=|=
Apollonia|=|Apolonia|Apol·lònia|=
Herculaneum|Herculanum|Herculano|Herculà|Ercolano
Ostia Antica|Ostie|=|Òstia Antica|=
Empúries|Ampurias|Ampurias|=|=
Histria|=|=|=|=
Chersonesus|Chersonèse|Quersoneso|Quersonès|Chersoneso
Ai-Khanoum|Aï Khanoum|Ai-Janum|=|=
Fatehpur Sikri|=|=|=|=
Sukhothai|=|=|=|=
Ayutthaya|=|=|=|=
Gaochang|=|=|=|=
Jiaohe|=|=|=|=
Loulan|=|=|=|=
Tula|=|=|=|=
Cobá|=|=|=|=
Xochicalco|=|=|=|=
Chaco Canyon|=|Cañón del Chaco|Canyó de Chaco|=
Samaipata|=|=|=|=
Pyramid of Djoser|Pyramide de Djéser|Pirámide de Zoser|Piràmide de Djoser|Piramide di Djoser
Temple of Edfu|Temple d'Edfou|Templo de Edfu|Temple d'Edfú|Tempio di Edfu
Philae|Philæ|Filé|File|File
Dendera Temple|Temple de Dendérah|Templo de Dendera|Temple de Dendera|Tempio di Dendera
Château de Chenonceau|=|Castillo de Chenonceau|Castell de Chenonceau|Castello di Chenonceau
Cité de Carcassonne|=|Ciudadela de Carcasona|Ciutat de Carcassona|Cittadella di Carcassonne
Hadrian's Wall at Housesteads|Mur d'Hadrien à Housesteads|Muro de Adriano en Housesteads|Mur d'Adrià a Housesteads|Vallo di Adriano a Housesteads
Humber Bridge|Pont du Humber|Puente del Humber|Pont del Humber|=
Malbork Castle|Château de Malbork|Castillo de Malbork|Castell de Malbork|Castello di Malbork
Meteora|Météores|=|=|=
El Escorial|Escurial|=|=|Escorial
Guggenheim Museum Bilbao|Musée Guggenheim de Bilbao|Museo Guggenheim Bilbao|Museu Guggenheim Bilbao|Museo Guggenheim di Bilbao
Pantheon|Panthéon de Rome|Panteón de Roma|Panteó de Roma|=
Valley of the Temples|Vallée des temples|Valle de los Templos|Vall dels Temples|Valle dei Templi
Su Nuraxi|=|=|=|=
Great Belt Bridge|Pont du Grand Belt|Puente del Gran Belt|Pont del Gran Belt|Ponte del Grande Belt
Bosphorus Bridge|Pont du Bosphore|Puente del Bósforo|Pont del Bòsfor|Ponte sul Bosforo
The World|=|=|=|=
Milad Tower|Tour Milad|Torre Milad|Torre Milad|Torre Milad
Minaret of Jam|Minaret de Jam|Minarete de Jam|Minaret de Jam|Minareto di Jam
Red Fort|Fort Rouge|Fuerte Rojo|Fort Vermell|Forte Rosso
Ellora Caves|Grottes d'Ellora|Cuevas de Ellora|Coves d'Ellora|Grotte di Ellora
Konark Sun Temple|Temple du Soleil de Konarak|Templo del Sol de Konark|Temple del Sol de Konark|Tempio del Sole di Konark
Amber Fort|Fort d'Amber|Fuerte Amber|Fort d'Amber|Forte Amber
Sanchi|=|=|=|=
Sardar Sarovar Dam|Barrage de Sardar Sarovar|Presa de Sardar Sarovar|Presa de Sardar Sarovar|Diga di Sardar Sarovar
Boudhanath|Bodnath|=|=|=
Akashi Kaikyō Bridge|Pont du détroit d'Akashi|Puente del estrecho de Akashi|Pont Akashi-Kaikyo|Ponte dello stretto di Akashi
Kansai Airport|Aéroport du Kansai|Aeropuerto de Kansai|Aeroport de Kansai|Aeroporto del Kansai
Preah Vihear Temple|Temple de Preah Vihear|Templo de Preah Vihear|Temple de Preah Vihear|Tempio di Preah Vihear
Grand Palace|Grand Palais de Bangkok|Gran Palacio de Bangkok|Gran Palau de Bangkok|Grande Palazzo Reale di Bangkok
Sultan Omar Ali Saifuddin Mosque|Mosquée Omar Ali Saifuddin|Mezquita del sultán Omar Alí Saifuddin|Mesquita del sultà Omar Ali Saifuddin|Moschea del sultano Omar Ali Saifuddin
Glen Canyon Dam|Barrage de Glen Canyon|Presa de Glen Canyon|Presa de Glen Canyon|Diga di Glen Canyon
Confederation Bridge|Pont de la Confédération|Puente de la Confederación|Pont de la Confederació|Ponte della Confederazione
Grand Ethiopian Renaissance Dam|Grand barrage de la Renaissance éthiopienne|Gran Presa del Renacimiento Etíope|Gran Presa del Renaixement Etíop|Grande diga della rinascita etiope
Auschwitz|=|=|=|=
Hiroshima|=|=|=|=
Nagasaki|=|=|=|=
Dachau|=|=|=|=
Nuremberg rally grounds|Champ des congrès de Nuremberg|Campo Zeppelín de Núremberg|Camp Zeppelin de Nuremberg|Area dei raduni di Norimberga
Yalta|=|=|Ialta|Jalta
Potsdam|=|=|=|=
Katyn|Katyń|=|=|=
Srebrenica|=|=|=|=
Sarajevo|=|=|=|=
Compiègne|=|=|=|=
Guernica|=|=|=|=
Dealey Plaza|=|=|=|=
World Trade Center|=|=|=|=
Selma|=|=|=|=
Salem|=|=|=|=
Ellis Island|=|Isla Ellis|=|=
Independence Hall|=|=|=|=
Harpers Ferry|=|=|=|=
Appomattox Court House|=|=|=|=
Titusville oil well|Puits de pétrole de Titusville|Pozo de petróleo de Titusville|Pou de petroli de Titusville|Pozzo di petrolio di Titusville
Manzanar|=|=|=|=
Hanford Site|Complexe nucléaire de Hanford|=|=|=
Oak Ridge|=|=|=|=
Nevada Test Site|Site d'essais du Nevada|Emplazamiento de pruebas de Nevada|=|=
Maralinga|=|=|=|=
Moruroa|=|Mururoa|=|Mururoa
Reggane|=|=|=|=
Mayak|Maïak|=|Maiak|Majak
Sellafield|=|=|=|=
Bhopal|=|=|=|=
Halifax Harbour|Port d'Halifax|Puerto de Halifax|Port de Halifax|Porto di Halifax
Beirut port|Port de Beyrouth|Puerto de Beirut|Port de Beirut|Porto di Beirut
Lakehurst|=|=|=|=
Lockerbie|=|=|=|=
Suez Canal|Canal de Suez|Canal de Suez|Canal de Suez|Canale di Suez
Panama Canal|Canal de Panama|Canal de Panamá|Canal de Panamà|Canale di Panama
Corinth Canal|Canal de Corinthe|Canal de Corinto|Canal de Corint|Canale di Corinto
Kiel Canal|Canal de Kiel|Canal de Kiel|Canal de Kiel|Canale di Kiel
Robinson Crusoe Island|Île Robinson Crusoé|Isla Robinson Crusoe|Illa Robinson Crusoe|Isola di Robinson Crusoe
Pitcairn Island|Pitcairn|Isla Pitcairn|Illa Pitcairn|Isola Pitcairn
Palos de la Frontera|=|=|=|=
Sagres Point|=|Punta de Sagres|=|=
Kozhikode|Calicut|Calicut|Calicut|Calicut
Cape of Good Hope|Cap de Bonne-Espérance|Cabo de Buena Esperanza|Cap de Bona Esperança|Capo di Buona Speranza
Veracruz|=|=|=|=
La Isabela|=|=|=|=
St. Augustine|Saint Augustine|San Agustín|Saint Augustine|Saint Augustine
Elmina Castle|Saint-Georges-de-la-Mine|San Jorge de la Mina|Sant Jordi de la Mina|Castello di Elmina
Norfolk Island|Île Norfolk|Isla Norfolk|Illa Norfolk|Isola Norfolk
Solovetsky Islands|Îles Solovetski|Islas Solovetsky|Illes Solovetski|Isole Soloveckie
Vorkuta|Vorkouta|Vorkutá|Vorkutà|=
Spinalonga|Spinalónga|=|=|=
Kalaupapa|=|=|=|=
Canossa|=|=|=|=
Wittenberg|Wittemberg|=|=|=
Worms|=|=|=|=
Runnymede|=|=|=|=
Rütli|Grütli|=|=|Grütli
Varennes|=|=|=|=
Vichy|=|=|=|=
Oradour-sur-Glane|=|=|=|=
Lidice|=|=|=|=
Babi Yar|=|=|Babi Iar|Babij Jar
Theresienstadt|=|=|=|=
Treblinka|=|=|=|=
Wolf's Lair|Wolfsschanze|Guarida del Lobo|Wolfsschanze|Tana del Lupo
Obersalzberg|=|=|=|=
Bletchley Park|=|=|=|=
Gdańsk Shipyard|Chantiers navals de Gdańsk|Astillero de Gdansk|Drassanes de Gdańsk|Cantiere navale di Danzica
Hadar|=|=|=|=
Neander Valley|Vallée de Néander|Valle de Neander|Vall de Neander|Valle di Neander
Zhoukoudian|=|=|=|=
Monte Verde|=|=|=|=
Þingvellir|=|=|=|=
Lindisfarne|=|=|=|=
Sharpeville|=|=|=|=
Soweto|=|=|=|=
Mỹ Lai|=|=|=|=
Củ Chi tunnels|Tunnels de Củ Chi|Túneles de Cuchi|Túnel de Cu Chi|Tunnel di Cu Chi
Choeung Ek|=|Memorial Choeung Ek|=|=
Jallianwala Bagh|=|=|=|=
Dandi|=|=|=|=
Nanjing|Nankin|Nankín|Nanquín|Nanchino
Zunyi|=|=|=|=
Jinggangshan|=|=|=|=
Dejima|=|=|=|=
Shimoda|=|=|=|=
Ujiji|=|=|=|=
Fashoda|Fachoda|Fachoda|=|Fascioda
Bandung|=|=|=|=
Jonestown|=|=|=|=
La Higuera|=|=|=|=
Moncada Barracks|Caserne Moncada|Cuartel Moncada|Caserna Moncada|Caserma Moncada
Guantanamo Bay|Baie de Guantánamo|Bahía de Guantánamo|Badia de Guantánamo|Baia di Guantánamo
Canudos|=|=|=|=
Porto Seguro|=|=|=|=
Potosí|=|=|=|=
Humberstone|=|=|=|=
Grytviken|=|=|=|=
Ballarat|=|=|=|=
Glenrowan|=|=|=|=
Coober Pedy|=|=|=|=
Plesetsk Cosmodrome|Cosmodrome de Plessetsk|Cosmódromo de Plesetsk|Cosmòdrom de Plessetsk|Cosmodromo di Pleseck
Guiana Space Centre|Centre spatial guyanais|Puerto espacial de Kourou|Port Espacial Europeu de Kourou|Centro spaziale guyanese
Woomera|=|=|=|=
Arecibo Observatory|Observatoire astronomique d'Arecibo|Observatorio de Arecibo|=|=
Cobh|=|=|=|=
Derry|=|=|=|=
Howland Island|Île Howland|Isla Howland|Illa Howland|Isola Howland
Ny-Ålesund|=|=|=|=
Kimberley mine|Mine de Kimberley|Mina de Kimberley|Mina de Kimberley|Miniera di Kimberley
Tenerife North Airport|Aéroport de Tenerife-Nord|Aeropuerto de Tenerife Norte|Aeroport de Tenerife Nord|Aeroporto di Tenerife Nord
Woodstock festival|Festival de Woodstock|Festival de Woodstock|Festival de Woodstock|Festival di Woodstock
Stalingrad|=|Stalingrado|=|Stalingrado
Rzhev|Rjev|=|Rjev|Ržev
Brest Fortress|Forteresse de Brest|Fortaleza de Brest|Fortalesa de Brest|Fortezza di Brest
Westerplatte|=|=|=|=
Maleme|Máleme|Máleme|Màleme|Maléme
Kasserine Pass|Col de Kasserine|Paso de Kasserine|Pas de Kasserine|Passo di Kasserine
Bir Hakeim|=|=|=|=
Gela|=|=|=|=
Dieppe|=|=|=|=
Caen|=|=|=|=
Remagen|=|=|=|=
Hürtgen Forest|Forêt de Hürtgen|Bosque de Hürtgen|Bosc de Hürtgen|Foresta di Hürtgen
Guadalcanal|=|=|=|=
Tarawa|=|=|=|=
Saipan|=|Saipán|=|=
Okinawa|=|=|=|=
Kohima|=|=|=|=
Imphal|Imphāl|Imfal|=|=
Bukit Timah|=|=|=|=
Attu Island|Attu|Isla Attu|Attu|Attu
Kwajalein|=|=|=|=
Tannenberg|=|=|=|=
Chemin des Dames|=|=|=|=
Cambrai|=|=|=|=
Belleau Wood|Bois de Belleau|Bosque Belleau|Bosc de Belleau|Bosco Belleau
Kut|=|=|=|=
Beersheba|Beer-Sheva|Beerseba|Beerxeba|Be'er Sheva
Jena|Iéna|=|=|=
Eylau|=|=|=|=
Leipzig|=|=|=|Lipsia
Arcole|=|=|=|=
Rivoli|=|=|=|=
Valmy|=|=|=|=
Berezina|Bérézina|Berézina|Berézina|Beresina
Vitoria|=|=|=|=
Bailén|=|=|Bailèn|=
Fontenoy|=|=|=|=
Malplaquet|=|=|=|=
Almansa|=|=|=|=
Naseby|=|=|=|=
Boyne|=|=|=|=
Stirling Bridge|Pont de Stirling|Puente de Stirling|Pont de Stirling|Ponte di Stirling
Flodden|=|=|=|=
Towton|=|=|=|=
Stamford Bridge|=|=|=|=
Poitiers|=|=|=|=
Bouvines|=|=|=|=
Orléans|=|Orleans|Orleans|=
Pavia|Pavie|Pavía|=|=
Las Navas de Tolosa|=|=|=|=
Covadonga|=|=|=|=
Roncevaux Pass|Col de Roncevaux|Roncesvalles|Roncesvalls|Roncisvalle
Aljubarrota|=|=|=|=
Lechfeld|=|=|=|=
Lepanto|Lépante|=|Lepant|=
Varna|=|=|=|=
Nicopolis|=|Nicópolis|Nicòpolis|Nicopoli
Vienna|Vienne|Viena|Viena|=
Lake Trasimene|Lac Trasimène|Lago Trasimeno|Llac Trasimè|Lago Trasimeno
Pharsalus|Pharsale|Farsalia|Farsàlia|Farsalo
Plataea|Platées|Platea|Platea|Platea
Leuctra|Leuctres|=|=|Leuttra
Carrhae|Carrhes|Carras|Carres|Carre
Adrianople|Andrinople|Adrianópolis|Adrianòpolis|Adrianopoli
Milvian Bridge|Pont Milvius|Puente Milvio|Pont Milvi|Ponte Milvio
Kadesh|Qadesh|Qadesh|Cadeix|Qadeš
Yarmouk|=|Yarmuk|Yarmuk|Yarmuk
Ain Jalut|=|=|=|=
Chaldiran|Tchaldiran|Chaldirán|Txaldiran|Cialdiran
Karbala|Kerbala|Kerbala|=|Kerbela
Kulikovo|Koulikovo|=|=|=
Narva|=|=|=|=
Bunker Hill|=|=|=|=
Lexington|=|=|=|=
Saratoga|=|=|=|=
Trenton|=|=|=|=
Bull Run|=|=|=|=
Shiloh|=|=|=|=
Fredericksburg|=|=|=|=
Chickamauga|=|=|=|=
San Jacinto|=|=|=|=
New Orleans|La Nouvelle-Orléans|Nueva Orleans|Nova Orleans|=
Puebla|=|=|=|=
San Juan Hill|Colline de San Juan|Loma de San Juan|Turó de San Juan|Collina di San Juan
Carabobo|=|=|=|=
Maipú|=|=|=|=
Junín|=|=|=|=
Pichincha|=|=|=|=
Tuyutí|=|=|=|=
Blood River|=|=|=|=
Rorke's Drift|=|=|=|=
Omdurman|Omdourman|Omdurmán|=|=
Alcácer Quibir|Alcazarquivir|Alcazarquivir|Alcazarquivir|Alcazarquivir
Cuito Cuanavale|=|=|=|=
Tondibi|=|=|=|=
Buxar|=|=|=|=
Seringapatam|=|=|=|=
Kargil|=|=|=|=
Chosin Reservoir|Réservoir de Chosin|Embalse de Chosin|Embassament de Chosin|Bacino di Chosin
Incheon|=|=|Inchon|=
Hamburger Hill|=|=|=|=
Huế|=|=|=|=
Nagashino|=|=|=|=
Lüshun|Port-Arthur|Port Arthur|Port Arthur|Port Arthur
Shanhai Pass|Passe de Shanhai|Paso de Shanhai|Pas de Shanhai|Passo di Shanhai
Myeongnyang Strait|Détroit de Myeongnyang|Estrecho de Myeongnyang|Estret de Myeongnyang|Stretto di Myeongnyang
Mactan|=|=|=|=
Long Tan|=|=|=|=
Tours|=|=|=|=
Chillán earthquake|Séisme de Chillán|Terremoto de Chillán|Terratrèmol de Chillán|Terremoto di Chillán
Concepción earthquake|Séisme de Concepción|Terremoto de Concepción|Terratrèmol de Concepción|Terremoto di Concepción
Pisco earthquake|Séisme de Pisco|Terremoto de Pisco|Terratrèmol de Pisco|Terremoto di Pisco
Pedernales earthquake|Séisme de Pedernales|Terremoto de Pedernales|Terratrèmol de Pedernales|Terremoto di Pedernales
Caracas earthquake|Séisme de Caracas|Terremoto de Caracas|Terratrèmol de Caracas|Terremoto di Caracas
Guatemala City earthquake|Séisme de Guatemala|Terremoto de Ciudad de Guatemala|Terratrèmol de Ciutat de Guatemala|Terremoto di Città del Guatemala
Charleston earthquake|Séisme de Charleston|Terremoto de Charleston|Terratrèmol de Charleston|Terremoto di Charleston
New Madrid earthquakes|Séismes de New Madrid|Terremotos de New Madrid|Terratrèmols de New Madrid|Terremoti di New Madrid
Northridge earthquake|Séisme de Northridge|Terremoto de Northridge|Terratrèmol de Northridge|Terremoto di Northridge
Gemona earthquake|Séisme de Gemona|Terremoto de Gemona|Terratrèmol de Gemona|Terremoto di Gemona
Irpinia earthquake|Séisme de l'Irpinia|Terremoto de Irpinia|Terratrèmol d'Irpínia|Terremoto dell'Irpinia
Avezzano earthquake|Séisme d'Avezzano|Terremoto de Avezzano|Terratrèmol d'Avezzano|Terremoto di Avezzano
Kefalonia earthquake|Séisme de Céphalonie|Terremoto de Cefalonia|Terratrèmol de Cefalònia|Terremoto di Cefalonia
Bucharest earthquake|Séisme de Bucarest|Terremoto de Bucarest|Terratrèmol de Bucarest|Terremoto di Bucarest
Amizmiz earthquake|Séisme d'Amizmiz|Terremoto de Amizmiz|Terratrèmol d'Amizmiz|Terremoto di Amizmiz
Chlef earthquake|Séisme de Chlef|Terremoto de Chlef|Terratrèmol de Chlef|Terremoto di Chlef
Boumerdès earthquake|Séisme de Boumerdès|Terremoto de Bumerdés|Terratrèmol de Boumerdès|Terremoto di Boumerdès
Erzincan earthquake|Séisme d'Erzincan|Terremoto de Erzincan|Terratrèmol d'Erzincan|Terremoto di Erzincan
Tabas earthquake|Séisme de Tabas|Terremoto de Tabas|Terratrèmol de Tabas|Terremoto di Tabas
Manjil earthquake|Séisme de Manjil|Terremoto de Manjil|Terratrèmol de Manjil|Terremoto di Manjil
Quetta earthquake|Séisme de Quetta|Terremoto de Quetta|Terratrèmol de Quetta|Terremoto di Quetta
Killari earthquake|Séisme de Killari|Terremoto de Killari|Terratrèmol de Killari|Terremoto di Killari
Haiyuan earthquake|Séisme de Haiyuan|Terremoto de Haiyuan|Terratrèmol de Haiyuan|Terremoto di Haiyuan
Yushu earthquake|Séisme de Yushu|Terremoto de Yushu|Terratrèmol de Yushu|Terremoto di Yushu
Jiji earthquake|Séisme de Jiji|Terremoto de Jiji|Terratrèmol de Jiji|Terremoto di Jiji
Yogyakarta earthquake|Séisme de Yogyakarta|Terremoto de Yogyakarta|Terratrèmol de Yogyakarta|Terremoto di Yogyakarta
Padang earthquake|Séisme de Padang|Terremoto de Padang|Terratrèmol de Padang|Terremoto di Padang
Kumamoto earthquakes|Séismes de Kumamoto|Terremotos de Kumamoto|Terratrèmols de Kumamoto|Terremoti di Kumamoto
Wajima earthquake|Séisme de Wajima|Terremoto de Wajima|Terratrèmol de Wajima|Terremoto di Wajima
Napier earthquake|Séisme de Napier|Terremoto de Napier|Terratrèmol de Napier|Terremoto di Napier
Miyako tsunami|Tsunami de Miyako|Tsunami de Miyako|Tsunami de Miyako|Tsunami di Miyako
Pago Pago tsunami|Tsunami de Pago Pago|Tsunami de Pago Pago|Tsunami de Pago Pago|Tsunami di Pago Pago
Hunga Tonga eruption|Éruption du Hunga Tonga|Erupción del Hunga Tonga|Erupció del Hunga Tonga|Eruzione dell'Hunga Tonga
Catania eruption|Éruption de Catane|Erupción de Catania|Erupció de Catània|Eruzione di Catania
Minoan eruption|Éruption de Civilisation minoenne|Erupción de Civilización minoica|Erupció de Civilització minoica|Eruzione di Civiltà minoica
Volcán de Fuego eruption|Éruption du Volcán de Fuego|Erupción del Volcán de Fuego|Erupció del Volcán de Fuego|Eruzione del Volcán de Fuego
Tarawera eruption|Éruption du Tarawera|Erupción del Tarawera|Erupció del Tarawera|Eruzione del Tarawera
Mount Lamington eruption|Éruption du mont Lamington|Erupción del monte Lamington|Erupció del mont Lamington|Eruzione del monte Lamington
Whakaari eruption|Éruption du Whakaari|Erupción del Whakaari|Erupció del Whakaari|Eruzione di Whakaari
Hamburg flood|Inondation d'Hambourg|Inundación de Hamburgo|Inundació d'Hamburg|Alluvione di Amburgo
Dresden flood|Inondation de Dresde|Inundación de Dresde|Inundació de Dresden|Alluvione di Dresda
Lynmouth flood|Inondation de Lynmouth|Inundación de Lynmouth|Inundació de Lynmouth|Alluvione di Lynmouth
Paris flood|Crue de Paris|Inundación de París|Inundació de París|Alluvione di Parigi
Malpasset Dam failure|Rupture du barrage de Malpasset|Rotura de la presa de Malpasset|Ruptura de la presa de Malpasset|Crollo della diga del Malpasset
St. Francis Dam failure|Rupture du barrage St. Francis|Rotura de la presa de St. Francis|Ruptura de la presa de St. Francis|Crollo della diga di St. Francis
Morbi flood|Inondation de Morbi|Inundación de Morbi|Inundació de Morbi|Alluvione di Morbi
Bangkok floods|Inondations de Bangkok|Inundaciones de Bangkok|Inundacions de Bangkok|Alluvioni di Bangkok
Brisbane floods|Inondations de Brisbane|Inundaciones de Brisbane|Inundacions de Brisbane|Alluvioni di Brisbane
Teresópolis mudslides|Coulées de boue de Teresópolis|Aludes de lodo de Teresópolis|Allaus de fang de Teresópolis|Colate di fango di Teresópolis
Brumadinho dam disaster|Rupture du barrage de Brumadinho|Rotura de la presa de Brumadinho|Ruptura de la presa de Brumadinho|Crollo della diga di Brumadinho
Mocoa mudslide|Coulée de boue de Mocoa|Alud de lodo de Mocoa|Allau de fang de Mocoa|Colata di fango di Mocoa
Gonaïves flood|Inondation des Gonaïves|Inundación de Gonaïves|Inundació de Gonaïves|Alluvione di Gonaïves
Great Yarmouth flood|Inondation de Great Yarmouth|Inundación de Great Yarmouth|Inundació de Great Yarmouth|Alluvione di Great Yarmouth
Chittagong cyclone|Cyclone de Chittagong|Ciclón de Chittagong|Cicló de Chittagong|Ciclone di Chittagong
Paradip cyclone|Cyclone de Paradip|Ciclón de Paradip|Cicló de Paradip|Ciclone di Paradip
Homestead hurricane|Ouragan de Homestead|Huracán de Homestead|Huracà de Homestead|Uragano di Homestead
Miami hurricane|Ouragan de Miami|Huracán de Miami|Huracà de Miami|Uragano di Miami
Houston flood|Inondation de Houston|Inundación de Houston|Inundació de Houston|Alluvione di Houston
Yabucoa hurricane|Ouragan de Yabucoa|Huracán de Yabucoa|Huracà de Yabucoa|Uragano di Yabucoa
Belize City hurricane|Ouragan de Belize City|Huracán de Ciudad de Belice|Huracà de Ciutat de Belize|Uragano di Belize City
Nagoya typhoon|Typhon de Nagoya|Tifón de Nagoya|Tifó de Nagoya|Tifone di Nagoya
Joplin tornado|Tornade de Joplin|Tornado de Joplin|Tornado de Joplin|Tornado di Joplin
Murphysboro tornado|Tornade de Murphysboro|Tornado de Murphysboro|Tornado de Murphysboro|Tornado di Murphysboro
Great fire of Thessaloniki|Grand incendie de Thessalonique|Gran incendio de Tesalónica|Gran incendi de Tessalònica|Grande incendio di Salonicco
Great fire of Smyrna|Grand incendie de Smyrne|Gran incendio de Esmirna|Gran incendi d'Esmirna|Grande incendio di Smirne
Hinckley fire|Incendie de Hinckley|Incendio de Hinckley|Incendi de Hinckley|Incendio di Hinckley
Viña del Mar wildfire|Incendie de Viña del Mar|Incendio de Viña del Mar|Incendi de Viña del Mar|Incendio di Viña del Mar
Jasper wildfire|Incendie de Jasper|Incendio de Jasper|Incendi de Jasper|Incendio di Jasper
Skibbereen famine|Famine de Skibbereen|Hambruna de Skibbereen|Fam de Skibbereen|Carestia di Skibbereen
Goldau landslide|Éboulement de Goldau|Derrumbe de Goldau|Esllavissada de Goldau|Frana di Goldau
Blatten landslide|Éboulement de Blatten|Derrumbe de Blatten|Esllavissada de Blatten|Frana di Blatten
Aberfan disaster|Catastrophe d'Aberfan|Desastre de Aberfan|Desastre d'Aberfan|Disastro di Aberfan
Galtür avalanche|Avalanche de Galtür|Alud de Galtür|Allau de Galtür|Valanga di Galtür
Guadeloupe|=|Guadalupe|Guadalupe|Guadalupa
Orkney|Orcades|Órcadas|Òrcades|Orcadi
Cayman Islands|Îles Caïmans|Islas Caimán|Illes Caiman|Isole Cayman
United States Virgin Islands|Îles Vierges des États-Unis|Islas Vírgenes de los Estados Unidos|Illes Verges dels Estats Units|Isole Vergini Americane
Cook Islands|Îles Cook|Islas Cook|Illes Cook|Isole Cook
Bay of Plenty|Baie de l'Abondance|Bahía de la Abundancia|Badia de l'Abundància|Baia dell'Abbondanza
Ceram Sea|Mer de Céram|Mar de Ceram|Mar de Seram|Mar di Ceram
Trondheimsfjord|=|Fiordo de Trondheim|Fiord de Trondheim|=
Hangzhou Bay|Baie de Hangzhou|Bahía de Hangzhou|Badia de Hangzhou|Baia di Hangzhou
Joseph Bonaparte Gulf|Golfe Joseph Bonaparte|Golfo de José Bonaparte|Golf de Joseph Bonaparte|Golfo Joseph Bonaparte
Bab-el-Mandeb|=|Bab el-Mandeb|Bab el-Màndeb|=
Davao Gulf|Golfe de Davao|Golfo de Dávao|Golf de Davao|Golfo di Davao
Lake Buenos Aires|Lac Buenos Aires|Lago Buenos Aires|Llac Buenos Aires|Lago Buenos Aires
O'Higgins Lake|Lac O'Higgins|Lago O'Higgins|Llac O'Higgins|Lago O'Higgins
Lagoa Mirim|=|Laguna Merín|Llacuna Merín|=
Lake Bourget|Lac du Bourget|Lago Bourget|Llac del Bourget|Lago del Bourget
Lake Assad|Lac el-Assad|Lago Asad|Llac Assad|Lago Assad
Pangong Lake|Lac Pangong|Lago Pangong|Llac Pangong|Lago Pangong
Yablonoi Mountains|Monts Iablonovy|Montes Yáblonoi|Muntanyes Iàblonoi|Monti Jablonovyj
Eastern Sayan|Saïan oriental|Sayanes Orientales|Saian Oriental|Sajany Orientali
Siwalik Hills|Siwalik|Siwalik|Siwalik|Siwalik
Pakaraima Mountains|Sierra de Pacaraima|Sierra de Pacaraima|Serra de Pacaraima|Monti Pacaraima
Tumuc-Humac Mountains|Monts Tumuc-Humac|Sierra de Tumucumaque|Serra de Tumucumaque|Monti Tumuc-Humac
Serra da Mantiqueira|=|Sierra de la Mantiqueira|=|=
Dzhugdzhur Mountains|Monts Djougdjour|Montes Dzhugdzhur|Muntanyes Djugdjur|Monti Džugdžur
Tirich Mir|=|=|=|=
Yu Shan|=|=|Yushan|=
Gran Sasso||=|=|=
Mount Taygetus|Taygète|Monte Taigeto|Taíget|Taigeto
Torres del Paine|=|=|=|=
Monte San Valentin|=|=|=|=
Mount Darwin|Mont Darwin|Monte Darwin|Mont Darwin|Monte Darwin
Jabal an Nabi Shu'ayb|=|=|=|=
Mount Nimba|Mont Nimba|Monte Nimba|Mont Nimba|Monte Nimba
Mount Trikora|Puncak Trikora|Puncak Trikora|Puncak Trikora|Puncak Trikora
Wollumbin|Mont Warning|Monte Warning|Mont Warning|Monte Warning
Mount Aspiring|Mont Aspiring|Monte Aspiring|Mont Aspiring|Monte Aspiring
Mitre Peak|Pic Mitre|Pico Mitre|Pic Mitre|=
Diamond Head|=|=|=|=
Craters of the Moon|=|=|=|=
Pavlof Volcano|Mont Pavlof|Monte Pavlof|Mont Pavlof|Monte Pavlof
Iztaccíhuatl|=|=|=|=
Tajumulco|=|=|=|=
San Miguel|=|=|=|=
Guagua Pichincha|=|=|=|=
Wolf Volcano|Volcan Wolf|Volcán Wolf|Volcà Wolf|Vulcano Wolf
Láscar|=|Volcán Láscar|=|=
Mount Hudson|Mont Hudson|Volcán Hudson|Volcà Hudson|Monte Hudson
Timanfaya|=|=|=|=
Caldera de Taburiente|=|=|=|=
Tarso Toussidé|=|=|=|=
Dallol|=|=|=|=
Alaid|=|=|=|=
Mount Semeru|Semeru|Semeru|Semeru|Semeru
Mount Kelud|Kelud|Kelut|Kelud|Kelud
Mount Gamalama|Gamalama|Gamalama|Gamalama|Gamalama
Bulusan|=|=|=|=
Hibok-Hibok|=|=|=|=
Manam|=|=|=|=
Mount Bagana|Bagana|Bagana|Bagana|Bagana
Ambae|=|=|=|=
Cape Cà Mau|Cap Cà Mau|Cabo Cà Mau|Cap Cà Mau|Capo Cà Mau
Crozon Peninsula|Presqu'île de Crozon|Península de Crozon|Península de Crozon|Penisola di Crozon
Quiberon Peninsula|Presqu'île de Quiberon|Península de Quiberon|Península de Quiberon|Penisola di Quiberon
Giens Peninsula|Presqu'île de Giens|Península de Giens|Península de Giens|Penisola di Giens
Porkkala|=|=|=|=
Reykjanes|=|=|=|=
Guanahacabibes Peninsula|Péninsule de Guanahacabibes|Península de Guanahacabibes|Península de Guanahacabibes|Penisola di Guanahacabibes
Lower Peninsula of Michigan|Péninsule inférieure du Michigan|Península Inferior de Míchigan|Península Inferior de Michigan|Penisola inferiore del Michigan
Paracas Peninsula|Péninsule de Paracas|Península de Paracas|Península de Paracas|Penisola di Paracas
Cape Verde Peninsula|Presqu'île du Cap-Vert|Península de Cabo Verde|Península de Cap Verd|Penisola di Capo Verde
Freetown Peninsula|Péninsule de Freetown|Península de Freetown|Península de Freetown|Penisola di Freetown
Tingitana Peninsula|Péninsule tingitane|Península tingitana|Península Tingitana|Penisola tingitana
Osumi Peninsula|Péninsule d'Ōsumi|Península de Ōsumi|Península d'Ōsumi|Penisola di Ōsumi
Bataan Peninsula|Péninsule de Bataan|Península de Bataán|Península de Bataan|Penisola di Bataan
Western Desert|Désert Libyque|Desierto occidental|Desert occidental|Deserto occidentale
White Desert|Désert Blanc|Desierto Blanco|Desert Blanc|Deserto Bianco
Guban Desert|Désert du Guban|Desierto de Guban|Desert de Guban|Deserto del Guban
Central Kalahari|Kalahari central|Kalahari Central|Kalahari Central|Kalahari Centrale
Al-Hasa Oasis|Oasis d'Al-Hassa|Oasis de Al-Hasa|Oasi d'Al-Hasa|Oasi di Al-Hasa
Hadhramaut Valley|Vallée de l'Hadramaout|Valle de Hadramaut|Vall d'Hadramaut|Valle dell'Hadramawt
Nubra Valley|Vallée de la Nubra|Valle de Nubra|Vall de Nubra|Valle di Nubra
Crescent Lake|Lac du croissant de lune|Lago de la media luna|Llac de la mitja lluna|Lago della mezzaluna
Mu Us Sandyland|Désert de Mu Us|Desierto de Mu Us|Desert de Mu Us|Deserto di Mu Us
Pinnacles Desert|Désert des Pinnacles|Desierto de los Pináculos|Desert dels Pinacles|Deserto dei Pinnacoli
Joshua Tree|=|=|=|=
Goblin Valley|=|=|=|=
Imperial Sand Dunes|Dunes d'Algodones|Dunas de Algodones|Dunes d'Algodones|Dune di Algodones
Cuatro Ciénegas|=|=|=|=
Vizcaíno Desert|Désert de Vizcaíno|Desierto de Vizcaíno|Desert de Vizcaíno|Deserto di Vizcaíno
Médanos de Coro|=|=|=|=
Valle de la Luna|Vallée de la Lune|=|Vall de la Lluna|Valle della Luna
Monte Desert|Désert du Monte|Desierto del Monte|Desert del Monte|Deserto del Monte
Jalapão|=|=|=|=
Corralejo dunes|Dunes de Corralejo|Dunas de Corralejo|Dunes de Corralejo|Dune di Corralejo
Maspalomas dunes|Dunes de Maspalomas|Dunas de Maspalomas|Dunes de Maspalomas|Dune di Maspalomas
Deliblato Sands|Sables de Deliblato|Arenas de Deliblato|Sorres de Deliblato|Sabbie di Deliblato
Slowinski dunes|Dunes de Słowiński|Dunas de Słowiński|Dunes de Słowiński|Dune di Słowiński
Seram|Céram|Ceram|=|=
Penang Island|Penang|Penang|Penang|Penang
Phuket|=|=|=|=
Con Son|=|=|=|=
South Andaman|Andaman du Sud|Andamán del Sur|Andaman del Sud|Andaman Meridionale
Great Nicobar|Grande Nicobar|Gran Nicobar|Gran Nicobar|Gran Nicobar
Sado|=|=|=|=
Tsushima Island|Tsushima|Tsushima|Tsushima|Tsushima
Iriomote|=|=|=|=
Kunashir|Kounachir|=|Kunaixir|Kunashiri
Kolguyev|Kolgouïev|Kolgúyev|Kolgúiev|Kolguev
Vaygach|Vaïgatch|Vaigach|Vaigatx|Vajgač
Olkhon|=|Oljón|=|Ol'chon
Mainland|=|=|=|=
Belle-Île-en-Mer|=|=|=|=
Terceira|=|=|=|=
Flores|=|Isla de Flores|=|=
Porto Santo|=|=|=|=
Ithaca|Ithaque|Ítaca|Ítaca|Itaca
Kauai|=|=|=|=
Molokai|=|=|=|=
Saint Lawrence Island|Île Saint-Laurent|Isla San Lorenzo|Illa de Sant Llorenç|Isola di San Lorenzo
Isla Guadalupe|Île Guadalupe|=|Illa Guadalupe|Isola Guadalupe
Santa Cruz|=|=|=|=
Tierra del Fuego|Terre de Feu|=|Terra del Foc|Terra del Fuoco
Île Sainte-Marie|=|Isla Santa María|Illa de Santa Maria|=
Qeshm|Qechm|=|=|=
Savai'i|=|=|=|=
Moorea|=|=|=|=
Tana Delta|Delta du Tana|Delta del Tana|Delta del Tana|Delta del Tana
Volta Estuary|Estuaire de la Volta|Estuario del Volta|Estuari del Volta|Estuario del Volta
Limpopo Estuary|Estuaire du Limpopo|Estuario del Limpopo|Estuari del Limpopo|Estuario del Limpopo
Save Delta|Delta du Savé|Delta del Save|Delta del Save|Delta del Save
Omo Delta|Delta de l'Omo|Delta del Omo|Delta de l'Omo|Delta dell'Omo
Inner Niger Delta|Delta intérieur du Niger|Delta interior del Níger|Delta interior del Níger|Delta interno del Niger
Kunene Estuary|Estuaire du Kunene|Estuario del Cunene|Estuari del Cunene|Estuario del Cunene
Orange Estuary|Estuaire de l'Orange|Estuario del Orange|Estuari de l'Orange|Estuario dell'Orange
Sebou Estuary|Estuaire du Sebou|Estuario del Sebú|Estuari del Sebou|Estuario del Sebou
Medjerda Delta|Delta de la Medjerda|Delta del Meyerda|Delta del Medjerda|Delta del Mejerda
Tsiribihina Delta|Delta de la Tsiribihina|Delta del Tsiribihina|Delta del Tsiribihina|Delta del Tsiribihina
Mangoky Delta|Delta du Mangoky|Delta del Mangoky|Delta del Mangoky|Delta del Mangoky
Ob Estuary|Estuaire de l'Ob|Estuario del Obi|Estuari de l'Obi|Estuario dell'Ob'
Yenisei Estuary|Estuaire de l'Ienisseï|Estuario del Yeniséi|Estuari de l'Ienissei|Estuario dell'Enisej
Yana Delta|Delta de l'Iana|Delta del Yana|Delta de l'Iana|Delta del Jana
Kolyma Delta|Delta de la Kolyma|Delta del Kolimá|Delta del Kolimà|Delta del Kolyma
Northern Dvina Delta|Delta de la Dvina septentrionale|Delta del Dviná Septentrional|Delta de la Dvinà Septentrional|Delta della Dvina Settentrionale
Neva Bay|Baie de la Neva|Bahía del Nevá|Badia del Nevà|Baia della Neva
Don Delta|Delta du Don|Delta del Don|Delta del Don|Delta del Don
Dniester Estuary|Estuaire du Dniestr|Estuario del Dniéster|Estuari del Dnièster|Estuario del Dnestr
Southern Bug Estuary|Estuaire du Boug méridional|Estuario del Bug Meridional|Estuari del Bug Meridional|Estuario del Bug Meridionale
Neman Delta|Delta du Niémen|Delta del Neman|Delta del Nemunas|Delta del Nemunas
Oder Lagoon|Lagune de l'Oder|Laguna del Óder|Llacuna de l'Oder|Laguna dell'Oder
Weser Estuary|Estuaire de la Weser|Estuario del Weser|Estuari del Weser|Estuario del Weser
Ems Estuary|Estuaire de l'Ems|Estuario del Ems|Estuari de l'Ems|Estuario dell'Ems
Scheldt Estuary|Estuaire de l'Escaut|Estuario del Escalda|Estuari de l'Escalda|Estuario della Schelda
Somme Bay|Baie de Somme|Bahía de Somme|Badia de Somme|Baia della Somme
Rance Estuary|Estuaire de la Rance|Estuario del Rance|Estuari del Rance|Estuario del Rance
Adour Estuary|Estuaire de l'Adour|Estuario del Adur|Estuari de l'Ador|Estuario dell'Adour
Mersey Estuary|Estuaire de la Mersey|Estuario del Mersey|Estuari del Mersey|Estuario del Mersey
Dee Estuary|Estuaire du Dee|Estuario del Dee|Estuari del Dee|Estuario del Dee
Tay Estuary|Estuaire du Tay|Estuario del Tay|Estuari del Tay|Estuario del Tay
Morecambe Bay|Baie de Morecambe|Bahía de Morecambe|Badia de Morecambe|Baia di Morecambe
Plymouth Sound|=|=|=|=
Southampton Water|=|=|=|=
Exe Estuary|Estuaire de l'Exe|Estuario del Exe|Estuari de l'Exe|Estuario dell'Exe
Foyle Estuary|Estuaire du Foyle|Estuario del Foyle|Estuari del Foyle|Estuario del Foyle
Guadalquivir Estuary|Estuaire du Guadalquivir|Estuario del Guadalquivir|Estuari del Guadalquivir|Estuario del Guadalquivir
Guadiana Estuary|Estuaire du Guadiana|Estuario del Guadiana|Estuari del Guadiana|Estuario del Guadiana
Minho Estuary|Estuaire du Minho|Estuario del Miño|Estuari del Miño|Estuario del Miño
Ría de Arousa|Ria d'Arousa|=|Ria d'Arousa|=
Ría de Vigo|Ria de Vigo|=|Ria de Vigo|=
Sado Estuary|Estuaire du Sado|Estuario del Sado|Estuari del Sado|Estuario del Sado
Mondego Estuary|Estuaire du Mondego|Estuario del Mondego|Estuari del Mondego|Estuario del Mondego
Douro Estuary|Estuaire du Douro|Estuario del Duero|Estuari del Duero|Estuario del Duero
Arno Estuary|Estuaire de l'Arno|Estuario del Arno|Estuari de l'Arno|Estuario dell'Arno
Tiber Delta|Delta du Tibre|Delta del Tíber|Delta del Tíber|Delta del Tevere
Neretva Delta|Delta de la Neretva|Delta del Neretva|Delta del Neretva|Delta del Narenta
Vjosa Delta|Delta de la Vjosa|Delta del Vjosa|Delta del Vjosa|Delta del Vjosa
Axios Delta|Delta de l'Axios|Delta del Axios|Delta de l'Axios|Delta dell'Axios
Nestos Delta|Delta du Nestos|Delta del Nestos|Delta del Nestos|Delta del Nestos
Acheloos Delta|Delta de l'Achéloos|Delta del Aqueloo|Delta de l'Aqueloos|Delta dell'Acheloo
Göksu Delta|Delta du Göksu|Delta del Göksu|Delta del Göksu|Delta del Göksu
Büyük Menderes Delta|Delta du Méandre|Delta del Menderes|Delta del Büyük Menderes|Delta del Meandro
Ili Delta|Delta de l'Ili|Delta del Ilí|Delta de l'Ile|Delta dell'Ili
Amu Darya Delta|Delta de l'Amou-Daria|Delta del Amu Daria|Delta de l'Amudarià|Delta dell'Amu Darya
Narmada Estuary|Estuaire de la Narmada|Estuario del Narmada|Estuari del Narmada|Estuario del Narmada
Kaveri Delta|Delta de la Kaveri|Delta del Kaveri|Delta del Kaveri|Delta del Kaveri
Hooghly Estuary|Estuaire du Hooghly|Estuario del Hugli|Estuari de l'Hugli|Estuario dell'Hughli
Salween Estuary|Estuaire de la Salouen|Estuario del Saluén|Estuari del Salween|Estuario del Saluen
Chao Phraya Delta|Delta du Chao Phraya|Delta del Chao Phraya|Delta del Chao Phraya|Delta del Chao Phraya
Han Estuary|Estuaire du Han|Estuario del Han|Estuari del Han|Estuario dell'Han
Nakdong Estuary|Estuaire du Nakdong|Estuario del Nakdong|Estuari del Nakdong|Estuario del Nakdong
Yalu Estuary|Estuaire du Yalu|Estuario del Yalu|Estuari del Yalu|Estuario dello Yalu
Liao Delta|Delta du Liao|Delta del Liao|Delta del Liao|Delta del Liao
Min Estuary|Estuaire du Min|Estuario del Min|Estuari del Min|Estuario del Min
Luan Delta|Delta du Luan|Delta del Luan|Delta del Luan|Delta del Luan
Ise Bay|Baie d'Ise|Bahía de Ise|Badia d'Ise|Baia di Ise
Kapuas Delta|Delta du Kapuas|Delta del Kapuas|Delta del Kapuas|Delta del Kapuas
Musi Delta|Delta du Musi|Delta del Musi|Delta del Musi|Delta del Musi
Rajang Delta|Delta du Rajang|Delta del Rajang|Delta del Rajang|Delta del Rajang
Agusan Estuary|Estuaire de l'Agusan|Estuario del Agusan|Estuari de l'Agusan|Estuario dell'Agusan
Mamberamo Delta|Delta du Mamberamo|Delta del Mamberamo|Delta del Mamberamo|Delta del Mamberamo
Sepik Estuary|Estuaire du Sepik|Estuario del Sepik|Estuari del Sepik|Estuario del Sepik
Burdekin Delta|Delta du Burdekin|Delta del Burdekin|Delta del Burdekin|Delta del Burdekin
Port Phillip|Baie de Port Phillip|Bahía de Port Phillip|Badia de Port Phillip|Baia di Port Phillip
Derwent Estuary|Estuaire du Derwent|Estuario del Derwent|Estuari del Derwent|Estuario del Derwent
Murray Mouth|Embouchure du Murray|Desembocadura del Murray|Desembocadura del Murray|Foce del Murray
Colville Delta|Delta du Colville|Delta del Colville|Delta del Colville|Delta del Colville
Stikine Delta|Delta du Stikine|Delta del Stikine|Delta del Stikine|Delta dello Stikine
Fraser Delta|Delta du Fraser|Delta del Fraser|Delta del Fraser|Delta del Fraser
Columbia Estuary|Estuaire du Columbia|Estuario del Columbia|Estuari del Colúmbia|Estuario del Columbia
Apalachicola Bay|Baie d'Apalachicola|Bahía de Apalachicola|Badia d'Apalachicola|Baia di Apalachicola
Tampa Bay|Baie de Tampa|Bahía de Tampa|Badia de Tampa|Baia di Tampa
Atchafalaya Delta|Delta de l'Atchafalaya|Delta del Atchafalaya|Delta de l'Atchafalaya|Delta dell'Atchafalaya
Hudson Estuary|Estuaire de l'Hudson|Estuario del Hudson|Estuari del Hudson|Estuario dell'Hudson
Narragansett Bay|Baie de Narragansett|Bahía de Narragansett|Badia de Narragansett|Baia di Narragansett
Nelson Estuary|Estuaire du Nelson|Estuario del Nelson|Estuari del Nelson|Estuario del Nelson
Peace–Athabasca Delta|Delta des rivières de la Paix et Athabasca|Delta del Peace y el Athabasca|Delta del Peace i l'Athabasca|Delta del Peace e dell'Athabasca
Slave Delta|Delta de la rivière des Esclaves|Delta del río de los Esclavos|Delta del riu Slave|Delta del fiume degli Schiavi
Magdalena Estuary|Estuaire du Magdalena|Estuario del Magdalena|Estuari del Magdalena|Estuario del Magdalena
Atrato Delta|Delta de l'Atrato|Delta del Atrato|Delta de l'Atrato|Delta dell'Atrato
Patía Delta|Delta du Patía|Delta del Patía|Delta del Patía|Delta del Patía
Guayas Estuary|Estuaire du Guayas|Estuario del Guayas|Estuari del Guayas|Estuario del Guayas
São Francisco Estuary|Estuaire du São Francisco|Estuario del San Francisco|Estuari del São Francisco|Estuario dello São Francisco
Doce Estuary|Estuaire du Doce|Estuario del Doce|Estuari del Doce|Estuario del Doce
Baía de Todos-os-Santos|Baie de Tous les Saints|Bahía de Todos los Santos|Badia de Tots els Sants|Baia di Ognissanti
Paranaguá Bay|Baie de Paranaguá|Bahía de Paranaguá|Badia de Paranaguá|Baia di Paranaguá
Baker Delta|Delta du Baker|Delta del Baker|Delta del Baker|Delta del Baker
Usumacinta–Grijalva Delta|Delta de l'Usumacinta et du Grijalva|Delta del Usumacinta y Grijalva|Delta de l'Usumacinta i el Grijalva|Delta dell'Usumacinta e del Grijalva
Bohemian Forest|Forêt de Bohême|Bosque de Bohemia|Bosc de Bohèmia|Selva Boema
Teutoburg Forest|Forêt de Teutberg|Bosque de Teutoburgo|Bosc de Teutoburg|Foresta di Teutoburgo
Hambach Forest|Forêt de Hambach|Bosque de Hambach|Bosc de Hambach|Foresta di Hambach
Forest of Rambouillet|Forêt de Rambouillet|Bosque de Rambouillet|Bosc de Rambouillet|Foresta di Rambouillet
Chantilly Forest|Forêt de Chantilly|Bosque de Chantilly|Bosc de Chantilly|Foresta di Chantilly
Retz Forest|Forêt de Retz|Bosque de Retz|Bosc de Retz|Foresta di Retz
Haguenau Forest|Forêt de Haguenau|Bosque de Haguenau|Bosc de Haguenau|Foresta di Haguenau
Irati Forest|Forêt d'Iraty|Selva de Irati|Selva d'Irati|Selva di Irati
Garajonay|=|=|=|=
Anaga|=|=|=|=
Laurisilva of Madeira|Laurisylve de Madère|Laurisilva de Madeira|Laurisilva de Madeira|Laurisilva di Madera
Foresta Umbra|=|=|=|=
Casentino Forest|Forêt du Casentino|Bosque del Casentino|Bosc del Casentino|Foreste Casentinesi
Epping Forest|Forêt d'Epping|Bosque de Epping|Bosc d'Epping|Foresta di Epping
Savernake Forest|Forêt de Savernake|Bosque de Savernake|Bosc de Savernake|Foresta di Savernake
Ashdown Forest|Forêt d'Ashdown|Bosque de Ashdown|Bosc d'Ashdown|Foresta di Ashdown
Thetford Forest|Forêt de Thetford|Bosque de Thetford|Bosc de Thetford|Foresta di Thetford
Caledonian Forest|Forêt calédonienne|Bosque caledonio|Bosc caledonià|Foresta caledoniana
Veluwe|=|=|=|=
Hoge Kempen|=|=|=|=
Tuchola Forest|Forêt de Tuchola|Bosque de Tuchola|Bosc de Tuchola|Foresta di Tuchola
Knyszyn Forest|Forêt de Knyszyn|Bosque de Knyszyn|Bosc de Knyszyn|Foresta di Knyszyn
Augustów Primeval Forest|Forêt d'Augustów|Bosque de Augustów|Bosc d'Augustów|Foresta di Augustów
Biogradska Forest|Forêt de Biogradska|Bosque de Biogradska|Bosc de Biogradska|Foresta di Biogradska
Belgrad Forest|Forêt de Belgrad|Bosque de Belgrado|Bosc de Belgrad|Foresta di Belgrado
Komi Forest|Forêt des Komis|Bosque de Komi|Bosc de Komi|Foresta dei Komi
Bryansk Forest|Forêt de Briansk|Bosque de Briansk|Bosc de Briansk|Foresta di Brjansk
Losiny Ostrov|=|=|=|=
Hyrcanian forests|Forêts hyrcaniennes|Bosques hircanos|Boscos hircans|Foreste ircane
Cedars of God|Cèdres de Dieu|Cedros de Dios|Cedres de Déu|Cedri di Dio
Silent Valley|=|=|=|=
Kanha|=|=|=|=
Jim Corbett|=|=|=|=
Kaziranga|=|=|=|=
Nagarahole|=|=|=|=
Lawachara|=|=|=|=
Hoh Rainforest|Forêt humide de Hoh|Selva Hoh|Selva de Hoh|Foresta pluviale di Hoh
Pando|=|=|=|=
Mark Twain National Forest|Forêt nationale de Mark Twain|Bosque nacional de Mark Twain|Bosc Nacional de Mark Twain|Foresta nazionale di Mark Twain
White Mountain National Forest|Forêt nationale de White Mountain|Bosque nacional de White Mountain|Bosc Nacional de White Mountain|Foresta nazionale di White Mountain
Green Mountain National Forest|Forêt nationale de Green Mountain|Bosque nacional de Green Mountain|Bosc Nacional de Green Mountain|Foresta nazionale di Green Mountain
Pisgah National Forest|Forêt nationale de Pisgah|Bosque nacional de Pisgah|Bosc Nacional de Pisgah|Foresta nazionale di Pisgah
Sequoia National Forest|Forêt nationale de Sequoia|Bosque nacional de Sequoia|Bosc Nacional de Sequoia|Foresta nazionale di Sequoia
Shoshone National Forest|Forêt nationale de Shoshone|Bosque nacional de Shoshone|Bosc Nacional de Shoshone|Foresta nazionale di Shoshone
Coconino National Forest|Forêt nationale de Coconino|Bosque nacional de Coconino|Bosc Nacional de Coconino|Foresta nazionale di Coconino
Superior National Forest|Forêt nationale de Superior|Bosque nacional de Superior|Bosc Nacional de Superior|Foresta nazionale di Superior
Chugach National Forest|Forêt nationale de Chugach|Bosque nacional de Chugach|Bosc Nacional de Chugach|Foresta nazionale di Chugach
Congaree|=|=|=|=
Algonquin Forest|Forêt d'Algonquin|Bosque de Algonquin|Bosc d'Algonquin|Foresta di Algonquin
Clayoquot Rainforest|Forêt de Clayoquot|Bosque de Clayoquot|Bosc de Clayoquot|Foresta di Clayoquot
Cathedral Grove|=|=|=|=
Lacandon Jungle|Forêt lacandone|Selva Lacandona|Selva Lacandona|Selva Lacandona
Monarch Butterfly Reserve|Réserve du papillon monarque|Reserva de la mariposa monarca|Reserva de la papallona monarca|Riserva della farfalla monarca
Petén Forest|Forêt du Petén|Selva del Petén|Selva del Petén|Foresta del Petén
Río Plátano Forest|Forêt du Río Plátano|Selva del Río Plátano|Selva del Río Plátano|Foresta del Río Plátano
Bosawás Forest|Forêt de Bosawás|Selva de Bosawás|Selva de Bosawás|Foresta di Bosawás
Corcovado Forest|Forêt du Corcovado|Selva de Corcovado|Selva de Corcovado|Foresta del Corcovado
Soberanía Forest|Forêt de Soberanía|Selva de Soberanía|Selva de Soberanía|Foresta di Soberanía
Tambopata Rainforest|Forêt de Tambopata|Selva de Tambopata|Selva de Tambopata|Foresta di Tambopata
Madidi Rainforest|Forêt du Madidi|Selva del Madidi|Selva del Madidi|Foresta del Madidi
Caxiuanã Forest|Forêt de Caxiuanã|Selva de Caxiuanã|Selva de Caxiuanã|Foresta di Caxiuanã
Tapajós National Forest|Forêt nationale du Tapajós|Bosque nacional de Tapajós|Bosc Nacional de Tapajós|Foresta nazionale di Tapajós
Araucaria Forest|Forêt d'araucarias|Bosque de araucarias|Bosc d'araucàries|Foresta di araucarie
Nahuelbuta Forest|Forêt de Nahuelbuta|Bosque de Nahuelbuta|Bosc de Nahuelbuta|Foresta di Nahuelbuta
Los Arrayanes Forest|Forêt de Los Arrayanes|Bosque de los Arrayanes|Bosc de Los Arrayanes|Foresta di Los Arrayanes
Gola Rainforest|Forêt de Gola|Selva de Gola|Selva de Gola|Foresta di Gola
Sapo Forest|Forêt de Sapo|Selva de Sapo|Selva de Sapo|Foresta di Sapo
Cross River Forest|Forêt de Cross River|Selva de Cross River|Selva de Cross River|Foresta di Cross River
Dja Forest|Forêt du Dja|Selva del Dja|Selva del Dja|Foresta del Dja
Odzala Forest|Forêt d'Odzala|Selva de Odzala|Selva d'Odzala|Foresta di Odzala
Nouabalé-Ndoki Forest|Forêt de Nouabalé-Ndoki|Selva de Nouabalé-Ndoki|Selva de Nouabalé-Ndoki|Foresta di Nouabalé-Ndoki
Dzanga-Sangha Forest|Forêt de Dzanga-Sangha|Selva de Dzanga-Sangha|Selva de Dzanga-Sangha|Foresta di Dzanga-Sangha
Mau Forest|Forêt de Mau|Bosque de Mau|Bosc de Mau|Foresta di Mau
Karura Forest|Forêt de Karura|Bosque de Karura|Bosc de Karura|Foresta di Karura
Arabuko-Sokoke Forest|Forêt d'Arabuko-Sokoke|Bosque de Arabuko-Sokoke|Bosc d'Arabuko-Sokoke|Foresta di Arabuko-Sokoke
Udzungwa Forest|Forêt d'Udzungwa|Bosque de Udzungwa|Bosc d'Udzungwa|Foresta di Udzungwa
Harenna Forest|Forêt de Harenna|Bosque de Harenna|Bosc de Harenna|Foresta di Harenna
Andasibe-Mantadia Forest|Forêt d'Andasibe-Mantadia|Selva de Andasibe-Mantadia|Selva d'Andasibe-Mantadia|Foresta di Andasibe-Mantadia
Tsitsikamma|=|=|=|=
Danum Valley|=|=|=|=
Mulu Rainforest|Forêt de Mulu|Selva de Mulu|Selva de Mulu|Foresta di Mulu
Belum Rainforest|Forêt de Belum|Selva de Belum|Selva de Belum|Foresta di Belum
Tanjung Puting|=|=|=|=
Kerinci Seblat|=|=|=|=
Cúc Phương Forest|Forêt de Cúc Phương|Selva de Cúc Phương|Selva de Cúc Phương|Foresta di Cúc Phương
Cát Tiên Forest|Forêt de Cát Tiên|Selva de Cát Tiên|Selva de Cát Tiên|Foresta di Cát Tiên
Xishuangbanna Rainforest|Forêt du Xishuangbanna|Selva de Xishuangbanna|Selva de Xishuangbanna|Foresta di Xishuangbanna
Saihanba|=|=|=|=
Lamington Forest|Forêt de Lamington|Bosque de Lamington|Bosc de Lamington|Foresta di Lamington
Great Otway Forest|Forêt de Great Otway|Bosque de Great Otway|Bosc de Great Otway|Foresta di Great Otway
Karri Forest|Forêt de karris|Bosque de karris|Bosc de karris|Foresta di karri
Pureora Forest|Forêt de Pureora|Bosque de Pureora|Bosc de Pureora|Foresta di Pureora
Whirinaki Forest|Forêt de Whirinaki|Bosque de Whirinaki|Bosc de Whirinaki|Foresta di Whirinaki
Kaingaroa Forest|Forêt de Kaingaroa|Bosque de Kaingaroa|Bosc de Kaingaroa|Foresta di Kaingaroa
Thames|Tamise|Támesis|Tàmesi|Tamigi
Severn|=|=|=|=
Trent|=|=|=|=
Tyne|=|=|=|=
Clyde|=|=|=|=
Shannon|=|=|=|=
Main|=|Meno|=|Meno
Dordogne|=|Dordoña|Dordonya|Dordogna
Bug|Boug|=|=|=
Minho|=|Miño|Miño|Miño
Kızılırmak|=|Río Kizilirmak|=|=
Red River|Fleuve Rouge|Río Rojo|Riu Roig|Fiume Rosso
Han River|Han|Río Han|Riu Han|Han
Mahakam River|Mahakam|Río Mahakam|Riu Mahakam|Mahakam
Musi River|Musi|Río Musi|Riu Musi|Musi
Brisbane River|Brisbane|Río Brisbane|Riu Brisbane|Brisbane
Yarra River|Yarra|Río Yarra|Riu Yarra|Yarra
Swan River|Swan|Río Swan|Riu Swan|Fiume Swan
Clutha River|Clutha|Río Clutha|Riu Clutha|Clutha
Ogooué|=|=|=|=
Connecticut River|Connecticut|Río Connecticut|Riu Connecticut|Connecticut
Savannah River|Savannah|Río Savannah|Riu Savannah|Savannah
Willamette River|Willamette|Río Willamette|Riu Willamette|Willamette
Meta River|Río Meta|Río Meta|Riu Meta|Meta
Bío Bío River|Biobío|Río Biobío|Biobío|Bío Bío
Río Negro|=|=|=|=
Lewis and Harris|Lewis et Harris|Lewis y Harris|Lewis i Harris|Lewis e Harris
Palma|=|Palma de Mallorca|=|Palma di Maiorca
Lhasa|Lhassa|=|=|=
Queenstown|=|=|=|=
Gorno-Badakhshan Autonomous Region|Haut-Badakhchan|Provincia de Alto Badajshán|Gorno-Badakhxan|Regione Autonoma di Gorno-Badahšon
Bolívar State|État de Bolívar|Estado Bolívar|Estat Bolívar|Bolívar
`

/** The same, for what follows the name of some rivers and forests. */
const SPOTS = `
at Santarém|à Santarém|en Santarém|a Santarém|a Santarém
at Memphis|à Memphis|en Memphis|a Memphis|a Memphis
at the Loreley|à la Lorelei|en Loreley|a Loreley|alla Loreley
at the Iron Gates|aux Portes de Fer|en las Puertas de Hierro|a les Portes de Ferro|alle Porte di Ferro
at Les Andelys|aux Andelys|en Les Andelys|a Les Andelys|a Les Andelys
at Volgograd|à Volgograd|en Volgogrado|a Volgograd|a Volgograd
at Varanasi|à Varanasi|en Benarés|a Benarés|a Varanasi
at Phnom Penh|à Phnom Penh|en Nom Pen|a Phnom Penh|a Phnom Penh
at Timbuktu|à Tombouctou|en Tombuctú|a Tombouctou|a Timbuctù
at Victoria Falls|aux chutes Victoria|en las cataratas Victoria|a les cascades Victòria|alle cascate Vittoria
at Quebec City|à Québec|en Quebec|a la ciutat de Quebec|a Québec
at Yakutsk|à Iakoutsk|en Yakutsk|a Iakutsk|a Jakutsk
at Surgut|à Sourgout|en Surgut|a Surgut|a Surgut
at Krasnoyarsk|à Krasnoïarsk|en Krasnoyarsk|a Krasnoiarsk|a Krasnojarsk
at Khabarovsk|à Khabarovsk|en Jabárovsk|a Khabàrovsk|a Chabarovsk
at Baghdad|à Bagdad|en Bagdad|a Bagdad|a Baghdad
at Toledo|à Tolède|en Toledo|a Toledo|a Toledo
at Avignon|à Avignon|en Aviñón|a Avinyó|ad Avignone
at Kyiv|à Kiev|en Kiev|a Kíiv|a Kiev
at Khartoum|à Khartoum|en Jartum|a Khartum|a Khartum
at Cremona|à Crémone|en Cremona|a Cremona|a Cremona
at Warsaw|à Varsovie|en Varsovia|a Varsòvia|a Varsavia
at Seville|à Séville|en Sevilla|a Sevilla|a Siviglia
at Rostov-on-Don|à Rostov-sur-le-Don|en Rostov del Don|a Rostov del Don|a Rostov sul Don
at Zalishchyky|à Zalichtchyky|en Zalishchyky|a Zalishchyky|a Zališčyky
at Frankfurt|à Francfort-sur-l'Oder|en Fráncfort del Óder|a Frankfurt de l'Oder|a Francoforte sull'Oder
at Toulouse|à Toulouse|en Toulouse|a Tolosa|a Tolosa
at Zaragoza|à Saragosse|en Zaragoza|a Saragossa|a Saragozza
at Irkutsk|à Irkoutsk|en Irkutsk|a Irkutsk|a Irkutsk
at Srednekolymsk|à Srednekolymsk|en Srednekolymsk|a Srednekolimsk|a Srednekolymsk
at Termez|à Termez|en Termez|a Termez|a Termez
at Tbilisi|à Tbilissi|en Tiflis|a Tbilissi|a Tbilisi
at Albuquerque|à Albuquerque|en Albuquerque|a Albuquerque|ad Albuquerque
at Ayutthaya|à Ayutthaya|en Ayutthaya|a Ayutthaya|ad Ayutthaya
at Atyrau|à Atyraou|en Atirau|a Atirau|ad Atyrau
at Badaling|à Badaling|en Badaling|a Badaling|a Badaling
near Manaus|près de Manaus|cerca de Manaos|prop de Manaus|vicino a Manaus
near Iquitos|près d'Iquitos|cerca de Iquitos|prop d'Iquitos|vicino a Iquitos
in Rondônia|au Rondônia|en Rondonia|a Rondônia|in Rondônia
at Aswan|à Assouan|en Asuán|a Assuan|ad Assuan
at Bahir Dar|à Baher Dar|en Bahir Dar|a Bahir Dar|a Bahar Dar
at Juba|à Djouba|en Yuba|a Juba|a Giuba
at St. Louis|à Saint-Louis|en San Luis|a Saint Louis|a Saint Louis
at Minneapolis|à Minneapolis|en Minneapolis|a Minneapolis|a Minneapolis
at Cologne|à Cologne|en Colonia|a Colònia|a Colonia
at Basel|à Bâle|en Basilea|a Basilea|a Basilea
at Vienna|à Vienne|en Viena|a Viena|a Vienna
at Budapest|à Budapest|en Budapest|a Budapest|a Budapest
at Passau|à Passau|en Passau|a Passau|a Passavia
at Belgrade|à Belgrade|en Belgrado|a Belgrad|a Belgrado
at Rouen|à Rouen|en Ruan|a Rouen|a Rouen
at Saumur|à Saumur|en Saumur|a Saumur|a Saumur
at Kazan|à Kazan|en Kazán|a Kazan|a Kazan'
at Nizhny Novgorod|à Nijni Novgorod|en Nizhni Nóvgorod|a Nijni Nóvgorod|a Nižnij Novgorod
at Luang Prabang|à Luang Prabang|en Luang Prabang|a Luang Prabang|a Luang Prabang
at Vientiane|à Vientiane|en Vientián|a Vientiane|a Vientiane
at Wuhan|à Wuhan|en Wuhan|a Wuhan|a Wuhan
at Lijiang|à Lijiang|en Lijiang|a Lijiang|a Lijiang
at Lanzhou|à Lanzhou|en Lanzhou|a Lanzhou|a Lanzhou
at Patna|à Patna|en Patna|a Patna|a Patna
at Leh|à Leh|en Leh|a Leh|a Leh
at Kisangani|à Kisangani|en Kisangani|a Kisangani|a Kisangani
at Mbandaka|à Mbandaka|en Mbandaka|a Mbandaka|a Mbandaka
at Bamako|à Bamako|en Bamako|a Bamako|a Bamako
at Lokoja|à Lokoja|en Lokoja|a Lokoja|a Lokoja
at El Paso|à El Paso|en El Paso|a El Paso|a El Paso
at Moab|à Moab|en Moab|a Moab|a Moab
at Iquitos|à Iquitos|en Iquitos|a Iquitos|a Iquitos
at Manaus|à Manaus|en Manaos|a Manaus|a Manaus
at Corrientes|à Corrientes|en Corrientes|a Corrientes|a Corrientes
at Lyon|à Lyon|en Lyon|a Lió|a Lione
at Arles|à Arles|en Arlés|a Arle|ad Arles
at Dresden|à Dresde|en Dresde|a Dresden|a Dresda
at Magdeburg|à Magdebourg|en Magdeburgo|a Magdeburg|a Magdeburgo
at Kraków|à Cracovie|en Cracovia|a Cracòvia|a Cracovia
at Zaporizhzhia|à Zaporijjia|en Zaporiyia|a Zaporíjia|a Zaporižžja
at The Dalles|à The Dalles|en The Dalles|a The Dalles|a The Dalles
at Tete|à Tete|en Tete|a Tete|a Tete
at Oxford|à Oxford|en Oxford|a Oxford|a Oxford
at Shrewsbury|à Shrewsbury|en Shrewsbury|a Shrewsbury|a Shrewsbury
at Nottingham|à Nottingham|en Nottingham|a Nottingham|a Nottingham
at Newcastle|à Newcastle upon Tyne|en Newcastle upon Tyne|a Newcastle upon Tyne|a Newcastle upon Tyne
at Glasgow|à Glasgow|en Glasgow|a Glasgow|a Glasgow
at Limerick|à Limerick|en Limerick|a Limerick|a Limerick
at Dinant|à Dinant|en Dinant|a Dinant|a Dinant
at Antwerp|à Anvers|en Amberes|a Anvers|ad Anversa
at Bernkastel-Kues|à Bernkastel-Kues|en Bernkastel-Kues|a Bernkastel-Kues|a Bernkastel-Kues
at Würzburg|à Wurtzbourg|en Wurzburgo|a Würzburg|a Würzburg
at Heidelberg|à Heidelberg|en Heidelberg|a Heidelberg|a Heidelberg
at Hamelin|à Hamelin|en Hamelín|a Hamelín|a Hameln
at Innsbruck|à Innsbruck|en Innsbruck|a Innsbruck|a Innsbruck
at Bern|à Berne|en Berna|a Berna|a Berna
at Beynac|à Beynac-et-Cazenac|en Beynac-et-Cazenac|a Beynac-et-Cazenac|a Beynac-et-Cazenac
at Cahors|à Cahors|en Cahors|a Caors|a Cahors
at Mâcon|à Mâcon|en Mâcon|a Mâcon|a Mâcon
at Florence|à Florence|en Florencia|a Florència|a Firenze
at Rome|à Rome|en Roma|a Roma|a Roma
at Verona|à Vérone|en Verona|a Verona|a Verona
at Český Krumlov|à Český Krumlov|en Český Krumlov|a Český Krumlov|a Český Krumlov
at Poznań|à Poznań|en Poznan|a Poznań|a Poznań
at Brest|à Brest|en Brest|a Brest|a Brest
at Kaunas|à Kaunas|en Kaunas|a Kaunas|a Kaunas
at Daugavpils|à Daugavpils|en Daugavpils|a Daugavpils|a Daugavpils
at Râmnicu Vâlcea|à Râmnicu Vâlcea|en Râmnicu Vâlcea|a Râmnicu Vâlcea|a Râmnicu Vâlcea
at Plovdiv|à Plovdiv|en Plovdiv|a Plòvdiv|a Plovdiv
at Skopje|à Skopje|en Skopie|a Skopje|a Skopje
at Mostar|à Mostar|en Mostar|a Mostar|a Mostar
at Višegrad|à Višegrad|en Višegrad|a Višegrad|a Višegrad
at Tui|à Tui|en Tuy|a Tui|a Tui
at Cuenca|à Cuenca|en Cuenca|a Conca|a Cuenca
at Fredrikstad|à Fredrikstad|en Fredrikstad|a Fredrikstad|a Fredrikstad
at Kotlas|à Kotlas|en Kotlas|a Kotlas|a Kotlas
at Naryan-Mar|à Narian-Mar|en Narian-Mar|a Narian-Mar|a Nar'jan-Mar
at Perm|à Perm|en Perm|a Perm|a Perm'
at Ryazan|à Riazan|en Riazán|a Riazan|a Rjazan'
at Saint Petersburg|à Saint-Pétersbourg|en San Petersburgo|a Sant Petersburg|a San Pietroburgo
at Tobolsk|à Tobolsk|en Tobolsk|a Tobolsk|a Tobol'sk
at Vilyuysk|à Viliouïsk|en Viliúisk|a Viliúisk|a Viljujsk
at Khandyga|à Khandyga|en Khandiga|a Khandyga|a Chandyga
at Sretensk|à Sretensk|en Srétensk|a Srétensk|a Sretensk
at Ulan-Ude|à Oulan-Oudé|en Ulán-Udé|a Ulan-Udè|a Ulan-Udė
at Belaya Gora|à Belaya Gora|en Belaya Gora|a Bélaia Gorà|a Belaja Gora
at Petropavl|à Petropavl|en Petropávl|a Petropavl|a Petropavl
at Avanos|à Avanos|en Avanos|a Avanos|ad Avanos
at Birecik|à Birecik|en Birecik|a Birecik|a Birecik
at Mosul|à Mossoul|en Mosul|a Mossul|a Mosul
at Hasankeyf|à Hasankeyf|en Hasankeyf|a Hasankeyf|a Hasankeyf
at Jericho|à Jéricho|en Jericó|a Jericó|a Gerico
at Ahvaz|à Ahvaz|en Ahvaz|a Ahwaz|ad Ahvaz
at Lashkargah|à Lashkar Gah|en Lashkar Gah|a Lashkargah|a Lashkar Gah
at Jalalabad|à Jalalabad|en Yalalabad|a Jalalabad|a Jalalabad
at Multan|à Multan|en Multán|a Multan|a Multan
at Bahawalpur|à Bahawalpur|en Bahawalpur|a Bahawalpur|a Bahawalpur
at Agra|à Agra|en Agra|a Agra|ad Agra
at Rajahmundry|à Rajahmundry|en Rajahmundry|a Rajahmundry|a Rajahmundry
at Vijayawada|à Vijayawada|en Vijayawada|a Vijayawada|a Vijayawada
at Tiruchirappalli|à Tiruchirappalli|en Tiruchirappalli|a Tiruchirappalli|a Tiruchirappalli
at Kota|à Kota|en Kotah|a Kota|a Kota
at Mandalay|à Mandalay|en Mandalay|a Mandalay|a Mandalay
at Monywa|à Monywa|en Monywa|a Monywa|a Monywa
at Hanoi|à Hanoï|en Hanói|a Hanoi|a Hanoi
at Yangshuo|à Yangshuo|en Yangshuo|a Yangshuo|a Yangshuo
at Harbin|à Harbin|en Harbin|a Harbin|a Harbin
at Alaer|à Aral|en Aral|a Alaer|ad Aral
at Dandong|à Dandong|en Dandong|a Dandong|a Dandong
at Seoul|à Séoul|en Seúl|a Seül|a Seul
at Pyongyang|à Pyongyang|en Pionyang|a Pyongyang|a Pyongyang
at Niigata|à Niigata|en Niigata|a Niigata|a Niigata
at Samarinda|à Samarinda|en Samarinda|a Samarinda|a Samarinda
at Palembang|à Palembang|en Palembang|a Palembang|a Palembang
at Ambunti|à Ambunti|en Ambunti|a Ambunti|ad Ambunti
at Wagga Wagga|à Wagga Wagga|en Wagga Wagga|a Wagga Wagga|a Wagga Wagga
at Brisbane|à Brisbane|en Brisbane|a Brisbane|a Brisbane
at Melbourne|à Melbourne|en Melbourne|a Melbourne|a Melbourne
at Perth|à Perth|en Perth|a Perth|a Perth
at Hamilton|à Hamilton|en Hamilton|a Hamilton|a Hamilton
at Alexandra|à Alexandra|en Alexandra|a Alexandra|ad Alexandra
at Kaédi|à Kaédi|en Kaédi|a Kaédi|a Kaédi
at Janjanbureh|à Janjanbureh|en Janjanbureh|a Janjanbureh|a Janjanbureh
at Makurdi|à Makurdi|en Makurdi|a Makurdi|a Makurdi
at Moundou|à Moundou|en Moundou|a Moundou|a Moundou
at Bangui|à Bangui|en Bangui|a Bangui|a Bangui
at Ilebo|à Ilebo|en Ilebo|a Ilebo|a Ilebo
at Lambaréné|à Lambaréné|en Lambaréné|a Lambaréné|a Lambaréné
at Rundu|à Rundu|en Rundu|a Rundu|a Rundu
at Vereeniging|à Vereeniging|en Vereeniging|a Vereeniging|a Vereeniging
at Omorate|à Omorate|en Omorate|a Omorate|a Omorate
at Washington|à Washington|en Washington D. C.|a Washington DC|a Washington
at Philadelphia|à Philadelphie|en Filadelfia|a Filadèlfia|a Filadelfia
at Hartford|à Hartford|en Hartford|a Hartford|a Hartford
at Savannah|à Savannah|en Savannah|a Savannah|a Savannah
at Kearney|à Kearney|en Kearney|a Kearney|a Kearney
at Billings|à Billings|en Billings|a Billings|a Billings
at Portland|à Portland|en Portland|a Portland|a Portland
at Sacramento|à Sacramento|en Sacramento|a Sacramento|a Sacramento
at Bethel|à Bethel|en Bethel|a Bethel|a Bethel
at Ottawa|à Ottawa|en Ottawa|a Ottawa|a Ottawa
at The Pas|à Le Pas|en The Pas|a The Pas|a The Pas
at Fort McMurray|à Fort McMurray|en Fort McMurray|a Fort McMurray|a Fort McMurray
at Tenosique|à Tenosique de Pino Suárez|en Tenosique de Pino Suárez|a Tenosique|a Tenosique
at Puerto Ayacucho|à Puerto Ayacucho|en Puerto Ayacucho|a Puerto Ayacucho|a Puerto Ayacucho
at Puerto Carreño|à Puerto Carreño|en Puerto Carreño|a Puerto Carreño|a Puerto Carreño
at Caucasia|à Caucasia|en Caucasia|a Caucasia|a Caucasia
at Bartica|à Bartica|en Bartica|a Bartica|a Bartica
at Pucallpa|à Pucallpa|en Pucallpa|a Pucallpa|a Pucallpa
at Nauta|à Nauta|en Nauta|a Nauta|a Nauta
at Guayaramerín|à Guayaramerín|en Guayaramerín|a Guayaramerín|a Guayaramerín
at Itaituba|à Itaituba|en Itaituba|a Itaituba|a Itaituba
at Altamira|à Altamira|en Altamira|a Altamira|ad Altamira
at São Félix do Araguaia|à São Félix do Araguaia|en São Félix do Araguaia|a São Félix do Araguaia|a São Félix do Araguaia
at Marabá|à Marabá|en Marabá|a Marabá|a Marabá
at Asunción|à Asuncion|en Asunción|a Asunción|ad Asunción
at Corumbá|à Corumbá|en Corumbá|a Corumbá|a Corumbá
at Concepción|à Concepción|en Concepción|a Concepción|a Concepción
at Viedma|à Viedma|en Viedma|a Viedma|a Viedma
Iranian Plateau|Plateau iranien||Altiplà iranià|
Meseta Central|Meseta centrale|=|=|Meseta centrale
Khorat Plateau|Plateau de Khorat|||Altopiano di Khorat
Chota Nagpur Plateau|Plateau du Chota Nagpur|Meseta de Chota Nagpur||
Malwa Plateau|Plateau de Malwa|Meseta de Malwa|Altiplà de Malwa|Altopiano di Malwa
Tademaït Plateau|Plateau du Tademaït|Meseta de Tademaït|Altiplà de Tademaït|Altopiano del Tademaït
Djado Plateau||Meseta de Djado|Altiplà de Djado|
Adamawa Plateau|Plateau de l'Adamaoua|Meseta de Adamawa|Altiplà d'Adamawa|Altopiano dell'Adamaoua
Huíla Plateau|Plateau de Huíla|Meseta de Huíla|Altiplà de Huíla|Altopiano di Huíla
Katanga Plateau|Plateau du Katanga||Altiplà de Katanga|Altopiano del Katanga
Nyika Plateau||Meseta de Nyika|Altiplà de Nyika|Altopiano di Nyika
Highveld|=|=|=|=
Barkly Tableland|||Altiplà de Barkly|Altopiano di Barkly
Atherton Tableland||Meseta de Atherton|Altiplà d'Atherton|Altopiano di Atherton
Kimberley Plateau|Plateau de Kimberley|Meseta de Kimberley|Altiplà de Kimberley|Altopiano di Kimberley
North Island Volcanic Plateau||Meseta volcánica de la isla Norte|Altiplà volcànic de l'illa del Nord|Altopiano vulcanico dell'Isola del Nord
Ozarks|||Altiplà d'Ozark|
Edwards Plateau||Meseta de Edwards|Altiplà d'Edwards|
Columbia Plateau|||Altiplà de Columbia|
Cumberland Plateau|||Altiplà de Cumberland|
Allegheny Plateau|||Altiplà d'Allegheny|Altopiano degli Allegheny
Kaibab Plateau|||Altiplà de Kaibab|
Mexican Plateau||Altiplano mexicano|Altiplà mexicà|
Brazilian Highlands||||Altopiano brasiliano
Borborema Plateau|Plateau de Borborema||Altiplà de Borborema|Altopiano della Borborema
Finnmarksvidda||=||
Central Russian Upland|||Altiplà central rus|
Volga Upland|||Altiplà del Volga|
Aldan Highlands||Meseta del Aldán|Altiplà de l'Aldan|
Bolaven Plateau|||Altiplà de Bolaven|
Dieng Plateau|||Altiplà de Dieng|
Najd|Najd|Najd|Najd|Najd
Plateau de Millevaches||=|=|
North China Plain|Plaine de Chine du Nord||Plana del Nord de la Xina|
Great Hungarian Plain|Grande plaine hongroise|||
West Siberian Plain|||Plana de Sibèria Occidental|
Llanos||||=
Pontic–Caspian Steppe|Steppe pontique-caspienne|Estepa póntico-caspiana|Estepa pontocaspiana|
Northeast China Plain|Plaine du Nord-Est de la Chine||Plana del Nord-est de la Xina|
North Siberian Lowland|Plaine de Sibérie septentrionale||Terres baixes del nord de Sibèria|
Kolyma Lowland|Plaine de la Kolyma|Tierras bajas de Kolymá|Terres baixes de Kolimà|
Bolshezemelskaya Tundra|Toundra de Bolchezemelskaïa|Tundra de Bolshezemélskaya|Tundra de Bolxezemélskaia|
Alaska North Slope|North Slope d'Alaska|North Slope de Alaska|North Slope d'Alaska|
Central Valley|Vallée centrale de Californie|||Valle Centrale della California
Snake River Plain||Llanura del río Snake||Pianura dello Snake
Carrizo Plain|||Plana de Carrizo|Pianura di Carrizo
Chengdu Plain|||Plana de Chengdu|Pianura di Chengdu
Kantō Plain|||Plana de Kantō|
Nōbi Plain|||Plana de Nōbi|
Ishikari Plain|Plaine d'Ishikari|Llanura de Ishikari|Plana d'Ishikari|Pianura di Ishikari
Canterbury Plains|||Planes de Canterbury|Pianure di Canterbury
Chilean Central Valley|Vallée centrale du Chili|Valle Central de Chile|Vall Central de Xile|Valle Centrale del Cile
Upper Rhine Plain|Plaine du Rhin supérieur|Llanura del Alto Rin|Plana de l'Alt Rin|Pianura dell'Alto Reno
La Mancha||||=
Salisbury Plain|Plaine de Salisbury|Llanura de Salisbury|Plana de Salisbury|Piana di Salisbury
The Fens|Fens|Fens|Fens|Fens
Wallachian Plain|Plaine de Valachie|Llanura de Valaquia|Plana de Valàquia|Pianura valacca
Upper Thracian Plain|Plaine de Haute-Thrace||Plana de la Tràcia Superior|Pianura dell'Alta Tracia
Thessalian Plain||Llanura de Tesalia|Plana de Tessàlia|
Sharon Plain|Plaine de Sharon||Plana de Xaron|Pianura di Sharon
Dartmoor|=|=|=|=
Plain of Jars||Llanura de las Jarras|Plana de les Gerres|
`

type Translations = [fr: string, es: string, ca: string, it: string]

const parse = (table: string) =>
  new Map(
    table
      .trim()
      .split('\n')
      .map((line) => {
        const [english = '', ...translated] = line.split('|')
        return [
          english,
          translated.map((name) =>
            name === '=' ? english : name,
          ) as Translations,
        ]
      }),
  )

export const curatedNames = parse(NAMES)
export const curatedSpots = parse(SPOTS)
