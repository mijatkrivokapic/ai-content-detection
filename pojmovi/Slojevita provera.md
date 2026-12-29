---
tip: pojam
aliases: [layered verification, multi-layered verification, provera u slojevima]
izvor: NIST AI 100-4, Reducing Risks Posed by Synthetic Content, 2024, odeljci 3.1 (praćenje porekla) i 3.2 (detekcija) kao pristupi koji se dopunjuju; redosled slojeva u Napomenama je predlog prezentacije 3 runde 5
---
# Slojevita provera (layered verification)

## Definicija
Slojevita provera je postupak u kome se isti primerak ispituje nizom provera različite vrste, poređanih tako da ranija provera daje jači ili jeftiniji dokaz. Kada jedna provera ne nađe ništa, to nije zaključak o poreklu, nego razlog da se pređe na sledeću.

## Jednostavan primer
Sudija dobija zapisnik i ne zna kojom je kockom bacano. Prvo čita potpisano zaglavlje, koje to kaže. Ako zaglavlja nema, traži isti zapisnik među ranije predatim. Ako ga ne nađe, ključem (3, 5) proverava žig. Tek ako ni žiga nema, primenjuje Pravilo provere, „bar 4 šestice u 10 bacanja“, koje poštenu kocku pogrešno označi u oko 7% slučajeva. Prva provera traje nekoliko sekundi i kaže nešto određeno, a poslednja daje samo procenu.

## Primer
Nalog „svedok“ šalje agenciji Vidik pet fajlova o navodnom odronu kod Ivanjice, i nijedan nema metapodatak o poreklu. Slojevi idu redom iz Napomena. Snimak rešava drugi sloj: isti kadrovi postoje u objavi iz 2019. godine. Fotografiju rešava treći sloj: Portal za proveru porekla otkriva žig javnog četbota. Glasovna poruka stiže do četvrtog sloja i dobija samo visoku ocenu detektora, što je sumnja, a ne dokaz. Izveštaj i 3D sken stižu do čoveka, jer za njih agencija nema pouzdan alat.

## Kontraprimer
**Kocka.** Sudija koji na isti zapisnik primeni pravilo „bar 4 šestice“, pa pravilo „bar 5 šestica“, ne radi slojevitu proveru: oba pravila broje isto, pa ih isti prepravljeni zapisnik vara zajedno.

**Agencija Vidik.** [[Kaskada]] u kojoj brzi detektor nesigurne fotografije prosleđuje detektoru DIRE nije slojevita provera, jer oba detektora traže istu vrstu dokaza, [[Trag generatora|trag generatora]]. Cela kaskada može da bude jedan sloj, četvrti.

## Napomene
- Predloženi redosled ima pet slojeva: [[Metapodatak o poreklu|metapodatak o poreklu]], poređenje sa ranije objavljenim sadržajem, [[Detekcija sa žigom|detekcija sa žigom]], [[Detekcija bez žiga|detekcija bez žiga]] i, na kraju, čovek. Drugačiji redosled je i dalje slojevita provera, ako su provere različite vrste.
- Prva tri sloja kažu nešto određeno: ko je potpisao, gde je sadržaj već objavljen, čiji je žig. Četvrti sloj daje statističku procenu, pa njegov pozitivan nalaz ide na ručnu proveru.
- Ni jači dokaz nije nepogrešiv. U jednom testu (arXiv:2607.05434) žig SynthID nije pogrešno nađen ni na jednoj od 200 stvarnih fotografija, ali je redakcija Full Fact u oktobru 2026. objavila pet naizgled stvarnih fotografija na kojima se SynthID Detector oglasio. Zato i takav nalaz potvrđuje čovek.
- Nijedan sloj ne potvrđuje da je primerak stvaran. „Nije nađeno“ znači samo da nije nađeno.
- Isto načelo u bezbednosti softvera zove se odbrana po dubini (defense in depth): otkaz jedne mere ne ruši ceo sistem.
- U petom sloju čovek zove pošiljaoca na broj koji je poznat od ranije i gleda šta o istoj tvrdnji kažu drugi, nezavisni izvori.
- Slojevi određuju kojim redom se nalazi gledaju i kojem se više veruje. Koliko se provera radi, na primer prema mogućoj šteti od greške, posebna je odluka.
- Kako se ishodi slojeva svode na jedan zaključak opisuje [[Spajanje nalaza]].
