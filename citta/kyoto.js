// Kyoto, 15-19 maggio 2027, 4 adulti, 4 notti. Prezzi totali in euro letti il 26 dicembre 2026.
// tot = prezzo con cancellazione gratuita entro "fino", ultimo giorno utile (Booking e Agoda scrivono "prima del giorno X": qui va il giorno precedente).
// aperte: bagno privato, voto 8 o più, entro 1.200 m dal mercato Nishiki e circa 500 m da una fermata, in linea d'aria.
// alt: [sito, prezzo, link, 1 se la tariffa è cancellabile e verificata sulla scheda].
// I totali Agoda sono il prezzo a notte arrotondato per 4 notti: possono differire di qualche euro.
// In pagina: nome, prezzi, scadenza, zona, colazione (col:1). Il resto è solo archivio.
{
const B = (s,c=1) => `https://www.booking.com/hotel/jp/${s}.it.html?checkin=2027-05-15&checkout=2027-05-19&group_adults=4&req_adults=4&no_rooms=${c}&selected_currency=EUR`;
const A = i => `https://www.airbnb.it/rooms/${i}?check_in=2027-05-15&check_out=2027-05-19&adults=4`;
const T = (i,c=1) => `https://it.trip.com/hotels/detail/?cityId=734&hotelId=${i}&checkIn=2027-05-15&checkOut=2027-05-19&adult=4&crn=${c}&curr=EUR&locale=it-IT`;
const G = (p,c=1) => `https://www.agoda.com/it-it/${p}/kyoto-jp.html?checkIn=2027-05-15&los=4&adults=4&rooms=${c}&currency=EUR`;
const X = p => `https://www.expedia.it/Kyoto-Hotel-${p}.Informazioni-Hotel?chkin=2027-05-15&chkout=2027-05-19&rm1=a4&currency=EUR`;

window.CITTA = {
id: 'kyoto',
nome: 'Kyoto',
quando: '15-19 maggio 2027, 4 notti, 4 persone',
notti: 4,
aperte: [
{n:"Casa vicino a Gion", s:"Airbnb", u:A("19063081"), v:"4,72/5", r:200, letti:"1 matrimoniale, 3 futon", tot:330, fino:"1º maggio", z:"Kiyomizu-Gojo, sud del mercato", metro:"Kiyomizu-Gojo 394 m", nishiki:996, nota:"Due camere, un po' di traffico di notte", alt:[]},
{n:"HIZ Hotel Nijo Castle", s:"Booking", u:B("hiz-jing-du-er-tiao-cheng"), v:"8,5", r:1130, pul:8.7, m:"28", letti:"1 singolo, 1 matrimoniale, 1 divano letto", tot:361, fino:"7 maggio", z:"Karasuma Oike, nord del mercato", metro:"Karasuma Oike 364 m", nishiki:1177, nota:"Addebito dal 6 maggio, piano cottura", alt:[["Agoda",460,G("hiz-hotel-kyoto-nijo-castle/hotel"),1]]},
{n:"Riposo Kawaramachi", s:"Airbnb", u:A("1102100533520292308"), v:"4,67/5", r:437, m:"25", letti:"2 matrimoniali", tot:416, fino:"10 maggio", z:"Kawaramachi, accanto al mercato", metro:"Kyoto-Kawaramachi 53 m", nishiki:387, nota:"Recensioni: traffico e moto di notte", alt:[]},
{n:"Atreccia Gion", s:"Airbnb", u:A("1575796327794100228"), v:"4,77/5", r:225, letti:"4 da una piazza e mezza", tot:423, fino:"10 maggio", z:"Gion, est del mercato", metro:"Gion-Shijo 250 m", nishiki:756, nota:"Asciugamani 550 yen a persona, piccola con valigie grandi", alt:[]},
{n:"Garner Hotel Kawaramachi Sanjo", s:"Booking", u:B("garner-hotel-kyoto-kawaramachi-sanjo-by-ihg"), v:"8,4", r:2506, pul:8.7, m:"32", letti:"3 singoli, 1 letto a castello", tot:438, fino:"14 aprile", z:"Kawaramachi Sanjo, nord del mercato", metro:"Kyoto Shiyakusho-mae 146 m", nishiki:629, nota:"Ultima camera. Si paga in struttura. A 486 euro si annulla fino al 14 maggio alle 16. Il vecchio nome è Hotel Gran Ms", alt:[["Due doppie, Booking",404,B("garner-hotel-kyoto-kawaramachi-sanjo-by-ihg",2),1],["Due doppie, Agoda",400,G("hotel-gran-ms-kyoto_6/hotel/all",2),1]]},
{n:"Casa vicino a Gion, 5 futon", s:"Airbnb", u:A("19063327"), v:"4,77/5", r:281, letti:"5 futon", tot:444, fino:"1º maggio", z:"Kiyomizu-Gojo, sud del mercato", metro:"Kiyomizu-Gojo 395 m", nishiki:1011, nota:"", alt:[]},
{n:"Sakura Cross Hotel Kiyomizu", s:"Booking", u:B("sakurakurosuhoterujing-du-qing-shui-si"), v:"8,5", r:1867, pul:8.8, m:"15", letti:"2 matrimoniali", tot:447, fino:"14 aprile", z:"Kiyomizu-Gojo, sud del mercato", metro:"Kiyomizu-Gojo 119 m", nishiki:1172, nota:"Addebito dal 13 aprile", alt:[["Agoda",460,G("sakura-cross-hotel-kyoto-kiyomizu/hotel"),1],["Expedia",503,X("Sakura-Cross-Hotel-Kyotokiyomizudera.h80195980"),1]]},
{n:"Appartamento di Taku", s:"Airbnb", u:A("41160515"), v:"4,89/5", r:442, letti:"2 da una piazza e mezza, divano letto, futon", tot:461, fino:"8 maggio", z:"Shijo, sud-ovest del mercato", metro:"Shijo 551 m", nishiki:1060, nota:"Secondo piano con scale, niente riscaldamento in camera", alt:[]},
{n:"RESI STAY BRiX", s:"Booking", u:B("resi-stay-brix"), v:"8,6", r:309, pul:8.6, m:"28", letti:"1 matrimoniale, 1 letto a castello", tot:480, fino:"12 maggio", z:"Kiyomizu-Gojo, sud del mercato", metro:"Kiyomizu-Gojo 291 m", nishiki:1113, nota:"Addebito dall'11 maggio", alt:[["Expedia",479,X("RESI-STAY-BRiX.h32814877"),1]]},
{n:"RESI STAY Ryuvilux Nijo", s:"Trip.com", u:T(83799001), v:"9,3", r:131, pul:9.5, m:"32", letti:"2 matrimoniali", tot:493, fino:"5 maggio", z:"Kyoto Shiyakusho-mae, nord del mercato", metro:"Kyoto Shiyakusho-mae 448 m", nishiki:953, nota:"Addebito 3 maggio. Su Booking 8,8 con 623 recensioni", alt:[["Agoda",508,G("resi-stay-kyo-ryuvilux-nijo/hotel"),1],["Booking",511,B("resi-stay-kyo-ryuvilux-nijo"),1],["Expedia",522,X("RESI-STAY-Kyo-Ryuvilux-Nijo.h71927503"),1],["Airbnb",543,A("703823655909222025"),1]]},
{n:"Little Hotel Karasuma Takatsuji", s:"Expedia", u:X("Inu-To-Neko-Ni-Yasashii-Oyado-Kyoto.h71950019"), v:"9,2", r:18, pul:9.4, m:"20", letti:"1 matrimoniale, divano letto, futon", tot:503, fino:"9 maggio", z:"Karasuma, sud del mercato", metro:"Gojo 390 m", nishiki:652, nota:"Accetta animali. Su Booking 8,2 con 98 recensioni", alt:[]},
{n:"Wayfarer Kyoto Shijo", s:"Booking", u:B("wayfarer-kyoto-shijyo-kyoto123"), v:"8,4", r:2011, pul:8.6, m:"27", letti:"4 futon", tot:507, fino:"12 maggio", z:"Shijo, sud-ovest del mercato", metro:"Shijo 481 m", nishiki:999, nota:"", alt:[["Agoda",564,G("wayfarer-hotel-kyoto-shijo/hotel"),1]]},
{n:"Apartment Hotel 11 Gion", s:"Booking", u:B("apartment-11-gion"), v:"8,8", r:226, pul:9.1, letti:"2 matrimoniali", tot:523, fino:"7 maggio", z:"Gion, est del mercato", metro:"Sanjo 420 m", nishiki:1039, nota:"Addebito dal 6 maggio", alt:[]}
],
fuoriZona: [
["Enzo Kyoto Gojo E",X("Enzo-Kyoto-Gojo-E.h44186139"),"Expedia",450,"Su Booking ha 7,3 con 551 recensioni"],
["The Pocket Hotel Karasuma Gojo",B("the-pocket-jing-du-wu-wan-wu-tiao"),"Booking",570,"Bagno in comune"],
["R Star Hostel Kyoto",B("rstar-hostel-kyoto-japan"),"Booking",545,"Bagno in comune, colazione inclusa"],
["Kyoto Guesthouse HIVE",B("room-amp-bed-fun-stay-kyoto"),"Booking",420,"Bagno in comune"],
["EN Hotel Kyoto",T(706167),"Trip.com",466,"Su Booking ha 7,4 con 1.487 recensioni"],
["Kyoto Central Inn",T(2496417,2),"Trip.com",548,"A 68 m da Kawaramachi, ma su Booking ha 7,1"],
["Hotel Tavinos Kyoto",T(73423284,2),"Trip.com",502,"Due camere senza finestre"],
["ORI Rokkaku",B("ori-rokkaku"),"Booking",537,"Quattro letti a castello, 1.138 m dal mercato"],
["Camere eleganti Kiyomizu-Gojo",A("34519387"),"Airbnb",517,"1.101 m dal mercato, recensioni su polvere e odore di moquette"],
["Family Apt. Kyoto Nijoujou",A("46780566"),"Airbnb",538,"1.137 m dal mercato, 41 recensioni"],
["Casa a schiera Higashiyama",A("3565138"),"Airbnb",481,"Rimborso pieno solo entro 24 ore, freddo e macchie nelle recensioni"],
["Hachikan Inn",B("hachikan-inn"),"Booking",592,"Oltre il budget"],
["Garner Hotel Sanjo Omiya",B("garner-hotel-kyoto-sanjo-omiya-by-ihg"),"Booking",413,"A Omiya, 1,5 km dal mercato"],
["Guesthouse Kyoto Abiya",B("guesthouse-kyoto-abiya"),"Booking",420,"1,4 km dal mercato, metro a 673 m"],
["Rest inn Kyoto",B("rest-inn-kyoto"),"Booking",411,"1,7 km dal mercato"],
["MaikoTown Kamo",A("25843753"),"Airbnb",608,"Oltre il budget"],
["RESI STAY KUON",B("resi-stay-kuon"),"Booking",728,"A 258 m dal mercato, molto oltre il budget"],
["BnA Alter Museum",T(43967716),"Trip.com",663,"Oltre il budget"]
]};
}
