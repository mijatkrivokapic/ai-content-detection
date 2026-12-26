---
tip: pojam
aliases: [query-free attack, no-query attack]
izvor: A. Kassis, U. Hengartner, UnMarker, IEEE S&P 2025, odeljak 3; https://arxiv.org/abs/2405.08363; N. Jovanović i dr., Probing Google DeepMind’s SynthID-Text Watermark, 2024, odeljak 4; https://www.sri.inf.ethz.ch/blog/probingsynthid
---
# Napad bez upita (query-free attack)

## Definicija
Napad bez upita je napad u čijem [[Model pretnje|modelu pretnje]] napadač tokom pripreme izmenjenog primerka ne poziva ciljni [[Detektor|detektor]] i ne koristi njegove ocene ili odluke za izbor narednih izmena.

## Jednostavan primer
Varalica obradi zapisnik ili fotografiju kocke i preda konačan rezultat sudiji, bez probnih predaja i sudijinih odgovora tokom obrade. Izmene može birati računarski postupak, ali bez povratne informacije sudijine provere.

## Primer
Vidik preformuliše referentni tekst ili obradi referentnu fotografiju bez poziva ciljnom detektoru. DIPPER [[Parafraziranje|preformuliše tekst]], a UnMarker poredi slikovnog kandidata sa početnom fotografijom i računa sopstvene funkcije gubitka. Tek kada izabere konačnu kopiju, redakcija je šalje odgovarajućem detektoru da izmeri uspeh. Taj poziv pripada evaluaciji, a ne pripremi napada.

## Kontraprimer
**Agencija Vidik.** Slanje svake od stotinu izmena portalu i zadržavanje one sa najmanjom ocenom nije napad bez upita. Odluke ciljnog sistema vode pretragu.

## Napomene
- Osnovno preformulisanje teksta iz ETH-ovog ispitivanja ne zahteva odgovore ciljnog detektora. Varijanta potpomognuta prethodnim učenjem obrasca žiga zaseban je napad koji ova prezentacija ne obrađuje.
- „Bez upita“ ne znači bez računanja. UnMarker ima mnogo lokalnih koraka optimizacije.
- Nepoznavanje ključa ne isključuje pristup javnoj usluzi provere.
- Pristup koji istraživač koristi da izmeri rezultat ne daje se postupku koji pravi napadnutu sliku.
