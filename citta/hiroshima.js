// Hiroshima, 13-15 maggio 2027, 4 adulti, 2 notti. Prezzi totali in euro letti il 26 dicembre 2026.
// tot = prezzo con cancellazione gratuita entro "fino", ultimo giorno utile (Booking e Agoda scrivono "prima del giorno X": qui va il giorno precedente). Zona: fra Hondori, Otemachi e il Parco della Pace.
// alt: [sito, prezzo, link, 1 se la tariffa è cancellabile e verificata sulla scheda].
// In pagina: nome, prezzi, scadenza, zona, colazione (col:1). Il resto è solo archivio.
{
const B = (s,c=1) => `https://www.booking.com/hotel/jp/${s}.it.html?checkin=2027-05-13&checkout=2027-05-15&group_adults=4&req_adults=4&no_rooms=${c}&selected_currency=EUR`;
const A = i => `https://www.airbnb.it/rooms/${i}?check_in=2027-05-13&check_out=2027-05-15&adults=4`;
const T = (i,c=1) => `https://it.trip.com/hotels/detail/?cityId=262&hotelId=${i}&checkIn=2027-05-13&checkOut=2027-05-15&adult=4&crn=${c}&curr=EUR&locale=it-IT`;
const G = p => `https://www.agoda.com/it-it/${p}/hiroshima-jp.html?checkIn=2027-05-13&los=2&adults=4&rooms=1&currency=EUR`;

window.CITTA = {
id: 'hiroshima',
nome: 'Hiroshima',
quando: '13-15 maggio 2027, 2 notti, 4 persone',
notti: 2,
aperte: [
{n:"Hotel Kuretakeso Otemachi", s:"Booking", u:B("kuretake-inn-hiroshima-otemachi",2), v:"8,1", r:4648, pul:8.5, letti:"2 camere matrimoniali", tot:181, fino:"11 maggio", z:"Otemachi", nota:"Su Trip.com 8,7", alt:[["Trip.com",202,T(25457204,2),1]]},
{n:"GRACE STAY Peace Memorial Park", s:"Agoda", u:G("grace-stay-hiroshima-peace-memorial-park/hotel"), v:"8,7", r:93, pul:9.3, m:"34-37", letti:"2 matrimoniali, 1 divano letto", tot:184, fino:"10 maggio", z:"Honkawacho, ovest di Hondori", nota:"Voti di Booking. Su Agoda si paga dal 9 maggio, su Booking la tariffa è di un sito partner e si paga subito", alt:[["Booking",188,B("grace-stay-hiroshima-peace-memorial-park"),1]]},
{n:"Comfort Hotel Otemachi", s:"Trip.com", u:T(1483270,2), v:"8,8", r:190, pul:9.0, m:"13", letti:"2 camere matrimoniali", col:1, tot:198, fino:"9 maggio", z:"Otemachi", nota:"Su Booking 8,0 con 2.716 recensioni", alt:[["Booking",235,B("comfort-hiroshima-otemachi",2),1]]},
{n:"Fits-field Peace Park", s:"Airbnb", u:A("26854898"), v:"4,90/5", r:1277, letti:"3 letti", tot:218, fino:"13 aprile", z:"Honkawacho, ovest di Hondori", nota:"Resta un solo appartamento", alt:[]},
{n:"Hotel Hokke Club", s:"Booking", u:B("hokke-club-hiroshima",2), v:"8,1", r:1190, pul:8.6, letti:"2 camere con matrimoniale piccolo", tot:221, fino:"11 maggio", z:"Nakamachi, sud di Hondori", nota:"Allo stesso prezzo ci sono camere fumatori e non fumatori", alt:[]},
{n:"WeBase Hiroshima", s:"Trip.com", u:T(46184517), v:"9,3", r:176, pul:9.1, m:"12", letti:"2 letti a castello", tot:222, fino:"11 maggio", z:"Nakamachi, sud di Hondori", nota:"Pulizia letta su Booking, dove ha 8,7 con 2.517 recensioni", alt:[["Booking",287,B("webase-guang-dao"),1]]},
{n:"Sunday Peace Room", s:"Airbnb", u:A("20881482"), v:"4,66/5", r:2382, m:"56", letti:"5 letti", tot:226, fino:"8 maggio", z:"Nakajimacho, ovest di Hondori", nota:"L'annuncio raccoglie sei appartamenti: l'unità si sceglie prenotando", alt:[]},
{n:"FITS-CAMPO Peace Park 02", s:"Airbnb", u:A("26853896"), v:"4,91/5", r:616, letti:"3 letti in 1 camera", tot:233, fino:"13 aprile", z:"Honkawacho, ovest di Hondori", nota:"", alt:[]},
{n:"Cocostay 3rd Himawari", s:"Airbnb", u:A("1480866162578084419"), v:"4,81/5", r:180, m:"45", letti:"3 letti", tot:240, fino:"8 maggio", z:"Honkawacho, ovest di Hondori", nota:"", alt:[]},
{n:"Fukuromachi i Building", s:"Airbnb", u:A("32505165"), v:"4,87/5", r:1185, m:"29", letti:"2 matrimoniali", tot:249, fino:"13 aprile", z:"Fukuromachi, accanto a Hondori", nota:"Check-in a qualsiasi ora dopo le 15", alt:[["Stesso palazzo",249,A("43172695"),1]]},
{n:"Cocostay The Peace Memorial Park", s:"Booking", u:B("cocostay-the-peace-memorial-park-47-kokosutei-ping-he-ji-nian-gong-yuan"), v:"8,7", r:890, pul:8.7, m:"30", letti:"2 matrimoniali", tot:260, fino:"5 maggio", z:"Otemachi", nota:"Check-in fino alle 21", alt:[["Agoda",258,G("cocostay-the-peace-memorial-park/hotel"),1]]}
],
fuoriZona: [
["HOTEL LiVEMAX Heiwa Koen-Mae",T(58050648),"Trip.com",162,"Zona ottima, ma su Booking ha 7,9 con 702 recensioni"],
["Grand Base Ekimae",T(50215893),"Trip.com",187,"Dietro la stazione, 2,5 km da Hondori"],
["BlueHouse",B("bluehouse-guang-dao-shi"),"Booking",196,"Futabanosato, dietro la stazione"],
["Urbain Hiroshima Central",B("urbain-hiroshima-central",2),"Booking",157,"Teppocho, verso la stazione"],
["Alphabed Heiwa Odori",B("alphabedguang-dao-ping-he-da-tong-ri"),"Booking",202,"Higashi-Hiratsuka, 1,3 km a est"],
["Takanobashi HOTEL",B("takanobasihoteru"),"Booking",203,"1,1 km a sud di Hondori"],
["Super Hotel Hiroshima",B("super-hiroshima",2),"Booking",212,"Nishihiratsuka, 1 km a est"],
["mikiHOTEL Honkawacho 303",B("mikihotelben-chuan-ting-303"),"Booking",214,"Solo 20 recensioni, check-in fino alle 21"],
["Hotel S-Plus Peace Park",T(704392,2),"Trip.com",211,"Pulizia 7,9 e su Booking 7,0"],
["Aster Plaza Youth House",B("aster-plaza",2),"Booking",239,"Kakomachi, 1 km a sud"],
["Smile Hotel Hiroshima",B("sumairuhoteruguang-dao",2),"Booking",259,"Nagarekawa, quartiere dei locali"],
["JapaneseTraditionalToys",A("12568238"),"Airbnb",270,"Due camere e 6 letti, oltre il budget"],
["P-STAY Peace Park 301",B("p-stayguang-dao-ping-he-gong-yuan-withpetuto-301hao-shi"),"Booking",277,"Oltre il budget, 23 recensioni"]
]};
}
