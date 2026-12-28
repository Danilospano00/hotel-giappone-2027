// Tokyo, zone Nakano, Asakusa e Ikebukuro, 21-25 maggio 2027, 4 adulti, 4 notti. Prezzi totali in euro letti il 28 dicembre 2026.
// foto = giudizio da 1 a 10 sulle foto della scheda: in aperte solo da 7,5 in su, senza lamentele ripetute su sporco, odori o insetti.
// shinjuku: prima ricerca del 26 dicembre 2026, archivio non mostrato in pagina.
// I prezzi di shinjuku e fuoriZona sono per 5 notti, 21-26 maggio. L'ultima notte, 25-26, è prenotata a Haneda.
// tot = prezzo con cancellazione gratuita entro "fino", ultimo giorno utile (Booking scrive "prima del giorno X": qui va il giorno precedente).
// aperte: bagno privato, voto 8 o più. staz = metri in linea d'aria dalla stazione di Shinjuku.
// alt: [sito, prezzo, link, 1 se la tariffa è cancellabile e verificata sulla scheda].
// In pagina: nome, prezzi, scadenza, zona, colazione (col:1). Il resto è solo archivio.
{
const B = (s,c=1) => `https://www.booking.com/hotel/jp/${s}.it.html?checkin=2027-05-21&checkout=2027-05-25&group_adults=4&req_adults=4&no_rooms=${c}&selected_currency=EUR`;
const A = i => `https://www.airbnb.it/rooms/${i}?check_in=2027-05-21&check_out=2027-05-25&adults=4`;
const T = (i,c=1) => `https://it.trip.com/hotels/detail/?cityId=228&hotelId=${i}&checkIn=2027-05-21&checkOut=2027-05-25&adult=4&crn=${c}&curr=EUR&locale=it-IT`;
const G = (p,c=1) => `https://www.agoda.com/it-it/${p}/hotel/tokyo-jp.html?checkIn=2027-05-21&los=4&adults=4&rooms=${c}&currency=EUR`;
const X = p => `https://www.expedia.it/Tokyo-Hotel-${p}.Informazioni-Hotel?chkin=2027-05-21&chkout=2027-05-25&rm1=a4&currency=EUR`;

window.CITTA = {
id: 'tokyo',
nome: 'Tokyo',
quando: '21-25 maggio 2027, 4 notti, 4 persone',
notti: 4,
attuale: {n:'Toyoko Inn Tokyo Haneda Airport No.2', u:'https://www.booking.com/hotel/jp/toyoko-inn-tokyo-haneda-airport-no2.it.html?checkin=2027-05-25&checkout=2027-05-26&group_adults=4&req_adults=4&no_rooms=2&selected_currency=EUR', s:'Booking', tot:157, notti:1, righe:['Ultima notte, 25-26 maggio','Haneda, due doppie','Colazione inclusa','Si annulla gratis fino al 23 maggio']},
aperte: [
{n:"JoyInn Nakano 201", s:"Trip.com", u:T(136673442), v:"9,9", r:27, pul:9.9, m:"32", letti:"1 matrimoniale, 1 divano letto", tot:483, fino:"7 maggio", z:"Nakano", foto:8, nota:"Recensioni importate, testi non leggibili. Due persone sul divano letto", alt:[]},
{n:"Living Life in Asakusa, appartamento DH", s:"Airbnb", u:A("1533516544849778564"), v:"4,95/5", r:141, pul:4.9, m:"28", letti:"1 matrimoniale, 1 singolo, 1 divano letto", tot:522, fino:"7 maggio", z:"Asakusa", foto:8, nota:"3º o 4º piano senza ascensore. Un ospite: metro a 18 minuti a piedi, rumori dalle scale", alt:[["Booking",536,B("living-life-in-asakusa"),1]]},
{n:"Hotel Amanek Asakusa Sakurabashi, due doppie", s:"Expedia", u:X("Hotel-Amanek-Asakusa-Sakurabashi.h117528004").replace("rm1=a4","rm1=a2&rm2=a2"), v:"8,6", r:44, pul:9.0, m:"13", letti:"1 matrimoniale per camera", tot:555, fino:"17 maggio", z:"Asakusa", foto:7.5, nota:"Hotel del 2025 con ascensore, camere piccole. Trip.com 9,0 con 149 recensioni, Agoda 8,7 con 1.517. Una recensione di ottobre 2026: odore di muffa", alt:[]},
{n:"Casa in legno vicino a Nakano", s:"Airbnb", u:A("1569243975246427781"), v:"5,0/5", r:20, pul:5.0, letti:"2 matrimoniali", tot:585, fino:"21 aprile", z:"Higashi-Koenji, accanto a Nakano", foto:9, nota:"Atrio condiviso con chi ospita, poco rumore dopo le 20. Metro a 6 minuti, Shinjuku diretta", alt:[]},
{n:"LENOWA G, piano alto", s:"Airbnb", u:A("1761303866720031072"), v:"4,94/5", r:70, pul:5.0, m:"25", letti:"2 matrimoniali, 1 divano letto", tot:615, fino:"7 maggio", z:"Asakusa", foto:9, nota:"Unità GHB, GLB o GLA. Evitare il piano terra (G1B, 563). Senza ascensore, stazione a 13-17 minuti", alt:[]},
{n:"Seongchae, appartamento 401", s:"Airbnb", u:A("1479971455412763340"), v:"4,83/5", r:65, pul:4.8, letti:"6 letti in 2 camere", tot:634, fino:"16 maggio", z:"Shin-Nakano", foto:9, nota:"Metro a 2 minuti, Shinjuku diretta. 2 docce e 2 WC", alt:[]},
{n:"Dear Cosmo Minami Ikebukuro", s:"Airbnb", u:A("1496950161453268308"), v:"4,85/5", r:343, pul:4.9, m:"22", letti:"2 letti", tot:616, fino:"21 aprile", z:"Ikebukuro", foto:8.5, nota:"Stazione a 6 minuti. Una recensione da 2 stelle: letti rigidi, treni al mattino, corrente saltata", alt:[]}
],
shinjuku: [
{n:"WY House Shinjuku Kabukicho", s:"Booking", u:B("lj-star-shinjuku"), v:"8,1", r:7, pul:8.8, m:"22", letti:"2 matrimoniali", tot:590, fino:"21 marzo", z:"Kabukicho, nord-est della stazione", metro:"Higashi-Shinjuku 392 m", staz:864, nota:"Solo 7 recensioni. Addebito dal 20 marzo", alt:[]},
{n:"Suite moderna a Shinjuku", s:"Airbnb", u:A("973323050063403966"), v:"4,83/5", r:52, pul:4.7, letti:"1 matrimoniale, 1 letto basso", tot:601, fino:"21 aprile", z:"Higashi-Shinjuku, nord-est della stazione", metro:"Higashi-Shinjuku 379 m", staz:1122, nota:"Senza ascensore. Una recensione: perfetto per 2, non per 4", alt:[]},
{n:"Sakura Cross Hotel Shinjuku East", s:"Booking", u:B("sakura-cross-shinjuku-east"), v:"8,3", r:852, pul:8.5, m:"17", letti:"1 matrimoniale, 1 divano letto", tot:654, fino:"20 aprile", z:"Higashi-Shinjuku, est della stazione", metro:"Higashi-Shinjuku 437 m", staz:1408, nota:"Addebito dal 19 aprile. A 619 euro senza rimborso", alt:[]},
{n:"Hermitage Hotel Nishishin", s:"Booking", u:B("hermitage-nishishin"), v:"8,7", r:138, pul:9.0, m:"27", letti:"1 matrimoniale, 1 divano letto", tot:662, fino:"13 maggio", z:"Nishi-Shinjuku, ovest della stazione", metro:"Nishi-Shinjuku 680 m", staz:1446, nota:"Addebito dal 12 maggio", alt:[]},
{n:"Shinjuku Kabukicho SJ0012", s:"Booking", u:B("shinjuku-kabukicho"), v:"8,2", r:62, pul:9.0, m:"28", letti:"1 matrimoniale, 1 divano letto", tot:672, fino:"6 maggio", z:"Kabukicho, nord-est della stazione", metro:"Higashi-Shinjuku 380 m", staz:872, nota:"Addebito dal 5 maggio", alt:[]},
{n:"B2 Shinjuku Center", s:"Booking", u:B("shinjuku-center-xin-su-zhong-xin-da-jiu-bao-yi-3fen-zhong"), v:"8,6", r:40, pul:8.8, m:"25", letti:"2 matrimoniali", tot:744, fino:"21 marzo", z:"Okubo, nord della stazione", metro:"Okubo 135 m", staz:1165, nota:"Una recensione: massimo 3 persone. Addebito dal 20 marzo", alt:[]},
{n:"Ying Kabukicho 1F SJ0066", s:"Booking", u:B("ying-kabukicho-1f"), v:"8,6", r:11, pul:9.0, m:"35", letti:"2 matrimoniali", tot:770, fino:"20 aprile", z:"Kabukicho, nord-est della stazione", metro:"Higashi-Shinjuku 427 m", staz:812, nota:"Su Airbnb 4,65 con 40 recensioni", alt:[["Airbnb",838,A("1467185120350869071"),1]]},
{n:"Srs Shinokubo", s:"Trip.com", u:T(124231523), v:"8,6", r:283, pul:8.6, m:"35", letti:"1 matrimoniale, 1 divano letto", tot:780, fino:"16 maggio", z:"Okubo, nord della stazione", metro:"Okubo 110 m", staz:1237, nota:"Addebito 14 maggio. Recensione di agosto 2025: nessuna reception", alt:[]},
{n:"Appartamento Kabukicho, 5º piano", s:"Airbnb", u:A("1501972869749837981"), v:"4,83/5", r:29, pul:4.8, m:"30", letti:"2 matrimoniali", tot:804, fino:"21 aprile", z:"Higashi-Shinjuku, nord-est della stazione", metro:"Higashi-Shinjuku 288 m", staz:1095, nota:"Bagno molto piccolo, un po' di rumore al mattino", alt:[]},
{n:"Wa no Kaede Cottage 302", s:"Booking", u:B("he-nofeng-cottagedi-er-302-xin-su-ge-wu-ji-ting-jin-lin"), v:"8,5", r:18, pul:9.4, m:"24", letti:"2 matrimoniali", tot:842, fino:"20 aprile", z:"Shinjuku-sanchome, est della stazione", metro:"Shinjuku-sanchome 465 m", staz:901, nota:"Addebito dal 19 aprile", alt:[]},
{n:"Appartamento Higashi-Shinjuku 407", s:"Airbnb", u:A("1340449338923523075"), v:"4,92/5", r:36, pul:4.8, letti:"2 matrimoniali", tot:862, fino:"16 maggio", z:"Higashi-Shinjuku, nord-est della stazione", metro:"Higashi-Shinjuku 193 m", staz:1076, nota:"", alt:[]},
{n:"Shinjuku16", s:"Trip.com", u:T(134944811), v:"9,0", r:80, pul:9.1, m:"24", letti:"1 matrimoniale, 1 divano letto", tot:870, fino:"6 maggio", z:"Okubo, nord della stazione", metro:"Okubo 82 m", staz:1197, nota:"Scade il 7 maggio alle 9. Su Booking 8,6 con 561 recensioni", alt:[["Booking",1025,B("xin-su-16-shinjuku16"),1]]},
{n:"Appartamento Shin-Okubo 1F", s:"Airbnb", u:A("929207976266847408"), v:"4,88/5", r:134, pul:4.9, letti:"4 singoli", tot:885, fino:"16 maggio", z:"Shin-Okubo, nord della stazione", metro:"Shin-Okubo 353 m", staz:1137, nota:"Recensioni: passi e acqua dal piano di sopra", alt:[]},
{n:"GLOU Higashi Shinjuku, due doppie", s:"Trip.com", u:T(41589318,2), v:"8,6", r:49, pul:8.5, m:"9", letti:"1 matrimoniale piccolo per camera", tot:901, fino:"15 maggio", z:"Higashi-Shinjuku, nord-est della stazione", metro:"Higashi-Shinjuku 55 m", staz:1219, nota:"Addebito 13 maggio. Su Booking 8,1 con 1.526 recensioni", alt:[["Booking",1028,B("glou-dong-xin-su",2),1]]}
],
fuoriZona: [
["HomeNest Asakusa 45m",B("67apartment-askusa"),"Booking",702,"Scarafaggi e pavimenti sporchi nelle recensioni del 2026"],
["Louis Stage Iriya",B("yi-you-louis-stage-iriya"),"Booking",627,"Sporco e cattivo odore in più recensioni"],
["Louis Stage Asakusa II",G("louis-stage-asakusa-ii").replace("/hotel/tokyo-jp","/hotel/all/taito-ku-jp"),"Agoda",530,"Foto da 7, 4º piano senza ascensore, lavatrice che perde"],
["ARstay Ikebukuro",B("arstay-ikebukuro-li-dao-qu"),"Booking",522,"Odore dagli scarichi in 2 recensioni su 13"],
["Fangfun3 Ikebukuro",A("1275039709290025473"),"Airbnb",747,"Insetti su un letto, stazione a 17 minuti"],
["ZenHOMES Shin-Nakano 301",A("1267845101109470587"),"Airbnb",664,"Foto da 7, acqua calda che finisce presto"],
["JoyInn Nakano 102",A("1214324978407562755"),"Airbnb",581,"Foto da 7, un letto in cucina"],
["Isshuku Ryokan Kotobuki",T(126720640),"Trip.com",579,"Foto da 8, ma si cancella gratis solo per 4 ore"],
["House Ikebukuro",T(686633),"Trip.com",551,"18 metri quadri, 4 futon, muffa nelle recensioni"],
["Asakusa Hanabi Mercure",T(134112864),"Trip.com",633,"13 metri quadri in quattro, muffa"],
["LJ Strar House Kabukicho",B("lj-strar-house-kabukicho"),"Booking",558,"Pulizia 7,7, 18 metri quadri in quattro"],
["Monolocale Nishi-Shinjuku 4-chome",A("1147604135880258023"),"Airbnb",635,"Indirizzo incerto: a un ospite ne è stato dato un altro dopo la prenotazione"],
["冠京ホテル",B("guan-jing-hoteru"),"Booking",487,"Bagno in comune, non rimborsabile"],
["Vicino Higashi-Shinjuku, Tomomi",A("30032335"),"Airbnb",697,"Gratis solo per 24 ore, poi rimborso parziale"],
["Monolocale ben attrezzato",A("15956692"),"Airbnb",752,"Gratis solo per 24 ore, poi rimborso parziale"],
["Appartamento 10º piano",A("1842749082104669628"),"Airbnb",793,"Annuncio nuovo, senza recensioni"],
["Hotel Tateshina",T(686692,2),"Trip.com",850,"Su Booking ha 7,3"],
["Blue Empire Hotel",T(47570405,2),"Trip.com",866,"Su Booking ha 7,0"],
["A102 Toyo House",A("1432203604152914945"),"Airbnb",866,"A 666 m dalla stazione, ma gratis solo per 24 ore"],
["Shinjuku Quiet Retreat",X("NEWShinjuku-Quiet-RetreatPrivate-Underground-StayCozy-Vibes.h120081273"),"Expedia",887,"Seminterrato di 16 metri quadri"],
["RSC Yoyogi",T(63007356),"Trip.com",941,"A 541 m, ma non cancellabile"],
["Shinjuku Downtown",B("shinjuku-downtown-1min-walk-to-metro-cozy-apt"),"Booking",971,"Oltre il budget"],
["Premier Hotel CABIN Shinjuku",G("premier-hotel-cabin-shinjuku",2),"Agoda",1110,"Due doppie, oltre il budget"],
["Yoyogi Apartment",B("yoyogi-apartment-in-shibuya-area-near-shinjuku",2),"Booking",1122,"Due doppie, oltre il budget"],
["Hotel Sunroute Plaza Shinjuku",G("hotel-sunroute-plaza-shinjuku",2),"Agoda",1640,"A 334 m dalla stazione, molto oltre il budget"]
]};
}
