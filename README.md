# Hotel Giappone 2027

Alloggi a confronto per quattro persone, una città per volta.
Sito: https://danilospano00.github.io/hotel-giappone-2027/

- `index.html`: itinerario, con una tappa per città
- `osaka.html`, `hiroshima.html`, `kyoto.html`, `kawaguchiko.html`, `tokyo.html`: pagine degli hotel
- `citta.js`: costruisce la pagina di una città (lista, zona, prezzi, strutture tolte). Con `col:1` nei dati scrive «Colazione inclusa», con `com:1` «Bagno in comune»
- `citta/osaka.js`, `citta/hiroshima.js`, `citta/kyoto.js`, `citta/kawaguchiko.js`, `citta/tokyo.js`: dati di ogni città, con prezzi letti il 26 dicembre 2026 (Kawaguchiko e Tokyo il 28). In pagina va solo `aperte`; `fuoriZona` e `scartate` restano in archivio
- `stile.css`: stile comune

## Aggiungere una città

1. Crea `citta/<nome>.js` sul modello di `citta/osaka.js`: un oggetto `window.CITTA` con `id`, `nome`, `quando`, `notti`, `aperte` e, se c'è già una prenotazione, `attuale`. L'`id` deve essere diverso per ogni città, perché distingue le strutture tolte salvate nel browser.
2. Copia `osaka.html` in `<nome>.html` e cambia il titolo e il file dati.
3. In `index.html` scrivi `<nome>.html` nel campo `pagina` della tappa.

Quando cambi un file `.js` o `.css`, alza il numero `?v=` nelle pagine che lo caricano: GitHub Pages tiene i file in cache per dieci minuti.

Per provare il sito in locale: `python3 -m http.server 8427` da questa cartella.
