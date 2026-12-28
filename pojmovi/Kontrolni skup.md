---
tip: pojam
aliases: [evaluation set, hold-out set, skup za procenu]
izvor: I. Goodfellow, Y. Bengio, A. Courville, Deep Learning, MIT Press, 2016, odeljak 5.3 (test skup i validacioni skup); S. Ren i dr., „How well are open sourced AI-generated image detection models out-of-the-box: A comprehensive benchmark study“, arXiv:2602.07814, 2026
---
# Kontrolni skup (evaluation set)

## Definicija
Kontrolni skup je skup primeraka poznatog porekla, [[Generisani sadržaj|generisanih]] i negenerisanih, koji po vrsti i obradi liči na materijal koji sistem zaista prima i koji nije korišćen za treniranje nijednog ispitivanog [[Detektor|detektora]]. Na jednom njegovom delu bira se [[Prag odluke|prag odluke]], a na drugom mere [[Stopa otkrivanja|stopa otkrivanja]] i [[Stopa lažno pozitivnih nalaza|stopa lažno pozitivnih nalaza]].

## Jednostavan primer
Pre turnira sudija ispituje novo pravilo za otkrivanje nameštenih kocki. Baca crvenu kocku, za koju zna da je poštena, i popuni 300 zapisnika. Ako pravilo ne označi nijedan, stopa lažno pozitivnih nalaza je, sa pouzdanošću 95%, najviše 1%. Da je popunio samo 30 zapisnika, isti rezultat bez greške dozvoljavao bi tvrdnju tek o najviše 10%.

## Primer
Agencija Vidik pravi kontrolni skup od 600 fotografija. Polovinu su dopisnici snimili službenim telefonima, pa im poreklo potvrđuje digitalni potpis. Drugu polovinu redakcija je napravila sa šest različitih generatora. Sve fotografije se zatim smanje i kompresuju, kao kada prođu kroz društvenu mrežu. Na istom skupu porede se detektor fotografija B i otvoreni detektor Community Forensics, oba na pragu sa 1% lažno pozitivnih nalaza.

## Kontraprimer
**Agencija Vidik.** Arhiva od oko 40 000 primljenih fotografija nije kontrolni skup za detektor fotografija A, jer je na njoj treniran. Uz to, za deo fotografija u arhivi niko ne zna sigurno da li su stvarne (videti [[Naučeni detektor]]).

**Agencija Vidik.** Tabela iz dokumentacije alata nije kontrolni skup agencije. Dokumentacija biblioteke invisible-watermark navodi da njen podrazumevani žig preživljava JPEG. U probi na 15 fotografija, sa kvalitetom 75 i uobičajenim zapisom boje 4:2:0, žig nije prepoznat ni na jednoj.

## Napomene
- Broj primeraka određuje šta se sme tvrditi. Nijedna greška u uzorku ne znači da detektor nikad ne greši: ako na n stvarnih primeraka nema nijedne greške, gornja granica stope lažno pozitivnih nalaza, sa pouzdanošću 95%, iznosi približno 3 / n.
- Prag i konačna mera ne određuju se na istim primercima, jer bi rezultat izgledao bolje nego što jeste.
- Skup treba da sadrži [[Neviđeni generator|neviđene generatore]] i obradu koju primerci usput prolaze. Inače meri lakši zadatak od stvarnog.
- Kontrolni skup se ne koristi za treniranje. Kada jednom uđe u trening skup, mora da se napravi novi.
- Ren i dr. nalaze da nijedan otvoreni detektor slika nije najbolji za sve i preporučuju proveru na podacima koji liče na sopstvene.
- Isti alat na dva skupa može da da suprotne rezultate. Prema pregledu Programs.com iz decembra 2026, Copyleaks je u jednoj studiji otkrio 97% generisanih rukopisa, a u drugoj nijedan generisani naučni rad. Otvoreni detektor slika Ateeqq lažno je označio 17% od 2.000 stvarnih fotografija u jednom testu (arXiv:2607.05434), a 20 od 21 u drugom (VendorBench-100, arXiv:2607.06254). Zato tuđe merenje ne zamenjuje sopstveni kontrolni skup.
