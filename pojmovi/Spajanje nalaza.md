---
tip: pojam
aliases: [decision fusion, evidence fusion, fuzija nalaza]
izvor: M. Fontani, T. Bianchi, A. De Rosa, A. Piva, M. Barni, „A Framework for Decision Fusion in Image Forensics Based on Dempster–Shafer Theory of Evidence“, IEEE Transactions on Information Forensics and Security 8(4), 2013
---
# Spajanje nalaza (decision fusion)

## Definicija
Spajanje nalaza je izvođenje jednog zaključka o primerku iz nalaza više različitih provera celog primerka, po unapred zadatom pravilu koje uzima u obzir šta svaki nalaz može da dokaže i koliko je pouzdan.

## Jednostavan primer
Za isti zapisnik sudija ima tri nalaza. Zaglavlje koje je potpisao ovlašćeni sudija kaže da je bacano crvenom kockom, žiga (3, 5) nema, a u 10 bacanja palo je 5 šestica. Samo po broju šestica zapisnik bi bio sumnjiv. Poštena kocka, međutim, u 10 bacanja da bar 5 šestica u 1,5% slučajeva, a potpisano zaglavlje je jači dokaz, pa je zaključak: bacano je poštenom kockom.

## Primer
Pravilo agencije Vidik zadato je pre nego što materijal stigne. Potpis fotoaparata čiji je izdavalac na [[Lista poverenja|listi poverenja]] znači „snimljeno tim uređajem“, poklapanje sa ranijom objavom „stara objava“, otkriven žig generatora „generisano ili izmenjeno modelom“, a sama visoka ocena detektora samo „sumnjivo, ide na ručnu proveru“. Fotografija naloga „svedok“ ima žig, snimak se poklapa sa objavom iz 2019, a glasovna poruka ima samo ocenu detektora 0,91. Prva dva zaključka su određena, a treći ostaje sumnja.

## Kontraprimer
**Agencija Vidik.** [[Agregacija dokaza]] spaja rezultate delova jednog primerka u okviru iste provere, na primer ocene isečaka jedne fotografije. Spajanje nalaza povezuje različite provere celog primerka.

**Agencija Vidik.** Prosek ocene detektora 0,93 i nalaza „žig nije otkriven“, uzetog kao 0, nije spajanje nalaza. Takav prosek je 0,465 i fotografiju proglašava stvarnom, jer ne uzima u obzir da odsustvo žiga ništa ne dokazuje.

## Napomene
- „Nije nađeno“ se u pravilu tretira kao „ne zna se“, a ne kao dokaz da je primerak stvaran.
- Najjednostavnije pravilo za više detektora glasi „bar k od n uzbuna“. U testu sa tri otvorena detektora na 4.000 slika (J. Ali, Institut Alan Tjuring, arXiv:2607.05434) za k = 1 lažno je označeno 20,7% stvarnih slika, a za k = 2 samo 1,7%. Cena je manja [[Stopa otkrivanja|stopa otkrivanja]]: 69,5% umesto 95,7%.
- Kada su nalazi protivrečni, na primer potpis fotoaparata od poverenja i žig generatora na istoj fotografiji, ishod je [[Neodređen nalaz|neodređen]] i odlučuje čovek.
- [[Kaskada]] ne spaja nalaze: sledeći model se poziva samo kada prethodni nije siguran, a važi odluka poslednjeg pozvanog.
- Fontani i dr. za spajanje koriste Dempster–Šejferovu teoriju, u kojoj svaki alat deo poverenja može da dodeli i ishodu „ne znam“. Tabela pravila radi isto na jednostavniji način.
