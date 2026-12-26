---
tip: urednicki-pregled
runda: 4
urednici: Marko Joknić, Nikola Mitrović
---
# Urednički pregled, runda 4

Runda 4 se oslanja na prethodne runde u tri dela: brzi modeli sa jednom odlukom i njihovo kombinovanje sa sporijim (prezentacija 1), konkretan sistem žiga SynthID za tekst i slike (prezentacija 2) i zaobilaženje tog žiga preformulisanjem teksta i obradom slike (prezentacija 3).

## Veze sa postojećom bazom

| Osnova iz ranijih rundi | Nadogradnja u rundi 4 |
|---|---|
| [[Detektor]], [[Prag odluke]] | [[Kaskada]], [[Kalibracija]] (1); [[Neodređen nalaz]] (2) |
| [[Veliki jezički model]], [[Fino podešavanje]], [[Prednaučeni model]] | [[Teorija dualnog procesa]], [[System 1 model]], [[Jednoprolazno zaključivanje]], [[Glava za odluku]], [[Enkoderski model]], [[Kontrastivni model]], [[Model nagrade]], [[Destilacija znanja]] (1) |
| [[Vodeni žig]], [[Ključ žiga]], [[Detekcija sa žigom]], [[Mesto ugradnje žiga]] | [[G-vrednost]], [[Turnirsko uzorkovanje]], [[Funkcija ocene žiga]], [[Preskakanje ponovljenog konteksta]], [[Žig bez izobličenja]], [[Naučeni žig]], [[Poruka žiga]], [[Metapodatak o poreklu]] (2) |
| [[Napad uklanjanjem]], [[Model pretnje]], [[Robusnost detekcije]] | [[Napad bez upita]], [[Parafraziranje]], [[Budžet izmene]], [[Stopa uspeha napada]] (3) |
| [[Frekvencijski domen]], [[Vektor obeležja]] | [[Spektralni gubitak]], [[Optimizabilni filter]], [[Filtriranje uz očuvanje ivica]], [[Perceptivno rastojanje]], [[Semantička sličnost]], [[Kosinusna sličnost]] (3) |

Prezentacija 3 se nadovezuje na prezentaciju 2: [[G-vrednost|g-vrednosti]], [[Turnirsko uzorkovanje|turnirsko uzorkovanje]] i [[Naučeni žig|naučeni žig]] koristi kao predznanje, a [[Stopa uspeha napada]] linkuje [[Neodređen nalaz]].

## Usvojeno

1. Svaka beleška je u skladu sa šablonom (definicija, jednostavan primer, primer, napomene) i ima izvor.
2. Termin „System 1 model“ koristi se u značenju iz rada Roitman (arXiv:2610.33775) i ne prevodi se. [[Enkoderski model]] je zaseban pojam od pojma [[Enkoder]] iz runde 1.
3. Alias je samo drugo ime za isti pojam. Konkretan primerak, metod treniranja ili širi pojam ne upisuju se kao alias, kao kod „zero-shot“ aliasa u rundi 3.
4. Kontekst [[Kocka]] dopunjen je elementima Turnirski program, Dvostruko pravilo provere, Zaglavlje zapisnika, Naučeni par programa, Fotografija kocke i Opis bacanja; kontekst [[Novinska agencija Vidik]] dopunjen je modelom nagrade, javnim četbotom, portalom za proveru porekla, nalogom „meštanin“, ručnom proverom i lokalnim ispitivanjem otpornosti.
5. Pretpostavljeni pojmovi u `_meta/odluke.md` dopunjeni su stavkama sve tri prezentacije (sigmoida; digitalni potpis, heš, metapodaci, pseudoslučajna vrednost; matrica i ponderisani prosek, gradijent, lokalna medijana, kosinus). Konflikti pri spajanju rešeni su zadržavanjem svih stavki.
6. Kada pojam već postoji u bazi, slajdovi i beleške koriste njegov naziv, a ne opisni sinonim: [[Napad uklanjanjem|napad uklanjanjem]], [[Falsifikovanje žiga|falsifikovanje žiga]], [[Robusnost detekcije|robusnost detekcije]], [[Frekvencijski domen|frekvencijski domen]].

