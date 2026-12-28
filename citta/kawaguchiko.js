// Kawaguchiko, 19-21 maggio 2027, 4 adulti, 2 notti, al massimo 120 euro a notte. Prezzi totali in euro letti il 28 dicembre 2026.
// tot = prezzo con cancellazione gratuita entro "fino", ultimo giorno utile (Booking scrive "prima del giorno X": qui va il giorno precedente).
// aperte: voto 8 o più (Airbnb 4,6), foto viste, nessuno sporco ripetuto nelle recensioni. com:1 = bagno in comune, scritto in pagina.
// foto = giudizio da 1 a 10 sulle foto della scheda. staz = metri in linea d'aria dalla stazione più vicina.
// Tassa di soggiorno dal 1º aprile 2027: 200 yen a persona a notte a Fujikawaguchiko, da pagare a parte se il sito non la include.
// Agoda: prezzi rimborsabili letti sulla scheda il 28 dicembre 2026, tasse comprese, con il buono mostrato in sessione: possono cambiare.
// In pagina: nome, prezzi, scadenza, zona, bagno in comune. Il resto è solo archivio.
{
const B = (s,c=1) => `https://www.booking.com/hotel/jp/${s}.it.html?checkin=2027-05-19&checkout=2027-05-21&group_adults=4&req_adults=4&no_rooms=${c}&selected_currency=EUR`;
const A = i => `https://www.airbnb.it/rooms/${i}?check_in=2027-05-19&check_out=2027-05-21&adults=4`;
const T = (i,c=1) => `https://it.trip.com/hotels/detail/?cityId=50160&hotelId=${i}&checkIn=2027-05-19&checkOut=2027-05-21&adult=4&crn=${c}&curr=EUR&locale=it-IT`;
const G = (p,c=1) => `https://www.agoda.com/it-it/${p}/hotel/fujikawaguchiko-jp.html?checkIn=2027-05-19&los=2&adults=4&rooms=${c}&currencyCode=EUR`;
const R = i => `https://travel.rakuten.co.jp/HOTEL/${i}/${i}.html`;

window.CITTA = {
id: 'kawaguchiko',
nome: 'Kawaguchiko',
quando: '19-21 maggio 2027, 2 notti, 4 persone',
notti: 2,
zone: ['Kawaguchiko','Fujiyoshida'],
aperte: [
{n:"K's House Fuji View", area:"Kawaguchiko", s:"Booking", u:B("ks-house-fuji-view"), v:"8,9", r:1213, pul:9.2, letti:"4 futon su tatami", tot:231, fino:"11 maggio", z:"Tra la stazione e il lago", staz:1020, foto:7.5, nota:"Camera giapponese da 4-7 persone con servizi privati (Private Toilet). Sporco: 5 su 50 tra le recensioni peggiori. A 172 euro senza rimborso. Su Agoda 240", alt:[]},
{n:"Kagelow Mt.Fuji Hostel", area:"Kawaguchiko", s:"Agoda", u:G("kagelow-mt-fuji-hostel-kawaguchiko",4), v:"9,0", r:1423, pul:9.2, letti:"4 cuccette in dormitorio misto", tot:160, fino:"15 maggio", z:"Vicino alla stazione, 4 letti in dormitorio", com:1, staz:474, foto:9, nota:"Ostello di design con caffè. Camera chiusa da 4 a 264 su Agoda. Sporco: 2 su 50 tra le recensioni peggiori", alt:[["Booking",191,B("kagelow-mt-fuji-hostel-kawaguchiko",4),1],["Trip.com",238,T(5633127,4),1]]},
{n:"Casa con salotto e cucina", area:"Kawaguchiko", s:"Agoda", u:G("spacious-room"), v:"9,6", r:374, pul:9.9, letti:"2 singoli, 1 letto a castello", tot:220, fino:"18 maggio", z:"A sud della stazione, 1,7 km", staz:1670, foto:8.5, nota:"Primo piano riservato a un solo gruppo, bagno privato, lavatrice e asciugatrice. Con le valigie serve il taxi. Su Airbnb 4,94 con 159 recensioni", alt:[["Airbnb",230,A("990861856188753551"),1]]},
{n:"Hana Hostel Fujisan Apartment", area:"Fujiyoshida", s:"Agoda", u:G("hana-hostel-fujisan-apartment"), v:"9,5", r:339, pul:9.8, m:"51", letti:"1 matrimoniale o divano letto, 1 singolo, 2 futon", tot:196, fino:"11 maggio", z:"Stazione di Fujisan", staz:363, foto:8, nota:"Appartamento intero, su Airbnb si chiama L'appartamento di Hana (4,95 con 194 recensioni), su Booking 9,3 con 177. Un'altra unità a 232. Senza TV, scale ripide per il piano alto", alt:[["Airbnb",231,A("1508433853097502331"),1],["Booking",233,B("hana-hostel-fujisan-apartment"),1]]},
{n:"Stanza a 5 minuti da Fujisan", area:"Fujiyoshida", s:"Airbnb", u:A("1804143537916606823"), v:"5,0/5", r:11, pul:4.9, letti:"2 singoli, 2 futon", tot:190, fino:"14 maggio", z:"Tra Gekkoji e Fujisan", com:1, staz:380, foto:8, nota:"Solo 11 recensioni, chi ospita ha iniziato da un mese. La scheda dice bagno in camera, le recensioni parlano di bagno e cucina in comune", alt:[]},
{n:"Dormitorio privato con bar", area:"Fujiyoshida", s:"Airbnb", u:A("1569593231732715507"), v:"4,82/5", r:62, pul:5.0, letti:"4 cuccette", tot:217, fino:"14 maggio", z:"Gekkoji", com:1, staz:380, foto:8.5, nota:"Camera chiusa con 4 cuccette tipo capsula, bar giapponese al piano terra", alt:[]},
{n:"Yanagi-so, camera 1 (柳荘)", area:"Fujiyoshida", s:"Airbnb", u:A("1741927205710332749"), v:"4,76/5", r:123, pul:4.9, m:"24", letti:"1 matrimoniale, 3 futon", tot:161, fino:"14 maggio", z:"Gekkoji", staz:420, foto:8, nota:"Monolocale rinnovato in un edificio vecchio, solo doccia. La camera 5 costa 140 ma ha 18 metri quadri", alt:[]},
{n:"Niziirodi, secondo piano (にじいろ邸)", area:"Fujiyoshida", s:"Booking", u:B("niziirodi-2jie"), v:"8,9", r:32, pul:9.7, letti:"4 singoli, 1 matrimoniale in 2 camere", tot:240, fino:"13 maggio", z:"Shimoyoshida", staz:794, foto:8, nota:"Appartamento intero. A 218 senza rimborso", alt:[]}
],
fuoriZona: [
["Eiwa, minshuku (永和)",R(141231),"Rakuten",279,"Il ryokan migliore: 5 minuti a piedi dalla stazione, 4,67 con 125 recensioni. 139 a notte senza pasti, 190 una notte con cena. Oltre i 120 a notte"],
["Yahongi-so, minshuku (八本木荘)",R(189013),"Rakuten",154,"Bagno termale, ma a 30 minuti a piedi dalla stazione, bagno in comune, solo contanti, 35 recensioni"],
["Mt.Fuji Cabin & Lounge Highland Station Inn",B("cabin-rounge-highland-station-inn",4),"Booking",198,"Capsule a Fujikyu-Highland: maggio 2027 non ancora in vendita, prezzo letto per marzo sul sito ufficiale"],
["T&T Fujiyama",B("t-amp-t-fujiyama"),"Booking",137,"A 1,5 km dalla stazione, pulizia 8,3, bagno in comune, foto vecchie"],
["Fujisansuikan (富士山水館)",B("hoterufu-shi-shan-shui-guan",2),"Booking",219,"Muffa, odori e insetti in 13 delle 60 recensioni peggiori, quasi tutte del 2026"],
["Orange Cabin Inn",B("orange-cabin-inn",2),"Booking",217,"Riva nord, lontano dalla stazione, bagno in comune"],
["Sentohu, cottage (sen-tohu-nole-yuan)",B("sen-tohu-nole-yuan"),"Booking",167,"Campeggio a 3 km dalla stazione"],
["Bluebird Hotel",B("bluebird"),"Booking",248,"Oltre i 120 a notte"],
["Tamakiya (富士吉田たまきや)",B("min-su-tamakiya"),"Booking",256,"Oltre i 120 a notte"],
["Crossgate Matsu",B("fujikurosugetohausu-song-matsu"),"Booking",268,"Oltre i 120 a notte"],
["Fujisan Yui Apartment",B("fu-shi-shan-jie-apatomento"),"Booking",269,"Oltre i 120 a notte"],
["Fuji View Villa Fujiyoshida, room B",B("fuji-view-villa-fujiyoshida-roomb"),"Booking",288,"Oltre i 120 a notte. Le foto migliori del gruppo"],
["Orihime (織姫)",B("xin-gui-opunyan-feng-lu-fu-gesutohausuzhi-ji"),"Booking",290,"Oltre i 120 a notte. Casa intera con cuccette e vasca di roccia"],
["Mt View B",B("mt-view-b-free-pick-up-service-available"),"Booking",296,"Oltre i 120 a notte"],
["Toyoko Inn Fuji Kawaguchiko Ohashi",B("toyoko-inn-fuji-kawaguchiko-ohashi",2),"Booking",305,"Due doppie, oltre i 120 a notte"],
["Zekkei",B("zekkei"),"Booking",309,"Oltre i 120 a notte"],
["Lakeland Hotel Mizunosato",B("lakeland-mizunosato"),"Booking",747,"Ryokan sul lago: 884 con cena e colazione"],
["Oike Hotel",B("oike",2),"Booking",764,"Ryokan, molto oltre il tetto"],
["Kasuitei Ooya",B("kasuitei-ooya"),"Booking",933,"Ryokan, molto oltre il tetto"]
]};
}
