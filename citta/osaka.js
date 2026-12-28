// Osaka, 10-12 maggio 2027, 4 adulti, 2 notti. Prezzi totali in euro letti il 26 dicembre 2026.
// tot = prezzo con cancellazione gratuita entro "fino"; nr = tariffa non rimborsabile.
// alt: [sito, prezzo, link, 1 se la tariffa è cancellabile e verificata sulla scheda].
// aperte: solo Namba, con la metro a meno di 600 metri in linea d'aria. fuoriZona: verificate ma lontane, non in pagina.
// In pagina: nome, prezzi, scadenza, zona, colazione (col:1). Il resto è solo archivio.
// arrivo: "ok" senza limite di orario, "lim" fino a mezzanotte, "chi" da chiedere.
{
const B = s => `https://www.booking.com/hotel/jp/${s}.it.html?checkin=2027-05-10&checkout=2027-05-12&group_adults=4&req_adults=4&no_rooms=1&selected_currency=EUR`;
const A = i => `https://www.airbnb.it/rooms/${i}?check_in=2027-05-10&check_out=2027-05-12&adults=4`;
const T = i => `https://it.trip.com/hotels/detail/?cityId=219&hotelId=${i}&checkIn=2027-05-10&checkOut=2027-05-12&adult=4&crn=1&curr=EUR&locale=it-IT`;
const G = p => `https://www.agoda.com/it-it/${p}/osaka-jp.html?checkIn=2027-05-10&los=2&adults=4&rooms=1&currency=EUR`;
const X = p => `https://www.expedia.it/Osaka-Hotel-${p}.Informazioni-Hotel?chkin=2027-05-10&chkout=2027-05-12&rm1=a4`;
const R = i => `https://travel.rakuten.co.jp/HOTEL/${i}/${i}.html`;

window.CITTA = {
id: 'osaka',
nome: 'Osaka',
quando: '10-12 maggio 2027, 2 notti, 4 persone',
notti: 2,
attuale: {n:'Apartment Hotel 11 Dotonbori 9', u:B('apartment-11-dotonbori-9'), s:'Booking', tot:140, righe:['Kozu, vicino a Nippombashi','Si annulla gratis fino al 4 maggio']},
aperte: [
{n:"JAM STAY", s:"Booking", u:B("jam-stay"), v:"8,3", r:103, pul:8.3, m:"30", letti:"1 matrimoniale, 1 futon, 1 divano letto", veri:0, asc:0, tot:116, nr:106, fino:"10 marzo", arr:"16-24", arrivo:"lim", z:"Motomachi, Namba", nota:"", alt:[["Agoda",114,G("jam-stay/hotel/all"),1]]},
{n:"日本屋 (Nihonya)", s:"Booking", u:B("ri-ben-wu"), v:"8,3", r:55, pul:8.5, m:"37", letti:"2 matrimoniali", veri:1, asc:0, tot:118, nr:114, fino:"6 maggio", arr:"dalle 15, check-in autonomo", arrivo:"ok", z:"Nippombashi, est di Namba", nota:"Casetta con piani raggiungibili solo a piedi", alt:[["Agoda",134,G("h51091000/hotel/all")]]},
{n:"Casa Kuromon Sakura", s:"Airbnb", u:A("1446834029322222217"), v:"4,79/5", r:28, m:"", letti:"4 singoli in 2 camere", veri:1, asc:0, tot:131, fino:"9 maggio", arr:"dalle 16, cassetta delle chiavi", arrivo:"ok", z:"Nippombashi, est di Namba", nota:"Casa intera su più piani, con scale", alt:[]},
{n:"TC house Nipponbashi", s:"Booking", u:B("tc-house-ri-ben-qiao-sugu-hei-men-shi-chang-tu-bu-2fen-nan-bo-dao-dun-ku-tu-bu-q"), v:"9,4", r:183, pul:9.4, m:"27", letti:"1 matrimoniale, 1 divano letto", veri:0, asc:1, tot:131, fino:"9 aprile", arr:"16-24", arrivo:"lim", z:"Nippombashi, est di Namba", nota:"", alt:[["Agoda",158,G("tc-house-2_2/hotel/all")]]},
{n:"Hotel Abitare Namba West", s:"Agoda", u:G("hotel-abitare-namba-west/hotel"), v:"8,9", r:1007, pul:9.1, m:"31", letti:"2 matrimoniali", veri:1, asc:1, tot:130, nr:114, fino:"6 maggio", arr:"16-24, check-in automatico", arrivo:"lim", z:"Saiwaicho, Namba ovest", nota:"", alt:[["Expedia",146,X("Hotel-Abitare-Namba-West.h90911978"),1],["Booking",150,B("abitare-namba-west"),1]]},
{n:"Apartment Hotel 11 Kuromon", s:"Booking", u:B("zhu-yi-hei-men-dian"), v:"8,7", r:1174, pul:9.0, m:"33", letti:"2 matrimoniali", veri:1, asc:1, tot:151, nr:136, fino:"25 aprile", arr:"dalle 16, check-in autonomo", arrivo:"ok", z:"Nippombashi est", nota:"", alt:[["Agoda",150,G("h38476025/hotel"),1]]}
],
fuoriZona: [
{n:"Sakuragawa House", s:"Trip.com", u:T(134772528), v:"9,1", r:77, pul:9.2, m:"26-30", letti:"2 matrimoniali", veri:1, asc:0, tot:79, fino:"25 aprile", arr:"dalle 16, codice d'accesso", arrivo:"ok", z:"Sakuragawa, ovest di Namba", nota:"Stessa casa del 侘inn-樱川 su Booking, dove costa 90 €", alt:[["Booking",90,B("cha-inn-ying-chuan"),1],["Agoda",100,G("inn-h81050215/hotel/all")]]},
{n:"Appartamento a Sakuragawa e Taisho", s:"Airbnb", u:A("1482392660519386061"), v:"4,90/5", r:162, m:"", letti:"2 queen", veri:1, asc:0, tot:80, fino:"26 aprile", arr:"orario da chiedere", arrivo:"chi", z:"Fra Sakuragawa e Taisho", nota:"L'annuncio raccoglie quattro appartamenti: l'unità si sceglie prenotando", alt:[]},
{n:"ANAHA Naniwa Nibankan", s:"Booking", u:B("anaha-naniwa-nibankan"), v:"8,8", r:107, pul:8.9, m:"40", letti:"1 matrimoniale, 2 divani letto", veri:0, asc:1, tot:83, nr:77, fino:"10 marzo", arr:"16-24", arrivo:"lim", z:"Daikokucho, sud di Namba", nota:"Il loft da 55 m² con due camere costa 95 €", alt:[["Agoda",82,G("anaha-naniwa-nibankan/hotel/all"),1]]},
{n:"RLiS house Namba", s:"Booking", u:B("rlis-house-nan-bo"), v:"8,2", r:437, pul:8.2, m:"25", letti:"2 matrimoniali", veri:1, asc:0, tot:92, fino:"25 aprile", arr:"dalle 15, codice d'accesso", arrivo:"ok", z:"Shiokusa, ovest di Namba", nota:"La pulizia più bassa di questo elenco", alt:[["Agoda",112,G("rlis-house-h32735999/hotel")]]},
{n:"e-stay ebisu", s:"Booking", u:B("e-stay-yebisu"), v:"8,9", r:957, pul:9.1, m:"26", letti:"1 singolo, 1 matrimoniale, 1 divano letto", veri:0, asc:1, tot:105, fino:"6 maggio", arr:"15-24, check-in autonomo", arrivo:"lim", z:"Ebisunishi, sud di Namba", nota:"", alt:[["Expedia",129,X("E-Stay-Ebisu.h30464269")],["Agoda",132,G("e-stay-ebisu/hotel")]]},
{n:"Casa 911 Shinsaibashi", s:"Airbnb", u:A("1560860186477365885"), v:"4,94/5", r:62, m:"", letti:"2 letti in 2 camere", veri:1, asc:1, tot:107, fino:"26 aprile", arr:"dalle 15, cassetta delle chiavi", arrivo:"ok", z:"Fra Shinsaibashi e Honmachi", nota:"In foto il secondo letto sembra stretto per due persone", alt:[]},
{n:"Hotel Vievle Namba South", s:"Booking", u:B("vievle-namba-south"), v:"8,1", r:357, pul:8.3, m:"25", letti:"2 matrimoniali", veri:1, asc:0, tot:108, fino:"10 marzo", arr:"18-24", arrivo:"lim", z:"Ebisunishi, sud di Namba", nota:"Con 2 singoli e 2 matrimoniali sale a 117 €", alt:[["Agoda",122,G("hotel-vievle-namba-south/hotel")]]},
{n:"Apartment Hotel 11 Hanazono 1", s:"Trip.com", u:T(135010928), v:"9,6", r:108, pul:9.9, m:"28", letti:"2 matrimoniali", veri:1, asc:0, tot:118, nr:109, fino:"5 maggio", arr:"orario da chiedere", arrivo:"chi", z:"Hanazonocho, Nishinari", nota:"Aperto nel 2026, balcone, pulizia più alta di tutte", alt:[]},
{n:"Rest Collection Daikokucho", s:"Booking", u:B("rest-collection-osaka-daikokucho"), v:"8,5", r:229, pul:8.8, m:"35", letti:"2 matrimoniali", veri:1, asc:1, tot:121, fino:"25 aprile", arr:"dalle 15, check-in autonomo", arrivo:"ok", z:"Ebisu Honmachi, sud di Namba", nota:"", alt:[["Agoda",132,G("rest-collection-osaka-namba/hotel/all")]]},
{n:"b&Namba 4", s:"Booking", u:B("b-amp-nan-bo-4hao-dian"), v:"8,7", r:88, pul:9.4, m:"27", letti:"1 matrimoniale, 1 futon", veri:0, asc:1, tot:123, nr:111, fino:"25 aprile", arr:"dalle 16, check-in autonomo", arrivo:"ok", z:"Kitabiraki, Nishinari", nota:"Su Trip.com ha 9,5 con 468 recensioni", alt:[["Trip.com",126,T(130907272),1],["Agoda",124,G("b-namba4/hotel")]]},
{n:"Appartamento a 3 minuti da Daikokucho", s:"Airbnb", u:A("1657913390001206235"), v:"4,96/5", r:451, m:"32", letti:"2 letti in 1 camera", veri:1, asc:0, tot:124, fino:"10 aprile", arr:"dalle 16, cassetta delle chiavi", arrivo:"ok", z:"Daikokucho, sud di Namba", nota:"Il voto più solido fra gli Airbnb visti", alt:[]},
{n:"Bilocale 205 a Daikokucho", s:"Airbnb", u:A("1168619727489451463"), v:"4,92/5", r:96, m:"", letti:"2 singoli, 2 divani letto", veri:0, asc:1, tot:125, fino:"10 aprile", arr:"dalle 16, cassetta delle chiavi", arrivo:"ok", z:"Daikokucho, sud di Namba", nota:"Su due livelli, con scala interna", alt:[]},
{n:"Apartments in the Namba area", s:"Booking", u:B("close-to-jr-nanba-station-airport-bus-terminal-1-room-floor-elevator"), v:"8,4", r:47, pul:8.9, m:"26", letti:"2 matrimoniali", veri:1, asc:1, tot:129, nr:118, fino:"10 marzo", arr:"dalle 16", arrivo:"ok", z:"Shiokusa, ovest di Namba", nota:"", alt:[]},
{n:"Junction Namba South", s:"Booking", u:B("junction"), v:"8,9", r:96, pul:9.1, m:"25", letti:"2 matrimoniali", veri:1, asc:1, tot:130, fino:"4 maggio", arr:"24 ore su 24", arrivo:"ok", z:"Ebisu Honmachi, sud di Namba", nota:"", alt:[["Agoda",140,G("junction-namba-south-hotel-apartment/hotel/all")]]},
{n:"ESLEAD Namba Ebisu West", s:"Expedia", u:X("Eslead-Hotel-Namba-Daikokucho.h93138271"), v:"9,0", r:527, pul:9.3, m:"36", letti:"2 matrimoniali, 1 divano letto", veri:1, asc:1, tot:116, nr:103, fino:"6 maggio", arr:"dalle 16, serratura a codice", arrivo:"ok", z:"Ebisu Honmachi, sud di Namba", nota:"La camera con 1 matrimoniale e 2 singoli costa 118 €", alt:[["Booking",131,B("takuto-stay-namba-ebisu-west"),1]]},
{n:"ESLEAD Namba South I", s:"Expedia", u:X("ESLEAD-HOTEL-Namba-South-1.h104915977"), v:"8,6", r:178, pul:9.0, m:"34", letti:"3 singoli, 1 divano letto", veri:0, asc:0, tot:130, nr:117, fino:"6 maggio", arr:"dalle 16", arrivo:"ok", z:"Ebisunishi, sud di Namba", nota:"", alt:[["Booking",137,B("eslead-namba-south-i"),1],["Agoda",156,G("eslead-hotel-namba-south/hotel/all")]]},
{n:"ESLEAD Nipponbashi", s:"Expedia", u:X("Eslead-Hotel-Osaka-Nipponbashi.h96766246"), v:"8,9", r:411, pul:9.3, m:"33", letti:"2 matrimoniali", veri:1, asc:1, tot:130, nr:117, fino:"6 maggio", arr:"dalle 16, serratura a codice", arrivo:"ok", z:"Nippombashi sud", nota:"", alt:[["Booking",138,B("eslead-osaka-nipponbashi"),1],["Agoda",144,G("eslead-osaka-nipponbashi/hotel"),1]]},
{n:"Nikko Tsutenkaku", s:"Booking", u:B("purandoru-ebisu"), v:"9,1", r:262, pul:9.3, m:"33", letti:"2 matrimoniali", veri:1, asc:1, tot:145, fino:"2 maggio", arr:"dalle 16", arrivo:"ok", z:"Ebisunishi, sud di Namba", nota:"", alt:[["Agoda",158,G("purandoru-ebisu/hotel/all")]]},
{n:"b&Namba 3", s:"Booking", u:B("b-amp-nan-bo-3hao-dian"), v:"9,2", r:211, pul:9.5, m:"30", letti:"1 matrimoniale, 1 futon", veri:0, asc:0, tot:146, nr:134, fino:"25 aprile", arr:"dalle 16", arrivo:"ok", z:"Shikitsunishi, sud di Namba", nota:"", alt:[]},
{n:"星宿の屋 大国町館 (Daikokucho)", s:"Booking", u:B("xing-nosu-da-guo-ting-guan"), v:"9,4", r:77, pul:9.5, m:"29", letti:"2 matrimoniali", veri:1, asc:1, tot:149, nr:142, fino:"9 aprile", arr:"dalle 16", arrivo:"ok", z:"Daikokucho, sud di Namba", nota:"Con due camere, 51 m² e 4 letti costa 228 €", alt:[["Agoda",156,G("h78949075/hotel/all")]]}
],
scartate: [
["Hoshino Noura",B("hoshino-noura"),"Booking",90,"Check-in fino alle 22. Peccato: 35 m², 9,4 e Shin-Imamiya a 150 m"],
["Weekly Green in Namba",B("weekly-green-in-namba"),"Booking",114,"Check-in fino alle 22"],
["WELLSTAY Shinsaibashi",B("xin-zhai-qiao-hausu"),"Booking",108,"Check-in fino alle 23"],
["Wello Hotel Shinsekai",B("wellstay-shinsekai-wakyo"),"Booking",122,"Check-in fino alle 23"],
["オルフェア難波南11番館",B("oruhueanan-bo-nan-11fan-guan"),"Booking",133,"Check-in fino alle 23"],
["e-stay namba",B("hui-mei-xu-ting-hosuteru-jia"),"Booking",138,"Check-in fino alle 23"],
["Estate Kuromon Bekkan D",B("estate-kuromon-bekkan-d"),"Booking",96,"Prenotato fino al 28 dicembre 2026, poi sostituito"],
["MELL-THEATR Karahori",B("mell-theatr-kong-ku"),"Booking",115,"Check-in fino alle 23:30, margine troppo stretto"],
["Orange House 702",B("orange-house"),"Booking",128,"Check-in indicato fra le 16 e le 16:30"],
["Orange House 801",B("bu-wu-gaguang-i-qi-li-yi-karajin-i-li-di-gada-hao-ping-wi-fi"),"Booking",137,"Check-in indicato fra le 16 e le 16:30"],
["Appartamento a 30 secondi da Kuromon",A("1627273179231368593"),"Airbnb",126,"Check-in fino alle 23, scale strette e ripide senza ascensore"],
["GRAND HOSTEL LDK Shinsaibashi",T(39025196),"Trip.com",78,"Due letti a castello, tariffa legata alla prenotazione di un treno"],
["Hotel replace namba",T(127187301),"Trip.com",204,"Voto 7,6, sotto la soglia di 8"],
["APA Osaka Namba Ekimae Tower","https://it.trip.com/hotels/list?city=219&checkin=2027-05-10&checkout=2027-05-12&adult=4&crn=1&curr=EUR&locale=it-IT&searchWord=APA%20Osaka%20Namba%20Ekimae%20Tower","Trip.com",198,"Due camere comunicanti piccole, il doppio della spesa attuale"],
["花園屋",B("hua-yuan-wu-osaka"),"Booking",80,"A Nishinari, 1,8 km fuori dalla zona scelta"]
],
elenco: [
["HANAZONOYA",T(134393424),"Trip.com",78,"8,5 (137), 2 matrimoniali"],
["BANDE Hotel in Namba",R(196059),"Rakuten",97,"4,46/5 (91), 17 m²"],
["Appartamento a Naniwa",A("1716479278794999481"),"Airbnb",112,"4,88/5 (143), 2 letti"],
["Alicia, Ebisucho",A("1109838204657426270"),"Airbnb",113,"4,86/5 (318), 2 letti"],
["Leirino Higashi Shinsaibashi",A("36363577"),"Airbnb",115,"4,73/5 (2.414)"],
["Appartamento Showa a Chuo",A("1414161010398988495"),"Airbnb",116,"4,76/5 (138)"],
["Yume Kuromon",A("1196272185980162668"),"Airbnb",119,"4,75/5 (257)"],
["Appartamento a Imamiya-Ebisu",A("1569564695816610883"),"Airbnb",122,"4,83/5 (89), 38 m², 4 letti"],
["Appartamento a Naniwa, 2 matrimoniali",A("1199029386083402014"),"Airbnb",122,"4,82/5 (163)"],
["FDS Plaisir",T(117142554),"Trip.com",123,"9,4 (44), 30 m²"],
["FDS En Osaka",T(28861659),"Trip.com",125,"9,4 (305), 30 m²"],
["FDS AIM",T(106684078),"Trip.com",125,"9,1 (728), 28 m²"],
["Hotel Monticora Dotonbori",A("1731817848503846329"),"Airbnb",126,"4,86/5 (300)"],
["BON Namba Esu",A("785832852287011584"),"Airbnb",127,"4,84/5 (135), 2 matrimoniali"],
["Appartamento a Kuromon da 50 m²",A("1379077777953455505"),"Airbnb",127,"4,85/5 (26), 4 letti"],
["Ryo",A("921445663742263864"),"Airbnb",130,"4,80/5 (490), 3 letti"],
["Appartamento a Chuo, 4 letti",A("18320187"),"Airbnb",130,"4,81/5 (171)"],
["FDS Liberta",T(135680790),"Trip.com",133,"9,3 (437), 30 m²"],
["Casa da 37 m² «2-1-4»",G("2-1-4/hotel"),"Agoda",138,"9,6 (80)"],
["ESLEAD Namba South 2",X("ESLEAD-HOTEL-Namba-South-2.h104915943"),"Expedia",140,"9,6 (95)"],
["KINGYO, Doyanen Hotels",R(166336),"Rakuten",147,"4,62/5 (56), 35 m²"],
["Hana Dotonbori 202",A("1010480175990844635"),"Airbnb",150,"4,83/5 (217), 2 camere, 4 futon"],
["Apartment Hotel 11 Shinimamiya 3",T(132129133),"Trip.com",150,"9,2 (1.118), 33 m²"],
["302 Kuromon",B("302-hei-men-shi-chang-1fen-dao-dun-ku-madetu-bu-8fen-xin-zhai-qiao-madetu-bu-9fe"),"Booking",150,"9,1 (75), 28 m²"],
["Montana Wing Yebisu",G("montana-wing-yebisu/hotel"),"Agoda",158,"9,3 (1.803)"],
["Apartment Hotel 11 Namba Minami III",T(115638164),"Trip.com",160,"9,2 (750), 34 m²"],
["Apartment Hotel 11 Kuromon 3",T(118981567),"Trip.com",162,"9,1 (422), 36 m²"],
["Hotel Namba East 904",B("namba-east-904"),"Booking",162,"9,4 (33), 35 m²"],
["EI・WA",T(114006196),"Trip.com",172,"8,8 (60), 60 m², 2 camere, 6 letti"],
["Montana Flat Yebisu",X("Montana-Flat-Yebisu.h35358954"),"Expedia",174,"9,6 (344)"],
["Room 701",A("1713613375745067836"),"Airbnb",196,"5,0/5 (27), 2 camere"],
["LiteHouse Kuromon",A("1165631414090876318"),"Airbnb",204,"4,88/5 (75), 49 m², 2 camere"],
["Appartamento da 52 m² a 1 minuto dalla metro",A("1520901859190780092"),"Airbnb",219,"4,90/5 (1.322), 2 camere, 4 letti"]
]};
}