## Izmene posle runde

- Spojeni su PR-ovi prezentacija 1, 2 i 3.
- Uklonjeni su aliasi koji nisu sinonimi pojma: „BERT“ ([[Enkoderski model]]), „contrastive learning“ i „kontrastivno učenje“ ([[Kontrastivni model]]), „routing“ i „rutiranje“ ([[Kaskada]]), „perceptual loss“ ([[Perceptivno rastojanje]]).
- Rečenica o upotrebi u UnMarker-u premeštena je iz definicije [[Spektralni gubitak|spektralnog gubitka]] u napomene.
- Beleške [[Stopa uspeha napada]], [[Parafraziranje]] i [[Semantička sličnost]] prevedene su iz prvog lica množine u bezličan stil; Stopa uspeha napada linkuje [[Neodređen nalaz]].
- Dodat `README.md` runde 4 i ovaj pregled.

## Primedbe za autore (ne menjano)

- Prezentacija 1: slajd 2 sve detektore iz baze naziva System 1 modelima; predlog je „svaki detektor iz baze koji ocenu daje jednim prolazom kroz mrežu“, jer detekcija sa žigom, DIRE i AEROBLADE to nisu.
- Prezentacija 1: slajd 2 kaže „u jednom prolazu“, a definicija [[System 1 model|System 1 modela]] „jedan ili nekoliko prolaza“; predlog za obe je „fiksan broj prolaza koji ne zavisi od dužine izlaza“.
- Prezentacija 1: slajd 10 kontrastivni model opisuje kao model sa dva enkodera; treba ga uskladiti sa beleškom [[Kontrastivni model]], koja dopušta i jedan enkoder primenjen na oba člana para.
- Prezentacija 1: jednostavni primeri [[Enkoderski model|enkoderskog modela]] (sudija) i [[Destilacija znanja|destilacije znanja]] (iskusan igrač i početnik) koriste elemente kojih nema u kontekstu [[Kocka]]; predlog je dodati elemente Sudija i Sudija početnik.
- Prezentacija 2: slajd 14 treba da kaže da nalaz „žig otkriven“ obuhvata i stvarnu fotografiju koju je model samo izmenio, a takav primerak nije [[Generisani sadržaj|generisani sadržaj]] u smislu baze.
- Prezentacija 2: na slajdu 11 „lažirati“ i „izbegavanje provere“ treba zameniti pojmovima falsifikovanje žiga i napad uklanjanjem.
- Prezentacija 2: uz definiciju na slajdu 12 treba navesti da [[Neodređen nalaz]] proširuje binarni [[Detektor|detektor]] trećim ishodom.
- Prezentacija 3: pojam napad uklanjanjem se ne pojavljuje na slajdovima; predlog je da ga uvedu slajdovi 1 i 2, a da „lokalno ispitivanje otpornosti“ u kontekstu Vidik postane ispitivanje robusnosti detekcije.
- Prezentacija 3: na slajdu 12 „frekvencijski prikaz“ treba zameniti pojmom frekvencijski domen.
- Prezentacija 3: govorne beleške slajda 15 treba da navedu vezu sa pojmom [[Stopa otkrivanja|stopa otkrivanja]] (ako su svi primerci pre napada pozitivni, stopa uspeha napada je 1 − stopa otkrivanja posle napada).
- Prezentacija 3: sudija se u kontekstu Kocka koristi, a nije element; iz konteksta treba ukloniti napomene o prezentaciji i stavku Ilustrativni vektori opisa bacanja.
- Prezentacija 3: pojedinačne ograde u govornim beleškama („Ne tvrdimo da…“, „Brojevi na slajdu su izmišljeni…“) može da zameni jedna napomena na slajdu 2 da su primeri ilustrativni.

## Otvorena pitanja

Vode se u `_meta/odluke.md`.
