// Tokyo, zone Ueno, Shibuya, Asakusa, Nakano e Ikebukuro, 21-25 maggio 2027, 4 adulti, 4 notti. Prezzi totali in euro letti il 28 dicembre 2026.
// foto = giudizio da 1 a 10 sulle foto della scheda: in aperte solo da 7,5 in su, senza lamentele ripetute su sporco, odori o insetti.
// shinjuku: prima ricerca del 26 dicembre 2026, archivio non mostrato in pagina.
// I prezzi di shinjuku e fuoriZona sono per 5 notti, 21-26 maggio, salvo dove è scritto 4 notti. L'ultima notte, 25-26, è prenotata a Haneda.
// tot = prezzo con cancellazione gratuita entro "fino", ultimo giorno utile (Booking scrive "prima del giorno X": qui va il giorno precedente).
// aperte: bagno privato, voto 8 o più. staz = metri in linea d'aria dalla stazione di Shinjuku.
// alt: [sito, prezzo, link, 1 se la tariffa è cancellabile e verificata sulla scheda].
// area = gruppo in cui la pagina mostra il posto, nell'ordine di zone. z = zona precisa.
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
zone: ['Ueno','Shibuya','Asakusa','Nakano','Ikebukuro'],
aperte: [
{n:"W-inns Shin-Okachimachi 1F", area:"Ueno", s:"Booking", u:B("w-inns-shin-okachimachi1f"), v:"9,8", r:8, pul:9.7, m:"30", letti:"2 matrimoniali", tot:505, fino:"6 maggio", z:"Shin-Okachimachi", foto:8, nota:"Monolocale al piano terra. Solo 8 recensioni, su Airbnb 5,0 con 12", alt:[["Agoda",504,G("w-inns-shin-okachimachi-1f").replace("/hotel/tokyo-jp","/hotel/all/taito-ku-jp"),1]]},
{n:"Appartamento alla stazione di Iriya", area:"Ueno", s:"Airbnb", u:A("1609491820376429460"), v:"4,87/5", r:31, pul:4.9, letti:"2 matrimoniali", tot:517, fino:"21 aprile", z:"Iriya", foto:8, nota:"Metro a 1 minuto. Un ospite: solo asciugamani usa e getta, poco spazio per i vestiti", alt:[]},
{n:"Issyuku Hotel Higashiueno", area:"Ueno", s:"Agoda", u:G("issyuku-hotel-higashiueno"), v:"8,4", r:993, pul:9.0, m:"22", letti:"2 matrimoniali in 2 camere", tot:548, fino:"20 aprile", z:"Higashi-Ueno", foto:7.5, nota:"Semplice, sanitari datati. Stazione di Ueno a 575 m", alt:[]},
{n:"Ark Hotel (アークホテル)", area:"Ueno", s:"Booking", u:B("akuhoteru"), v:"8,7", r:9, pul:9.4, m:"30", letti:"2 matrimoniali", tot:581, fino:"15 maggio", z:"Iriya", foto:9, nota:"Appartamento nuovo. Senza ascensore, può capitare il 4º piano. Solo 9 recensioni", alt:[]},
{n:"Taito City Negishi 2LDK", area:"Ueno", s:"Agoda", u:G("taito-city-negishi-2ldk").replace("/hotel/tokyo-jp","/hotel/all/taito-ku-jp"), v:"9,3", r:21, pul:10, letti:"2 matrimoniali in 2 camere", tot:620, fino:"6 maggio", z:"Negishi", foto:8, nota:"Casetta su due piani, Iriya a 440 m, Ueno a 1.350 m", alt:[]},
{n:"Habitation Tsubasa 201", area:"Ueno", s:"Airbnb", u:A("1558508118581648838"), v:"4,93/5", r:69, pul:4.9, m:"43", letti:"2 futon, 1 divano letto", tot:638, fino:"20 maggio", z:"Shin-Okachimachi", foto:9, nota:"Salotto e camera separati. Scale ripide senza ascensore", alt:[]},
{n:"Love Tokyo Nezu Cozy House", area:"Ueno", s:"Booking", u:B("gen-jin-gao-qiao-biru"), v:"9,4", r:22, pul:9.5, m:"35", letti:"2 matrimoniali", tot:655, fino:"6 maggio", z:"Nezu", foto:9, nota:"Metro a 2 minuti, ascensore. Vetri sottili, si sente la strada", alt:[["Agoda",652,G("h97701676").replace("/hotel/tokyo-jp","/hotel/all/tokyo-jp"),1]]},
{n:"Zen Hotel Ueno", area:"Ueno", s:"Airbnb", u:A("1811363296123326949"), v:"5,0/5", r:7, pul:5.0, m:"29", letti:"2 matrimoniali affiancati", tot:691, fino:"21 aprile", z:"Okachimachi", foto:9.5, nota:"Aperto a novembre 2026, ascensore, JR Okachimachi a 5 minuti. Solo 7 recensioni", alt:[]},
{n:"JR Shibuya, 8 minuti a piedi", area:"Shibuya", s:"Booking", u:B("jrse-gu-zhan-bu-xing-8fen-zui-jin-che-zhan-bu-xing-4fen-mian-fei-wifizhi-da-dong"), v:"9,5", r:10, pul:9.7, m:"21", letti:"2 matrimoniali", tot:727, fino:"20 aprile", z:"Dogenzaka", foto:8, nota:"In mezzo ai locali: gente in strada di notte. Poco spazio per le valigie. Agoda 8,4 con 49 recensioni", alt:[["Agoda",724,G("jr-8-4-wifi").replace("/hotel/tokyo-jp","/hotel/all/tokyo-jp"),1]]},
{n:"Appartamento a 3 minuti da Shibuya", area:"Shibuya", s:"Airbnb", u:A("46266480"), v:"4,67/5", r:15, pul:4.5, letti:"2 matrimoniali", tot:843, fino:"16 maggio", z:"Shinsen", foto:8, nota:"3º piano con ascensore. Bagno molto piccolo", alt:[]},
{n:"Casa a Komaba", area:"Shibuya", s:"Airbnb", u:A("1093934317316519877"), v:"4,95/5", r:147, pul:4.9, m:"40", letti:"1 matrimoniale, 3 singoli", tot:844, fino:"21 aprile", z:"Komaba, 2 fermate da Shibuya", foto:9, nota:"Treno a 4 minuti. Rampa ripida, bagno piccolo, si sente passare il treno", alt:[]},
{n:"Appartamento Nishi-Asakusa TT0595", area:"Asakusa", s:"Booking", u:B("nishiasakusa-taito-city"), v:"8,7", r:14, pul:9.1, m:"28", letti:"2 matrimoniali, 1 divano letto", tot:519, fino:"20 aprile", z:"Nishi-Asakusa", foto:8, nota:"Su Booking si chiama Nishiasakusa Hostel. Scale interne ripide, scaldabagno che si riavvia", alt:[]},
{n:"JoyInn Nakano 201", area:"Nakano", s:"Trip.com", u:T(136673442), v:"9,9", r:27, pul:9.9, m:"32", letti:"1 matrimoniale, 1 divano letto", tot:483, fino:"7 maggio", z:"Nakano", foto:8, nota:"Recensioni importate, testi non leggibili. Due persone sul divano letto", alt:[]},
{n:"Living Life in Asakusa, appartamento DH", area:"Asakusa", s:"Airbnb", u:A("1533516544849778564"), v:"4,95/5", r:141, pul:4.9, m:"28", letti:"1 matrimoniale, 1 singolo, 1 divano letto", tot:522, fino:"7 maggio", z:"Asakusa", foto:8, nota:"3º o 4º piano senza ascensore. Un ospite: metro a 18 minuti a piedi, rumori dalle scale", alt:[["Booking",536,B("living-life-in-asakusa"),1]]},
{n:"Hotel Amanek Asakusa Sakurabashi, due doppie", area:"Asakusa", s:"Expedia", u:X("Hotel-Amanek-Asakusa-Sakurabashi.h117528004").replace("rm1=a4","rm1=a2&rm2=a2"), v:"8,6", r:44, pul:9.0, m:"13", letti:"1 matrimoniale per camera", tot:555, fino:"17 maggio", z:"Asakusa", foto:7.5, nota:"Hotel del 2025 con ascensore, camere piccole. Trip.com 9,0 con 149 recensioni, Agoda 8,7 con 1.517. Una recensione di ottobre 2026: odore di muffa", alt:[]},
{n:"Casa in legno vicino a Nakano", area:"Nakano", s:"Airbnb", u:A("1569243975246427781"), v:"5,0/5", r:20, pul:5.0, letti:"2 matrimoniali", tot:585, fino:"21 aprile", z:"Higashi-Koenji, accanto a Nakano", foto:9, nota:"Atrio condiviso con chi ospita, poco rumore dopo le 20. Metro a 6 minuti, Shinjuku diretta", alt:[]},
{n:"LENOWA G, piano alto", area:"Asakusa", s:"Airbnb", u:A("1761303866720031072"), v:"4,94/5", r:70, pul:5.0, m:"25", letti:"2 matrimoniali, 1 divano letto", tot:615, fino:"7 maggio", z:"Asakusa", foto:9, nota:"Unità GHB, GLB o GLA. Evitare il piano terra (G1B, 563). Senza ascensore, stazione a 13-17 minuti", alt:[]},
{n:"Seongchae, appartamento 401", area:"Nakano", s:"Airbnb", u:A("1479971455412763340"), v:"4,83/5", r:65, pul:4.8, letti:"6 letti in 2 camere", tot:634, fino:"16 maggio", z:"Shin-Nakano", foto:9, nota:"Metro a 2 minuti, Shinjuku diretta. 2 docce e 2 WC", alt:[]},
{n:"Dear Cosmo Minami Ikebukuro", area:"Ikebukuro", s:"Airbnb", u:A("1496950161453268308"), v:"4,85/5", r:343, pul:4.9, m:"22", letti:"2 letti", tot:616, fino:"21 aprile", z:"Ikebukuro", foto:8.5, nota:"Stazione a 6 minuti. Una recensione da 2 stelle: letti rigidi, treni al mattino, corrente saltata", alt:[]}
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
["N+HOTEL Akihabara No.2",T(102331536),"Trip.com",597,"Akihabara, 4 notti: 34 metri quadri e 1.020 recensioni, ma odore in camera in due recensioni di ottobre e dicembre 2026, futon sottili"],
["SilverShip Matsugaya",T(135289554),"Trip.com",657,"Ueno, 4 notti: foto da 8,5 e due camere, ma solo 2 recensioni"],
["Nestay Inn Tokyo Ueno",T(126720949),"Trip.com",630,"Ueno, 4 notti: odore di fogna in bagno in una recensione, check-in senza codice"],
["Home Story Hiyou Akihabara Inn",T(135323712),"Trip.com",616,"Ueno, 4 notti: letti piccoli, scale strette"],
["Uguisudani Apartments",T(135742636),"Trip.com",590,"Ueno, 4 notti: 21 metri quadri in quattro"],
["YingKaHotel Kitaueno",T(134807405),"Trip.com",656,"Ueno, 4 notti: 19 metri quadri, posizione votata 4,3"],
["Appartamento a Torigoe",T(134926488),"Trip.com",551,"Ueno, 4 notti: coprimaterasso macchiato, niente finestre"],
["Real Life Meguroriver",T(72896711),"Trip.com",809,"Shibuya, 4 notti: 40 metri quadri, ma a 1,9 km da Shibuya"],
["Shibuya 10min walk",T(134526740),"Trip.com",1018,"Shibuya, 4 notti: 50 metri quadri, foto da 8,5, oltre il budget"],
["Square Shibuya",T(136311675),"Trip.com",1000,"Shibuya, 4 notti: 20 metri quadri in quattro, oltre il budget"],
["Jellyne Asakusa",A("1650501875933550006"),"Airbnb",411,"Ueno, 4 notti: stanza in casa condivisa, bagno in comune"],
["Colon Hotel Yushima 1",A("867331847546800264"),"Airbnb",552,"Ueno, 4 notti: odore di fogna in bagno, polvere"],
["Sakura Cross Ueno Iriya",G("sakura-cross-hotel-ueno-iriya"),"Agoda",508,"Ueno, 4 notti: stretto in quattro, solo scale"],
["Casa a Inaricho",A("863649843065326851"),"Airbnb",668,"Ueno, 4 notti: una recensione su scarafaggi"],
["Akatsuki Ueno",B("akatsuki-ueno-taito-city2"),"Booking",633,"Ueno, 4 notti: gratis solo fino al 21 marzo"],
["HYGGE Shin Okachimachi",B("hygee-shin-okachimachi"),"Booking",657,"Ueno, 4 notti: voti da 1 e 5, materassi sfondati, camera e salotto con ingressi separati"],
["BSY401 Ueno Kozuki",B("bsy401-ueno-kozuki-401-walk-to-ueno-shopping-district-play-in-the-center-of-toky"),"Booking",645,"Ueno, 4 notti: 4º piano con scale ripide, ci sono scelte migliori allo stesso prezzo"],
["Ueno station 7min",B("ueno-station-7min-on-foot-cozy-apartment-convenient-location"),"Booking",685,"Ueno, 4 notti: pulizia 8,4 su Agoda, letti a castello in una camera"],
["Sakura Cross Ueno Okachimachi",X("Sakura-Cross-Hotel-Ueno-Okachimachi.h36888302"),"Expedia",710,"Ueno, 4 notti: cattivo odore, prurito e pavimenti sporchi"],
["KOKO HOTEL Residence Asakusa Kappabashi",X("KOKO-HOTEL-Residence-Asakusa-Kappabashi.h82926892"),"Expedia",710,"Asakusa, 4 notti: ottimo hotel (9,6), ma 2 persone su un letto a castello"],
["Ryokan Katsutaro",X("Ryokan-Katsutaro.h5664726"),"Expedia",706,"Ueno, 4 notti: datato e buio, foto da 7"],
["Materasso Sealy a Shibuya",A("829410872146976936"),"Airbnb",708,"Shibuya, 4 notti: un letto e un divano, stretto in quattro, odore dal WC"],
["Shibuya Hongoku stay 501",G("hongoku-stay-501").replace("/hotel/tokyo-jp","/hotel/all/tokyo-jp"),"Agoda",684,"Shibuya, 4 notti: 5º piano senza ascensore, ramen sotto fino a tardi, 3 recensioni"],
["Shibuya Hongoku stay 402",G("hongoku-stay-402").replace("/hotel/tokyo-jp","/hotel/all/tokyo-jp"),"Agoda",708,"Shibuya, 4 notti: più vecchio che in foto, 5 recensioni"],
["Oriens Shibuya",B("oriens-shibuya"),"Booking",838,"Shibuya, 4 notti: voto 8,2, ci sono scelte migliori allo stesso prezzo"],
["Appartamento luminoso 40 m²",A("841770682188274279"),"Airbnb",839,"Shibuya, 4 notti: rumore di strada e sirene, dotazione minima"],
["Appartamento 1 km da Shibuya Sky",A("1359365030650194393"),"Airbnb",878,"Shibuya, 4 notti: freddo, umido, odore persistente"],
["Shibuya 2DK in stile giapponese",X("Shibuya-Japanese-Style-Room-2DK-Small-Up-To-Family-4-Parsons-Pocket-Wifi.h37947959"),"Expedia",885,"Shibuya, 4 notti: datato, più caro degli altri"],
["HomeNest Asakusa 45m",B("67apartment-askusa"),"Booking",702,"Scarafaggi e pavimenti sporchi nelle recensioni del 2026"],
["Louis Stage Iriya",B("yi-you-louis-stage-iriya"),"Booking",627,"Sporco e cattivo odore in più recensioni. Trip.com 427 per 4 notti, T(114061252)"],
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
